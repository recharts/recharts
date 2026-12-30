import React from 'react';
import { describe, expect, it, vi } from 'vitest';
import { act, fireEvent, render } from '@testing-library/react';
import { Brush, Line, LineChart, Minimap, Pie, PieChart, Tooltip, useZoom, XAxis, YAxis, ZoomAndPan } from '../../src';
import type { ZoomViewport } from '../../src';
import type { CustomScaleDefinition } from '../../src/util/scale/CustomScaleDefinition';
import { MIN_VIEWPORT_WIDTH } from '../../src/util/zoom/viewportMath';
import { pointerEvent } from '../chart/zoom/zoomGestureTestHelpers';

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

    const wrapper = container.querySelector('.recharts-wrapper');
    const slide = container.querySelector('.recharts-minimap-slide');
    expect(wrapper).not.toBeNull();
    expect(slide).not.toBeNull();
    if (wrapper == null || slide == null) {
      return;
    }

    act(() => {
      zoomApi.setViewport({
        x: { start: 0.2, end: 0.8 },
        y: { start: 0.2, end: 0.8 },
      });
    });

    const initialY = zoomApi.viewport.y;
    act(() => {
      wrapper.dispatchEvent(pointerEvent('pointerdown', { clientX: 250, clientY: 200 }));
      window.dispatchEvent(pointerEvent('pointermove', { clientX: 250, clientY: 240 }));
      window.dispatchEvent(pointerEvent('pointerup', { clientX: 250, clientY: 240 }));
    });
    expect(zoomApi.viewport.y).not.toEqual(initialY);

    fireEvent.mouseEnter(slide);
    fireEvent.mouseMove(slide, { clientX: 150, clientY: 100 });
    fireEvent.touchStart(slide, { changedTouches: [{ identifier: 1, clientX: 150, clientY: 100 }] });
    fireEvent.touchMove(slide, { changedTouches: [{ identifier: 1, clientX: 170, clientY: 100 }] });
    fireEvent.touchEnd(slide, { changedTouches: [{ identifier: 1, clientX: 170, clientY: 100 }] });
    expect(container.querySelector('.recharts-tooltip-wrapper')?.getAttribute('style')).not.toContain(
      'visibility: visible',
    );

    const yBeforeMinimapDrag = zoomApi.viewport.y;
    act(() => {
      slide.dispatchEvent(pointerEvent('pointerdown', { clientX: 150, clientY: 100 }));
      window.dispatchEvent(pointerEvent('pointermove', { clientX: 180, clientY: 130 }));
      window.dispatchEvent(pointerEvent('pointerup', { clientX: 180, clientY: 130 }));
    });
    expect(zoomApi.viewport.y).toEqual(yBeforeMinimapDrag);
  });

  it('suppresses click-triggered tooltip over the Minimap', () => {
    const { container } = render(
      <LineChart width={500} height={300} data={numericData}>
        <XAxis dataKey="x" type="number" domain={[0, 100]} />
        <YAxis domain={[0, 100]} />
        <Tooltip trigger="click" />
        <Line dataKey="y" isAnimationActive={false} />
        <Minimap x={80} y={80} width={300} height={40} travellerWidth={5} />
      </LineChart>,
    );

    const slide = container.querySelector('.recharts-minimap-slide');
    expect(slide).not.toBeNull();
    if (slide == null) {
      return;
    }
    fireEvent.click(slide, { clientX: 150, clientY: 100 });
    expect(container.querySelector('.recharts-tooltip-wrapper')?.getAttribute('style')).not.toContain(
      'visibility: visible',
    );
  });

  it('provides default accessible names and touch-action none on drag targets', () => {
    const { container } = render(
      <LineChart width={500} height={300} data={numericData}>
        <XAxis dataKey="x" type="number" domain={[0, 100]} />
        <YAxis domain={[0, 100]} />
        <Line dataKey="y" isAnimationActive={false} />
        <Minimap axis="x" />
        <Minimap axis="y" />
      </LineChart>,
    );

    const xSliders = container.querySelectorAll('.recharts-minimap-x .recharts-minimap-traveller[role="slider"]');
    expect(xSliders[0].getAttribute('aria-label')).toBe('Minimap x start handle');
    expect(xSliders[1].getAttribute('aria-label')).toBe('Minimap x end handle');

    const ySliders = container.querySelectorAll('.recharts-minimap-y .recharts-minimap-traveller[role="slider"]');
    expect(ySliders[0].getAttribute('aria-label')).toBe('Minimap y start handle');
    expect(ySliders[1].getAttribute('aria-label')).toBe('Minimap y end handle');

    const minimap = container.querySelector('.recharts-minimap-x');
    const slide = container.querySelector('.recharts-minimap-x .recharts-minimap-slide');
    expect(minimap?.getAttribute('style')).toContain('touch-action: none');
    expect(slide?.getAttribute('style')).toContain('touch-action: none');
    expect(xSliders[0].getAttribute('style')).toContain('touch-action: none');
  });

  it('clamps viewport to MIN_VIEWPORT_WIDTH when maxZoom is Infinity', () => {
    let zoomApi!: ReturnType<typeof useZoom>;
    const { container } = render(
      <LineChart width={500} height={300} data={numericData}>
        <XAxis dataKey="x" type="number" domain={[0, 100]} />
        <YAxis domain={[0, 100]} />
        <Line dataKey="y" isAnimationActive={false} />
        <ZoomAndPan maxZoom={Infinity} />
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
    fireEvent.mouseMove(window, { clientX: 500 });
    fireEvent.mouseUp(window);

    const width = (zoomApi.viewport.x?.end ?? 1) - (zoomApi.viewport.x?.start ?? 0);
    expect(width).toBeGreaterThanOrEqual(MIN_VIEWPORT_WIDTH - 1e-9);
  });

  it('ignores unrelated touches while dragging with another touch', () => {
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
    fireEvent.touchStart(sliders[0], { changedTouches: [{ identifier: 1, clientX: 0 }] });
    fireEvent.touchMove(window, { changedTouches: [{ identifier: 2, clientX: 100 }] });
    fireEvent.touchEnd(window, { changedTouches: [{ identifier: 2, clientX: 100 }] });
    expect(zoomApi.viewport.x?.start).toBeCloseTo(0, 2);

    fireEvent.touchMove(window, { changedTouches: [{ identifier: 1, clientX: 100 }] });
    fireEvent.touchEnd(window, { changedTouches: [{ identifier: 1, clientX: 100 }] });
    expect(zoomApi.viewport.x?.start).toBeCloseTo(0.25, 2);
  });

  it('uses categorical lookup for numeric category axes instead of interpolating', () => {
    let zoomApi!: ReturnType<typeof useZoom>;
    const numericCategoryData = [
      { code: 10, y: 1 },
      { code: 20, y: 2 },
    ];
    const { container } = render(
      <LineChart width={500} height={300} data={numericCategoryData}>
        <XAxis dataKey="code" type="category" />
        <YAxis domain={[0, 10]} />
        <Line dataKey="y" isAnimationActive={false} />
        <ZoomProbe
          onRead={api => {
            zoomApi = api;
          }}
        />
        <Minimap alwaysShowText />
      </LineChart>,
    );

    act(() => {
      zoomApi.setViewport({ x: { start: 0.25, end: 0.75 } });
    });

    const texts = Array.from(container.querySelectorAll('.recharts-minimap-texts text')).map(el => el.textContent);
    expect(texts).toEqual(['10', '20']);
  });

  it('displays nice-tick expanded domain bounds on edge labels', () => {
    const niceTickData = [
      { x: 0, y: 11 },
      { x: 1, y: 43 },
    ];
    const { container } = render(
      <LineChart width={500} height={300} data={niceTickData}>
        <XAxis dataKey="x" />
        <YAxis />
        <Line dataKey="y" isAnimationActive={false} />
        <Minimap axis="y" alwaysShowText />
      </LineChart>,
    );

    const texts = Array.from(container.querySelectorAll('.recharts-minimap-texts text')).map(el => el.textContent);
    expect(texts).toEqual(['60', '0']);
  });

  it('resets panorama context when Minimap preview is nested inside Brush', () => {
    const renderChart = (showBrush: boolean) => (
      <LineChart width={500} height={300} data={numericData}>
        <XAxis dataKey="x" type="number" domain={[0, 100]} />
        <YAxis domain={[0, 100]} />
        <Line dataKey="y" isAnimationActive={false} />
        {showBrush && (
          <Brush dataKey="x" height={40}>
            <LineChart width={400} height={40} data={numericData}>
              <Minimap x={0} y={0} width={400} height={40}>
                <Line dataKey="y" isAnimationActive={false} />
              </Minimap>
            </LineChart>
          </Brush>
        )}
      </LineChart>
    );

    const { container, rerender } = render(renderChart(true));
    expect(container.querySelector('.recharts-xAxis')).not.toBeNull();
    expect(container.querySelector('.recharts-yAxis')).not.toBeNull();

    rerender(renderChart(false));
    expect(container.querySelector('.recharts-xAxis')).not.toBeNull();
    expect(container.querySelector('.recharts-yAxis')).not.toBeNull();
  });

  it('inverts the unzoomed axis scale for non-linear continuous edge labels', () => {
    let zoomApi!: ReturnType<typeof useZoom>;
    const formatter = vi.fn((value: unknown) => String(Math.round(Number(value))));
    const logData = [
      { x: 1, y: 10 },
      { x: 10, y: 50 },
      { x: 100, y: 20 },
    ];
    const { container } = render(
      <LineChart width={500} height={300} data={logData}>
        <XAxis dataKey="x" type="number" scale="log" domain={[1, 100]} />
        <YAxis domain={[0, 100]} />
        <Line dataKey="y" isAnimationActive={false} />
        <ZoomProbe
          onRead={api => {
            zoomApi = api;
          }}
        />
        <Minimap alwaysShowText tickFormatter={formatter} />
      </LineChart>,
    );

    act(() => {
      zoomApi.setViewport({ x: { start: 0.5, end: 1 } });
    });

    const texts = Array.from(container.querySelectorAll('.recharts-minimap-texts text')).map(el => el.textContent);
    expect(texts).toEqual(['10', '100']);
  });

  it('resolves duplicate category indexes back to category values before formatting labels', () => {
    const formatter = vi.fn((value: unknown) => String(value));
    const duplicateData = [
      { name: 'A', uv: 10 },
      { name: 'A', uv: 20 },
      { name: 'B', uv: 30 },
    ];
    const { container } = render(
      <LineChart width={500} height={300} data={duplicateData}>
        <XAxis dataKey="name" />
        <YAxis domain={[0, 40]} />
        <Line dataKey="uv" isAnimationActive={false} />
        <Minimap alwaysShowText tickFormatter={formatter} />
      </LineChart>,
    );

    const texts = Array.from(container.querySelectorAll('.recharts-minimap-texts text')).map(el => el.textContent);
    expect(texts).toEqual(['A', 'B']);
    expect(formatter).toHaveBeenCalledWith('A');
    expect(formatter).toHaveBeenCalledWith('B');
  });

  it('removes the exact drag end listeners even if axis changes mid-drag', () => {
    const trackedEvents = new Set(['mousemove', 'touchmove', 'mouseup', 'touchend', 'touchcancel']);
    const activeListeners = new Map<string, Set<EventListenerOrEventListenerObject>>();
    const originalAdd = window.addEventListener.bind(window);
    const originalRemove = window.removeEventListener.bind(window);

    const addSpy = vi.spyOn(window, 'addEventListener').mockImplementation((type, listener, options) => {
      if (trackedEvents.has(type) && options === true) {
        let listeners = activeListeners.get(type);
        if (listeners == null) {
          listeners = new Set();
          activeListeners.set(type, listeners);
        }
        listeners.add(listener);
      }
      originalAdd(type, listener, options);
    });
    const removeSpy = vi.spyOn(window, 'removeEventListener').mockImplementation((type, listener, options) => {
      if (trackedEvents.has(type) && options === true) {
        activeListeners.get(type)?.delete(listener);
      }
      originalRemove(type, listener, options);
    });

    try {
      const renderChart = (axis: 'x' | 'y') => (
        <LineChart width={500} height={300} data={numericData}>
          <XAxis dataKey="x" type="number" domain={[0, 100]} />
          <YAxis domain={[0, 100]} />
          <Line dataKey="y" isAnimationActive={false} />
          <Minimap axis={axis} x={0} y={0} width={400} height={40} travellerWidth={5} />
        </LineChart>
      );

      const { container, rerender, unmount } = render(renderChart('x'));
      const sliders = container.querySelectorAll('.recharts-minimap-traveller');
      fireEvent.mouseDown(sliders[0], { clientX: 0 });

      rerender(renderChart('y'));
      fireEvent.mouseUp(window);
      unmount();

      for (const eventName of trackedEvents) {
        expect(activeListeners.get(eventName)?.size ?? 0).toBe(0);
      }
    } finally {
      addSpy.mockRestore();
      removeSpy.mockRestore();
    }
  });

  it('ignores additional touch starts while a drag is already active', () => {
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
    const slide = container.querySelector('.recharts-minimap-slide');
    expect(slide).not.toBeNull();
    if (slide == null) {
      return;
    }

    fireEvent.touchStart(sliders[0], { changedTouches: [{ identifier: 1, clientX: 0 }] });
    fireEvent.touchStart(slide, { changedTouches: [{ identifier: 2, clientX: 200 }] });
    fireEvent.touchMove(window, { changedTouches: [{ identifier: 2, clientX: 100 }] });
    fireEvent.touchEnd(window, { changedTouches: [{ identifier: 2, clientX: 100 }] });

    expect(zoomApi.viewport.x?.start).toBeCloseTo(0, 2);
    expect(zoomApi.viewport.x?.end).toBeCloseTo(1, 2);

    fireEvent.touchMove(window, { changedTouches: [{ identifier: 1, clientX: 100 }] });
    fireEvent.touchEnd(window, { changedTouches: [{ identifier: 1, clientX: 100 }] });

    expect(zoomApi.viewport.x?.start).toBeCloseTo(0.25, 2);
    expect(zoomApi.viewport.x?.end).toBeCloseTo(1, 2);
  });

  it('falls back to numeric-axis interpolation for custom scales without invert', () => {
    const createScaleWithoutInvert = (): CustomScaleDefinition<number> => {
      let currentDomain: ReadonlyArray<number> = [0, 1];
      let currentRange: ReadonlyArray<number> = [0, 1];
      let scale: CustomScaleDefinition<number>;

      function domain(): ReadonlyArray<number>;
      function domain(newDomain: ReadonlyArray<number>): CustomScaleDefinition<number>;
      function domain(newDomain?: ReadonlyArray<number>): ReadonlyArray<number> | CustomScaleDefinition<number> {
        if (newDomain == null) {
          return currentDomain;
        }
        currentDomain = newDomain;
        return scale;
      }

      function range(): ReadonlyArray<number>;
      function range(newRange: ReadonlyArray<number>): CustomScaleDefinition<number>;
      function range(newRange?: ReadonlyArray<number>): ReadonlyArray<number> | CustomScaleDefinition<number> {
        if (newRange == null) {
          return currentRange;
        }
        currentRange = newRange;
        return scale;
      }

      scale = Object.assign(
        (input: number): number | undefined => {
          const d0 = currentDomain[0] ?? 0;
          const d1 = currentDomain[1] ?? 1;
          const r0 = currentRange[0] ?? 0;
          const r1 = currentRange[1] ?? 1;
          if (d1 === d0) {
            return r0;
          }
          return r0 + ((input - d0) / (d1 - d0)) * (r1 - r0);
        },
        {
          domain,
          range,
          copy: () => createScaleWithoutInvert().domain(currentDomain).range(currentRange),
        },
      );
      return scale;
    };

    let zoomApi!: ReturnType<typeof useZoom>;
    const { container } = render(
      <LineChart width={500} height={300} data={numericData}>
        <XAxis dataKey="x" type="number" scale={createScaleWithoutInvert()} domain={[0, 100]} />
        <YAxis domain={[0, 100]} />
        <Line dataKey="y" isAnimationActive={false} />
        <ZoomProbe
          onRead={api => {
            zoomApi = api;
          }}
        />
        <Minimap alwaysShowText />
      </LineChart>,
    );

    act(() => {
      zoomApi.setViewport({ x: { start: 0.25, end: 0.75 } });
    });

    const texts = Array.from(container.querySelectorAll('.recharts-minimap-texts text')).map(el => el.textContent);
    expect(texts).toEqual(['25', '75']);
  });

  it('cancels the active drag and preserves the new axis viewport when axis changes mid-drag', () => {
    let zoomApi!: ReturnType<typeof useZoom>;
    const renderChart = (axis: 'x' | 'y') => (
      <LineChart width={500} height={300} data={numericData}>
        <XAxis dataKey="x" type="number" domain={[0, 100]} />
        <YAxis domain={[0, 100]} />
        <Line dataKey="y" isAnimationActive={false} />
        <ZoomProbe
          onRead={api => {
            zoomApi = api;
          }}
        />
        <Minimap axis={axis} x={0} y={0} width={400} height={40} travellerWidth={5} />
      </LineChart>
    );

    const { container, rerender } = render(renderChart('x'));
    act(() => {
      zoomApi.setViewport({
        x: { start: 0.25, end: 0.75 },
        y: { start: 0.1, end: 0.9 },
      });
    });

    const slide = container.querySelector('.recharts-minimap-slide');
    expect(slide).not.toBeNull();
    if (slide == null) {
      return;
    }

    fireEvent.mouseDown(slide, { clientX: 200, clientY: 50 });
    rerender(renderChart('y'));
    fireEvent.mouseMove(window, { clientX: 200, clientY: 50 });
    fireEvent.mouseUp(window);

    expect(zoomApi.viewport.x).toEqual({ start: 0.25, end: 0.75 });
    expect(zoomApi.viewport.y).toEqual({ start: 0.1, end: 0.9 });
  });
});
