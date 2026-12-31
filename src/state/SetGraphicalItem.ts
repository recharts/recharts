import { createElement, memo, ReactElement, useLayoutEffect, useRef } from 'react';
import { useAppDispatch, useAppStateReader } from './hooks';
import type { AppDispatch } from './store';
import {
  addCartesianGraphicalItem,
  addPolarGraphicalItem,
  CartesianGraphicalItemSettings,
  GraphicalItemId,
  insertCartesianGraphicalItem,
  PolarGraphicalItemSettings,
  removeCartesianGraphicalItem,
  removePolarGraphicalItem,
  replaceCartesianGraphicalItem,
  replacePolarGraphicalItem,
} from './graphicalItemsSlice';

const cartesianMarkersByDispatch = new WeakMap<AppDispatch, Map<GraphicalItemId, Element>>();

function getCartesianMarkerMap(dispatch: AppDispatch): Map<GraphicalItemId, Element> {
  let map = cartesianMarkersByDispatch.get(dispatch);
  if (!map) {
    map = new Map<GraphicalItemId, Element>();
    cartesianMarkersByDispatch.set(dispatch, map);
  }
  return map;
}

/**
 * ZIndexLayer moves its children to a different place in the DOM,
 * so document order matches JSX order only for markers in the same layer.
 */
function getZIndexLayer(marker: Element): Element | null {
  return marker.closest('[class^="recharts-zIndex-layer_"]');
}

function findBeforeId(
  marker: Element | null,
  markerMap: Map<GraphicalItemId, Element>,
  existingItems: ReadonlyArray<CartesianGraphicalItemSettings> | undefined,
): GraphicalItemId | undefined {
  if (!marker || typeof marker.compareDocumentPosition !== 'function' || !existingItems || existingItems.length === 0) {
    return undefined;
  }
  const layer = getZIndexLayer(marker);
  for (let i = 0; i < existingItems.length; i++) {
    const existing = existingItems[i];
    if (!existing) {
      continue;
    }
    const otherMarker = markerMap.get(existing.id);
    if (!otherMarker || otherMarker === marker || getZIndexLayer(otherMarker) !== layer) {
      continue;
    }
    const position = marker.compareDocumentPosition(otherMarker);
    if (
      (position & marker.DOCUMENT_POSITION_DISCONNECTED) === 0 &&
      (position & marker.DOCUMENT_POSITION_FOLLOWING) !== 0
    ) {
      return existing.id;
    }
  }
  return undefined;
}

const SetCartesianGraphicalItemImpl = <T extends CartesianGraphicalItemSettings>(props: T): ReactElement => {
  const dispatch = useAppDispatch();
  const readState = useAppStateReader();
  const prevPropsRef = useRef<T | null>(null);
  const markerRef = useRef<SVGMetadataElement>(null);

  useLayoutEffect(() => {
    const markerMap = getCartesianMarkerMap(dispatch);
    const marker = markerRef.current;
    if (prevPropsRef.current === null) {
      const existingItems = readState()?.graphicalItems.cartesianItems;
      const beforeId = findBeforeId(marker, markerMap, existingItems);
      if (marker) {
        markerMap.set(props.id, marker);
      }
      if (beforeId !== undefined) {
        dispatch(insertCartesianGraphicalItem({ item: props, beforeId }));
      } else {
        dispatch(addCartesianGraphicalItem(props));
      }
    } else if (prevPropsRef.current !== props) {
      if (prevPropsRef.current.id !== props.id) {
        markerMap.delete(prevPropsRef.current.id);
        if (marker) {
          markerMap.set(props.id, marker);
        }
      }
      dispatch(replaceCartesianGraphicalItem({ prev: prevPropsRef.current, next: props }));
    }
    prevPropsRef.current = props;
  }, [dispatch, readState, props]);

  useLayoutEffect(() => {
    return () => {
      if (prevPropsRef.current) {
        const markerMap = getCartesianMarkerMap(dispatch);
        markerMap.delete(prevPropsRef.current.id);
        dispatch(removeCartesianGraphicalItem(prevPropsRef.current));
        /*
         * Here we have to reset the ref to null because in StrictMode, the effect will run twice,
         * but it will keep the same ref value from the first render.
         *
         * In browser, React will clear the ref after the first effect cleanup,
         * so that wouldn't be an issue.
         *
         * In StrictMode, however, the ref is kept,
         * and in the hook above the code checks for `prevPropsRef.current === null`
         * which would be false so it would not dispatch the `addCartesianGraphicalItem` action again.
         *
         * https://github.com/recharts/recharts/issues/6022
         */
        prevPropsRef.current = null;
      }
    };
  }, [dispatch]);

  return createElement('metadata', { ref: markerRef });
};

export const SetCartesianGraphicalItem = memo(SetCartesianGraphicalItemImpl);

const SetPolarGraphicalItemImpl = (props: PolarGraphicalItemSettings): null => {
  const dispatch = useAppDispatch();
  const prevPropsRef = useRef<PolarGraphicalItemSettings | null>(null);

  useLayoutEffect(() => {
    if (prevPropsRef.current === null) {
      dispatch(addPolarGraphicalItem(props));
    } else if (prevPropsRef.current !== props) {
      dispatch(replacePolarGraphicalItem({ prev: prevPropsRef.current, next: props }));
    }
    prevPropsRef.current = props;
  }, [dispatch, props]);

  useLayoutEffect(() => {
    return () => {
      if (prevPropsRef.current) {
        dispatch(removePolarGraphicalItem(prevPropsRef.current));
        prevPropsRef.current = null;
      }
    };
  }, [dispatch]);

  return null;
};

export const SetPolarGraphicalItem = memo(SetPolarGraphicalItemImpl);
