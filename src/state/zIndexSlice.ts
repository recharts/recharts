/**
 * This slice contains a registry of z-index values for various components.
 * The state is a map from z-index numbers to element references.
 */
import { createSlice, PayloadAction, prepareAutoBatched, Reducer } from '@reduxjs/toolkit';
import { castDraft } from './castDraft';

import { DefaultZIndexes } from '../zIndex/DefaultZIndexes';
import type { PanoramaId } from '../context/PanoramaContext';

type ZIndexEntry = {
  /**
   * Reference to the DOM element that corresponds to this z-index.
   * This element is used to create a React portal for rendering components at this z-index.
   *
   * If undefined, it means no element is currently registered for this z-index,
   * and registration is in progress. If that happens, wait for the next render cycle.
   */
  element: Element | undefined;
  /**
   * Panorama items can't mix with normal items in the same z-index layer,
   * because they are rendered in a different SVG element.
   * So we need to have a separate element reference for panorama z-index portals.
   * Every Brush has a panorama of its own, so the references are keyed by the Brush ID.
   */
  panoramaElements: Record<string, Element>;
  consumers: number;
};

type ZIndexState = {
  zIndexMap: Record<number, ZIndexEntry>;
};

const seed: ZIndexState['zIndexMap'] = {};

const initialState: ZIndexState = {
  zIndexMap: Object.values(DefaultZIndexes).reduce(
    (acc: ZIndexState['zIndexMap'], current: number): ZIndexState['zIndexMap'] => ({
      ...acc,
      [current]: {
        element: undefined,
        panoramaElements: {},
        consumers: 0,
      },
    }),
    seed,
  ),
};

const defaultZIndexSet = new Set<number>(Object.values(DefaultZIndexes));
function isDefaultZIndex(zIndex: number): boolean {
  return defaultZIndexSet.has(zIndex);
}

const zIndexSlice = createSlice({
  name: 'zIndex',
  initialState,
  reducers: {
    registerZIndexPortal: {
      reducer: (state, action: PayloadAction<{ zIndex: number }>) => {
        const { zIndex } = action.payload;
        if (state.zIndexMap[zIndex]) {
          state.zIndexMap[zIndex].consumers += 1;
        } else {
          state.zIndexMap[zIndex] = {
            consumers: 1,
            element: undefined,
            panoramaElements: {},
          };
        }
      },
      prepare: prepareAutoBatched<{ zIndex: number }>(),
    },
    unregisterZIndexPortal: {
      reducer: (state, action: PayloadAction<{ zIndex: number }>) => {
        const { zIndex } = action.payload;
        if (state.zIndexMap[zIndex]) {
          state.zIndexMap[zIndex].consumers -= 1;
          /*
           * Garbage collect unused z-index entries, except for default z-indexes.
           * Default z-indexes are always rendered, regardless of whether there are consumers or not.
           * And because of that, even if we delete this entry, the ZIndexPortal provider will still be rendered
           * and React is not going to re-create it, and it won't re-register the element ID.
           * So let's not delete default z-index entries.
           */
          if (state.zIndexMap[zIndex].consumers <= 0 && !isDefaultZIndex(zIndex)) {
            delete state.zIndexMap[zIndex];
          }
        }
      },
      prepare: prepareAutoBatched<{ zIndex: number }>(),
    },
    registerZIndexPortalElement: {
      reducer: (state, action: PayloadAction<{ zIndex: number; element: Element; isPanorama: PanoramaId }>) => {
        const { zIndex, element, isPanorama } = action.payload;
        if (state.zIndexMap[zIndex]) {
          if (isPanorama) {
            state.zIndexMap[zIndex].panoramaElements[isPanorama] = castDraft(element);
          } else {
            state.zIndexMap[zIndex].element = castDraft(element);
          }
        } else {
          state.zIndexMap[zIndex] = {
            consumers: 0,
            element: isPanorama ? undefined : castDraft(element),
            panoramaElements: isPanorama ? { [isPanorama]: castDraft(element) } : {},
          };
        }
      },
      prepare: prepareAutoBatched<{ zIndex: number; element: Element; isPanorama: PanoramaId }>(),
    },
    unregisterZIndexPortalElement: {
      reducer: (state, action: PayloadAction<{ zIndex: number; isPanorama: PanoramaId }>) => {
        const { zIndex, isPanorama } = action.payload;
        if (state.zIndexMap[zIndex]) {
          if (isPanorama) {
            delete state.zIndexMap[zIndex].panoramaElements[isPanorama];
          } else {
            state.zIndexMap[zIndex].element = undefined;
          }
        }
      },
      prepare: prepareAutoBatched<{ zIndex: number; isPanorama: PanoramaId }>(),
    },
  },
});

export const {
  registerZIndexPortal,
  unregisterZIndexPortal,
  registerZIndexPortalElement,
  unregisterZIndexPortalElement,
} = zIndexSlice.actions;

export const zIndexReducer: Reducer<ZIndexState> = zIndexSlice.reducer;
