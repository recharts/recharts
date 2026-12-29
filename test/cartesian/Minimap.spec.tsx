import React from 'react';
import { describe, expect, it, vi } from 'vitest';
import { act, fireEvent, render } from '@testing-library/react';
import { Line, LineChart, Minimap, Pie, PieChart, Tooltip, useZoom, XAxis, YAxis, ZoomAndPan } from '../../src';
import type { ZoomViewport } from '../../src';

const numericData = [
  { x: 0, y: 10 },
  { x: 25, y: 40 },
  { x: 50, y: 20 },
  { x: 75, y: 80 },
  { x: 100, y: 50 },
];

const categoryData = [
  { name: 'Page A', uv: 400 },
  { name: 'Page B', uv: 300 },
  { name: 'Page C', uv: 500 },
  { name: 'Page D', uv: 200 },
  { name: 'Page E', uv: 450 },
];

function ZoomProbe({ onRead }: { onRead: (api: ReturnType<typeof useZoom>) => void }) {
  const zoom = useZoom();
  onRead(zoom);
  return null;
}

describe('<Minimap />', () => {
  it('renders horizontal minimap with slider ARIA attributes by default', () => {
    const { container } = render(
      <LineChart width={500} height={300} data={categoryData}>
        <XAxis dataKey="name" />
        <YAxis />
        <Line dataKey="uv" isAnimationActive={false} />
        <Minimap ariaLabel="X overview" />
      </LineChart>,
    );

    const minimap = container.querySelector('.recharts-minimap-x');
    expect(minimap).not.toBeNull();
    expect(minimap?.hasAttribute('data-recharts-zoom-interaction-island')).toBe(true);

    const sliders = container.querySelectorAll('.recharts-minimap-traveller[role="slider"]');
    expect(sliders).toHaveLength(2);
    expect(sliders[0].getAttribute('aria-orientation')).toBe('horizontal');
    expect(sliders[0].getAttribute('aria-valuemin')).toBe('0');
    expect(sliders[0].getAttribute('aria-valuemax')).toBe('100');
    expect(sliders[0].getAttribute('aria-valuenow')).toBe('0');
    expect(sliders[1].getAttribute('aria-valuenow')).toBe('100');
    expect(sliders[0].getAttribute('aria-label')).toBe('X overview');
  });

  it('defaults axis to y when layout is vertical', () => {
    const { container } = render(
      <LineChart width={500} height={300} data={categoryData} layout="vertical">
        <XAxis type="number" />
        <YAxis type="category" dataKey="name" />
        <Line dataKey="uv" isAnimationActive={false} />
        <Minimap />
      </LineChart>,
    );

    expect(container.querySelector('.recharts-minimap-y')).not.toBeNull();
    const sliders = container.querySelectorAll('.recharts-minimap-traveller[role="slider"]');
    expect(sliders).toHaveLength(2);
    expect(sliders[0].getAttribute('aria-orientation')).toBe('vertical');
  });

  it('renders nothing in polar charts where zoom is not supported', () => {
    const { container } = render(
      <PieChart width={400} height={400}>
        <Pie data={categoryData} dataKey="uv" isAnimationActive={false} />
        <Minimap />
      </PieChart>,
    );

    expect(container.querySelector('.recharts-minimap')).toBeNull();
  });

  it('zooms and pans the x viewport without ZoomAndPan', () => {
    let zoomApi!: ReturnType<typeof useZoom>;
    const { container } = render(
      <LineChart width={500} height={300} data={numericData}>
        <XAxis dataKey="x" type="number" domain={[0, 100]} />
        <YAxis domain={[0, 100]} />
        <Line dataKey="y" isAnimationActive={false} />
        <ZoomProbe
          onRead={api => {
            zoomApi = api;
          }}
        />
        <Minimap x={0} y={240} width={405} height={40} travellerWidth={5} />
      </LineChart>,
    );

    const sliders = container.querySelectorAll('.recharts-minimap-traveller');
    fireEvent.mouseDown(sliders[0], { clientX: 0 });
    fireEvent.mouseMove(window, { clientX: 100 });
    fireEvent.mouseUp(window);

    expect(zoomApi.viewport.x?.start).toBeCloseTo(0.25, 2);
    expect(zoomApi.viewport.x?.end).toBeCloseTo(1, 2);

    const slide = container.querySelector('.recharts-minimap-slide');
    expect(slide).not.toBeNull();
    if (slide == null) {
      return;
    }
    fireEvent.mouseDown(slide, { clientX: 200 });
    fireEvent.mouseMove(window, { clientX: 120 });
    fireEvent.mouseUp(window);

    expect(zoomApi.viewport.x?.start).toBeCloseTo(0.05, 2);
    expect(zoomApi.viewport.x?.end).toBeCloseTo(0.8, 2);
  });

  it('supports touch dragging on a vertical minimap', () => {
    let zoomApi!: ReturnType<typeof useZoom>;
    const { container } = render(
      <LineChart width={500} height={300} data={numericData}>
        <XAxis dataKey="x" type="number" domain={[0, 100]} />
        <YAxis domain={[0, 100]} />
        <Line dataKey="y" isAnimationActive={false} />
        <ZoomProbe
          onRead={api => {
            zoomApi = api;
          }}
        />
        <Minimap axis="y" x={450} y={0} width={40} height={205} travellerWidth={5} />
      </LineChart>,
    );

    const sliders = container.querySelectorAll('.recharts-minimap-traveller');
    fireEvent.touchStart(sliders[0], { changedTouches: [{ pageY: 0 }] });
    fireEvent.touchMove(window, { changedTouches: [{ pageY: 50 }] });
    fireEvent.touchEnd(window);

    // Normal numeric Y axis is flipped (bottom is domain start=0, top is domain end=1)
    expect(zoomApi.viewport.y?.start).toBeCloseTo(0, 2);
    expect(zoomApi.viewport.y?.end).toBeCloseTo(0.75, 2);
  });

  it('respects reversed x axis direction when dragging', () => {
    let zoomApi!: ReturnType<typeof useZoom>;
    const { container } = render(
      <LineChart width={500} height={300} data={numericData}>
        <XAxis dataKey="x" type="number" domain={[0, 100]} reversed />
        <YAxis domain={[0, 100]} />
        <Line dataKey="y" isAnimationActive={false} />
        <ZoomProbe
          onRead={api => {
            zoomApi = api;
          }}
        />
        <Minimap x={0} y={240} width={405} height={40} travellerWidth={5} />
      </LineChart>,
    );

    const sliders = container.querySelectorAll('.recharts-minimap-traveller');
    fireEvent.mouseDown(sliders[0], { clientX: 0 });
    fireEvent.mouseMove(window, { clientX: 100 });
    fireEvent.mouseUp(window);

    expect(zoomApi.viewport.x?.start).toBeCloseTo(0, 2);
    expect(zoomApi.viewport.x?.end).toBeCloseTo(0.75, 2);
  });

  it('respects ZoomAndPan maxZoom when resizing traveller', () => {
    let zoomApi!: ReturnType<typeof useZoom>;
    const { container } = render(
      <LineChart width={500} height={300} data={numericData}>
        <XAxis dataKey="x" type="number" domain={[0, 100]} />
        <YAxis domain={[0, 100]} />
        <Line dataKey="y" isAnimationActive={false} />
        <ZoomAndPan maxZoom={2} />
        <ZoomProbe
          onRead={api => {
            zoomApi = api;
          }}
        />
        <Minimap x={0} y={240} width={405} height={40} travellerWidth={5} />
      </LineChart>,
    );

    const sliders = container.querySelectorAll('.recharts-minimap-traveller');
    fireEvent.mouseDown(sliders[0], { clientX: 0 });
    fireEvent.mouseMove(window, { clientX: 380 });
    fireEvent.mouseUp(window);

    const width = (zoomApi.viewport.x?.end ?? 1) - (zoomApi.viewport.x?.start ?? 0);
    expect(width).toBeCloseTo(0.5, 2);
  });

  it('supports keyboard navigation with arrows, Home, and End', () => {
    let zoomApi!: ReturnType<typeof useZoom>;
    const { container } = render(
      <LineChart width={500} height={300} data={numericData}>
        <XAxis dataKey="x" type="number" domain={[0, 100]} />
        <YAxis domain={[0, 100]} />
        <Line dataKey="y" isAnimationActive={false} />
        <ZoomProbe
          onRead={api => {
            zoomApi = api;
          }}
        />
        <Minimap x={0} y={240} width={405} height={40} />
      </LineChart>,
    );

    const sliders = container.querySelectorAll('.recharts-minimap-traveller');
    fireEvent.keyDown(sliders[0], { key: 'ArrowRight' });
    expect(zoomApi.viewport.x?.start).toBeCloseTo(0.1, 2);
    expect(zoomApi.viewport.x?.end).toBeCloseTo(1, 2);

    fireEvent.keyDown(sliders[1], { key: 'ArrowLeft' });
    expect(zoomApi.viewport.x?.end).toBeCloseTo(0.91, 2);

    fireEvent.keyDown(sliders[0], { key: 'Home' });
    expect(zoomApi.viewport.x?.start).toBeCloseTo(0, 2);

    fireEvent.keyDown(sliders[1], { key: 'End' });
    expect(zoomApi.viewport.x?.end).toBeCloseTo(1, 2);
  });

  it('formats edge labels with tickFormatter when alwaysShowText is true', () => {
    const formatter = vi.fn((value: unknown) => `${Math.round(Number(value))}s`);
    const { container } = render(
      <LineChart width={500} height={300} data={numericData}>
        <XAxis dataKey="x" type="number" domain={[0, 100]} />
        <YAxis domain={[0, 100]} />
        <Line dataKey="y" isAnimationActive={false} />
        <Minimap alwaysShowText tickFormatter={formatter} />
      </LineChart>,
    );

    const texts = Array.from(container.querySelectorAll('.recharts-minimap-texts text')).map(el => el.textContent);
    expect(texts).toEqual(['0s', '100s']);
  });

  it('renders simultaneous x and y Minimaps with independent previews and series-only data', () => {
    const seriesOnly = [
      { x: 0, y: 10 },
      { x: 50, y: 60 },
      { x: 100, y: 30 },
    ];
    const { container } = render(
      <LineChart width={500} height={300}>
        <XAxis dataKey="x" type="number" domain={[0, 100]} />
        <YAxis domain={[0, 100]} />
        <Line data={seriesOnly} dataKey="y" isAnimationActive={false} />
        <Minimap axis="x" x={40} y={240} width={360} height={40}>
          <Line data={seriesOnly} dataKey="y" stroke="#ff0000" isAnimationActive={false} />
        </Minimap>
        <Minimap axis="y" x={420} y={20} width={40} height={200}>
          <Line data={seriesOnly} dataKey="y" stroke="#0000ff" isAnimationActive={false} />
        </Minimap>
      </LineChart>,
    );

    const xMinimap = container.querySelector('.recharts-minimap-x');
    const yMinimap = container.querySelector('.recharts-minimap-y');
    expect(xMinimap).not.toBeNull();
    expect(yMinimap).not.toBeNull();

    const xSvg = xMinimap?.querySelector('svg');
    const ySvg = yMinimap?.querySelector('svg');
    expect(xSvg?.getAttribute('width')).toBe('360');
    expect(xSvg?.getAttribute('height')).toBe('40');
    expect(ySvg?.getAttribute('width')).toBe('40');
    expect(ySvg?.getAttribute('height')).toBe('200');
    expect(xSvg?.querySelector('.recharts-line-curve')).not.toBeNull();
    expect(ySvg?.querySelector('.recharts-line-curve')).not.toBeNull();
  });

  it('syncs viewport with useZoom controlled changes', () => {
    let zoomApi!: ReturnType<typeof useZoom>;
    const onChange = vi.fn<(vp: ZoomViewport) => void>();
    const { container, rerender } = render(
      <LineChart width={500} height={300} data={numericData}>
        <XAxis dataKey="x" type="number" domain={[0, 100]} />
        <YAxis domain={[0, 100]} />
        <Line dataKey="y" isAnimationActive={false} />
        <ZoomProbe
          onRead={api => {
            zoomApi = api;
            onChange(api.viewport);
          }}
        />
        <Minimap x={0} y={240} width={405} height={40} />
      </LineChart>,
    );

    const sliders = container.querySelectorAll('.recharts-minimap-traveller');
    expect(sliders[0].getAttribute('aria-valuenow')).toBe('0');
    expect(sliders[1].getAttribute('aria-valuenow')).toBe('100');

    act(() => {
      zoomApi.setViewport({ x: { start: 0.2, end: 0.7 } });
    });

    expect(container.querySelectorAll('.recharts-minimap-traveller')[0].getAttribute('aria-valuenow')).toBe('20');
    expect(container.querySelectorAll('.recharts-minimap-traveller')[1].getAttribute('aria-valuenow')).toBe('70');

    fireEvent.mouseDown(sliders[0], { clientX: 80 });
    fireEvent.mouseMove(window, { clientX: 200 });
    fireEvent.mouseUp(window);

    rerender(
      <LineChart width={500} height={300} data={numericData}>
        <XAxis dataKey="x" type="number" domain={[0, 100]} />
        <YAxis domain={[0, 100]} />
        <Line dataKey="y" isAnimationActive={false} />
        <ZoomProbe
          onRead={api => {
            zoomApi = api;
            onChange(api.viewport);
          }}
        />
        <Minimap x={0} y={240} width={405} height={40} />
      </LineChart>,
    );

    expect(zoomApi.viewport.x?.start).toBeCloseTo(0.5, 2);
    expect(container.querySelectorAll('.recharts-minimap-traveller')[0].getAttribute('aria-valuenow')).toBe('50');
  });

  it('synchronizes viewport across charts sharing syncId', () => {
    let secondZoomApi!: ReturnType<typeof useZoom>;
    const { container } = render(
      <>
        <LineChart width={500} height={300} data={numericData} syncId="minimap-sync">
          <XAxis dataKey="x" type="number" domain={[0, 100]} />
          <YAxis domain={[0, 100]} />
          <Line dataKey="y" isAnimationActive={false} />
          <Minimap x={0} y={240} width={405} height={40} travellerWidth={5} />
        </LineChart>
        <LineChart width={500} height={300} data={numericData} syncId="minimap-sync">
          <XAxis dataKey="x" type="number" domain={[0, 100]} />
          <YAxis domain={[0, 100]} />
          <Line dataKey="y" isAnimationActive={false} />
          <ZoomProbe
            onRead={api => {
              secondZoomApi = api;
            }}
          />
        </LineChart>
      </>,
    );

    const sliders = container.querySelectorAll('.recharts-minimap-traveller');
    fireEvent.mouseDown(sliders[0], { clientX: 0 });
    fireEvent.mouseMove(window, { clientX: 100 });
    fireEvent.mouseUp(window);

    expect(secondZoomApi.viewport.x?.start).toBeCloseTo(0.25, 2);
    expect(secondZoomApi.viewport.x?.end).toBeCloseTo(1, 2);
  });

  it('does not trigger tooltip or chart pan when interacting over the plot area', () => {
    let zoomApi!: ReturnType<typeof useZoom>;
    const { container } = render(
      <LineChart width={500} height={300} data={numericData}>
        <XAxis dataKey="x" type="number" domain={[0, 100]} />
        <YAxis domain={[0, 100]} />
        <Tooltip />
        <Line dataKey="y" isAnimationActive={false} />
        <ZoomAndPan />
        <ZoomProbe
          onRead={api => {
            zoomApi = api;
          }}
        />
        <Minimap x={80} y={80} width={300} height={40} travellerWidth={5} />
      </LineChart>,
    );

    const slide = container.querySelector('.recharts-minimap-slide');
    expect(slide).not.toBeNull();
    if (slide == null) {
      return;
    }
    fireEvent.mouseEnter(slide);
    fireEvent.mouseMove(slide, { clientX: 150, clientY: 100 });
    expect(container.querySelector('.recharts-tooltip-wrapper')?.getAttribute('style')).not.toContain(
      'visibility: visible',
    );

    const initialY = zoomApi.viewport.y;
    fireEvent.mouseDown(slide, { clientX: 150 });
    fireEvent.mouseMove(window, { clientX: 180, clientY: 130 });
    fireEvent.mouseUp(window);
    expect(zoomApi.viewport.y).toEqual(initialY);
  });
});
