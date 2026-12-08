import type { Draft } from '@reduxjs/toolkit';

/**
 * Typed identity helper matching immer's `castDraft` without importing `immer` at runtime.
 */
export function castDraft<T>(value: T): Draft<T>;
export function castDraft(value: unknown): unknown {
  return value;
}
