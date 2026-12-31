import * as React from 'react';
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { useIsPanorama } from '../../context/PanoramaContext';
import { useTooltipPortal } from '../../context/tooltipPortalContext';
import { useAppSelector, useAppStateReader } from '../../state/hooks';
import { selectIsZoomSupported, selectZoom } from '../../state/selectors/zoomSelectors';
import type { ZoomViewport } from '../../util/zoom/viewport';

/**
 * Props for {@link ZoomAnnouncements}.
 *
 * @experimental
 * @public
 */
export type ZoomAnnouncementsProps = {
  /**
   * Format a screen reader announcement after zooming, panning or resetting. The viewport gives
   * the visible fractions of both axes, as in `useZoom().viewport`. A polite live region reports
   * only the last change in a burst.
   */
  announce: (viewport: Required<ZoomViewport>) => string;
};

// Keep the live region mounted and empty before the first change, so that screen readers can observe the text update.
function LiveRegion({ announce }: ZoomAnnouncementsProps) {
  const portal = useTooltipPortal();
  const viewport = useAppSelector(selectZoom);
  const readState = useAppStateReader();
  const previous = useRef<typeof viewport>(undefined);
  const formatter = useRef(announce);
  const [message, setMessage] = useState<{ viewport: Required<ZoomViewport>; text: string }>();

  useLayoutEffect(() => {
    formatter.current = announce;
  }, [announce]);

  useEffect(() => {
    // A sibling may have called setViewport in a mount-time layout effect since our first render.
    const current = readState()?.zoom.viewport;
    previous.current ??= current;
    if (viewport == null || viewport !== current || viewport === previous.current) {
      return undefined;
    }
    previous.current = viewport;
    const timer = setTimeout(() => setMessage({ viewport, text: formatter.current(viewport) }), 250);
    return () => clearTimeout(timer);
  }, [readState, viewport]);

  if (portal == null) {
    return null;
  }
  return createPortal(
    <span
      aria-live="polite"
      aria-atomic="true"
      style={{ position: 'absolute', width: 1, height: 1, overflow: 'hidden', clipPath: 'inset(50%)' }}
    >
      {/* Clear the old text while waiting, so a repeated message is a live update too. */}
      {message != null && message.viewport === viewport ? message.text : null}
    </span>,
    portal,
  );
}

/**
 * Announces zoom changes of a cartesian chart to screen readers, and nothing else. Add it as a child of
 * the chart, next to the gestures it uses, such as `ZoomWheel` or `ZoomKeyboard`. It is the `announce` prop
 * of {@link ZoomAndPan} on its own.
 *
 * It announces the viewport however it changes: with gestures, a `Brush`, `useZoom` or a chart with the
 * same `syncId`.
 *
 * @experimental
 * @public
 */
export function ZoomAnnouncements({ announce }: ZoomAnnouncementsProps) {
  const isPanorama = useIsPanorama();
  const isZoomSupported = useAppSelector(selectIsZoomSupported);
  // The panorama of a Brush shares the viewport of the chart around it, which makes its own announcements.
  if (isPanorama || !isZoomSupported) {
    return null;
  }
  return <LiveRegion announce={announce} />;
}
