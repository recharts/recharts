/**
 * This slice contains a registry of z-index values for various components.
 * The state is a map from z-index numbers to element references.
 */
import { createSlice, PayloadAction, prepareAutoBatched, Reducer } from '@reduxjs/toolkit';
import { castDraft } from 'immer';

import { DefaultZIndexes } from '../zIndex/DefaultZIndexes';

type ZIndexEntry = {
  /**
   * References to the DOM elements that correspond to this z-index.
   * These elements are used to create React portals for rendering components at this z-index.
   *
   * There can be more than one element per z-index: every chart surface that renders
   * a portal host for this z-index registers its own element (for example, each
   * panorama chart inside a Brush renders its own host, and all of them share
   * the same store). The most recently registered element is the active portal
   * target; when it unmounts, the previously registered element takes over again,
   * so a surviving surface keeps rendering instead of losing its preview.
   *
   * An empty list means no element is currently registered for this z-index,
   * and registration is in progress. If that happens, wait for the next render cycle.
   */
  elements: Array<Element>;
  /**
   * Panorama items can't mix with normal items in the same z-index layer,
   * because they are rendered in a different SVG element.
   * So we need to have separate element references for panorama z-index portals.
   */
  panoramaElements: Array<Element>;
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
        elements: [],
        panoramaElements: [],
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
            elements: [],
            panoramaElements: [],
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
      reducer: (state, action: PayloadAction<{ zIndex: number; element: Element; isPanorama: boolean }>) => {
        const { zIndex, element, isPanorama } = action.payload;
        if (!state.zIndexMap[zIndex]) {
          state.zIndexMap[zIndex] = {
            consumers: 0,
            elements: [],
            panoramaElements: [],
          };
        }
        const list = isPanorama ? state.zIndexMap[zIndex].panoramaElements : state.zIndexMap[zIndex].elements;
        /*
         * A host registers once per mount. Guard against duplicates (for example
         * StrictMode double-invoking effects) so the list stays a set of live hosts.
         */
        if (!list.includes(castDraft(element))) {
          list.push(castDraft(element));
        }
      },
      prepare: prepareAutoBatched<{ zIndex: number; element: Element; isPanorama: boolean }>(),
    },
    unregisterZIndexPortalElement: {
      reducer: (state, action: PayloadAction<{ zIndex: number; element: Element; isPanorama: boolean }>) => {
        const { zIndex, element, isPanorama } = action.payload;
        if (state.zIndexMap[zIndex]) {
          const list = isPanorama ? state.zIndexMap[zIndex].panoramaElements : state.zIndexMap[zIndex].elements;
          /*
           * Remove only this host's element. The previous behaviour cleared the
           * whole slot, so when one of several panorama surfaces unmounted, the
           * surviving surfaces lost their portal target and rendered into a
           * detached node instead.
           */
          const index = list.indexOf(castDraft(element));
          if (index !== -1) {
            list.splice(index, 1);
          }
        }
      },
      prepare: prepareAutoBatched<{ zIndex: number; element: Element; isPanorama: boolean }>(),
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
