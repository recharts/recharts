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
        A <LinkToApi>Brush</LinkToApi> lets the user pick which part of the data a chart shows. Put graphical items
        inside the Brush and it turns into a <strong>panorama</strong>, also called a minimap: a small preview of the
        whole dataset, with the selected range highlighted on top of it.
      </p>
      <p>
        Recharts 3.12 brought new features and bug fixes to the Brush. Earlier versions had a panorama too, but it had
        many limitations, so use 3.12 or newer to follow this guide.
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
        Pass graphical items, such as <LinkToApi>Line</LinkToApi>, <LinkToApi>Area</LinkToApi> or{' '}
        <LinkToApi>Bar</LinkToApi>, as children of the Brush. A taller Brush, set with its <code>height</code> prop,
        makes the preview easier to read.
      </p>
      <pre>{`<Brush dataKey="label" height={60}>
  <Line dataKey="x" dot={false} />
  <Line dataKey="y" dot={false} />
</Brush>`}</pre>
      <CodeEditorWithPreview
        Component={PanoramaExample}
        sourceCode={panoramaExampleSource}
        stackBlitzTitle="Recharts Brush panorama"
      />

      <h3>Show something else in the preview</h3>
      <p>
        The preview does not have to repeat the main chart. It can use other graphical items and other{' '}
        <code>dataKey</code>s. It has a scale of its own, so a series with much larger values does not change the main
        chart.
      </p>
      <CodeEditorWithPreview
        Component={DifferentSeriesExample}
        sourceCode={differentSeriesExampleSource}
        stackBlitzTitle="Recharts Brush panorama with a different series"
      />

      <h3 id="downsampled">A preview with its own data</h3>
      <p>
        Drawing thousands of points in a preview that is a few dozen pixels tall is wasted work, so you may want to give
        it a downsampled series. Set the <code>data</code> prop on a graphical item inside the Brush.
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

      <h2>How it works</h2>
      <p>
        The panorama is not an independent chart. It is a second view of the chart around it: it reads the same data and
        the same state, and draws into the rectangle that the Brush occupies.
      </p>
      <ul>
        <li>The main chart shows only the range selected in the Brush. The panorama always shows all of the data.</li>
        <li>Nothing inside the Brush changes the main chart.</li>
        <li>
          Items can be wrapped in your own component or a fragment, and rendered conditionally, as in{' '}
          <code>{'<Brush>{showPreview && <Line dataKey="x" />}</Brush>'}</code>.
        </li>
        <li>
          You can also wrap the items in a chart element, such as <LinkToApi>LineChart</LinkToApi>. It makes no
          difference: the preview looks the same, and the props of that chart are ignored.
        </li>
      </ul>

      <h2>Limitations</h2>
      <p>The preview takes most of its settings from the main chart and the Brush:</p>
      <table className={styles.table}>
        <thead>
          <tr>
            <th>Setting</th>
            <th>Where it comes from</th>
            <th>How to change it</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Data</td>
            <td>The data of the main chart.</td>
            <td>
              Set <code>data</code> on a graphical item. See <a href="#downsampled">the downsampled preview</a>.
            </td>
          </tr>
          <tr>
            <td>Size</td>
            <td>The size of the Brush.</td>
            <td>
              Set <code>width</code> and <code>height</code> on the Brush.
            </td>
          </tr>
          <tr>
            <td>Space around the items</td>
            <td>
              The <code>padding</code> of the Brush.
            </td>
            <td>
              Set <code>padding</code> on the Brush.
            </td>
          </tr>
          <tr>
            <td>Layout</td>
            <td>The layout of the main chart.</td>
            <td>It cannot be changed for the preview alone.</td>
          </tr>
          <tr>
            <td>Axis settings</td>
            <td>
              The main chart&apos;s axis with the same <code>xAxisId</code> or <code>yAxisId</code>, or the default
              settings if there is none.
            </td>
            <td>
              Point the item at another axis ID. An <LinkToApi>XAxis</LinkToApi> or <LinkToApi>YAxis</LinkToApi> inside
              the Brush is ignored.
            </td>
          </tr>
        </tbody>
      </table>
      <p>In addition:</p>
      <ul>
        <li>
          The panorama does not react to the user. Its graphical items stay out of the <LinkToApi>Tooltip</LinkToApi>{' '}
          and the <LinkToApi>Legend</LinkToApi>.
        </li>
        <li>
          The Brush selects a range of the <code>data</code> prop of the main chart. If only the graphical items have
          data, the Brush does not render at all.
        </li>
      </ul>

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
