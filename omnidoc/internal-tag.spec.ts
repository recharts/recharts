import { describe, expect, it } from 'vitest';
import { Project } from 'ts-morph';
import { PublicSignatureReader } from './readPublicSignatures';
import { internalDeclarationsGrandfatheredInSignatures } from './unexportedSignatureTypes';

/**
 * The `@internal` tag marks implementation details that must never become public API.
 * Put it on any type, component, hook, function or constant in `src`.
 */
describe('@internal tags', () => {
  const reader = new PublicSignatureReader(new Project({ tsConfigFilePath: 'tsconfig.json' }), 'src/index.ts');
  const mentions = reader.getInternalMentions();

  it('should read something out of src/index.ts, otherwise the rest of this suite passes vacuously', () => {
    expect(reader.getPublicDeclarationCount()).toBeGreaterThan(100);
  });

  it('should not be on anything that is exported from src/index.ts', () => {
    expect(
      reader.getInternalExports(),
      'These exports are marked @internal. Remove them from src/index.ts, or remove the tag if they are meant to be public.',
    ).toEqual([]);
  });

  it('should not be on anything that the public API mentions by name', () => {
    const leaked = Array.from(mentions)
      .filter(([id]) => !internalDeclarationsGrandfatheredInSignatures.includes(id))
      .map(([id, routes]) => `${id}, mentioned by ${routes.join(', ')}`);

    expect(
      leaked,
      'These are marked @internal but are visible in public signatures. Change the signatures so that they do not mention them.',
    ).toEqual([]);
  });

  describe('grandfathered list hygiene', () => {
    it('should only list internal declarations that the public API mentions', () => {
      const stale = internalDeclarationsGrandfatheredInSignatures.filter(id => !mentions.has(id));

      expect(stale, 'These do not leak anymore - delete them from the list.').toEqual([]);
    });

    it('should be sorted and free of duplicates so that diffs stay readable', () => {
      expect(internalDeclarationsGrandfatheredInSignatures).toEqual(
        Array.from(new Set(internalDeclarationsGrandfatheredInSignatures)).sort((a, b) => a.localeCompare(b)),
      );
    });
  });
});
