import { Link } from 'react-router';
import styles from '../guideTable.module.css';
import { LinkToApi } from '../../Shared/LinkToApi.tsx';
import { CodeEditorWithPreview } from '../../CodeEditorWithPreview.tsx';
import { useLocale } from '../../../utils/LocaleUtils.ts';
import BrushBarChart from '../../../docs/exampleComponents/BarChart/BrushBarChart.tsx';
import brushBarChartSource from '../../../docs/exampleComponents/BarChart/BrushBarChart.tsx?raw';
import PanoramaExample from './PanoramaExample.tsx';
import panoramaExampleSource from './PanoramaExample.tsx?raw';
import DifferentSeriesExample from './DifferentSeriesExample.tsx';
import differentSeriesExampleSource from './DifferentSeriesExample.tsx?raw';
import DownsampledExample from './DownsampledExample.tsx';
import downsampledExampleSource from './DownsampledExample.tsx?raw';

export function PanoramaGuide() {
  const locale = useLocale();
  return (
    <article>
      <h1>Brush panorama (minimap)</h1>
      <p>
        A <LinkToApi>Brush</LinkToApi> lets the user pick which part of the data a chart shows. Put a chart inside the
        Brush and it turns into a <strong>panorama</strong>, also called a minimap: a small preview of the whole
        dataset, with the selected range highlighted on top of it.
      </p>

      <h2>Start with a Brush</h2>
      <p>
        Without children, the Brush is a plain slider. Drag the handles at its ends to change the selected range, or
        drag the area between them to move the range. The handles also work with the left and right arrow keys.
      </p>
      <CodeEditorWithPreview
        Component={BrushBarChart}
        sourceCode={brushBarChartSource}
        stackBlitzTitle="Recharts BarChart with Brush"
      />

      <h3>Make the bars slide as the range moves</h3>
      <p>
        When the selected range changes, Recharts animates from the old bars to the new ones. By default it pairs them
        by position, so the first bar stays first and only grows or shrinks to its new value. The example above pairs
        them by their data instead, with the <code>animationMatchBy</code> prop, so each bar slides left or right as you
        move the range:
      </p>
      <pre>{`<Bar dataKey="x" animationMatchBy={item => item.payload.label} />`}</pre>
      <p>
        Return a value that is unique for each data point. The <code>matchByDataKey(&apos;label&apos;)</code> helper
        does the same thing. Read more about{' '}
        <Link to={`/${locale}/guide/animations/`}>animation matching in the Animation guide</Link>.
      </p>

      <h2>Add a panorama</h2>
      <p>
        Pass a chart, such as <LinkToApi>AreaChart</LinkToApi> or <LinkToApi>LineChart</LinkToApi>, as a child of the
        Brush, and give it the graphical items you want in the preview. A taller Brush, set with its <code>height</code>{' '}
        prop, makes the preview easier to read.
      </p>
      <CodeEditorWithPreview
        Component={PanoramaExample}
        sourceCode={panoramaExampleSource}
        stackBlitzTitle="Recharts Brush panorama"
      />

      <h2>How it works</h2>
      <p>
        The chart inside the Brush is not an independent chart. It is a second view of the chart around it: it reads the
        same data and the same state, and draws into the rectangle that the Brush occupies.
      </p>
      <ul>
        <li>The main chart shows only the range selected in the Brush. The panorama always shows all of the data.</li>
        <li>
          The panorama does not react to the user. Its graphical items stay out of the <LinkToApi>Tooltip</LinkToApi>{' '}
          and the <LinkToApi>Legend</LinkToApi>.
        </li>
        <li>
          The chart can be wrapped in your own component or a fragment, and rendered conditionally, as in{' '}
          <code>{'<Brush>{showPreview && <AreaChart />}</Brush>'}</code>.
        </li>
      </ul>

      <h2>Limitations</h2>
      <h3>Props of the preview chart are ignored</h3>
      <p>
        Because the panorama takes its data and geometry from elsewhere, several props that work on a normal chart do
        nothing on the chart inside a Brush. There is no error and no warning.
      </p>
      <table className={styles.table}>
        <thead>
          <tr>
            <th>Prop on the preview chart</th>
            <th>What the panorama uses instead</th>
            <th>What to do</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>
              <code>data</code>
            </td>
            <td>The data of the main chart.</td>
            <td>
              To show something else, set <code>data</code> on a graphical item. See{' '}
              <a href="#downsampled">the downsampled preview</a>.
            </td>
          </tr>
          <tr>
            <td>
              <code>width</code>, <code>height</code>
            </td>
            <td>The size of the Brush.</td>
            <td>
              Set <code>width</code> and <code>height</code> on the Brush.
            </td>
          </tr>
          <tr>
            <td>
              <code>margin</code>
            </td>
            <td>
              The <code>padding</code> of the Brush.
            </td>
            <td>
              Set <code>padding</code> on the Brush.
            </td>
          </tr>
          <tr>
            <td>
              <code>layout</code>
            </td>
            <td>The layout of the main chart.</td>
            <td>Nothing: the panorama cannot have a layout of its own.</td>
          </tr>
        </tbody>
      </table>
      <p>
        Treat the preview chart element as a container for graphical items, and configure those items and the Brush.
      </p>

      <h3>The main chart decides which graphical items can be drawn</h3>
      <p>
        The type of the preview chart does not matter, the type of the main chart does. For example, an{' '}
        <LinkToApi>Area</LinkToApi> in a panorama inside a <LinkToApi>LineChart</LinkToApi> draws nothing, even when the
        preview is an <LinkToApi>AreaChart</LinkToApi>. If the preview needs a graphical item that the main chart does
        not support, use <LinkToApi>ComposedChart</LinkToApi> as the main chart.
      </p>

      <h3>Axes inside the preview are ignored</h3>
      <p>
        An <LinkToApi>XAxis</LinkToApi> or <LinkToApi>YAxis</LinkToApi> inside the panorama is not drawn, and its props,
        such as <code>domain</code> or <code>scale</code>, have no effect. The preview uses the settings of the main
        chart&apos;s axis with the same <code>xAxisId</code> or <code>yAxisId</code>, or the default settings if there
        is none. In Recharts 3.11.3 and earlier, an axis inside the preview replaces the main chart&apos;s axis with the
        same ID, so leave it out there too.
      </p>
      <p>
        To give a preview item a scale of its own, set its axis ID to one that the main chart does not use. You do not
        need to add an axis for that ID. In this example the preview shows a series that the main chart does not:
      </p>
      <CodeEditorWithPreview
        Component={DifferentSeriesExample}
        sourceCode={differentSeriesExampleSource}
        stackBlitzTitle="Recharts Brush panorama with a different series"
      />
      <p>
        Graphical items in the preview do not change the domains of the main chart. In Recharts 3.11.3 and earlier they
        do, unless they have an axis ID of their own: a preview series with much larger values squashes the main chart.
      </p>

      <h3 id="downsampled">A preview with its own data</h3>
      <p>
        Drawing thousands of points in a preview that is a few dozen pixels tall is wasted work, so you may want to give
        it a downsampled series. A <code>data</code> prop on the preview chart is ignored, but a <code>data</code> prop
        on a graphical item works. The example also gives that item its own axis IDs. In Recharts 3.11.3 and earlier you
        need them, otherwise the item&apos;s data changes the domains of the main chart.
      </p>
      <p>
        The Brush handles still count points in the main chart&apos;s data, so the downsampled series should cover the
        same range, from the first point to the last, in even steps.
      </p>
      <CodeEditorWithPreview
        Component={DownsampledExample}
        sourceCode={downsampledExampleSource}
        stackBlitzTitle="Recharts Brush panorama with downsampled data"
      />

      <h3>The Brush needs data on the chart</h3>
      <p>
        The Brush selects a range of the <code>data</code> prop of the main chart. If only the graphical items have
        data, the Brush does not render at all.
      </p>

      <h2>Related</h2>
      <ul>
        <li>
          <LinkToApi>Brush</LinkToApi> API reference
        </li>
        <li>
          <Link to={`/${locale}/examples/SynchronizedLineChart/`}>Synchronized charts</Link>: with <code>syncId</code>,
          one Brush controls the range of several charts
        </li>
        <li>
          <Link to={`/${locale}/guide/performance/`}>Performance guide</Link>
        </li>
      </ul>
    </article>
  );
}
