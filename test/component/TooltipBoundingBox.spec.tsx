import React from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, it, expect } from 'vitest';
import { TooltipBoundingBox, TooltipBoundingBoxProps } from '../../src/component/TooltipBoundingBox';

describe('TooltipBoundingBox', () => {
  const defaultProps: TooltipBoundingBoxProps = {
    innerRef(): void {},
    lastBoundingBox: {
      width: 0,
      height: 0,
    },
    active: true,
    hasPayload: true,
    children: 'Hello world!',
    coordinate: { x: 1, y: 2 },
    allowEscapeViewBox: {
      x: false,
      y: false,
    },
    animationDuration: 0,
    animationEasing: 'ease',
    isAnimationActive: false,
    isFollowingMouse: true,
    offset: 0,
    position: {},
    reverseDirection: {
      x: false,
      y: false,
    },
    useTranslate3d: false,
    viewBox: {},
    wrapperStyle: {},
    hasPortalFromProps: false,
  };
  it('should render children when active prop is true', () => {
    render(<TooltipBoundingBox {...defaultProps} />);
    expect(screen.getByText('Hello world!')).toBeInTheDocument();
    expect(screen.getByText('Hello world!')).toBeVisible();
  });

  it('should hide children when active prop is false', () => {
    render(<TooltipBoundingBox {...defaultProps} active={false} />);
    expect(screen.getByText('Hello world!')).toBeInTheDocument();
    expect(screen.getByText('Hello world!')).not.toBeVisible();
  });

  it('should hide children when there is no payload', () => {
    render(<TooltipBoundingBox {...defaultProps} hasPayload={false} />);
    expect(screen.getByText('Hello world!')).toBeInTheDocument();
    expect(screen.getByText('Hello world!')).not.toBeVisible();
  });

  it('should hide children when dismissed using Escape key', async () => {
    render(<TooltipBoundingBox {...defaultProps} />);
    const user = userEvent.setup({
      advanceTimers: vi.advanceTimersByTime.bind(vi),
    });
    const element = screen.getByText('Hello world!');

    expect(element).toBeVisible();

    await user.keyboard('{Escape}');
    expect(element).toBeInTheDocument();
    expect(element).not.toBeVisible();
  });

  describe('offset prop', () => {
    it('should accept number offset', () => {
      render(<TooltipBoundingBox {...defaultProps} offset={15} />);
      expect(screen.getByText('Hello world!')).toBeInTheDocument();
    });

    it('should accept Coordinate offset with different x and y values', () => {
      render(<TooltipBoundingBox {...defaultProps} offset={{ x: 10, y: 20 }} />);
      expect(screen.getByText('Hello world!')).toBeInTheDocument();
    });

    it('should accept Coordinate offset with negative values', () => {
      render(<TooltipBoundingBox {...defaultProps} offset={{ x: -5, y: 15 }} />);
      expect(screen.getByText('Hello world!')).toBeInTheDocument();
    });
  });

  describe('position', () => {
    const viewBox = { x: 0, y: 0, width: 100, height: 100 };
    const boxWithSize = { width: 10, height: 10, left: 0, top: 0 };
    const emptyBox = { width: 0, height: 0, left: 0, top: 0 };

    function getWrapper(): HTMLElement {
      const wrapper = screen.getByText('Hello world!');
      expect(wrapper).toHaveClass('recharts-tooltip-wrapper');
      return wrapper;
    }

    it('should not set transform before the box has a size', () => {
      render(<TooltipBoundingBox {...defaultProps} viewBox={viewBox} lastBoundingBox={emptyBox} />);
      expect(getWrapper().style.transform).toBe('');
    });

    it('should set transform once the box has a size', () => {
      render(<TooltipBoundingBox {...defaultProps} viewBox={viewBox} lastBoundingBox={boxWithSize} />);
      expect(getWrapper().style.transform).toBe('translate(1px, 2px)');
    });

    it('should keep positioning with the last size when the box becomes empty', () => {
      const { rerender } = render(
        <TooltipBoundingBox {...defaultProps} viewBox={viewBox} lastBoundingBox={boxWithSize} />,
      );
      rerender(<TooltipBoundingBox {...defaultProps} viewBox={viewBox} lastBoundingBox={emptyBox} active={false} />);
      expect(getWrapper().style.transform).toBe('translate(1px, 2px)');

      rerender(
        <TooltipBoundingBox
          {...defaultProps}
          viewBox={viewBox}
          lastBoundingBox={emptyBox}
          coordinate={{ x: 95, y: 60 }}
        />,
      );
      // 95 + 10 overflows the viewBox width, so the last size moves the tooltip to the left of the coordinate
      expect(getWrapper().style.transform).toBe('translate(85px, 60px)');
    });

    it('should keep positioning with the latest size when the content changes size between empty intervals', () => {
      const largerBox = { width: 30, height: 10, left: 0, top: 0 };
      const { rerender } = render(
        <TooltipBoundingBox
          {...defaultProps}
          viewBox={viewBox}
          lastBoundingBox={boxWithSize}
          coordinate={{ x: 85, y: 2 }}
        />,
      );
      // 85 + 10 fits in the viewBox width
      expect(getWrapper().style.transform).toBe('translate(85px, 2px)');

      rerender(
        <TooltipBoundingBox
          {...defaultProps}
          viewBox={viewBox}
          lastBoundingBox={emptyBox}
          coordinate={{ x: 85, y: 2 }}
          active={false}
        />,
      );
      expect(getWrapper().style.transform).toBe('translate(85px, 2px)');

      rerender(
        <TooltipBoundingBox
          {...defaultProps}
          viewBox={viewBox}
          lastBoundingBox={largerBox}
          coordinate={{ x: 85, y: 2 }}
        />,
      );
      // 85 + 30 overflows the viewBox width, so the tooltip moves to the left of the coordinate
      expect(getWrapper().style.transform).toBe('translate(55px, 2px)');

      rerender(
        <TooltipBoundingBox
          {...defaultProps}
          viewBox={viewBox}
          lastBoundingBox={emptyBox}
          coordinate={{ x: 85, y: 2 }}
          active={false}
        />,
      );
      expect(getWrapper().style.transform).toBe('translate(55px, 2px)');

      rerender(
        <TooltipBoundingBox
          {...defaultProps}
          viewBox={viewBox}
          lastBoundingBox={emptyBox}
          coordinate={{ x: 85, y: 60 }}
        />,
      );
      expect(getWrapper().style.transform).toBe('translate(55px, 60px)');
    });

    it('should stay above the coordinate when the mouse moves back by a few pixels', () => {
      const { rerender } = render(
        <TooltipBoundingBox
          {...defaultProps}
          viewBox={viewBox}
          lastBoundingBox={boxWithSize}
          coordinate={{ x: 1, y: 92 }}
        />,
      );
      expect(getWrapper().style.transform).toBe('translate(1px, 82px)');

      rerender(
        <TooltipBoundingBox
          {...defaultProps}
          viewBox={viewBox}
          lastBoundingBox={boxWithSize}
          coordinate={{ x: 1, y: 88 }}
        />,
      );
      expect(getWrapper().style.transform).toBe('translate(1px, 78px)');
    });

    it('should go back below the coordinate when there is clearly room again', () => {
      const { rerender } = render(
        <TooltipBoundingBox
          {...defaultProps}
          viewBox={viewBox}
          lastBoundingBox={boxWithSize}
          coordinate={{ x: 1, y: 92 }}
        />,
      );
      expect(getWrapper().style.transform).toBe('translate(1px, 82px)');

      rerender(
        <TooltipBoundingBox
          {...defaultProps}
          viewBox={viewBox}
          lastBoundingBox={boxWithSize}
          coordinate={{ x: 1, y: 60 }}
        />,
      );
      expect(getWrapper().style.transform).toBe('translate(1px, 60px)');
    });

    it('should stay on the other side when the tooltip covers the coordinate there', () => {
      const wideBox = { width: 60, height: 10, left: 0, top: 0 };
      const { rerender } = render(
        <TooltipBoundingBox
          {...defaultProps}
          viewBox={viewBox}
          lastBoundingBox={wideBox}
          offset={10}
          coordinate={{ x: 31, y: 2 }}
        />,
      );
      expect(getWrapper().style.transform).toBe('translate(0px, 12px)');

      rerender(
        <TooltipBoundingBox
          {...defaultProps}
          viewBox={viewBox}
          lastBoundingBox={wideBox}
          offset={10}
          coordinate={{ x: 29, y: 2 }}
        />,
      );
      expect(getWrapper().style.transform).toBe('translate(0px, 12px)');
    });

    it('should not move when a negative offset places the tooltip before the coordinate', () => {
      render(
        <TooltipBoundingBox
          {...defaultProps}
          viewBox={viewBox}
          lastBoundingBox={boxWithSize}
          offset={-15}
          coordinate={{ x: 90, y: 90 }}
        />,
      );
      expect(getWrapper().style.transform).toBe('translate(75px, 75px)');
    });

    it('should choose the side again when the chart or the tooltip changes its size', () => {
      const props = { ...defaultProps, coordinate: { x: 1, y: 92 } };
      const { rerender } = render(<TooltipBoundingBox {...props} viewBox={viewBox} lastBoundingBox={boxWithSize} />);
      expect(getWrapper().style.transform).toBe('translate(1px, 82px)');

      rerender(<TooltipBoundingBox {...props} viewBox={{ ...viewBox, height: 105 }} lastBoundingBox={boxWithSize} />);
      expect(getWrapper().style.transform).toBe('translate(1px, 92px)');

      rerender(<TooltipBoundingBox {...props} viewBox={viewBox} lastBoundingBox={boxWithSize} />);
      expect(getWrapper().style.transform).toBe('translate(1px, 82px)');

      rerender(<TooltipBoundingBox {...props} viewBox={viewBox} lastBoundingBox={{ width: 10, height: 5 }} />);
      expect(getWrapper().style.transform).toBe('translate(1px, 92px)');
    });

    it('should choose the side again when the tooltip was hidden in between', () => {
      const props = { ...defaultProps, viewBox, lastBoundingBox: boxWithSize };
      const { rerender } = render(<TooltipBoundingBox {...props} coordinate={{ x: 1, y: 92 }} />);
      expect(getWrapper().style.transform).toBe('translate(1px, 82px)');

      rerender(<TooltipBoundingBox {...props} coordinate={{ x: 1, y: 92 }} active={false} />);
      rerender(<TooltipBoundingBox {...props} coordinate={{ x: 1, y: 88 }} />);
      expect(getWrapper().style.transform).toBe('translate(1px, 88px)');
    });

    it('should not move when reverseDirection makes the current side the normal side', () => {
      const props = {
        ...defaultProps,
        viewBox: { ...viewBox, height: 30 },
        lastBoundingBox: boxWithSize,
        coordinate: { x: 1, y: 22 },
      };
      const { rerender } = render(<TooltipBoundingBox {...props} />);
      expect(getWrapper().style.transform).toBe('translate(1px, 12px)');

      rerender(<TooltipBoundingBox {...props} reverseDirection={{ x: false, y: true }} />);
      expect(getWrapper().style.transform).toBe('translate(1px, 12px)');
    });

    it('should choose the side again for every coordinate when the tooltip does not follow the mouse', () => {
      const props = { ...defaultProps, viewBox, lastBoundingBox: boxWithSize, isFollowingMouse: false };
      const { rerender } = render(<TooltipBoundingBox {...props} coordinate={{ x: 1, y: 92 }} />);
      expect(getWrapper().style.transform).toBe('translate(1px, 82px)');

      rerender(<TooltipBoundingBox {...props} coordinate={{ x: 1, y: 88 }} />);
      expect(getWrapper().style.transform).toBe('translate(1px, 88px)');
    });
  });
});
