import { describe, expect, it } from 'vitest';
import { Project } from 'ts-morph';
import { PublicSignatureReader } from './readPublicSignatures';

describe('PublicSignatureReader', () => {
  function read(types: string, api: string, index: string = "export * from './api';"): PublicSignatureReader {
    // The default libraries include all DOM types, which take most of the time and are not used here.
    const project = new Project({
      useInMemoryFileSystem: true,
      compilerOptions: { declaration: true, strict: true, lib: ['lib.es5.d.ts'] },
    });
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

  it.each([
    ["Omit<Range, 'a'>", ['types#B']],
    ["Omit<Range, 'a' | 'b'>", []],
    ['Omit<Range, keyof Keys>', ['types#B']],
    ["Pick<Range, 'a'>", ['types#A']],
    ["Partial<Omit<Range, 'b'>>", ['types#A']],
    ["Omit<Range, 'a'> & Range", ['types#B', 'types#A']],
  ])('should only look at mixin members that %s lets through', (type, expected) => {
    const types = `export interface A { a: number }
      export interface B { b: number }
      export interface Keys { a: number }
      export interface Base { a: A }
      export type Range = Base & { b: B };`;
    const api = `import { Keys, Range } from './types'; export type Outer = ${type} & { c: number };`;

    expect(Object.keys(unexported(types, api))).toEqual(expected);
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

  it('should report types mentioned by a class member that is referenced with typeof', () => {
    const types = `export interface State { a: number }
      export class Range { static state: State; static read(): State { return this.state; } }`;

    for (const member of ['state', 'read']) {
      const reader = read(types, `${IMPORT} export declare const get: typeof Range.${member};`);

      expect(Object.fromEntries(reader.getUnexportedSignatureTypes())).toEqual({ 'types#State': ['get'] });
    }
  });

  it('should report types mentioned by any declaration of a merged interface', () => {
    const types = `export interface State { a: number }
      export interface Range { a: number }
      export interface Range { state: State }`;

    expect(unexported(types, `${IMPORT} export type Outer = Range & { b: number };`)).toEqual({
      'types#State': ['Outer'],
    });
  });

  it('should report types mentioned by a function that is referenced with typeof', () => {
    const types = 'export interface Range { a: number } export declare function hidden(): Range;';
    const reader = read(types, "export declare const get: typeof import('./types').hidden;");

    expect(Object.fromEntries(reader.getUnexportedSignatureTypes())).toEqual({ 'types#Range': ['get'] });
  });

  describe('declarations marked @internal', () => {
    const INTERNAL_RANGE = '/** @internal */ export type Range = { start: number };';

    function mentions(types: string, api: string, index?: string): Record<string, ReadonlyArray<string>> {
      return Object.fromEntries(read(types, api, index).getInternalMentions());
    }

    it.each([
      ['type', '/** @internal */ export type Secret = { a: number };'],
      ['interface', '/** @internal */ export interface Secret { a: number }'],
      ['class', '/** @internal */ export class Secret {}'],
      ['function', '/** @internal */ export function Secret(): void {}'],
      ['constant', '/** @internal */ export const Secret = (): void => {};'],
    ])('should report an exported %s, including under another name', (_kind, types) => {
      expect(read(types, '', "export { Secret } from './types';").getInternalExports()).toEqual(['Secret']);
      expect(read(types, '', "export { Secret as Renamed } from './types';").getInternalExports()).toEqual(['Renamed']);
    });

    it('should report an overloaded function when any of its overloads is tagged', () => {
      const api = `export function get(key: string): number;
        /** @internal */
        export function get(key: number): number;
        export function get(): number { return 1; }`;

      expect(read('', api).getInternalExports()).toEqual(['get']);
    });

    it('should report an overloaded function when only its implementation is tagged', () => {
      const api = `export function get(key: string): string;
        /** @internal */
        export function get(key: string): string { return key; }`;

      expect(read('', api).getInternalExports()).toEqual(['get']);
    });

    it('should report an anonymous default overload when only its implementation is tagged', () => {
      const types = `export default function (key: string): string;
        /** @internal */
        export default function (key: string): string { return key; }`;

      expect(read(types, '', "export { default as Public } from './types';").getInternalExports()).toEqual(['Public']);
    });

    it('should report an overloaded function in a namespace when only its implementation is tagged', () => {
      const types = `export namespace Names {
          export function get(key: string): string;
          /** @internal */
          export function get(key: string): string { return key; }
        }`;

      expect(mentions(types, "import { Names } from './types'; export const Public = Names.get;")).toEqual({
        'types#Names.get': ['Public'],
      });
    });

    it('should report every name of a declaration that is exported more than once', () => {
      const index = "export { Range, Range as Other } from './types';";

      expect(read(INTERNAL_RANGE, '', index).getInternalExports()).toEqual(['Other', 'Range']);
    });

    it('should not report exports without the tag', () => {
      expect(read(INTERNAL_RANGE, 'export type Outer = { a: number };').getInternalExports()).toEqual([]);
    });

    it('should report a public signature that mentions an internal type', () => {
      const api = `${IMPORT} export declare const useRange: () => Range | undefined;`;

      expect(mentions(INTERNAL_RANGE, api)).toEqual({ 'types#Range': ['useRange'] });
    });

    it('should not ask to export an internal type', () => {
      const api = `${IMPORT} export declare const useRange: () => Range;`;

      expect(unexported(INTERNAL_RANGE, api)).toEqual({});
    });

    it('should report an internal type behind other unexported types, with the route to it', () => {
      const types = `${INTERNAL_RANGE}
        export type Deep = { range: Range };
        export interface Mixin { deep: Deep }`;
      const api = "import { Mixin } from './types'; export interface Outer extends Mixin { a: number }";

      expect(mentions(types, api)).toEqual({ 'types#Range': ['Outer > types#Deep'] });
    });

    it('should report a public constant that is an internal component', () => {
      const types = '/** @internal */ export function Secret(): null { return null; }';
      const api = "import { Secret } from './types'; export const Public = Secret;";

      expect(mentions(types, api)).toEqual({ 'types#Secret': ['Public'] });
    });

    it.each(['typeof Secret.value', "typeof import('./types').Secret.value"])(
      'should report an internal class when only its member is mentioned as %s',
      type => {
        const types = '/** @internal */ export declare class Secret { static value: number }';
        const api = `import { Secret } from './types'; export declare const get: () => ${type};`;

        expect(mentions(types, api)).toEqual({ 'types#Secret': ['get'] });
      },
    );

    it('should ignore the tag on a member, but still follow the types that the member mentions', () => {
      const types = `${INTERNAL_RANGE}
        export declare class Container {
          /** @internal */ static value: number;
          /** @internal */ static range: Range;
        }`;
      const api = `import { Container } from './types';
        export declare const getValue: () => typeof Container.value;
        export declare const getRange: () => typeof Container.range;`;

      expect(mentions(types, api)).toEqual({ 'types#Range': ['getRange'] });
    });

    it('should report a parenthesized alias, but allow a parenthesized intersection', () => {
      expect(mentions(INTERNAL_RANGE, `${IMPORT} export type Outer = ((Range));`)).toEqual({
        'types#Range': ['Outer'],
      });
      expect(mentions(INTERNAL_RANGE, `${IMPORT} export type Outer = (Range & { a: number });`)).toEqual({});
    });

    it('should allow an internal type that only contributes its members', () => {
      const api = `${IMPORT}
        export interface Extended extends Range { a: number }
        export type Intersected = Omit<Range, 'start'> & { a: number };`;

      expect(mentions(INTERNAL_RANGE, api)).toEqual({});
    });

    it('should not report routes that lead through the internal type itself', () => {
      const types = `/** @internal */ export type Range = { next: Range; child: Child };
        export type Child = { parent: Range };`;

      expect(mentions(types, `${IMPORT} export declare const useRange: () => Range;`)).toEqual({
        'types#Range': ['useRange'],
      });
    });

    it('should tell apart types of the same name in different namespaces', () => {
      const types = `${INTERNAL_RANGE}
        export namespace A { export interface Wrapper { value: number } }
        export namespace B { export interface Wrapper { range: Range } }`;
      const api = "import { A, B } from './types'; export interface Outer { a: A.Wrapper; b: B.Wrapper }";

      expect(mentions(types, api)).toEqual({ 'types#Range': ['Outer > types#B.Wrapper'] });
    });

    it('should finish when types refer to each other', () => {
      const types = `${INTERNAL_RANGE}
        export type A = { b: B };
        export type B = { a: A; range: Range };`;

      expect(mentions(types, "import { A } from './types'; export type Outer = { a: A };")).toEqual({
        'types#Range': ['Outer > types#A > types#B'],
      });
    });
  });
});
