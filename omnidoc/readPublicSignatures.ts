import { Node, Project, SourceFile, Symbol as TsMorphSymbol, SyntaxKind } from 'ts-morph';

/**
 * A type, component, function or constant declared in `src`, identified by where it is declared because names alone are not unique:
 * several modules have their own `Props`, or an internal type that shares its name with a public one.
 * For example `util/types#CategoricalDomain`.
 */
export type DeclarationId = string;

type IsExposed = (memberName: string) => boolean;

/**
 * How a type contributes to the declaration that references it, when it contributes only its members:
 * through `extends`, an intersection, or a mapping utility such as `Omit`.
 * Users see the members, and never need the name.
 */
type Mixin = {
  isExposed: IsExposed;
};

type Reference = {
  /** More than one when interfaces merge. */
  declarations: ReadonlyArray<Node>;
  id: DeclarationId;
  /** Undefined when users see the type by its name. */
  mixin: Mixin | undefined;
  /** True for `Internal` in `type Alias = Internal`. */
  isPlainAlias: boolean;
  /** True for `typeof Internal`, which has the static members of a class instead of the instance ones. */
  isTypeof: boolean;
};

/**
 * Which members of a class a declaration exposes. A class that is public itself exposes both.
 */
type ClassSide = 'instance' | 'static' | 'both';

const ROOT = '/types';

const MAPPING_UTILITIES: ReadonlySet<string> = new Set(['Omit', 'Partial', 'Pick', 'Readonly', 'Required']);

function getDeclarationId(declaration: Node): DeclarationId {
  const path = declaration
    .getSourceFile()
    .getFilePath()
    .slice(ROOT.length + 1)
    .replace(/\.d\.ts$/, '');
  const namespaces = declaration
    .getAncestors()
    .filter(Node.isModuleDeclaration)
    .map(namespace => namespace.getName())
    .reverse();
  return `${path}#${[...namespaces, declaration.getSymbolOrThrow().getName()].join('.')}`;
}

function getReferencedSymbol(node: Node): TsMorphSymbol | undefined {
  if (Node.isTypeReference(node)) {
    return node.getTypeName().getSymbol();
  }
  if (Node.isExpressionWithTypeArguments(node)) {
    return node.getExpression().getSymbol();
  }
  // `import('./types').Foo`, which is how TypeScript writes an inferred type that the module does not import
  if (Node.isImportTypeNode(node)) {
    return node.getQualifier()?.getSymbol();
  }
  if (Node.isTypeQuery(node)) {
    return node.getExprName().getSymbol();
  }
  return undefined;
}

function getReferencedDeclarations(node: Node): ReadonlyArray<Node> {
  const symbol = getReferencedSymbol(node);
  const declarations = (symbol?.getAliasedSymbol() ?? symbol)?.getDeclarations() ?? [];
  // `Range.A` mentions the enum `Range`
  return declarations.map(declaration =>
    Node.isEnumMember(declaration) ? declaration.getParentOrThrow() : declaration,
  );
}

/**
 * Returns what comes before the last dot of a `typeof` reference: the class `Secret` in `typeof Secret.value`.
 */
function getQualifierDeclarations(node: Node): ReadonlyArray<Node> {
  let name: Node | undefined;
  if (Node.isTypeQuery(node)) {
    name = node.getExprName();
  } else if (Node.isImportTypeNode(node)) {
    name = node.getQualifier();
  }
  const result: Node[] = [];
  while (Node.isQualifiedName(name)) {
    name = name.getLeft();
    const symbol = name.getSymbol();
    result.push(...((symbol?.getAliasedSymbol() ?? symbol)?.getDeclarations() ?? []));
  }
  return result;
}

/**
 * Parentheses do not change the meaning of a type: `type A = (B)` is the same as `type A = B`.
 */
function skipParentheses(node: Node): Node {
  let result = node;
  for (let parent = node.getParent(); Node.isParenthesizedTypeNode(parent); parent = parent.getParent()) {
    result = parent;
  }
  return result;
}

function isNamedType(node: Node): boolean {
  return (
    Node.isTypeAliasDeclaration(node) ||
    Node.isInterfaceDeclaration(node) ||
    Node.isClassDeclaration(node) ||
    Node.isEnumDeclaration(node)
  );
}

/**
 * Built-in utilities are not loaded, so a name that has a declaration is somebody else's type.
 */
function isMappingUtility(name: Node): boolean {
  return MAPPING_UTILITIES.has(name.getText()) && (name.getSymbol()?.getDeclarations() ?? []).length === 0;
}

function isMember(node: Node): boolean {
  return (
    Node.isPropertyDeclaration(node) ||
    Node.isPropertySignature(node) ||
    Node.isMethodDeclaration(node) ||
    Node.isMethodSignature(node) ||
    Node.isGetAccessorDeclaration(node) ||
    Node.isSetAccessorDeclaration(node)
  );
}

/**
 * These have no type name to export, so when a declaration references them with `typeof`,
 * the types that they mention count as mentioned by that declaration.
 */
function isValue(node: Node): boolean {
  return Node.isFunctionDeclaration(node) || Node.isVariableDeclaration(node) || isMember(node);
}

function hasInternalTag(node: Node | undefined): boolean {
  return (
    Node.isJSDocable(node) &&
    node.getJsDocs().some(jsDoc => jsDoc.getTags().some(tag => tag.getTagName() === 'internal'))
  );
}

/**
 * The tag only works on whole declarations, so on a member it has no effect.
 */
function isTaggedInternal(declaration: Node): boolean {
  if (isMember(declaration)) {
    return false;
  }
  // Overloads and merged interfaces have several declarations, and any of them can have the tag
  const declarations = declaration.getSymbol()?.getDeclarations() ?? [declaration];
  return declarations.some(node =>
    // The JSDoc of `export const X = ...` sits on the statement
    hasInternalTag(Node.isVariableDeclaration(node) ? node.getVariableStatement() : node),
  );
}

const everyMember: IsExposed = () => true;
const noMember: IsExposed = () => false;

/**
 * Returns undefined if the keys are not known, for example because they come from a type in node_modules.
 */
function getLiteralKeys(keys: Node): ReadonlySet<unknown> | undefined {
  const type = keys.getType();
  if (type.isNever()) {
    return new Set();
  }
  const parts = type.isUnion() ? type.getUnionTypes() : [type];
  return parts.every(part => part.isStringLiteral()) ? new Set(parts.map(part => part.getLiteralValue())) : undefined;
}

/**
 * Returns which members of `argument` the utility lets through. When in doubt, it is all of them.
 */
function getExposedByUtility(utility: string, typeArguments: ReadonlyArray<Node>, argument: Node): IsExposed {
  const [mapped, keys] = typeArguments;
  if (argument !== mapped) {
    // `keyof Bar` in `Omit<Foo, keyof Bar>` only selects members of `Foo`
    return noMember;
  }
  const literalKeys = keys && getLiteralKeys(keys);
  if (literalKeys == null) {
    return everyMember;
  }
  return utility === 'Omit' ? name => !literalKeys.has(name) : name => literalKeys.has(name);
}

function getMixin(reference: Node, declaration: Node): Mixin | undefined {
  const parent = reference.getParentOrThrow();
  if (skipParentheses(reference).getParent() === declaration || isValue(declaration)) {
    // `type Public = Internal` is a plain alias: hovering over it shows the internal name.
    return undefined;
  }
  const filters: IsExposed[] = [];
  let child = reference;
  let node = parent;
  while (node !== declaration) {
    if (Node.isTypeReference(node) && isMappingUtility(node.getTypeName())) {
      filters.push(getExposedByUtility(node.getTypeName().getText(), node.getTypeArguments(), child));
    } else if (Node.isExpressionWithTypeArguments(node) && isMappingUtility(node.getExpression())) {
      filters.push(getExposedByUtility(node.getExpression().getText(), node.getTypeArguments(), child));
    } else if (Node.isTypeOperatorTypeNode(node) && node.getOperator() === SyntaxKind.KeyOfKeyword) {
      filters.push(noMember);
    } else if (
      !Node.isHeritageClause(node) &&
      !Node.isIntersectionTypeNode(node) &&
      !Node.isParenthesizedTypeNode(node)
    ) {
      return undefined;
    }
    child = node;
    node = node.getParentOrThrow();
  }
  return { isExposed: name => filters.every(isExposed => isExposed(name)) };
}

/**
 * Returns true for a member that belongs to the declaration itself, and that users of the declaration do not see.
 */
function isHiddenMember(node: Node, declaration: Node, isExposed: IsExposed, side: ClassSide): boolean {
  const parent = node.getParentOrThrow();
  if (Node.isClassDeclaration(parent)) {
    if (parent !== declaration) {
      return false;
    }
    if (Node.isConstructorDeclaration(node)) {
      return side === 'instance';
    }
    if (Node.isStaticable(node) && side !== 'both' && node.isStatic() !== (side === 'static')) {
      return true;
    }
  }
  if (!isMember(node)) {
    return false;
  }
  // The symbol has the name without quotes
  const name = node.getSymbolOrThrow().getName();
  if (parent === declaration || parent.getParent() === declaration) {
    return !isExposed(name);
  }
  const mixin = Node.isTypeLiteral(parent) ? getMixin(parent, declaration) : undefined;
  return mixin != null && !(isExposed(name) && mixin.isExposed(name));
}

function getReferences(
  declaration: Node,
  isExposed: IsExposed = everyMember,
  side: ClassSide = 'both',
  visitedValues: Set<Node> = new Set([declaration]),
): ReadonlyArray<Reference> {
  const result: Reference[] = [];
  declaration.forEachDescendant((node, traversal) => {
    if (isHiddenMember(node, declaration, isExposed, side)) {
      traversal.skip();
      return;
    }
    const referenced = getReferencedDeclarations(node);
    // Other values have no type name to report, but `@internal` ones must not be mentioned at all.
    const named = referenced.filter(
      candidate => isNamedType(candidate) || (isValue(candidate) && isTaggedInternal(candidate)),
    );
    const [first] = named;
    if (first != null) {
      result.push({
        declarations: named,
        id: getDeclarationId(first),
        mixin: getMixin(node, declaration),
        isPlainAlias: Node.isTypeAliasDeclaration(declaration) && declaration.getTypeNode() === skipParentheses(node),
        isTypeof: Node.isTypeQuery(node) || (Node.isImportTypeNode(node) && node.compilerNode.isTypeOf),
      });
    }
    for (const qualifier of getQualifierDeclarations(node)) {
      if (isTaggedInternal(qualifier) && getMixin(node, declaration) == null) {
        result.push({
          declarations: [qualifier],
          id: getDeclarationId(qualifier),
          mixin: undefined,
          isPlainAlias: false,
          isTypeof: true,
        });
      }
    }
    for (const value of referenced) {
      if (isValue(value) && !visitedValues.has(value)) {
        visitedValues.add(value);
        result.push(...getReferences(value, everyMember, 'both', visitedValues));
      }
    }
  });
  return result;
}

/**
 * Emitted declarations of an overloaded function do not include its implementation, nor the JSDoc on it.
 * This copies the `@internal` tag to the first overload, which is emitted. It changes the source in memory only.
 */
function keepInternalTagsOfImplementations(sourceFile: SourceFile): void {
  for (const implementation of sourceFile.getDescendantsOfKind(SyntaxKind.FunctionDeclaration)) {
    if (implementation.isImplementation() && hasInternalTag(implementation)) {
      implementation.getOverloads()[0]?.addJsDoc({ tags: [{ tagName: 'internal' }] });
    }
  }
}

/**
 * Reads which types the public API mentions, and which of those are not public themselves.
 *
 * It reads the emitted declarations rather than the source or the resolved types:
 * - declarations spell out inferred return types, the source does not;
 * - declarations keep the names of type aliases, resolved types often lose them.
 */
export class PublicSignatureReader {
  private readonly publicDeclarations: ReadonlyMap<DeclarationId, { exportName: string; declaration: Node }>;

  private readonly internalExports: ReadonlyArray<string>;

  constructor(sourceProject: Project, indexPath: string) {
    const sourceRoot = sourceProject.getSourceFileOrThrow(indexPath).getDirectoryPath();
    // Only the emitted declarations are loaded. Types from node_modules stay unresolved, and are ignored.
    const project = new Project({ useInMemoryFileSystem: true, skipLoadingLibFiles: true });
    const sourceFiles = sourceProject
      .getSourceFiles()
      .filter(sourceFile => sourceFile.getFilePath().startsWith(`${sourceRoot}/`) && !sourceFile.isDeclarationFile());
    // All changes come before the first emit, because each one makes TypeScript check the project again.
    sourceFiles.forEach(keepInternalTagsOfImplementations);
    for (const sourceFile of sourceFiles) {
      const [declarations] = sourceFile
        .getEmitOutput({ emitOnlyDtsFiles: true })
        .getOutputFiles()
        .filter(file => file.getFilePath().endsWith('.d.ts'));
      if (declarations == null) {
        throw new Error(`TypeScript emitted no declarations for ${sourceFile.getFilePath()}`);
      }
      const relativePath = sourceFile
        .getFilePath()
        .slice(sourceRoot.length)
        .replace(/\.tsx?$/, '.d.ts');
      project.createSourceFile(`${ROOT}${relativePath}`, declarations.getText());
    }

    const internalExports: string[] = [];
    const publicDeclarations = new Map<DeclarationId, { exportName: string; declaration: Node }>();
    for (const [exportName, declarations] of project
      .getSourceFileOrThrow(`${ROOT}/index.d.ts`)
      .getExportedDeclarations()) {
      if (declarations.some(isTaggedInternal)) {
        internalExports.push(exportName);
      }
      declarations.forEach((declaration, overload) => {
        const id = getDeclarationId(declaration);
        publicDeclarations.set(overload === 0 ? id : `${id}(${overload})`, { exportName, declaration });
      });
    }
    this.publicDeclarations = publicDeclarations;
    this.internalExports = internalExports.sort();
  }

  getPublicDeclarationCount(): number {
    return this.publicDeclarations.size;
  }

  /**
   * Returns every type that a public declaration mentions by name, but that `index.ts` does not export,
   * together with the names of the exports that mention it.
   * Declarations marked `@internal` are left out, because they must not be exported. See `getInternalMentions`.
   *
   * It looks one level deep on purpose: exporting a type makes it a public declaration,
   * so whatever that type mentions is then checked too.
   */
  getUnexportedSignatureTypes(): ReadonlyMap<DeclarationId, ReadonlyArray<string>> {
    const result = new Map<DeclarationId, Set<string>>();
    for (const { exportName, declaration } of this.publicDeclarations.values()) {
      for (const { id, declarations } of this.getUnexportedMentions(declaration)) {
        if (declarations.some(isTaggedInternal)) {
          continue;
        }
        const mentionedBy = result.get(id) ?? new Set<string>();
        mentionedBy.add(exportName);
        result.set(id, mentionedBy);
      }
    }
    return new Map(
      Array.from(result, ([id, mentionedBy]): [DeclarationId, ReadonlyArray<string>] => [
        id,
        Array.from(mentionedBy).sort(),
      ]),
    );
  }

  /**
   * Returns the names of all exports of `index.ts` whose declaration is marked `@internal`.
   */
  getInternalExports(): ReadonlyArray<string> {
    return this.internalExports;
  }

  /**
   * Returns every `@internal` declaration that the public API mentions by name,
   * together with the ways to get there, for example `useFoo > types#FooOptions`.
   *
   * Unlike `getUnexportedSignatureTypes` this follows unexported types too. They are not checked
   * on their own, so an internal declaration that they mention would go unnoticed.
   */
  getInternalMentions(): ReadonlyMap<DeclarationId, ReadonlyArray<string>> {
    const result = new Map<DeclarationId, Set<string>>();
    const visited = new Set<DeclarationId>();
    const queue: Array<{ declarations: ReadonlyArray<Node>; route: ReadonlyArray<string> }> = [];
    for (const { exportName, declaration } of this.publicDeclarations.values()) {
      queue.push({ declarations: [declaration], route: [exportName] });
    }
    // The queue grows while we iterate over it. Breadth first, so that the routes are the shortest ones.
    for (const { declarations, route } of queue) {
      for (const reference of declarations.flatMap(declaration => this.getUnexportedMentions(declaration))) {
        const { id } = reference;
        // A route through the declaration itself, as in a recursive type, says nothing new.
        if (!route.includes(id) && reference.declarations.some(isTaggedInternal)) {
          const routes = result.get(id) ?? new Set<string>();
          routes.add(route.join(' > '));
          result.set(id, routes);
        }
        if (!visited.has(id)) {
          visited.add(id);
          queue.push({ declarations: reference.declarations, route: [...route, id] });
        }
      }
    }
    return new Map(
      Array.from(result, ([id, routes]): [DeclarationId, ReadonlyArray<string>] => [id, Array.from(routes).sort()]),
    );
  }

  /**
   * Returns what the declaration mentions by name and `index.ts` does not export.
   *
   * Internal mixins do not need to be exported, but their members look like members of the public type,
   * so the types that those members mention do.
   */
  private getUnexportedMentions(
    declaration: Node,
    isExposed: IsExposed = everyMember,
    side: ClassSide = 'both',
    path: ReadonlyArray<Node> = [],
  ): ReadonlyArray<Reference> {
    if (path.includes(declaration)) {
      return [];
    }
    const isInsideMixin = path.length > 0;
    return getReferences(declaration, isExposed, side).flatMap(reference => {
      if (this.publicDeclarations.has(reference.id)) {
        return [];
      }
      // Users do not see the name of an internal alias, so they do not see what it is an alias of either.
      const mixin = isInsideMixin && reference.isPlainAlias ? { isExposed: everyMember } : reference.mixin;
      if (mixin == null) {
        return [reference];
      }
      const isMemberExposed: IsExposed = name => isExposed(name) && mixin.isExposed(name);
      // A class inherits both the instance and the static members from its parent class.
      const inheritedSide = Node.isClassDeclaration(declaration) ? side : 'instance';
      const mixinSide = reference.isTypeof ? 'static' : inheritedSide;
      return reference.declarations.flatMap(mixinDeclaration =>
        this.getUnexportedMentions(mixinDeclaration, isMemberExposed, mixinSide, [...path, declaration]),
      );
    });
  }
}
