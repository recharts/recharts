import styles from '../guideTable.module.css';
import { LinkToApi } from '../../Shared/LinkToApi.tsx';
import { CodeEditorWithPreview } from '../../CodeEditorWithPreview.tsx';
import QuickStartExample from './QuickStartExample.tsx';
import quickStartExampleSource from './QuickStartExample.tsx?raw';
import ControlledSyncExample from './ControlledSyncExample.tsx';
import controlledSyncExampleSource from './ControlledSyncExample.tsx?raw';
import CustomControlsExample from './CustomControlsExample.tsx';
import customControlsExampleSource from './CustomControlsExample.tsx?raw';

/**
 * Guide for the experimental cartesian zoom and pan.
 *
 * Not linked from the navigation yet: it is reachable by URL only, while the API is experimental.
 */
export function ZoomAndPanGuide() {
  return (
    <article>
      <h1>Zoom &amp; Pan</h1>
      <p>
        <strong>Experimental.</strong> Everything on this page is marked <code>@experimental</code>: names and behavior
        may change in any release, without a major version.
      </p>
      <p>
        Recharts can zoom and pan cartesian charts (<LinkToApi>LineChart</LinkToApi>, <LinkToApi>AreaChart</LinkToApi>,{' '}
        <LinkToApi>BarChart</LinkToApi>, <LinkToApi>ScatterChart</LinkToApi>, <LinkToApi>ComposedChart</LinkToApi>). It
        is off by default: add <LinkToApi>ZoomAndPan</LinkToApi> to a chart to turn it on.
      </p>

      <h2>Quick start</h2>
      <p>
        Wheel over the chart to zoom around the pointer, drag to pan, Shift + drag to zoom into a region, and
        double-click to reset.
      </p>
      <CodeEditorWithPreview
        Component={QuickStartExample}
        sourceCode={quickStartExampleSource}
        stackBlitzTitle="Recharts zoom and pan quick start"
      />

      <h2>The viewport</h2>
      <p>
        The zoom is described by a <strong>viewport</strong>: the visible window of each axis, as fractions of the axis
        from <code>0</code> to <code>1</code>.
      </p>
      <pre>{`type AxisWindow = { start: number; end: number };
type ZoomViewport = { x?: AxisWindow; y?: AxisWindow };

// not zoomed
{ x: { start: 0, end: 1 }, y: { start: 0, end: 1 } }

// the last third of the x axis; y is not zoomed
{ x: { start: 0.66, end: 1 } }`}</pre>
      <p>
        Fractions, rather than pixels or data values, stay correct when the chart resizes, and work the same for
        numerical, time and categorical axes. A fraction can show two and a half categories, and pan smoothly between
        them.
      </p>

      <h2>Gestures</h2>
      <table className={styles.table}>
        <thead>
          <tr>
            <th>Input</th>
            <th>What it does</th>
            <th>Prop</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Wheel or trackpad over the plot</td>
            <td>
              Zooms around the pointer. <code>Shift</code> pans horizontally, <code>Ctrl/Cmd + Shift</code> vertically.
            </td>
            <td>
              <code>wheel</code>, <code>wheelStep</code>, <code>wheelPanStep</code>
            </td>
          </tr>
          <tr>
            <td>Drag the plot</td>
            <td>Pans.</td>
            <td>
              <code>pan</code>
            </td>
          </tr>
          <tr>
            <td>Shift + drag the plot</td>
            <td>
              Draws a rectangle and zooms into it. With <code>pan</code> off, a plain drag does this.
            </td>
            <td>
              <code>dragToZoom</code>, <code>selectionClassName</code>, <code>selectionStyle</code>
            </td>
          </tr>
          <tr>
            <td>Wheel or drag over an axis</td>
            <td>Zooms or pans only that axis.</td>
            <td>
              <code>axisInteractions</code>
            </td>
          </tr>
          <tr>
            <td>Double-click, double-tap</td>
            <td>Resets the view.</td>
            <td>
              <code>doubleClickReset</code>
            </td>
          </tr>
          <tr>
            <td>Keyboard, while the chart has focus</td>
            <td>
              <code>+</code> / <code>-</code> zoom, <code>Shift</code> + arrow keys pan, <code>0</code> resets. Plain
              arrow keys move the tooltip when the accessibility layer is enabled. Keyboard zoom adds the chart to the
              tab order even when that layer is off. Set the chart’s <code>tabIndex</code> to override this.
            </td>
            <td>
              <code>keyboard</code>, <code>panStep</code>
            </td>
          </tr>
          <tr>
            <td>Two fingers</td>
            <td>Pinch to zoom, drag to pan. Over an axis, only that axis.</td>
            <td>
              <code>touch</code>, <code>pinchThreshold</code>
            </td>
          </tr>
          <tr>
            <td>One finger on the plot</td>
            <td>
              Stays with the tooltip and page scrolling, or pans with <code>touchDrag=&quot;pan&quot;</code>.
            </td>
            <td>
              <code>touchDrag</code>
            </td>
          </tr>
          <tr>
            <td>Double-tap, then drag</td>
            <td>
              Drag up and down to zoom, or select a region with <code>touchDoubleTapDrag=&quot;select&quot;</code>.
            </td>
            <td>
              <code>touchDoubleTapDrag</code>, <code>onTouchSelect</code>
            </td>
          </tr>
        </tbody>
      </table>
      <p>
        Every gesture is on by default; switch one off with its prop, for example{' '}
        <code>&lt;ZoomAndPan wheel=&#123;false&#125; /&gt;</code>. <code>axis</code> limits all gestures to one
        dimension, and <code>minZoom</code> / <code>maxZoom</code> limit how far they zoom:
      </p>
      <pre>{`<ZoomAndPan axis="x" minZoom={1} maxZoom={20} touch={false} />`}</pre>

      <h2>Controlled and uncontrolled</h2>
      <p>
        Without props, the chart keeps its own viewport. <code>initialZoom</code> sets where it starts, and{' '}
        <code>onZoomChange</code> reports every change. To control it, pass <code>viewport</code> and update it from{' '}
        <code>onZoomChange</code>:
      </p>
      <pre>{`// uncontrolled, starting zoomed in
<ZoomAndPan initialZoom={{ x: { start: 0.2, end: 0.6 } }} />

// controlled
<ZoomAndPan viewport={viewport} onZoomChange={setViewport} />`}</pre>
      <p>Two charts that share one controlled viewport stay in sync. Zoom or pan either chart:</p>
      <CodeEditorWithPreview
        Component={ControlledSyncExample}
        sourceCode={controlledSyncExampleSource}
        stackBlitzTitle="Recharts synced zoom across two charts"
      />

      <h2>Your own controls</h2>
      <p>
        Inside a chart, <code>useZoom()</code> returns the viewport and functions to change it:{' '}
        <code>{`{ viewport, isZoomed, setViewport, zoomIn, zoomOut, pan, reset }`}</code>. <code>useZoomState()</code>{' '}
        returns the same viewport as a <code>useState</code>-like pair. Both work without{' '}
        <code>&lt;ZoomAndPan /&gt;</code>. Here the buttons are the only way to zoom:
      </p>
      <CodeEditorWithPreview
        Component={CustomControlsExample}
        sourceCode={customControlsExampleSource}
        stackBlitzTitle="Recharts custom zoom controls"
      />
      <p>
        For controls outside the chart, keep the viewport in your own state and pass it to a controlled{' '}
        <code>&lt;ZoomAndPan /&gt;</code>, as in the synced charts above.
      </p>

      <h2>How it renders</h2>
      <p>
        Each axis maps data to pixels with a scale, from its <strong>domain</strong> to its <strong>range</strong>.
        Zooming stretches the range so that the visible window fills the plot area, and leaves the domain alone. Lines,
        bars, grid, ticks and reference elements all use the same scales, so they all follow the zoom, and the plot clip
        path hides what falls outside. The tooltip uses the same scales too, so it stays on the right data point.
      </p>
      <p>
        This is different from the <LinkToApi>Brush</LinkToApi>, which filters the data to an index range. The Brush
        moves by whole data points; zoom moves smoothly, also between categories.
      </p>
    </article>
  );
}
