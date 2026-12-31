import { LinkToApi } from '../../Shared/LinkToApi.tsx';
import { RechartsLink } from '../../Shared/RechartsLink.tsx';
import styles from '../guideTable.module.css';

export function DataAttributes() {
  return (
    <article>
      <h1>Data attributes</h1>
      <p>
        Recharts reads two <code>data-recharts-*</code> attributes as behavior hooks that you may add to your own
        elements.
      </p>
      <p>
        Data attributes are not a styling API. Use props, themes, <code>className</code> and <code>style</code> to
        control how a chart looks. They are not an accessibility API either: use the accessibility layer and semantic
        elements in your own controls where appropriate.
      </p>

      <h2>Public behavior hooks</h2>
      <p>
        These two attributes are supported inputs. Recharts reads them when they are present on the event target or one
        of its ancestors. Add them to your own custom elements when you want the documented behavior. Recharts also uses
        both attributes internally, but their important quality is the behavior they request, not their presence as a
        DOM selector.
      </p>
      <table className={styles.table}>
        <thead>
          <tr>
            <th>Attribute</th>
            <th>Status</th>
            <th>What it does</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>
              <code>data-recharts-plot-overlay</code>
            </td>
            <td>public behavior hook</td>
            <td>
              Marks an element drawn over the plot area. Mouse and touch movement over it does not point at the data
              underneath, and clears a hover tooltip and its cursor. A click there does not activate a click-triggered
              tooltip. A tooltip that is already open from a click, or forced with <code>active</code>, stays visible.
              Chart-level event props such as <code>onMouseMove</code> and <code>onClick</code> still fire. An element
              that is part of a data item, such as one inside a custom shape, still belongs to that item: the
              item&apos;s own hover and click handlers run and can show its tooltip.
            </td>
          </tr>
          <tr>
            <td>
              <code>data-recharts-zoom-interaction-island</code>
            </td>
            <td>public behavior hook</td>
            <td>
              Marks interactive content that <code>ZoomAndPan</code> should leave alone. Mouse, wheel, touch,
              double-click and keyboard zoom gestures do not start from inside the element. This applies while zoom and
              pan is experimental, so its details may change together with that feature.
            </td>
          </tr>
        </tbody>
      </table>

      <h3>Marking a plot overlay</h3>
      <p>
        A chart can contain custom elements, and some of them may visually or interactively cover the plot. Add{' '}
        <code>data-recharts-plot-overlay</code> to such an element when the pointer is interacting with the overlay
        rather than with the data behind it:
      </p>
      <pre>{`function PlotCallout() {
  return (
    <g data-recharts-plot-overlay>
      <rect width={120} height={40} rx={4} />
      <text x={8} y={24}>Drag me</text>
    </g>
  );
}`}</pre>
      <p>
        Recharts already uses this attribute on the <LinkToApi>Brush</LinkToApi> and on non-mirrored axis tick labels.
        Use it for controls, callouts and drag handles that sit on top of the data. Do not add it to decorative elements
        behind the data, or to elements outside the plot: the hover tooltip would disappear even though the reader is
        not interacting with a plot overlay. The attribute only changes tooltip behavior; it does not stop event
        propagation and it does not disable zoom gestures.
      </p>

      <h3>Marking a zoom interaction island</h3>
      <p>
        Standard interactive HTML elements such as buttons, links, inputs and sliders are already excluded from zoom
        gestures. Use <code>data-recharts-zoom-interaction-island</code> for a custom interactive element that is not
        one of those, especially SVG content rendered inside the chart:
      </p>
      <pre>{`function CustomZoomHandle() {
  return (
    <g data-recharts-zoom-interaction-island>
      <circle r={8} />
      <text x={14} y={4}>handle</text>
    </g>
  );
}`}</pre>
      <p>
        The attribute tells the zoom gestures, whether installed by <code>ZoomAndPan</code> or by a standalone gesture
        component such as <code>ZoomWheel</code>, not to start a pan, zoom, selection, double-click reset or keyboard
        gesture from that target. It does not call <code>stopPropagation</code>, hide the tooltip, or implement the
        control for you. If the same control covers plot data, add <code>data-recharts-plot-overlay</code> too.
      </p>
      <p>
        Do not put the attribute on the whole chart or a large container. Everything inside becomes invisible to zoom
        gestures. It is meant for small interactive islands. Recharts currently uses it on the Brush so dragging the
        Brush does not also pan the chart. The Brush is also the exception: if you add <code>brush</code> to the zoom
        regions, your configured wheel, click, double-click and double-tap gestures can act over it too.
      </p>

      <h2>When to use data attributes</h2>
      <ul>
        <li>
          Use <code>data-recharts-plot-overlay</code> when your overlay sits over data and pointer interaction with it
          should not activate the underlying tooltip.
        </li>
        <li>
          Use <code>data-recharts-zoom-interaction-island</code> when a custom control inside a zoomable chart should
          keep its own pointer, wheel, touch and keyboard behavior.
        </li>
        <li>
          Use your own <code>data-*</code> attributes, such as <code>data-testid</code>, on your own elements when you
          need application-specific hooks. Treat the <code>data-recharts-</code> prefix as reserved for Recharts
          behavior.
        </li>
      </ul>

      <h2>When not to use them</h2>
      <ul>
        <li>Do not use these attributes for colors, typography or layout; use props, themes and CSS instead.</li>
      </ul>
      <p>
        For drawing your own overlay content, see the{' '}
        <RechartsLink to="guide/customize">customization guide</RechartsLink>. For configuring the experimental zoom
        gestures, see the <RechartsLink to="guide/zoom-and-pan">zoom and pan guide</RechartsLink>.
      </p>
    </article>
  );
}
