import styles from '../guideTable.module.css';
import { LinkToApi } from '../../Shared/LinkToApi.tsx';
import { CodeEditorWithPreview } from '../../CodeEditorWithPreview.tsx';
import QuickStartExample from './QuickStartExample.tsx';
import quickStartExampleSource from './QuickStartExample.tsx?raw';
import SyncedChartsExample from './SyncedChartsExample.tsx';
import BrushOverviewExample from './BrushOverviewExample.tsx';
import brushOverviewExampleSource from './BrushOverviewExample.tsx?raw';
import syncedChartsExampleSource from './SyncedChartsExample.tsx?raw';
import ViewportStateExample from './ViewportStateExample.tsx';
import viewportStateExampleSource from './ViewportStateExample.tsx?raw';
import CustomControlsExample from './CustomControlsExample.tsx';
import customControlsExampleSource from './CustomControlsExample.tsx?raw';
import ConfiguredExample, { configuredExampleDefaultState } from './ConfiguredExample.tsx';
import configuredExampleSource from './ConfiguredExample.tsx?raw';
import configuredExampleLevers, { migrateConfiguredExampleState } from './ConfiguredExampleLevers.tsx';
import SingleGesturesExample from './SingleGesturesExample.tsx';
import singleGesturesExampleSource from './SingleGesturesExample.tsx?raw';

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
        configurable, and the <code>useZoom()</code> hook reads and changes the viewport.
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

      <h2>Screen reader announcements</h2>
      <p>
        Pass <code>announce</code> to <code>ZoomAndPan</code> to describe the visible window after zooming, panning or
        resetting. Focus the chart above and try <code>+</code>, <code>Shift</code> + right arrow and <code>0</code>.
        The formatter receives both axes as fractions of their full domains, like <code>useZoom().viewport</code>.
        Return a message in your users’ language. A polite live region announces it once the viewport stops changing, so
        holding down a key produces a single update. Omit <code>announce</code> to leave it off. Without{' '}
        <code>ZoomAndPan</code>, render <code>&lt;ZoomAnnouncements announce={'{…}'} /&gt;</code> next to your gestures.
      </p>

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
              <code>wheel</code>
            </td>
          </tr>
          <tr>
            <td>Drag the plot</td>
            <td>Pans.</td>
            <td>
              <code>pointer</code>
            </td>
          </tr>
          <tr>
            <td>Shift + drag the plot or an axis</td>
            <td>Draws a rectangle and zooms into it. Over an axis, selects a range of only that axis.</td>
            <td>
              <code>pointer</code>, <code>onSelect</code>, <code>selectionClassName</code>, <code>selectionStyle</code>
            </td>
          </tr>
          <tr>
            <td>Wheel or drag over an axis</td>
            <td>As over the plot, but only for that axis.</td>
            <td>
              <code>regions</code>
            </td>
          </tr>
          <tr>
            <td>
              Wheel over a <code>Brush</code>
            </td>
            <td>
              Off by default. With <code>{`'brush'`}</code> in <code>regions</code>, as over the axis of the Brush.
            </td>
            <td>
              <code>regions</code>
            </td>
          </tr>
          <tr>
            <td>Double-click, double-tap</td>
            <td>
              Resets the view. Over an axis, or a Brush with <code>{`'brush'`}</code> in <code>regions</code>, resets
              only that axis.
            </td>
            <td>
              <code>pointer</code>, <code>touch</code>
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
              <code>keyboard</code>, <code>zoomFactor</code>, <code>keyboardPanStep</code>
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
            <td>Stays with the tooltip and page scrolling; a touch binding can make it pan.</td>
            <td>
              <code>touch</code>
            </td>
          </tr>
          <tr>
            <td>Double-tap, then drag</td>
            <td>Drag up and down to zoom; a touch binding can select a region instead.</td>
            <td>
              <code>touch</code>, <code>onSelect</code>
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
      <p>Add an unmodified binding to change what the wheel does without those keys:</p>
      <pre>{`import { ZoomAndPan, defaultZoomWheelBindings } from 'recharts';

// the default: an unmodified wheel scrolls the page
<ZoomAndPan />

// add unmodified wheel zoom without losing Ctrl/Cmd zoom
<ZoomAndPan wheel={{ ...defaultZoomWheelBindings, zoom: [...defaultZoomWheelBindings.zoom, {}] }} />

// trackpad style: pinch zooms, two-finger drag pans
<ZoomAndPan wheel={{ ...defaultZoomWheelBindings, pan: [...defaultZoomWheelBindings.pan, {}] }} />`}</pre>
      <p>
        Browsers report a two-finger drag on a trackpad the same way as a mouse wheel, so one binding covers both: if it
        pans, a mouse wheel pans too; if it zooms, a two-finger drag zooms. Likewise, browsers generally report a pinch
        as a wheel with <code>Ctrl</code> held, so a pinch and <code>Ctrl</code> + wheel always do the same. Some
        systems use <code>Ctrl</code> + scroll to magnify the screen; <code>Cmd</code> works too.
      </p>
      <p>
        With a matching <code>Ctrl</code> or <code>Cmd</code> binding, including the default trackpad pinch binding, the
        page neither scrolls nor zooms while the pointer is over one of the <code>regions</code>, by default the plot
        and the axes, also when the chart is at a zoom limit. Without those keys, the page scrolls where the viewport
        cannot change, for example when panning past an edge. A continuous scroll that reaches such a limit stays with
        the chart, so the page does not jump; scroll again after a short pause to move the page.
      </p>
      <p>
        The zoom is proportional to the size of the scroll. <code>zoomFactor</code> is the factor of one notch of a
        typical mouse wheel, and no single event zooms by more. A trackpad sends many small events which add up. Some
        systems also report a small delta for a slowly turned mouse wheel, which then zooms less.
      </p>

      <h2>Remapping inputs</h2>
      <p>
        The <code>wheel</code>, <code>keyboard</code>, <code>pointer</code> and <code>touch</code> props accept binding
        objects as well as booleans. <code>true</code> uses the default bindings. An object replaces them all: it lists
        the bindings of every action or touch input, and an empty list disables that one. TypeScript reports an action
        you leave out. The defaults are exported, so spread them to change some actions and keep the rest:
      </p>
      <pre>{`import {
  ZoomAndPan,
  defaultZoomWheelBindings,
  defaultZoomKeyboardBindings,
  defaultZoomPointerBindings,
  defaultZoomTouchBindings,
} from 'recharts';

<ZoomAndPan
  wheel={{
    ...defaultZoomWheelBindings,
    zoom: [
      ...defaultZoomWheelBindings.zoom,
      { reverse: true }, // opt in to plain-wheel zoom in the opposite direction
    ],
  }}
  keyboard={{
    ...defaultZoomKeyboardBindings,
    zoomIn: [
      ...defaultZoomKeyboardBindings.zoomIn,
      { key: 'z', modifiers: ['Alt'], ariaKey: 'z' },
    ],
  }}
  pointer={{
    ...defaultZoomPointerBindings,
    pan: [
      ...defaultZoomPointerBindings.pan,
      { kind: 'drag', pointerType: 'pen', modifiers: ['Alt'] },
    ],
  }}
  touch={{
    ...defaultZoomTouchBindings,
    zoom: [{ kind: 'twoFingers' }],
    pan: [], // pinch without panning
    select: [{ kind: 'doubleTapDrag' }],
    zoomIn: [{ kind: 'doubleTap' }],
    reset: [],
  }}
/>`}</pre>
      <p>
        Modifiers are <code>Shift</code>, <code>Control</code>, <code>Alt</code>, <code>Meta</code> and{' '}
        <code>AltGraph</code>. They match exactly, in any order: leaving them out means no modifiers. When an event
        reports AltGraph, the Control and Alt flags some browsers generate for it are treated as part of AltGraph. Touch
        events do not reliably expose AltGraph separately, so other modifiers are more portable for touch bindings. When
        an input matches the bindings of two actions, including one you spread from the defaults, it does nothing and
        warns in development; to move an input to another action, also remove it from the action that had it. Avoid
        mounting multiple instances with overlapping gestures, since conflicts between instances are not arbitrated.
      </p>
      <p>
        Wheel bindings have <code>zoom</code> and <code>pan</code> lists. Both accept <code>reverse</code> to reverse
        the direction. By default, a negative browser wheel delta zooms in; reversing a Ctrl + wheel binding also
        reverses trackpad pinch, because browsers report them as the same input. A pan binding with{' '}
        <code>{`axis: 'xy'`}</code> pans x by the horizontal delta and y by the vertical one, as a trackpad reports
        them. With <code>{`'x'`}</code> or <code>{`'y'`}</code> and modifiers, it pans that dimension by the larger
        delta, whichever its direction, so a one-dimensional mouse wheel can pan either dimension: by default Shift +
        wheel pans x and Ctrl or Cmd + Shift + wheel pans y. Without modifiers, it pans only by the matching delta, so a
        scroll in the other direction still scrolls the page.
      </p>
      <p>
        Keyboard actions are <code>zoomIn</code>, <code>zoomOut</code>, <code>reset</code>, <code>panLeft</code>,{' '}
        <code>panRight</code>, <code>panUp</code> and <code>panDown</code>. Bindings match <code>event.key</code>,
        including case. The chart advertises effective bindings with <code>aria-keyshortcuts</code>. For printable keys
        with Shift, Alt or AltGraph, provide the physical non-modifier key as <code>ariaKey</code> when you know it; for
        example, on a US layout <code>{`{ key: '+', modifiers: ['Shift'], ariaKey: '=' }`}</code> advertises{' '}
        <code>Shift+=</code>. If it is unknown, omit <code>ariaKey</code> or set it to <code>null</code> and the
        shortcut will not be advertised rather than guessed. A plain-arrow binding takes precedence over tooltip
        keyboard navigation. Avoid browser or assistive-technology shortcuts, and provide accessible controls for zoom
        and pan.
      </p>
      <p>
        Pointer actions <code>pan</code> and <code>select</code> accept primary-button <code>drag</code> bindings;{' '}
        <code>zoomIn</code>, <code>zoomOut</code> and <code>reset</code> accept <code>click</code> and native{' '}
        <code>dblclick</code> bindings. Each can be restricted to <code>mouse</code> or <code>pen</code>. Pointer zoom
        actions ignore a click if the pointer moved more than 4 CSS pixels from its press, even when no drag binding
        matches. Browsers send two clicks before a double-click, so matching both runs the click action twice before the
        double-click action. Some browsers do not report the pointer type on a double-click; a type-specific binding
        only runs when the preceding pointer event identifies it reliably.
      </p>
      <pre>{`// Select with a plain drag instead of panning.
<ZoomAndPan pointer={{ ...defaultZoomPointerBindings, pan: [], select: [{ kind: 'drag' }] }} />`}</pre>
      <p>
        Touch actions <code>zoom</code> and <code>pan</code> accept <code>twoFingers</code> and{' '}
        <code>doubleTapDrag</code> bindings, and <code>pan</code> also accepts <code>oneFingerDrag</code>.{' '}
        <code>select</code> accepts <code>doubleTapDrag</code>; <code>zoomIn</code>, <code>zoomOut</code> and{' '}
        <code>reset</code> accept <code>doubleTap</code>. Two fingers can zoom and pan at the same time, and binding
        either claims the whole touch gesture from page scrolling. Limit a <code>oneFingerDrag</code> to some of the{' '}
        <code>{`'plot'`}</code>, <code>{`'xAxis'`}</code> and <code>{`'yAxis'`}</code> with its <code>regions</code>.
        Tooltip input is configured separately.
      </p>
      <pre>{`// Pan with one finger and select with double-tap-drag.
<ZoomAndPan touch={{
  ...defaultZoomTouchBindings,
  zoom: [{ kind: 'twoFingers' }],
  pan: [{ kind: 'twoFingers' }, { kind: 'oneFingerDrag' }],
  select: [{ kind: 'doubleTapDrag' }],
}} />`}</pre>

      <h2>Configuration</h2>
      <p>
        Gestures are configured on <code>&lt;ZoomAndPan /&gt;</code>. Every binding has an optional <code>axis</code>,{' '}
        <code>{`'x'`}</code>, <code>{`'y'`}</code> or <code>{`'xy'`}</code> (default): the dimensions of the viewport it
        changes. Over an axis band a binding changes only that axis, and does nothing when its <code>axis</code> leaves
        it out. The keyboard pan actions name their dimension, so they take no <code>axis</code>.
      </p>
      <p>
        The <code>regions</code> say where wheel, pointer and touch gestures may start: over the <code>{`'plot'`}</code>
        , the <code>{`'xAxis'`}</code> or the <code>{`'yAxis'`}</code>, by default all three, or over a{' '}
        <code>{`'brush'`}</code>. Elsewhere the input is left to the page. The keyboard has no region. To use different
        inputs in different regions, render a component for each:
      </p>
      <pre>{`import { defaultZoomWheelBindings, ZoomWheel } from 'recharts';

// Over the y axis the wheel zooms with or without Ctrl or Cmd. Over the plot it needs one of them, as usual.
<ZoomWheel
  regions={['yAxis']}
  bindings={{ ...defaultZoomWheelBindings, zoom: [{}, ...defaultZoomWheelBindings.zoom] }}
/>
<ZoomWheel regions={['plot']} />`}</pre>
      <p>
        To zoom and pan only one dimension, spread one of the exported presets. Each has the bindings of every gesture:{' '}
        <code>zoomBindingsXY</code> is the defaults, and <code>zoomBindingsX</code> and <code>zoomBindingsY</code> are
        the same bindings restricted to one dimension, without the pan bindings of the other. They are plain objects, so
        spread a gesture of a preset to change some of its bindings:
      </p>
      <pre>{`import { ZoomAndPan, zoomBindingsX } from 'recharts';

<ZoomAndPan {...zoomBindingsX} />

// x only, and also pan with a plain horizontal scroll
<ZoomAndPan
  {...zoomBindingsX}
  wheel={{
    ...zoomBindingsX.wheel,
    pan: [...zoomBindingsX.wheel.pan, { axis: 'x' }],
  }}
/>`}</pre>
      <p>
        <code>maxZoom</code> sets how far the gestures can zoom in, as a zoom factor. The default is <code>25</code>,
        which shows a 25th of the data. A viewport already zoomed in further is not pulled back.
      </p>
      <p>
        Use the Controls panel in the example to change these props without editing the code. Switch gestures on and
        off, pick a preset, and tune the zoom limit and speeds:
      </p>
      <CodeEditorWithPreview
        Component={ConfiguredExample}
        sourceCode={configuredExampleSource}
        defaultControlsState={configuredExampleDefaultState}
        levers={configuredExampleLevers}
        migrateControlsState={migrateConfiguredExampleState}
        stackBlitzTitle="Recharts zoom and pan configuration"
        defaultTool="controls"
      />
      <p>
        The panel starts from the defaults. Use the binding objects shown above to configure individual inputs. The
        panel does not expose <code>wheelPanStep</code>, the fraction of the visible window panned per pixel of wheel
        delta (default <code>0.0015</code>); <code>onSelect</code>, called with the selected viewport instead of zooming
        into it when a pointer drag or touch double-tap-drag binding selects; or <code>selectionClassName</code> and{' '}
        <code>selectionStyle</code>, which style the drag selection rectangle.
      </p>

      <p>
        The chart keeps its own viewport. To start zoomed in, react to changes, or keep the viewport in your own state,
        use the <code>useZoom()</code> hook described below.
      </p>

      <h2>Only the gestures you use</h2>
      <p>
        <LinkToApi>ZoomAndPan</LinkToApi> bundles the code of every gesture, also of those you switch off with props. To
        keep your bundle smaller, render only the gestures you need: <code>&lt;ZoomWheel /&gt;</code>,{' '}
        <code>&lt;ZoomPointer /&gt;</code>, <code>&lt;ZoomKeyboard /&gt;</code> and <code>&lt;ZoomTouch /&gt;</code>.
        Each is one gesture of <code>ZoomAndPan</code> on its own, with the same defaults. It takes the binding object
        of its gesture as <code>bindings</code>, so the presets still apply:{' '}
        <code>{`<ZoomWheel bindings={zoomBindingsX.wheel} />`}</code>. Touch is the largest gesture, so a chart for
        desktop only saves the most by leaving it out.
      </p>
      <p>
        <code>ZoomAndPan</code> is only a shortcut: it renders these four components, and{' '}
        <code>&lt;ZoomAnnouncements /&gt;</code> when you pass <code>announce</code>. A chart works the same whether you
        use <code>ZoomAndPan</code> or the components it renders.
      </p>
      <CodeEditorWithPreview
        Component={SingleGesturesExample}
        sourceCode={singleGesturesExampleSource}
        stackBlitzTitle="Recharts zoom with only wheel and mouse gestures"
      />

      <h2>Synced charts</h2>
      <p>
        Charts with the same <code>syncId</code> share their viewport: each chart shows the viewport it receives as
        sent. Zoom or pan either chart:
      </p>
      <CodeEditorWithPreview
        Component={SyncedChartsExample}
        sourceCode={syncedChartsExampleSource}
        stackBlitzTitle="Recharts synced zoom across two charts"
      />

      <h2>Brush as an overview</h2>
      <p>
        A <LinkToApi>Brush</LinkToApi> is an overview of the zoom viewport, with or without <code>ZoomAndPan</code>. Its
        panorama always shows all the data, and its window shows the part the chart zooms into. The window follows the
        viewport however it changes: gestures, <code>useZoom()</code> and synced charts. Drag the window to pan, or drag
        its edges or move them with the arrow keys to zoom. It moves smoothly between data points.
      </p>
      <p>
        The Brush edits the viewport of the category axis: <code>x</code> in a horizontal chart, and <code>y</code> in a{' '}
        <code>layout=&quot;vertical&quot;</code> one. <code>startIndex</code> and <code>endIndex</code> set the viewport
        to those data points. <code>onChange</code> and <code>onDragEnd</code> report the first and the last visible
        data index, and <code>onChange</code> also fires when a gesture or <code>useZoom()</code> moves it. Passing
        those indexes back as <code>startIndex</code> and <code>endIndex</code> does not snap the viewport to the data
        points. <code>gap</code> sets how far an arrow key moves an edge. Read the exact viewport with{' '}
        <code>useZoom()</code>.
      </p>
      <p>
        Two things depend on the zoom gestures. With <code>ZoomAndPan</code>, or any single gesture such as{' '}
        <code>ZoomWheel</code>, the value axis keeps the domain of all the data, and the Brush zooms in up to the
        largest <code>maxZoom</code> of the gestures. With only a Brush, the value axis fits the visible data, and the
        Brush zooms in up to one data point.
      </p>
      <p>
        By default the wheel over a Brush is left to the page, also when the Brush is placed over the plot. Add{' '}
        <code>{`'brush'`}</code> to the <code>regions</code> of <code>ZoomAndPan</code>, as in this example, to zoom and
        pan there too, with the same keys as over the plot. The wheel then changes only the axis of the Brush, around
        the position under the pointer, or around the nearest edge of the window when the pointer is outside it. A
        double-click or double-tap resets that axis. Dragging always moves the Brush itself, and a touch pinch over it
        is not supported. The Brush follows the axis that the zoom gestures name. When they name different axes, it
        follows the default axis, in either JSX order.
      </p>
      <CodeEditorWithPreview
        Component={BrushOverviewExample}
        sourceCode={brushOverviewExampleSource}
        stackBlitzTitle="Recharts Brush as a zoom overview"
      />

      <h2>Your own controls</h2>
      <p>
        Inside a chart, <code>useZoom()</code> returns the viewport and functions to change it:{' '}
        <code>{`{ viewport, isZoomed, setViewport, zoomIn, zoomOut, pan, reset }`}</code>. <code>setViewport</code>{' '}
        changes only the axes you pass. <code>zoomIn</code> and <code>zoomOut</code> multiply the zoom by{' '}
        <code>1.15</code> unless you pass another factor; they, and <code>reset</code>, take an optional axis such as{' '}
        <code>{`'x'`}</code> to change only that dimension. The hook works without <code>&lt;ZoomAndPan /&gt;</code>.
        Its <code>maxZoom</code> option (default <code>25</code>) caps how far it zooms in, as in{' '}
        <code>{`useZoom({ maxZoom: 100 })`}</code>. Here the buttons are the only way to zoom:
      </p>
      <CodeEditorWithPreview
        Component={CustomControlsExample}
        sourceCode={customControlsExampleSource}
        stackBlitzTitle="Recharts custom zoom controls"
      />
      <p>
        To start zoomed in, call <code>setViewport</code> once in a <code>useLayoutEffect</code> when the component
        mounts; the first paint is already zoomed. To react to changes, read <code>viewport</code> in an effect: the
        object changes only when the viewport does.
      </p>
      <pre>{`function StartZoomedIn() {
  const { setViewport } = useZoom();
  useLayoutEffect(() => {
    setViewport({ x: { start: 0.2, end: 0.6 } });
  }, []);
  return null;
}`}</pre>

      <h2>The visible rows</h2>
      <p>
        <code>useVisibleDataRange()</code> returns which rows of the chart <code>data</code> are visible, as{' '}
        <code>{`{ startIndex, endIndex }`}</code>, both included. Use it to load more detail for the visible range. It
        works with gestures, <code>&lt;Brush /&gt;</code> and <code>useZoom()</code>, and on both band and point axes.
        The component renders again only when the indexes change, not with every step of a pan:
      </p>
      <pre>{`function LoadVisibleRows({ onRangeChange }) {
  const range = useVisibleDataRange();
  useEffect(() => {
    if (range != null) {
      onRangeChange(range.startIndex, range.endIndex);
    }
  }, [range, onRangeChange]);
  return null;
}`}</pre>
      <p>
        The indexes point to the <code>data</code> of the chart. The hook returns <code>undefined</code> when the chart
        has none, for example when each <code>&lt;Line data /&gt;</code> brings its own. If the data is not sorted along
        the axis, some rows between the two indexes can be off-screen.
      </p>

      <h2>The viewport in your own state</h2>
      <p>
        For controls outside the chart, or to keep the zoom in the URL or across remounts, connect the viewport with
        your own state. A small component inside the chart applies your state when it changes and reports changes made
        in the chart. This example keeps the x range in the <code>zoom</code> query parameter of the page address: zoom
        or pan, then reload the page or share the link to get the same range.
      </p>
      <CodeEditorWithPreview
        Component={ViewportStateExample}
        sourceCode={viewportStateExampleSource}
        stackBlitzTitle="Recharts zoom viewport in the URL"
      />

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
        <code>maxZoom</code> is not a fraction but a zoom factor: with <code>maxZoom={'{4}'}</code> the narrowest window
        is <code>1 / 4</code> of an axis, so <code>end - start</code> is at least <code>0.25</code>.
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
      <h3>Dots at the edge</h3>
      <p>
        The dots of a <LinkToApi>Line</LinkToApi> or an <LinkToApi>Area</LinkToApi> are clipped like the line itself, so
        a dot on a data point at the edge of the plot area is cut in half. Set <code>clipDot</code> to{' '}
        <code>false</code> to draw such dots whole. They then reach past the plot area by half a dot, along the zoomed
        axes only. The active dot has its own <code>clipDot</code> option.
      </p>
      <pre>{`<Line
  dataKey="uv"
  dot={{ clipDot: false }}
  activeDot={{ clipDot: false }}
/>`}</pre>
      <p>
        Set it in the object form of <code>dot</code> and <code>activeDot</code>. The same option applies when an axis
        has <code>allowDataOverflow</code>.
      </p>
    </article>
  );
}
