import React, { useLayoutEffect } from 'react';
import { createPortal } from 'react-dom';
import { act, createEvent, fireEvent, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { Area, Brush, BrushProps, DefaultZIndexes, Line, LineChart, XAxis } from '../../src';
import { rechartsTestRender } from '../helper/createSelectorTestCase';
import { assertZIndexLayerOrder } from '../helper/assertZIndexLayerOrder';

const data = Array.from({ length: 11 }, (_, index) => ({ name: `day ${index}`, value: (index % 4) + 1 }));

/** The travellers are 10 pixels wide, so they move over 400 pixels: 40 pixels per data point. */
const TestChart = ({ children, ...props }: BrushProps<unknown, unknown>) => (
  <LineChart width={500} height={300} data={data}>
    <XAxis dataKey="name" />
    <Line dataKey="value" isAnimationActive={false} />
    <Brush x={20} y={100} width={410} travellerWidth={10} {...props}>
      {children}
    </Brush>
  </LineChart>
);

function getOne(container: Element, selector: string): SVGElement {
  const elements = container.querySelectorAll<SVGElement>(selector);
  expect(elements).toHaveLength(1);
  return elements[0];
}

function getTraveller(container: Element, side: 'left' | 'right'): SVGElement {
  const travellers = container.querySelectorAll<SVGElement>('.recharts-brush-traveller');
  expect(travellers).toHaveLength(2);
  return travellers[side === 'left' ? 0 : 1];
}

/** A new layer takes a few renders: it is registered first, then it gets its element, and then the Brush moves there. */
function flushLayerChange(): void {
  for (let i = 0; i < 4; i++) {
    act(() => vi.runOnlyPendingTimers());
  }
}

const mainLine = '.recharts-line:not(.recharts-brush *)';

describe('Brush zIndex', () => {
  it.each([undefined, 0, NaN])('should render in the default layer, behind the series, when zIndex is %s', zIndex => {
    const { container } = rechartsTestRender(<TestChart zIndex={zIndex} />);
    const brush = getOne(container, '.recharts-brush');

    expect(brush.closest('[class^="recharts-zIndex-layer"]')).toBeNull();
    assertZIndexLayerOrder({ front: getOne(container, mainLine), back: brush });
  });

  it('should render above the series and the axes when zIndex is higher than theirs', () => {
    const { container } = rechartsTestRender(<TestChart zIndex={DefaultZIndexes.activeDot + 1} />);
    const brush = getOne(container, '.recharts-brush');

    expect(brush.parentElement).toHaveClass('recharts-zIndex-layer_1201');
    assertZIndexLayerOrder({ front: brush, back: getOne(container, mainLine) });
    assertZIndexLayerOrder({ front: brush, back: getOne(container, '.recharts-cartesian-axis-line') });
  });

  it('should render in its own layer when zIndex is a fraction', () => {
    const { container } = rechartsTestRender(<TestChart zIndex={1500.5} />);

    expect(getOne(container, '.recharts-brush').parentElement).toHaveClass('recharts-zIndex-layer_1500.5');
  });

  it('should render the preview inside of the raised Brush, between the background and the slide', () => {
    const { container } = rechartsTestRender(
      <TestChart zIndex={1500}>
        <Area dataKey="value" isAnimationActive={false} />
      </TestChart>,
    );
    const brush = getOne(container, '.recharts-zIndex-layer_1500 > .recharts-brush');
    const preview = getOne(container, '.recharts-area');

    expect(brush).toContainElement(getOne(container, '.recharts-area'));
    assertZIndexLayerOrder({ front: preview, back: getOne(brush, ':scope > rect:first-child') });
    assertZIndexLayerOrder({ front: getOne(brush, '.recharts-brush-slide'), back: preview });
    expect(getOne(preview, '.recharts-area-area').getAttribute('d')).toBeTruthy();
  });

  it('should keep one Brush with its preview and its selection when zIndex changes', () => {
    const chart = (zIndex: number | undefined) => (
      <TestChart zIndex={zIndex} startIndex={2} endIndex={6}>
        <Area dataKey="value" isAnimationActive={false} />
      </TestChart>
    );
    const { container, rerender } = rechartsTestRender(chart(undefined));
    const getWindow = () => {
      const slide = getOne(container, '.recharts-brush-slide');
      return { x: slide.getAttribute('x'), width: slide.getAttribute('width') };
    };
    const initialWindow = getWindow();
    const initialPreview = getOne(container, '.recharts-brush .recharts-area-area').getAttribute('d');

    [1500, 50, 0].forEach(zIndex => {
      rerender(chart(zIndex));

      const brush = getOne(container, '.recharts-brush');
      const layer = brush.closest('[class^="recharts-zIndex-layer"]');
      expect(layer?.getAttribute('class')).toBe(zIndex === 0 ? undefined : `recharts-zIndex-layer_${zIndex}`);
      expect(getWindow()).toEqual(initialWindow);
      expect(getOne(brush, '.recharts-area-area')).toHaveAttribute('d', initialPreview);
    });
  });

  describe('dragging', () => {
    it.each([0, 1500])('should zoom when a traveller is dragged at zIndex %s', zIndex => {
      const onChange = vi.fn();
      const { container } = rechartsTestRender(<TestChart zIndex={zIndex} onChange={onChange} />);

      fireEvent.mouseDown(getTraveller(container, 'left'), { clientX: 20 });
      fireEvent.mouseMove(window, { clientX: 140 });
      fireEvent.mouseUp(window);

      expect(onChange).toHaveBeenLastCalledWith({ startIndex: 3, endIndex: 10 });
    });

    it.each([
      { from: 0, to: 1500 },
      { from: 1500, to: 0 },
      { from: 1500, to: 50 },
    ])('should continue a touch drag when zIndex changes from $from to $to in the middle of it', ({ from, to }) => {
      const onChange = vi.fn();
      const onDragEnd = vi.fn();
      const chart = (zIndex: number) => <TestChart zIndex={zIndex} onChange={onChange} onDragEnd={onDragEnd} />;
      const { container, rerender } = rechartsTestRender(chart(from));
      // A browser sends all events of a touch to the element where it started, even when that is not in the document.
      const touched = getTraveller(container, 'left');

      fireEvent.touchStart(touched, { changedTouches: [{ pageX: 20 }] });
      fireEvent.touchMove(touched, { changedTouches: [{ pageX: 60 }] });
      act(() => vi.runOnlyPendingTimers());
      expect(onChange).toHaveBeenLastCalledWith({ startIndex: 1, endIndex: 10 });

      rerender(chart(to));
      flushLayerChange();
      expect(touched).not.toBeInTheDocument();
      const layer = getOne(container, '.recharts-brush').closest('[class^="recharts-zIndex-layer"]');
      expect(layer?.getAttribute('class')).toBe(to === 0 ? undefined : `recharts-zIndex-layer_${to}`);

      fireEvent.touchMove(touched, { changedTouches: [{ pageX: 140 }] });
      act(() => vi.runOnlyPendingTimers());
      expect(onChange).toHaveBeenLastCalledWith({ startIndex: 3, endIndex: 10 });
      expect(onDragEnd).not.toHaveBeenCalled();

      fireEvent.touchEnd(touched, { changedTouches: [{ pageX: 140 }] });
      expect(onDragEnd).toHaveBeenCalledExactlyOnceWith({ startIndex: 3, endIndex: 10 });

      fireEvent.touchMove(touched, { changedTouches: [{ pageX: 300 }] });
      act(() => vi.runOnlyPendingTimers());
      expect(onChange).toHaveBeenLastCalledWith({ startIndex: 3, endIndex: 10 });
    });

    it('should continue a touch drag that starts while the Brush still moves to another layer', () => {
      const onChange = vi.fn();
      const onLayerRequested = vi.fn();
      const Chart = ({ zIndex }: { zIndex: number }) => {
        // Runs when the Brush has asked for the layer, and before that layer is there.
        useLayoutEffect(() => onLayerRequested(zIndex), [zIndex]);
        return <TestChart zIndex={zIndex} onChange={onChange} />;
      };
      const { container, rerender } = rechartsTestRender(<Chart zIndex={1500} />);
      const touched = getTraveller(container, 'left');
      onLayerRequested.mockImplementationOnce(() => {
        expect(touched).toBeInTheDocument();
        // Not `fireEvent`: that has its own `act`, and this already runs inside of one.
        touched.dispatchEvent(createEvent.touchStart(touched, { changedTouches: [{ pageX: 20 }] }));
      });

      rerender(<Chart zIndex={50} />);
      expect(onLayerRequested).toHaveBeenLastCalledWith(50);
      flushLayerChange();
      expect(touched).not.toBeInTheDocument();

      fireEvent.touchMove(touched, { changedTouches: [{ pageX: 140 }] });
      act(() => vi.runOnlyPendingTimers());
      expect(onChange).toHaveBeenLastCalledWith({ startIndex: 3, endIndex: 10 });
    });
  });

  describe('custom traveller in a portal', () => {
    it('should continue a touch drag when zIndex changes in the middle of it', () => {
      const onChange = vi.fn();
      const onDragEnd = vi.fn();
      const Handle = ({ x }: { x?: number }) =>
        createPortal(
          <button type="button" data-x={x}>
            Handle
          </button>,
          document.body,
        );
      const chart = (zIndex: number) => (
        <TestChart zIndex={zIndex} traveller={<Handle />} onChange={onChange} onDragEnd={onDragEnd} />
      );
      const { rerender } = rechartsTestRender(chart(0));
      const touched = screen.getAllByRole('button')[0];

      fireEvent.touchStart(touched, { changedTouches: [{ pageX: 20 }] });
      rerender(chart(1500));
      flushLayerChange();
      expect(touched).not.toBeInTheDocument();

      fireEvent.touchMove(touched, { changedTouches: [{ pageX: 140 }] });
      fireEvent.touchEnd(touched, { changedTouches: [{ pageX: 140 }] });
      act(() => vi.runOnlyPendingTimers());
      expect(onChange).toHaveBeenLastCalledWith({ startIndex: 3, endIndex: 10 });
      expect(onDragEnd).toHaveBeenCalledExactlyOnceWith({ startIndex: 3, endIndex: 10 });
    });
  });

  describe('keyboard focus', () => {
    it.each([
      { side: 'left', from: 0, to: 1500 },
      { side: 'right', from: 1500, to: 0 },
      { side: 'right', from: 1500, to: 50 },
    ] as const)('should stay on the $side traveller when zIndex changes from $from to $to', ({ side, from, to }) => {
      const onChange = vi.fn();
      const { container, rerender } = rechartsTestRender(<TestChart zIndex={from} onChange={onChange} />);
      act(() => getTraveller(container, side).focus());

      rerender(<TestChart zIndex={to} onChange={onChange} />);

      const traveller = getTraveller(container, side);
      expect(traveller).toHaveFocus();
      expect(container.querySelectorAll('.recharts-brush-texts')).toHaveLength(1);

      fireEvent.keyDown(traveller, { key: side === 'left' ? 'ArrowRight' : 'ArrowLeft' });
      expect(onChange).toHaveBeenLastCalledWith(
        side === 'left' ? { startIndex: 1, endIndex: 10 } : { startIndex: 0, endIndex: 9 },
      );
    });

    it('should not be taken from another element when zIndex changes', () => {
      const chart = (zIndex: number) => (
        <>
          <button type="button">Other</button>
          <TestChart zIndex={zIndex} />
        </>
      );
      const { container, rerender } = rechartsTestRender(chart(0));
      const button = screen.getByRole('button');
      act(() => getTraveller(container, 'left').focus());
      act(() => button.focus());

      rerender(chart(1500));

      expect(button).toHaveFocus();
    });

    it('should be forgotten when another element takes it while the Brush moves', () => {
      let takeFocus = false;
      // Runs when the new traveller is there, and before the Brush looks where the focus is.
      const Handle = () => {
        useLayoutEffect(() => {
          if (takeFocus) {
            screen.getByRole('button').focus();
          }
        }, []);
        return <rect />;
      };
      const chart = (zIndex: number) => (
        <>
          <button type="button">Other</button>
          <TestChart zIndex={zIndex} traveller={<Handle />} />
        </>
      );
      const { container, rerender } = rechartsTestRender(chart(0));
      act(() => getTraveller(container, 'left').focus());

      takeFocus = true;
      rerender(chart(1500));
      flushLayerChange();
      const button = screen.getByRole('button');
      expect(button).toHaveFocus();
      expect(container.querySelectorAll('.recharts-brush-texts')).toHaveLength(0);

      takeFocus = false;
      act(() => button.blur());
      rerender(chart(50));
      flushLayerChange();
      expect(container.ownerDocument.body).toHaveFocus();
    });

    it('should follow the other traveller when it takes it while the Brush moves', () => {
      let takeFocus = false;
      const Handle = () => {
        const ref = React.useRef<SVGRectElement>(null);
        useLayoutEffect(() => {
          const group = ref.current?.closest<SVGElement>('.recharts-brush-traveller');
          if (takeFocus && group === document.querySelector('.recharts-brush-traveller')) {
            group?.focus();
          }
        }, []);
        return <rect ref={ref} />;
      };
      const chart = (zIndex: number) => <TestChart zIndex={zIndex} traveller={<Handle />} />;
      const { container, rerender } = rechartsTestRender(chart(0));
      act(() => getTraveller(container, 'right').focus());

      takeFocus = true;
      rerender(chart(1500));
      flushLayerChange();
      expect(getTraveller(container, 'left')).toHaveFocus();
      expect(container.querySelectorAll('.recharts-brush-texts')).toHaveLength(1);

      takeFocus = false;
      rerender(chart(50));
      flushLayerChange();
      expect(getTraveller(container, 'left')).toHaveFocus();
    });

    it('should be forgotten when the Brush is hidden', () => {
      const chart = (height: number) => (
        <>
          <button type="button">Other</button>
          <TestChart height={height} />
        </>
      );
      const { container, rerender } = rechartsTestRender(chart(40));
      act(() => getTraveller(container, 'left').focus());

      rerender(chart(0));
      expect(container.querySelectorAll('.recharts-brush-traveller')).toHaveLength(0);
      const button = screen.getByRole('button');
      act(() => button.focus());
      act(() => button.blur());
      rerender(chart(40));

      expect(container.ownerDocument.body).toHaveFocus();
      expect(container.querySelectorAll('.recharts-brush-texts')).toHaveLength(0);
    });

    it('should not be taken when no traveller had it', () => {
      const { container, rerender } = rechartsTestRender(<TestChart zIndex={0} />);
      rerender(<TestChart zIndex={1500} />);

      expect(container.ownerDocument.body).toHaveFocus();
    });
  });
});
