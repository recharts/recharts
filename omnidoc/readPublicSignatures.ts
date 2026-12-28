import { Node, Project, Symbol as TsMorphSymbol, SyntaxKind } from 'ts-morph';

/**
 * A type declared in `src`, identified by where it is declared because names alone are not unique:
 * several modules have their own `Props`, or an internal type that shares its name with a public one.
 * For example `util/types#CategoricalDomain`.
 */
export type TypeId = string;

type TypeReference = {
  declaration: Node;
  id: TypeId;
  /**
   * True when the type only contributes its members to the referencing one, through `extends`,
   * an intersection, or a mapping utility such as `Omit`. Users see the members, and never need the name.
   */
  isMixin: boolean;
};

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
  return undefined;
}

function isNamedType(node: Node): boolean {
  return (
    Node.isTypeAliasDeclaration(node) ||
    Node.isInterfaceDeclaration(node) ||
    Node.isClassDeclaration(node) ||
    Node.isEnumDeclaration(node)
  );
}

function isMixinPosition(reference: Node, declaration: Node): boolean {
  let node = reference.getParentOrThrow();
  if (node === declaration) {
    // `type Public = Internal` is a plain alias: hovering over it shows the internal name.
    return false;
  }
  while (node !== declaration) {
    const isPassThrough =
      Node.isHeritageClause(node) ||
      Node.isIntersectionTypeNode(node) ||
      Node.isParenthesizedTypeNode(node) ||
      // `Omit<Foo, keyof Bar>`
      (Node.isTypeOperatorTypeNode(node) && node.getOperator() === SyntaxKind.KeyOfKeyword) ||
      (Node.isTypeReference(node) && MAPPING_UTILITIES.has(node.getTypeName().getText())) ||
      (Node.isExpressionWithTypeArguments(node) && MAPPING_UTILITIES.has(node.getExpression().getText()));
    if (!isPassThrough) {
      return false;
    }
    node = node.getParentOrThrow();
  }
  return true;
}

function getTypeReferences(declaration: Node): ReadonlyArray<TypeReference> {
  const result: TypeReference[] = [];
  declaration.forEachDescendant(node => {
    const symbol = getReferencedSymbol(node);
    const referenced = (symbol?.getAliasedSymbol() ?? symbol)?.getDeclarations().find(isNamedType);
    if (referenced != null) {
      result.push({
        declaration: referenced,
        id: getTypeId(referenced),
        isMixin: isMixinPosition(node, declaration),
      });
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
      for (const { id, isMixin } of getTypeReferences(declaration)) {
        if (isMixin || this.publicDeclarations.has(id)) {
          continue;
        }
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
   * Returns every type that can be reached from the public API, at any depth, public or not, mixins included.
   */
  getAllReachableTypes(): ReadonlySet<TypeId> {
    const reached = new Set<TypeId>();
    const queue = Array.from(this.publicDeclarations.values(), ({ declaration }) => declaration);
    for (let declaration = queue.pop(); declaration != null; declaration = queue.pop()) {
      for (const reference of getTypeReferences(declaration)) {
        if (!reached.has(reference.id)) {
          reached.add(reference.id);
          queue.push(reference.declaration);
        }
      }
    }
    return reached;
  }
}
