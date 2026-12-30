import { Node, Project, Symbol as TsMorphSymbol, SyntaxKind } from 'ts-morph';

/**
 * A type declared in `src`, identified by where it is declared because names alone are not unique:
 * several modules have their own `Props`, or an internal type that shares its name with a public one.
 * For example `util/types#CategoricalDomain`.
 */
export type TypeId = string;

type IsExposed = (memberName: string) => boolean;

/**
 * How a type contributes to the declaration that references it, when it contributes only its members:
 * through `extends`, an intersection, or a mapping utility such as `Omit`.
 * Users see the members, and never need the name.
 */
type Mixin = {
  isExposed: IsExposed;
};

type TypeReference = {
  /** More than one when interfaces merge. */
  declarations: ReadonlyArray<Node>;
  id: TypeId;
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

function getTypeId(declaration: Node): TypeId {
  const path = declaration
    .getSourceFile()
    .getFilePath()
    .slice(ROOT.length + 1)
    .replace(/\.d\.ts$/, '');
  return `${path}#${declaration.getSymbolOrThrow().getName()}`;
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
  if (parent === declaration || isValue(declaration)) {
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

function getTypeReferences(
  declaration: Node,
  isExposed: IsExposed = everyMember,
  side: ClassSide = 'both',
  visitedValues: Set<Node> = new Set([declaration]),
): ReadonlyArray<TypeReference> {
  const result: TypeReference[] = [];
  declaration.forEachDescendant((node, traversal) => {
    if (isHiddenMember(node, declaration, isExposed, side)) {
      traversal.skip();
      return;
    }
    const referenced = getReferencedDeclarations(node);
    const namedTypes = referenced.filter(isNamedType);
    const [namedType] = namedTypes;
    if (namedType != null) {
      result.push({
        declarations: namedTypes,
        id: getTypeId(namedType),
        mixin: getMixin(node, declaration),
        isPlainAlias: Node.isTypeAliasDeclaration(declaration) && declaration.getTypeNode() === node,
        isTypeof: Node.isTypeQuery(node) || (Node.isImportTypeNode(node) && node.compilerNode.isTypeOf),
      });
    }
    for (const value of referenced) {
      if (isValue(value) && !visitedValues.has(value)) {
        visitedValues.add(value);
        result.push(...getTypeReferences(value, everyMember, 'both', visitedValues));
      }
    }
  });
  return result;
}

/**
 * Reads which types the public API mentions, and which of those are not public themselves.
 *
 * It reads the emitted declarations rather than the source or the resolved types:
 * - declarations spell out inferred return types, the source does not;
 * - declarations keep the names of type aliases, resolved types often lose them.
 */
export class PublicSignatureReader {
  private readonly publicDeclarations: ReadonlyMap<TypeId, { exportName: string; declaration: Node }>;

  constructor(sourceProject: Project, indexPath: string) {
    const sourceRoot = sourceProject.getSourceFileOrThrow(indexPath).getDirectoryPath();
    // Only the emitted declarations are loaded. Types from node_modules stay unresolved, and are ignored.
    const project = new Project({ useInMemoryFileSystem: true, skipLoadingLibFiles: true });
    for (const sourceFile of sourceProject.getSourceFiles()) {
      if (!sourceFile.getFilePath().startsWith(`${sourceRoot}/`)) {
        continue;
      }
      if (sourceFile.isDeclarationFile()) {
        continue;
      }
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

    const publicDeclarations = new Map<TypeId, { exportName: string; declaration: Node }>();
    for (const [exportName, declarations] of project
      .getSourceFileOrThrow(`${ROOT}/index.d.ts`)
      .getExportedDeclarations()) {
      declarations.forEach((declaration, overload) => {
        const id = getTypeId(declaration);
        publicDeclarations.set(overload === 0 ? id : `${id}(${overload})`, { exportName, declaration });
      });
    }
    this.publicDeclarations = publicDeclarations;
  }

  getPublicDeclarationCount(): number {
    return this.publicDeclarations.size;
  }

  /**
   * Returns every type that a public declaration mentions by name, but that `index.ts` does not export,
   * together with the names of the exports that mention it.
   *
   * It looks one level deep on purpose: exporting a type makes it a public declaration,
   * so whatever that type mentions is then checked too.
   */
  getUnexportedSignatureTypes(): ReadonlyMap<TypeId, ReadonlyArray<string>> {
    const result = new Map<TypeId, Set<string>>();
    for (const { exportName, declaration } of this.publicDeclarations.values()) {
      for (const id of this.getMentionedInternalTypes(declaration, everyMember, 'both', [])) {
        const mentionedBy = result.get(id) ?? new Set<string>();
        mentionedBy.add(exportName);
        result.set(id, mentionedBy);
      }
    }
    return new Map(
      Array.from(result, ([id, mentionedBy]): [TypeId, ReadonlyArray<string>] => [id, Array.from(mentionedBy).sort()]),
    );
  }

  /**
   * Internal mixins do not need to be exported, but their members look like members of the public type,
   * so the types that those members mention do.
   */
  private getMentionedInternalTypes(
    declaration: Node,
    isExposed: IsExposed,
    side: ClassSide,
    path: ReadonlyArray<Node>,
  ): ReadonlyArray<TypeId> {
    if (path.includes(declaration)) {
      return [];
    }
    const isInsideMixin = path.length > 0;
    return getTypeReferences(declaration, isExposed, side).flatMap(reference => {
      if (this.publicDeclarations.has(reference.id)) {
        return [];
      }
      // Users do not see the name of an internal alias, so they do not see what it is an alias of either.
      const mixin = isInsideMixin && reference.isPlainAlias ? { isExposed: everyMember } : reference.mixin;
      if (mixin == null) {
        return [reference.id];
      }
      const isMemberExposed: IsExposed = name => isExposed(name) && mixin.isExposed(name);
      // A class inherits both the instance and the static members from its parent class.
      const inheritedSide = Node.isClassDeclaration(declaration) ? side : 'instance';
      const mixinSide = reference.isTypeof ? 'static' : inheritedSide;
      return reference.declarations.flatMap(mixinDeclaration =>
        this.getMentionedInternalTypes(mixinDeclaration, isMemberExposed, mixinSide, [...path, declaration]),
      );
    });
  }

  /**
   * Returns every type that is a part of the public API or can be reached from it, at any depth, mixins included.
   */
  getAllReachableTypes(): ReadonlySet<TypeId> {
    const reached = new Set<TypeId>();
    for (const { declaration } of this.publicDeclarations.values()) {
      if (isNamedType(declaration)) {
        reached.add(getTypeId(declaration));
      }
    }
    const queue = Array.from(this.publicDeclarations.values(), ({ declaration }) => declaration);
    for (let declaration = queue.pop(); declaration != null; declaration = queue.pop()) {
      for (const reference of getTypeReferences(declaration)) {
        if (!reached.has(reference.id)) {
          reached.add(reference.id);
          queue.push(...reference.declarations);
        }
      }
    }
    return reached;
  }
}
