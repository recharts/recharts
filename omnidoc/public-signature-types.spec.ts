import { describe, expect, it } from 'vitest';
import { Project } from 'ts-morph';
import { PublicSignatureReader } from './readPublicSignatures';
import { signatureTypesGrandfatheredWithoutExport, signatureTypesInternalOnPurpose } from './unexportedSignatureTypes';

/**
 * Exposing the root state would stop us from ever changing it, so it must not be reachable at any depth.
 */
const FORBIDDEN_TYPE_NAMES: ReadonlySet<string> = new Set(['RechartsRootState']);

const HOW_TO_FIX =
  'Users see these types in signatures but cannot import them. Export them from src/index.ts, with `@public` and `@since` tags.';

describe('types mentioned by the public API', () => {
  const reader = new PublicSignatureReader(new Project({ tsConfigFilePath: 'tsconfig.json' }), 'src/index.ts');
  const unexported = reader.getUnexportedSignatureTypes();
  const internalOnPurpose = Object.keys(signatureTypesInternalOnPurpose);
  const known = new Set([...signatureTypesGrandfatheredWithoutExport, ...internalOnPurpose]);

  it('should read something out of src/index.ts, otherwise the rest of this suite passes vacuously', () => {
    expect(reader.getPublicDeclarationCount()).toBeGreaterThan(100);
    expect(reader.getAllReachableTypes().size).toBeGreaterThan(100);
  });

  it('should be exported from src/index.ts', () => {
    const missing = Array.from(unexported)
      .filter(([id]) => !known.has(id))
      .map(([id, mentionedBy]) => `${id}, mentioned by ${mentionedBy.join(', ')}`);

    expect(missing, HOW_TO_FIX).toEqual([]);
  });

  it('should never reach a forbidden type', () => {
    const forbidden = Array.from(reader.getAllReachableTypes()).filter(id =>
      FORBIDDEN_TYPE_NAMES.has(id.slice(id.indexOf('#') + 1)),
    );

    expect(forbidden, 'These types must stay internal, but the public API leads to them.').toEqual([]);
  });

  describe('list hygiene', () => {
    it('should only list types that the public API mentions and src/index.ts does not export', () => {
      const stale = Array.from(known).filter(id => !unexported.has(id));

      expect(stale, 'These are exported now, or no longer mentioned - delete them from the list.').toEqual([]);
    });

    it('should not list the same type as both grandfathered and internal on purpose', () => {
      const both = signatureTypesGrandfatheredWithoutExport.filter(id => internalOnPurpose.includes(id));

      expect(both).toEqual([]);
    });

    it.each([
      ['grandfathered', signatureTypesGrandfatheredWithoutExport],
      ['internal on purpose', internalOnPurpose],
    ])('should keep the %s list sorted and free of duplicates so that diffs stay readable', (_name, list) => {
      expect(list).toEqual(Array.from(new Set(list)).sort((a, b) => a.localeCompare(b)));
    });
  });
});

describe('PublicSignatureReader', () => {
  function read(types: string, api: string, index: string = "export * from './api';"): PublicSignatureReader {
    const project = new Project({ useInMemoryFileSystem: true, compilerOptions: { declaration: true, strict: true } });
    project.createSourceFile('/src/types.ts', types);
    project.createSourceFile('/src/api.ts', api);
    project.createSourceFile('/src/index.ts', index);
    return new PublicSignatureReader(project, '/src/index.ts');
  }

  function unexported(types: string, api: string, index?: string): Record<string, ReadonlyArray<string>> {
    return Object.fromEntries(read(types, api, index).getUnexportedSignatureTypes());
  }

  const IMPORT = "import { Range } from './types';";

  it.each([
    ['object alias', 'export type Range = { start: number };'],
    ['interface', 'export interface Range { start: number }'],
    ['string union', "export type Range = 'a' | 'b';"],
    ['tuple', 'export type Range = readonly [number, number];'],
    ['enum', 'export enum Range { A }'],
  ])('should report an unexported %s wherever a signature mentions it', (_kind, types) => {
    const api = `${IMPORT}
      export declare const useReturn: () => Range;
      export declare const useOptional: () => Range | undefined;
      export declare const useArray: () => ReadonlyArray<Range>;
      export declare function useParameter(range: Range): void;
      export declare const useCallback: (callback: (range: Range) => void) => void;`;

    expect(unexported(types, api)).toEqual({
      'types#Range': ['useArray', 'useCallback', 'useOptional', 'useParameter', 'useReturn'],
    });
  });

  it('should report an inferred return type that the module does not import', () => {
    const types = 'export type Range = { start: number }; export const read = (): Range => ({ start: 1 });';

    expect(unexported(types, "import { read } from './types'; export const useRange = () => read();")).toEqual({
      'types#Range': ['useRange'],
    });
  });

  it('should report a type mentioned by any overload', () => {
    const api = `${IMPORT}
      export function get(key: string): number;
      export function get(key: number): Range;
      export function get(): unknown { return undefined; }`;

    expect(unexported('export type Range = { start: number };', api)).toEqual({ 'types#Range': ['get'] });
  });

  it('should report types nested in public types, one level at a time', () => {
    const types = 'export type Inner = { a: number }; export type Range = { inner: Inner };';
    const api = `${IMPORT} export type Outer = { range: Range };`;

    expect(unexported(types, api)).toEqual({ 'types#Range': ['Outer'] });
    expect(unexported(types, api, "export * from './api'; export type { Range } from './types';")).toEqual({
      'types#Inner': ['Range'],
    });
  });

  it('should report a plain alias of an internal type', () => {
    expect(unexported('export type Range = { start: number };', `${IMPORT} export type Outer = Range;`)).toEqual({
      'types#Range': ['Outer'],
    });
  });

  it('should report a class mentioned with typeof', () => {
    const api = `${IMPORT} export declare const useRange: () => typeof Range;`;

    expect(unexported('export class Range { start = 1 }', api)).toEqual({ 'types#Range': ['useRange'] });
  });

  it('should report an enum when only its member is mentioned', () => {
    const api = `${IMPORT} export declare const useRange: () => Range.A;`;

    expect(unexported('export enum Range { A, B }', api)).toEqual({ 'types#Range': ['useRange'] });
  });

  it('should not mistake a local type for the built-in utility of the same name', () => {
    const types = 'export interface Range { start: number } export type Pick<T, K> = { value: T; key: K };';
    const api = "import { Pick, Range } from './types'; export type Outer = Pick<Range, 'a'>;";

    expect(unexported(types, api)).toEqual({ 'types#Pick': ['Outer'], 'types#Range': ['Outer'] });
  });

  it('should apply to experimental exports too', () => {
    const api = `${IMPORT} /** @experimental */ export declare const useRange: () => Range;`;

    expect(unexported('export type Range = { start: number };', api)).toEqual({ 'types#Range': ['useRange'] });
  });

  it('should accept a type that is exported, including under another name', () => {
    const api = `${IMPORT} export declare const useRange: () => Range;`;
    const index = "export * from './api'; export type { Range as DataRange } from './types';";

    expect(unexported('export type Range = { start: number };', api, index)).toEqual({});
  });

  it('should not mistake another export of the same name for the type', () => {
    const api = "import { Range as Internal } from './types'; export type Range = { get: () => Internal };";

    expect(unexported('export type Range = { start: number };', api)).toEqual({ 'types#Range': ['Range'] });
  });

  it('should ignore types that only contribute their members', () => {
    const api = `${IMPORT}
      export interface Extended extends Range { a: number }
      export interface ExtendedOmit extends Omit<Range, 'start'> { a: number }
      export type Intersected = Range & { a: number };
      export type Mapped = Partial<Range> & Omit<{ start: number; a: number }, keyof Range>;`;

    expect(unexported('export interface Range { start: number }', api)).toEqual({});
  });

  it('should report types mentioned by the members of a mixin, but not the mixin itself', () => {
    const types = `export interface Inner { a: number }
      export interface Base { inner: Inner }
      export interface Range extends Base { start: number }`;

    expect(unexported(types, `${IMPORT} export type Outer = Range & { b: number };`)).toEqual({
      'types#Inner': ['Outer'],
    });
    expect(unexported(types, `${IMPORT} export interface Outer extends Range { b: number }`)).toEqual({
      'types#Inner': ['Outer'],
    });
  });

  it('should only look at mixin members that a mapping utility lets through', () => {
    const types = `export interface A { a: number }
      export interface B { b: number }
      export interface Keys { a: number }
      export interface Base { a: A }
      export type Range = Base & { b: B };`;
    const readMixin = (type: string) =>
      Object.keys(
        unexported(types, `import { Keys, Range } from './types'; export type Outer = ${type} & { c: number };`),
      );

    expect(readMixin("Omit<Range, 'a'>")).toEqual(['types#B']);
    expect(readMixin("Omit<Range, 'a' | 'b'>")).toEqual([]);
    expect(readMixin('Omit<Range, keyof Keys>')).toEqual(['types#B']);
    expect(readMixin("Pick<Range, 'a'>")).toEqual(['types#A']);
    expect(readMixin("Partial<Omit<Range, 'b'>>")).toEqual(['types#A']);
    expect(readMixin("Omit<Range, 'a'> & Range")).toEqual(['types#B', 'types#A']);
  });

  it.each([
    ['nothing', 'interface Base { a: A }', 'Pick<Base, never>', []],
    ['everything', 'interface Base { a: A }', 'Omit<Base, never>', ['types#A']],
    ['a quoted member', 'interface Base { "a": A }', "Pick<Base, 'a'>", ['types#A']],
    ['all but a quoted member', 'interface Base { "a": A }', "Omit<Base, 'a'>", []],
    ['all but a method', 'declare class Base { a(): A; b: B }', "Omit<Base, 'a'>", ['types#B']],
    ['all but a getter', 'declare class Base { get a(): A; b: B }', "Omit<Base, 'a'>", ['types#B']],
    [
      'members behind an alias',
      'interface Inner { a: A; b: B } export type Base = Inner;',
      "Omit<Base, 'a'>",
      ['types#B'],
    ],
    ['instance members', 'declare class Base { constructor(a: A); static a: A; b: B }', 'Base', ['types#B']],
    ['static members', 'declare class Base { static a: A; b: B }', "Pick<typeof Base, 'a' | 'b'>", ['types#A']],
    [
      'static members of an inline import',
      'declare class Base { static a: A; b: B }',
      "Pick<typeof import('./types').Base, 'a' | 'b'>",
      ['types#A'],
    ],
    [
      'inherited instance members',
      'declare class Inner { static a: A; b: B } export declare class Base extends Inner { c: number }',
      'Base',
      ['types#B'],
    ],
  ])('should see %s of a mixin', (_name, base, type, expected) => {
    const types = `export interface A { a: number } export interface B { b: number } export ${base}`;
    const api = `import { Base } from './types'; export type Outer = ${type} & { other: number };`;

    expect(Object.keys(unexported(types, api))).toEqual(expected);
  });

  it('should see both instance and static members that a public class inherits', () => {
    const types = `export interface A { a: number } export interface B { b: number }
      export declare class Base { static a: A; b: B }`;
    const api = "import { Base } from './types'; export declare class Outer extends Base {}";

    expect(Object.keys(unexported(types, api))).toEqual(['types#A', 'types#B']);
  });

  it('should report and reach types mentioned by a class member that is referenced with typeof', () => {
    const types = `export interface State { a: number }
      export class Range { static state: State; static read(): State { return this.state; } }`;

    for (const member of ['state', 'read']) {
      const reader = read(types, `${IMPORT} export declare const get: typeof Range.${member};`);

      expect(Array.from(reader.getAllReachableTypes())).toEqual(['types#State']);
      expect(Object.fromEntries(reader.getUnexportedSignatureTypes())).toEqual({ 'types#State': ['get'] });
    }
  });

  it('should reach types at any depth, including through mixins', () => {
    const types = `export type State = { a: number };
      export type Deep = { state: State };
      export interface Range { deep: Deep }`;

    const reachable = read(
      types,
      `${IMPORT} export interface Outer extends Range { a: number }`,
    ).getAllReachableTypes();

    expect(Array.from(reachable).sort()).toEqual(['api#Outer', 'types#Deep', 'types#Range', 'types#State']);
  });

  it('should reach a type that is exported directly and never mentioned', () => {
    const reachable = read('', 'export interface State { a: number }').getAllReachableTypes();

    expect(Array.from(reachable)).toEqual(['api#State']);
  });

  it('should reach types mentioned by any declaration of a merged interface', () => {
    const types = `export interface State { a: number }
      export interface Range { a: number }
      export interface Range { state: State }`;

    const reachable = read(types, `${IMPORT} export type Outer = Range & { b: number };`).getAllReachableTypes();

    expect(Array.from(reachable).sort()).toEqual(['api#Outer', 'types#Range', 'types#State']);
  });

  it('should reach and report types mentioned by a function that is referenced with typeof', () => {
    const types = 'export interface Range { a: number } export declare function hidden(): Range;';
    const reader = read(types, "export declare const get: typeof import('./types').hidden;");

    expect(Array.from(reader.getAllReachableTypes())).toEqual(['types#Range']);
    expect(Object.fromEntries(reader.getUnexportedSignatureTypes())).toEqual({ 'types#Range': ['get'] });
  });
});
