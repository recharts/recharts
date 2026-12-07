import styles from '../guideTable.module.css';
import { LinkToApi } from '../../Shared/LinkToApi.tsx';
import { CodeEditorWithPreview } from '../../CodeEditorWithPreview.tsx';
import QuickStartExample from './QuickStartExample.tsx';
import quickStartExampleSource from './QuickStartExample.tsx?raw';
import ControlledSyncExample from './ControlledSyncExample.tsx';
import controlledSyncExampleSource from './ControlledSyncExample.tsx?raw';
import CustomControlsExample from './CustomControlsExample.tsx';
import customControlsExampleSource from './CustomControlsExample.tsx?raw';
import ConfiguredExample, { configuredExampleDefaultState } from './ConfiguredExample.tsx';
import configuredExampleSource from './ConfiguredExample.tsx?raw';
import configuredExampleLevers from './ConfiguredExampleLevers.tsx';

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
        Zoom & pan feature is <strong>experimental</strong>: names and behavior may change in any release, without a
        major version.
      </p>
      <p>
        Recharts can zoom and pan cartesian charts (<LinkToApi>LineChart</LinkToApi>, <LinkToApi>AreaChart</LinkToApi>,{' '}
        <LinkToApi>BarChart</LinkToApi>, <LinkToApi>ScatterChart</LinkToApi>, <LinkToApi>ComposedChart</LinkToApi>). It
        is off by default: add <LinkToApi>ZoomAndPan</LinkToApi> to a chart to turn on the gestures. Every gesture is
        configurable, and the zoom limits and the viewport are chart props.
      </p>
      <p>
        Polar charts, <LinkToApi>FunnelChart</LinkToApi>, <LinkToApi>Sankey</LinkToApi>,{' '}
        <LinkToApi>SunburstChart</LinkToApi> and <LinkToApi>Treemap</LinkToApi> cannot be zoomed yet. On those charts{' '}
        <code>&lt;ZoomAndPan /&gt;</code> does nothing, and the mouse wheel and touch gestures keep scrolling the page.
      </p>

      <h2>Quick start</h2>
      <p>
        Add <LinkToApi>ZoomAndPan</LinkToApi> to a chart and it responds to mouse, touch and keyboard. The gestures
        below are defaults: each one can be switched off or tuned with props. Try them on the chart:
      </p>
      <CodeEditorWithPreview
        Component={QuickStartExample}
        sourceCode={quickStartExampleSource}
        stackBlitzTitle="Recharts zoom and pan quick start"
      />

      <h2>Gestures</h2>
      <p>
        The table lists each input, what it does by default, and the props that control it. None of this behavior is
        fixed: every gesture can be changed or switched off.
      </p>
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
            <td>
              <code>Ctrl/Cmd</code> + wheel, or trackpad pinch, over the plot
            </td>
            <td>Zooms around the pointer.</td>
            <td>
              <code>wheel</code>, <code>zoomFactor</code>
            </td>
          </tr>
          <tr>
            <td>
              <code>Shift</code> + wheel over the plot
            </td>
            <td>
              Pans horizontally; with <code>Ctrl/Cmd</code> too, vertically.
            </td>
            <td>
              <code>wheel</code>, <code>wheelPanStep</code>
            </td>
          </tr>
          <tr>
            <td>Wheel or two-finger drag without those keys</td>
            <td>Scrolls the page. Can zoom or pan instead.</td>
            <td>
              <code>plainWheel</code>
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
            <td>As over the plot, but only for that axis.</td>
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
              <code>keyboard</code>, <code>zoomFactor</code>, <code>panStep</code>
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
              <code>touchDoubleTapDrag</code>, <code>onSelect</code>
            </td>
          </tr>
        </tbody>
      </table>

      <h2>Wheel and trackpad</h2>
      <p>
        A plain wheel over a chart scrolls the page. To zoom, hold <code>Ctrl</code> or <code>Cmd</code>, or pinch on a
        trackpad. Readers cannot see this, and Recharts renders no hint text, so consider adding your own, in your
        readers’ language.
      </p>
      <p>
        <code>plainWheel</code> changes what the wheel does without those keys:
      </p>
      <pre>{`// the default: the page scrolls
<ZoomAndPan plainWheel="page" />

// the wheel zooms without holding a key
<ZoomAndPan plainWheel="zoom" />

// trackpad style: pinch zooms, two-finger drag pans
<ZoomAndPan plainWheel="pan" />`}</pre>
      <p>
        Browsers report a two-finger drag on a trackpad the same way as a mouse wheel, so one setting covers both: with{' '}
        <code>&quot;pan&quot;</code> a mouse wheel pans too, and with <code>&quot;zoom&quot;</code> a two-finger drag
        zooms. Likewise, browsers generally report a pinch as a wheel with <code>Ctrl</code> held, so a pinch and{' '}
        <code>Ctrl</code> + wheel always do the same. Some systems use <code>Ctrl</code> + scroll to magnify the screen;{' '}
        <code>Cmd</code> works too.
      </p>
      <p>
        With <code>Ctrl</code> or <code>Cmd</code> held, and for a pinch, the page neither scrolls nor zooms while the
        pointer is over the plot or, with <code>axisInteractions</code>, an axis, also when the chart is at a zoom
        limit. Without those keys, the page scrolls where the viewport cannot change, for example when panning past an
        edge. A continuous scroll that reaches such a limit stays with the chart, so the page does not jump; scroll
        again after a short pause to move the page.
      </p>
      <p>
        The zoom is proportional to the size of the scroll. <code>zoomFactor</code> is the factor of one notch of a
        typical mouse wheel, and no single event zooms by more. A trackpad sends many small events which add up. Some
        systems also report a small delta for a slowly turned mouse wheel, which then zooms less.
      </p>

      <h2>Configuration</h2>
      <p>
        Gestures are configured on <code>&lt;ZoomAndPan /&gt;</code>. What the whole chart can do is configured on the
        chart:
      </p>
      <ul>
        <li>
          <code>zoomLimits</code>: how far the chart can zoom, as zoom factors. The default is{' '}
          <code>{`{ minZoom: 1, maxZoom: 25 }`}</code>; <code>25</code> shows a 25th of the data. A value you leave out
          keeps its default.
        </li>
        <li>
          <code>zoomAxis</code>: which dimensions of the viewport can change, <code>{`'x'`}</code>, <code>{`'y'`}</code>{' '}
          or <code>{`'xy'`}</code> (default). The limits apply only to these. The <code>axis</code> prop of{' '}
          <code>&lt;ZoomAndPan /&gt;</code> restricts its gestures further.
        </li>
      </ul>
      <p>
        Use the Controls panel in the example to change these props without editing the code. Switch gestures on and
        off, change the axis, and tune the zoom limits and speeds:
      </p>
      <CodeEditorWithPreview
        Component={ConfiguredExample}
        sourceCode={configuredExampleSource}
        defaultControlsState={configuredExampleDefaultState}
        levers={configuredExampleLevers}
        stackBlitzTitle="Recharts zoom and pan configuration"
        defaultTool="controls"
      />
      <p>
        The panel describes each gesture and tuning prop as you change it, and starts from the defaults so they are
        visible there. The few props it does not expose are <code>wheelPanStep</code>, the fraction of the visible
        window panned per pixel of wheel delta (default <code>0.0015</code>); <code>onSelect</code>, called with the
        selected viewport and its data-space details for pointer selections and when <code>touchDoubleTapDrag</code> is{' '}
        <code>{`'select'`}</code>; and <code>selectionClassName</code> and <code>selectionStyle</code>, which style the
        drag selection rectangle.
      </p>

      <p>
        The <code>zoomViewport</code>, <code>defaultZoomViewport</code> and <code>onZoomViewportChange</code> chart
        props control the viewport itself; they are covered in Controlled and uncontrolled below.
      </p>

      <h2>Controlled and uncontrolled</h2>
      <p>
        By default, the chart keeps its own viewport (uncontrolled). <code>defaultZoomViewport</code> sets where it
        starts, and <code>onZoomViewportChange</code> reports every change. To control it, pass{' '}
        <code>zoomViewport</code> and update it from <code>onZoomViewportChange</code>:
      </p>
      <pre>{`// uncontrolled, starting zoomed in
<LineChart defaultZoomViewport={{ x: { start: 0.2, end: 0.6 } }}>
  <ZoomAndPan />
</LineChart>

// controlled
<LineChart zoomViewport={viewport} onZoomViewportChange={setViewport}>
  <ZoomAndPan />
</LineChart>`}</pre>
      <p>
        <code>onZoomViewportChange</code> receives a second argument with data-space details for the reported viewport.{' '}
        <code>onSelect</code> receives the same kind of details for its proposed selection. The details have
        <code> xAxes</code> and <code> yAxes</code> arrays, with one entry per configured axis: each entry has its{' '}
        <code>axisId</code>, visible <code>domain</code>, and an optional inclusive <code>indexRange</code> into the
        chart-level <code>data</code>. Continuous axes report their two visible boundaries; categorical axes include
        every category band intersecting the plot, including partially visible bands. An index range is omitted when
        there is no matching chart-level data key, the axis uses data supplied on a graphical item, or the visible rows
        do not form one contiguous range. These callbacks can run frequently during panning and zooming, so debounce
        expensive work derived from them.
      </p>
      <p>Two charts that share one controlled viewport stay in sync. Zoom or pan either chart:</p>
      <CodeEditorWithPreview
        Component={ControlledSyncExample}
        sourceCode={controlledSyncExampleSource}
        stackBlitzTitle="Recharts synced zoom across two charts"
      />

      <h2>Your own controls</h2>
      <p>
        Inside a chart, <code>useZoom()</code> returns the viewport and functions to change it:{' '}
        <code>{`{ viewport, isZoomed, setViewport, zoomIn, zoomOut, pan, reset }`}</code>. <code>setViewport</code>{' '}
        changes only the axes you pass. <code>zoomIn</code> and <code>zoomOut</code> multiply the zoom by{' '}
        <code>1.15</code> unless you pass another factor. The hook works without <code>&lt;ZoomAndPan /&gt;</code>, and
        obeys the chart&apos;s zoom props. Here the buttons are the only way to zoom:
      </p>
      <CodeEditorWithPreview
        Component={CustomControlsExample}
        sourceCode={customControlsExampleSource}
        stackBlitzTitle="Recharts custom zoom controls"
      />
      <p>
        For controls outside the chart, keep the viewport in your own state and pass it to the chart as{' '}
        <code>zoomViewport</code>, as in the synced charts above.
      </p>

      <h2>The viewport</h2>
      <p>
        The zoom is described by a <strong>viewport</strong>: the visible window of each axis, as fractions of the axis
        from <code>0</code> to <code>1</code>.
      </p>
      <pre>{`type AxisViewport = { start: number; end: number };
type ZoomViewport = { x?: AxisViewport; y?: AxisViewport };

// not zoomed
{ x: { start: 0, end: 1 }, y: { start: 0, end: 1 } }

// the last third of the x axis; y is not zoomed
{ x: { start: 0.66, end: 1 } }`}</pre>
      <p>
        <code>zoomLimits</code> are not fractions but zoom factors: with <code>maxZoom: 4</code> the narrowest window is{' '}
        <code>1 / 4</code> of an axis, so <code>end - start</code> is at least <code>0.25</code>.
      </p>
      <p>
        Fractions, rather than pixels or data values, stay correct when the chart resizes, and work the same for
        numerical, time and categorical axes. A fraction can show two and a half categories, and pan smoothly between
        them.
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
