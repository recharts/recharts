import { describe, expect, it } from 'vitest';
import { Project } from 'ts-morph';
import { PublicSignatureReader } from './readPublicSignatures';
import {
  signatureTypesGrandfatheredWithoutExport,
  signatureTypesNotExportedOnPurpose,
} from './unexportedSignatureTypes';

const HOW_TO_FIX =
  'Users see these types in signatures but cannot import them. Export them from src/index.ts, with `@public` and `@since` tags.';

describe('types mentioned by the public API', () => {
  const reader = new PublicSignatureReader(new Project({ tsConfigFilePath: 'tsconfig.json' }), 'src/index.ts');
  const unexported = reader.getUnexportedSignatureTypes();
  const notExportedOnPurpose = Object.keys(signatureTypesNotExportedOnPurpose);
  const known = new Set([...signatureTypesGrandfatheredWithoutExport, ...notExportedOnPurpose]);

  it('should read something out of src/index.ts, otherwise the rest of this suite passes vacuously', () => {
    expect(reader.getPublicDeclarationCount()).toBeGreaterThan(100);
  });

  it('should be exported from src/index.ts', () => {
    const missing = Array.from(unexported)
      .filter(([id]) => !known.has(id))
      .map(([id, mentionedBy]) => `${id}, mentioned by ${mentionedBy.join(', ')}`);

    expect(missing, HOW_TO_FIX).toEqual([]);
  });

  describe('list hygiene', () => {
    it('should only list types that the public API mentions and src/index.ts does not export', () => {
      const stale = Array.from(known).filter(id => !unexported.has(id));

      expect(stale, 'These are exported now, or no longer mentioned - delete them from the list.').toEqual([]);
    });

    it('should not list the same type as both grandfathered and not exported on purpose', () => {
      const both = signatureTypesGrandfatheredWithoutExport.filter(id => notExportedOnPurpose.includes(id));

      expect(both).toEqual([]);
    });

    it.each([
      ['grandfathered', signatureTypesGrandfatheredWithoutExport],
      ['not exported on purpose', notExportedOnPurpose],
    ])('should keep the %s list sorted and free of duplicates so that diffs stay readable', (_name, list) => {
      expect(list).toEqual(Array.from(new Set(list)).sort((a, b) => a.localeCompare(b)));
    });
  });
});
