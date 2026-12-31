import * as React from 'react';
import { uniqueId } from './DataUtils';

/**
 * Fallback for React.useId() for versions prior to React 18.
 * Generates a unique ID using a simple counter and a prefix.
 *
 * @returns A unique ID that remains consistent across renders.
 */
export const useIdFallback = (): string => {
  const [id] = React.useState(() => uniqueId('uid-'));
  return id;
};

/*
 * React.useId does not exist in React 17 and earlier. The name is in a variable because writing React.useId directly
 * causes a build-time error there when building with Webpack.
 * See https://github.com/webpack/webpack/issues/14814
 */
const useIdKey = 'useId';
const reactUseId: (() => string) | undefined = React[useIdKey];
export const useId: () => string = reactUseId ?? useIdFallback;
