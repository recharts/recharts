# Omnidoc - Documentation Consistency Tools

This folder contains tools for managing and maintaining documentation consistency across the Recharts project.

## Tools

### Documentation Consistency Tests (`omnidoc.spec.ts`)

Automated tests that verify documentation is synchronized across:

- TypeScript source code comments
- API documentation in `www/src/docs/api`
- Storybook documentation

Run with:

```shell
npm run test-omnidoc
```

### `@since` Tag Enforcement (`since-tag.spec.ts`)

Every export from `src/index.ts` - components, hooks, utilities and types alike - must carry a JSDoc
`@since <version>` tag naming the Recharts version that first shipped it:

```ts
/**
 * @since 3.11
 */
export function useSomethingNew() {}
```

The one exemption is `@experimental`: an export marked `@experimental` does not need a `@since` tag,
since its API isn't considered stable yet and may still change before it gets a version to point to.

Exports that predate this rule are grandfathered in `exportsGrandfatheredWithoutSinceTag.ts`.
That list may only shrink: adding a new name to it instead of documenting the export defeats the
whole point. To shrink it, add the `@since` tag and delete the name - the test fails if a listed
export turns out to be documented after all, or to no longer exist.

### `@public` Tag Enforcement (`public-tag.spec.ts`)

Every export from `src/index.ts` must carry a JSDoc `@public` tag on its declaration, so that it is
obvious from the code itself which declarations are public API and need extra care when changed.
The tag is informational only and is not rendered on the website. The reverse is enforced too:
a declaration with a `@public` tag must be exported from `src/index.ts`, so the tag cannot go stale
when an export is removed.

```ts
/**
 * @since 3.11
 * @public
 */
export function useSomethingNew() {}
```

### Types in Public Signatures (`public-signature-types.spec.ts`)

If a public function, hook, component or type mentions another type by name, then that type is public too:
users see it in the signature, so they must be able to import it. The test fails when such a type is not
exported from `src/index.ts`. This applies to `@experimental` exports as well.

Types that only contribute their members - through `extends`, an intersection, or `Omit` and similar -
do not need to be exported, because users never see their name.
The types that those members mention do.

There are two lists in `unexportedSignatureTypes.ts`:

- `signatureTypesGrandfatheredWithoutExport` has the types that predate this rule. It may only shrink.
- `signatureTypesNotExportedOnPurpose` has the types that we decided not to export, each with a reason.

Types marked `@internal` are exempt, and have the opposite rule:

### `@internal` Tag Enforcement (`internal-tag.spec.ts`)

Put a JSDoc `@internal` tag on any type, component, hook, function or constant in `src` that must never become
public API:

```ts
/**
 * @internal
 */
export type RechartsRootState = {};
```

The test then fails when that declaration:

- is exported from `src/index.ts`, under any name;
- is mentioned by name in a public signature, directly or through other types that are not exported.

An internal type may still contribute its members to a public one - through `extends`, an intersection,
or `Omit` and similar. Users see those members, but not the internal name.

The tag works on whole declarations. On a single property it has no effect.

Leaks that predate this rule are grandfathered in `internalDeclarationsGrandfatheredInSignatures`,
which may only shrink.

### API Documentation Generator (`generateApiDoc.ts`)

Auto-generates API documentation files from TypeScript source code. This tool:

- Reads TypeScript comments and type definitions from source code
- Generates API documentation in the `www/src/docs/api` folder
- Only generates `en-US` descriptions (from TypeScript docs)
- Always overwrites existing files (no merging)

#### Usage

Generate documentation for specific components:

```shell
npm run omnidoc [component1] [component2] ...
```

Generate documentation for all allowlisted components:

```shell
npm run omnidoc
```

Examples:

```shell
npm run omnidoc
npm run omnidoc CartesianGrid
npm run omnidoc XAxis YAxis ZAxis
```

#### After Generation

After generating API documentation:

1. Review the generated files for correctness
2. Update `www/src/docs/api/index.ts` to import and export the new API docs
3. Run `npm run test-omnidoc` to verify consistency
4. Optional: add new API examples in appropriate subfolder in `www/src/docs/apiExamples`
5. Optional: add the new component to appropriate category in `www/src/docs/apiCates.ts`
6. Commit the changes

## Architecture

### Readers

- **ProjectDocReader** (`readProject.ts`): Reads documentation from TypeScript source code using ts-morph
- **ApiDocReader** (`readApiDoc.ts`): Reads documentation from the website's API docs
- **StorybookDocReader** (`readStorybookDoc.ts`): Reads documentation from Storybook stories

All readers implement the `DocReader` interface defined in `DocReader.ts`.

### Utilities

- **componentsAndDefaultPropsMap.ts**: Manual mapping of component default props
- **componentsWithInconsistentCommentsInApiDoc.ts**: Temporary list of components with known inconsistencies
- **exportsGrandfatheredWithoutSinceTag.ts**: Shrinking list of exports that predate the `@since` tag requirement
- **util/**: Helper functions for text normalization and diffing
