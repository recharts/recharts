import React from 'react';
import { describe, expect, it } from 'vitest';
import { render } from '@testing-library/react';
import { Area, AreaChart, Bar, BarChart, Line, LineChart, Scatter, ScatterChart, XAxis, YAxis } from '../../src';
import { assertNotNull } from '../helper/assertNotNull';
import { pageData } from '../../storybook/stories/data';

function selectAllClipPaths(container: Element | null): ReadonlyArray<SVGRectElement> {
  assertNotNull(container);
  /*
   * Something somewhere in one of the jsdom bumps broke this selector so if this were just a good old
   * `container.querySelectorAll('clipPath rect')` then that returns no results.
   * But if we split it into two chained calls then it works perfectly fine!
   */
  const clipPaths = container.querySelectorAll('clipPath');
  return Array.from(clipPaths).flatMap(clipPath => Array.from(clipPath.querySelectorAll('rect')));
}

function expectClipPathDimensions(
  clipPathElement: Element,
  expectedDimensions: { x: string; y: string; width: string; height: string },
) {
  const actualDimensions = {
    x: clipPathElement.getAttribute('x'),
    y: clipPathElement.getAttribute('y'),
    width: clipPathElement.getAttribute('width'),
    height: clipPathElement.getAttribute('height'),
  };
  expect(actualDimensions).toEqual(expectedDimensions);
}

function expectClipPath(
  container: Element | null,
  expectedDimensions: { x: string; y: string; width: string; height: string },
) {
  assertNotNull(container);
  const allClipPaths = selectAllClipPaths(container);
  expect(allClipPaths).toHaveLength(1);
  const clipPath = allClipPaths[0];
  assertNotNull(clipPath);
  expectClipPathDimensions(clipPath, expectedDimensions);
}

describe('clip paths', () => {
  describe('in chart root', () => {
    it('should render clipPath with rect based on margin', () => {
      const { container } = render(
        <BarChart width={500} height={500} margin={{ top: 11, right: 22, bottom: 44, left: 99 }} />,
      );
      expectClipPath(container, {
        height: '445',
        width: '379',
        x: '99',
        y: '11',
      });
    });
  });

  describe('in Line', () => {
    it('should render no clipPaths by default, and not clip the curve', () => {
      const { container } = render(
        <LineChart width={500} height={500} margin={{ top: 11, right: 22, bottom: 44, left: 99 }} data={pageData}>
          <Line dataKey="pv" />
        </LineChart>,
      );
      const line = container.querySelector('.recharts-line');
      expect(selectAllClipPaths(line)).toHaveLength(0);
      const curve = container.querySelector('.recharts-line-curve');
      assertNotNull(curve);
      expect(curve.getAttribute('clip-path')).toEqual(null);
    });

    it('should clip in X dimension if xAxis has allowDataOverflow = true, and should clip the curve', () => {
      const { container } = render(
        <LineChart width={500} height={500} margin={{ top: 11, right: 22, bottom: 44, left: 99 }} data={pageData}>
          <Line dataKey="pv" />
          <XAxis allowDataOverflow />
        </LineChart>,
      );
      const line = container.querySelector('.recharts-line');
      const allClipPaths = selectAllClipPaths(line);
      expect(allClipPaths).toHaveLength(2);
      expectClipPathDimensions(allClipPaths[0], {
        height: '830',
        width: '379',
        x: '99',
        y: '-196.5',
      });
      // The dots clipPath is always there; the dots use it only with clipDot = false. It is sized for the active dot (r=4, strokeWidth=2).
      expectClipPathDimensions(allClipPaths[1], {
        height: '830',
        width: '389',
        x: '94',
        y: '-196.5',
      });
      assertNotNull(line);
      const clipPath = line.querySelector('clipPath');
      assertNotNull(clipPath);
      const clipPathId = clipPath.getAttribute('id');
      expect(clipPathId).toEqual(expect.stringMatching(/clipPath-recharts-line-[:a-z]+/));
      const curve = container.querySelector('.recharts-line-curve');
      assertNotNull(curve);
      expect(curve.getAttribute('clip-path')).toEqual(`url(#${clipPathId})`);
    });

    it('should clip in Y dimension if yAxis has allowDataOverflow = true', () => {
      const { container } = render(
        <LineChart width={500} height={500} margin={{ top: 11, right: 22, bottom: 44, left: 99 }} data={pageData}>
          <Line dataKey="pv" />
          <YAxis allowDataOverflow />
        </LineChart>,
      );
      const line = container.querySelector('.recharts-line');
      const allClipPaths = selectAllClipPaths(line);
      expect(allClipPaths).toHaveLength(2);
      expectClipPathDimensions(allClipPaths[0], {
        height: '445',
        width: '638',
        x: '-0.5',
        y: '11',
      });
      // The dots clipPath is always there; the dots use it only with clipDot = false. It is sized for the active dot (r=4, strokeWidth=2).
      expectClipPathDimensions(allClipPaths[1], {
        height: '455',
        width: '638',
        x: '-0.5',
        y: '6',
      });
    });

    it('should clip in both dimensions if both axes have allowDataOverflow = true', () => {
      const { container } = render(
        <LineChart width={500} height={500} margin={{ top: 11, right: 22, bottom: 44, left: 99 }} data={pageData}>
          <Line dataKey="pv" />
          <XAxis allowDataOverflow />
          <YAxis allowDataOverflow />
        </LineChart>,
      );
      const line = container.querySelector('.recharts-line');
      const allClipPaths = selectAllClipPaths(line);
      expect(allClipPaths).toHaveLength(2);
      expectClipPathDimensions(allClipPaths[0], {
        height: '415',
        width: '319',
        x: '159',
        y: '11',
      });
      // The dots clipPath is always there; the dots use it only with clipDot = false. It is sized for the active dot (r=4, strokeWidth=2).
      expectClipPathDimensions(allClipPaths[1], {
        height: '425',
        width: '329',
        x: '154',
        y: '6',
      });
    });

    it('should pad the dots clipPath only in the clipped dimension when dot has clipDot = false', () => {
      const { container } = render(
        <LineChart width={500} height={500} margin={{ top: 11, right: 22, bottom: 44, left: 99 }} data={pageData}>
          <Line dataKey="uv" dot={{ clipDot: false }} />
          <YAxis allowDataOverflow />
        </LineChart>,
      );
      const line = container.querySelector('.recharts-line');
      const allClipPaths = selectAllClipPaths(line);
      expect(allClipPaths).toHaveLength(2);
      expectClipPathDimensions(allClipPaths[1], {
        height: '455',
        width: '638',
        x: '-0.5',
        y: '6',
      });
    });

    it('should change the dimensions of the second clipPath based on strokeWidth', () => {
      const { container } = render(
        <LineChart width={500} height={500} margin={{ top: 11, right: 22, bottom: 44, left: 99 }} data={pageData}>
          <Line dataKey="uv" dot={{ strokeWidth: 13, clipDot: false }} />
          <YAxis allowDataOverflow />
        </LineChart>,
      );
      const line = container.querySelector('.recharts-line');
      const allClipPaths = selectAllClipPaths(line);
      expect(allClipPaths).toHaveLength(2);
      expectClipPathDimensions(allClipPaths[1], {
        height: '464',
        width: '638',
        x: '-0.5',
        y: '1.5',
      });
    });

    it('should change the dimensions of the second clipPath based on r', () => {
      const { container } = render(
        <LineChart width={500} height={500} margin={{ top: 11, right: 22, bottom: 44, left: 99 }} data={pageData}>
          <Line dataKey="uv" dot={{ r: 5, clipDot: false }} />
          <YAxis allowDataOverflow />
        </LineChart>,
      );
      const line = container.querySelector('.recharts-line');
      const allClipPaths = selectAllClipPaths(line);
      expect(allClipPaths).toHaveLength(2);
      expectClipPathDimensions(allClipPaths[1], {
        height: '456',
        width: '638',
        x: '-0.5',
        y: '5.5',
      });
    });

    it('should size the dots clipPath with the strokeWidth that the dots inherit from the Line', () => {
      const { container } = render(
        <LineChart width={500} height={500} margin={{ top: 11, right: 22, bottom: 44, left: 99 }} data={pageData}>
          <Line dataKey="uv" strokeWidth={10} dot={{ clipDot: false }} />
          <YAxis allowDataOverflow />
        </LineChart>,
      );
      const allClipPaths = selectAllClipPaths(container.querySelector('.recharts-line'));
      expect(allClipPaths).toHaveLength(2);
      // r=3 and strokeWidth=10: the dots are 16 px across
      expectClipPathDimensions(allClipPaths[1], {
        height: '461',
        width: '638',
        x: '-0.5',
        y: '3',
      });
    });

    it('should size the dots clipPath with the active dot, which shares it', () => {
      const { container } = render(
        <LineChart width={500} height={500} margin={{ top: 11, right: 22, bottom: 44, left: 99 }} data={pageData}>
          <Line dataKey="uv" strokeWidth={0} dot={{ clipDot: false }} activeDot={{ r: 3, strokeWidth: 2 }} />
          <YAxis allowDataOverflow />
        </LineChart>,
      );
      const allClipPaths = selectAllClipPaths(container.querySelector('.recharts-line'));
      // the dots are 6 px across, the active dot 8 px
      expectClipPathDimensions(allClipPaths[1], {
        height: '453',
        width: '638',
        x: '-0.5',
        y: '7',
      });
    });

    it('should size the dots clipPath without the active dot when activeDot is false', () => {
      const { container } = render(
        <LineChart width={500} height={500} margin={{ top: 11, right: 22, bottom: 44, left: 99 }} data={pageData}>
          <Line dataKey="uv" strokeWidth={0} dot={{ clipDot: false }} activeDot={false} />
          <YAxis allowDataOverflow />
        </LineChart>,
      );
      const allClipPaths = selectAllClipPaths(container.querySelector('.recharts-line'));
      // r=3 and strokeWidth=0: the dots are 6 px across
      expectClipPathDimensions(allClipPaths[1], {
        height: '451',
        width: '638',
        x: '-0.5',
        y: '8',
      });
    });

    it('should ignore a size that a data entry sets when it is not finite', () => {
      const data = pageData.map((entry, i) => (i === 2 ? { ...entry, r: '1e309', strokeWidth: Infinity } : entry));
      const { container } = render(
        <LineChart width={500} height={500} margin={{ top: 11, right: 22, bottom: 44, left: 99 }} data={data}>
          <Line dataKey="uv" dot={{ clipDot: false }} activeDot={false} />
          <YAxis allowDataOverflow />
        </LineChart>,
      );
      const allClipPaths = selectAllClipPaths(container.querySelector('.recharts-line'));
      // r=3 and strokeWidth=1: the dots are 7 px across
      expectClipPathDimensions(allClipPaths[1], {
        height: '452',
        width: '638',
        x: '-0.5',
        y: '7.5',
      });
    });

    it('should ignore a size that a data entry sets when it cannot be read as a number', () => {
      const data = pageData.map((entry, i) =>
        i === 2 ? { ...entry, r: Symbol('metadata'), strokeWidth: Object.create(null) } : entry,
      );
      const { container } = render(
        <LineChart width={500} height={500} margin={{ top: 11, right: 22, bottom: 44, left: 99 }} data={data}>
          <Line dataKey="uv" dot={false} activeDot={false} />
          <YAxis allowDataOverflow />
        </LineChart>,
      );
      const allClipPaths = selectAllClipPaths(container.querySelector('.recharts-line'));
      // r=3 and strokeWidth=1: the dots are 7 px across
      expectClipPathDimensions(allClipPaths[1], {
        height: '452',
        width: '638',
        x: '-0.5',
        y: '7.5',
      });
    });

    it('should size the dots clipPath with the largest dot that a data entry sets', () => {
      const data = pageData.map((entry, i) => (i === 2 ? { ...entry, r: 9 } : entry));
      const { container } = render(
        <LineChart width={500} height={500} margin={{ top: 11, right: 22, bottom: 44, left: 99 }} data={data}>
          <Line dataKey="uv" dot={{ clipDot: false }} />
          <YAxis allowDataOverflow />
        </LineChart>,
      );
      const allClipPaths = selectAllClipPaths(container.querySelector('.recharts-line'));
      expect(allClipPaths).toHaveLength(2);
      // r=9 and strokeWidth=1: the largest dot is 19 px across
      expectClipPathDimensions(allClipPaths[1], {
        height: '464',
        width: '638',
        x: '-0.5',
        y: '1.5',
      });
    });
  });

  describe('in Bar', () => {
    it('should render no clipPaths by default, and not clip its layer', () => {
      const { container } = render(
        <BarChart width={500} height={500} margin={{ top: 11, right: 22, bottom: 44, left: 99 }} data={pageData}>
          <Bar dataKey="pv" />
        </BarChart>,
      );
      const bar = container.querySelector('.recharts-bar');
      assertNotNull(bar);
      expect(selectAllClipPaths(bar)).toHaveLength(0);
      const layer = bar.querySelector('.recharts-bar-rectangles');
      assertNotNull(layer);
      expect(layer.getAttribute('clip-path')).toBe(null);
    });

    it('should clip in X dimension if xAxis has allowDataOverflow = true, and clip its layer', () => {
      const { container } = render(
        <BarChart width={500} height={500} margin={{ top: 11, right: 22, bottom: 44, left: 99 }} data={pageData}>
          <Bar dataKey="pv" />
          <XAxis allowDataOverflow />
        </BarChart>,
      );
      const bar = container.querySelector('.recharts-bar');
      expectClipPath(bar, {
        height: '830',
        width: '379',
        x: '99',
        y: '-196.5',
      });
      assertNotNull(bar);
      const clipPath = bar.querySelector('clipPath');
      assertNotNull(clipPath);
      const clipPathId = clipPath.getAttribute('id');
      expect(clipPathId).toEqual(expect.stringMatching(/clipPath-recharts-bar-[:a-z]+/));
      const layer = bar.querySelector('.recharts-bar-rectangles');
      assertNotNull(layer);
      expect(layer.getAttribute('clip-path')).toEqual(`url(#${clipPathId})`);
    });

    it('should clip in Y dimension if yAxis has allowDataOverflow = true', () => {
      const { container } = render(
        <BarChart width={500} height={500} margin={{ top: 11, right: 22, bottom: 44, left: 99 }} data={pageData}>
          <Bar dataKey="pv" />
          <YAxis allowDataOverflow />
        </BarChart>,
      );
      const bar = container.querySelector('.recharts-bar');
      expectClipPath(bar, {
        height: '445',
        width: '638',
        x: '-0.5',
        y: '11',
      });
    });

    it('should clip in both dimensions if both axes have allowDataOverflow = true', () => {
      const { container } = render(
        <BarChart width={500} height={500} margin={{ top: 11, right: 22, bottom: 44, left: 99 }} data={pageData}>
          <Bar dataKey="pv" />
          <XAxis allowDataOverflow />
          <YAxis allowDataOverflow />
        </BarChart>,
      );
      const bar = container.querySelector('.recharts-bar');
      expectClipPath(bar, {
        height: '415',
        width: '319',
        x: '159',
        y: '11',
      });
    });
  });

  describe('in Scatter', () => {
    it('should render no clipPaths by default, and not clip its layer', () => {
      const { container } = render(
        <ScatterChart width={500} height={500} margin={{ top: 11, right: 22, bottom: 44, left: 99 }} data={pageData}>
          <Scatter dataKey="pv" />
        </ScatterChart>,
      );
      const scatter = container.querySelector('.recharts-scatter');
      assertNotNull(scatter);
      expect(selectAllClipPaths(scatter)).toHaveLength(0);
      expect(scatter.getAttribute('clip-path')).toBe(null);
    });

    it('should clip in X dimension if xAxis has allowDataOverflow = true, and clip its layer', () => {
      const { container } = render(
        <ScatterChart width={500} height={500} margin={{ top: 11, right: 22, bottom: 44, left: 99 }} data={pageData}>
          <Scatter dataKey="pv" />
          <XAxis allowDataOverflow />
        </ScatterChart>,
      );
      const scatter = container.querySelector('.recharts-scatter');
      assertNotNull(scatter);
      expectClipPath(scatter, {
        height: '830',
        width: '379',
        x: '99',
        y: '-196.5',
      });
      const clipPath = scatter.querySelector('clipPath');
      assertNotNull(clipPath);
      const clipPathId = clipPath.getAttribute('id');
      expect(clipPathId).toEqual(expect.stringMatching(/clipPath-recharts-scatter-[:a-z]+/));
      expect(scatter.getAttribute('clip-path')).toEqual(`url(#${clipPathId})`);
    });

    it('should clip in Y dimension if yAxis has allowDataOverflow = true', () => {
      const { container } = render(
        <ScatterChart width={500} height={500} margin={{ top: 11, right: 22, bottom: 44, left: 99 }} data={pageData}>
          <Scatter dataKey="pv" />
          <YAxis allowDataOverflow />
        </ScatterChart>,
      );
      const scatter = container.querySelector('.recharts-scatter');
      expectClipPath(scatter, {
        height: '445',
        width: '638',
        x: '-0.5',
        y: '11',
      });
    });

    it('should clip in both dimensions if both axes have allowDataOverflow = true', () => {
      const { container } = render(
        <ScatterChart width={500} height={500} margin={{ top: 11, right: 22, bottom: 44, left: 99 }} data={pageData}>
          <Scatter dataKey="pv" />
          <XAxis allowDataOverflow />
          <YAxis allowDataOverflow />
        </ScatterChart>,
      );
      const scatter = container.querySelector('.recharts-scatter');
      expectClipPath(scatter, {
        height: '415',
        width: '319',
        x: '159',
        y: '11',
      });
    });
  });

  describe('in Area', () => {
    it('should render one animation clipPaths by default', () => {
      const { container } = render(
        <AreaChart width={500} height={500} margin={{ top: 11, right: 22, bottom: 44, left: 99 }} data={pageData}>
          <Area dataKey="pv" />
        </AreaChart>,
      );
      const area = container.querySelector('.recharts-area');
      expectClipPath(area, {
        height: '457',
        width: '0',
        x: '99',
        y: '0',
      });
    });

    it('should not render any clipPaths if isAnimationActive=false', () => {
      const { container } = render(
        <AreaChart width={500} height={500} margin={{ top: 11, right: 22, bottom: 44, left: 99 }} data={pageData}>
          <Area dataKey="pv" isAnimationActive={false} />
        </AreaChart>,
      );
      const area = container.querySelector('.recharts-area');
      expect(selectAllClipPaths(area)).toHaveLength(0);
    });

    it('should clip in X dimension if xAxis has allowDataOverflow = true', () => {
      const { container } = render(
        <AreaChart width={500} height={500} margin={{ top: 11, right: 22, bottom: 44, left: 99 }} data={pageData}>
          <Area dataKey="pv" />
          <XAxis allowDataOverflow />
        </AreaChart>,
      );
      const area = container.querySelector('.recharts-area');
      const allClipPaths = selectAllClipPaths(area);
      expect(allClipPaths).toHaveLength(3);
      expectClipPathDimensions(allClipPaths[0], {
        height: '830',
        width: '379',
        x: '99',
        y: '-196.5',
      });
      // The dots clipPath is always there; the dots use it only with clipDot = false. It is sized for the active dot (r=4, strokeWidth=2).
      expectClipPathDimensions(allClipPaths[1], {
        height: '830',
        width: '389',
        x: '94',
        y: '-196.5',
      });
    });

    it('should clip in Y dimension if yAxis has allowDataOverflow = true', () => {
      const { container } = render(
        <AreaChart width={500} height={500} margin={{ top: 11, right: 22, bottom: 44, left: 99 }} data={pageData}>
          <Area dataKey="pv" />
          <YAxis allowDataOverflow />
        </AreaChart>,
      );
      const area = container.querySelector('.recharts-area');
      const allClipPaths = selectAllClipPaths(area);
      expect(allClipPaths).toHaveLength(3);
      expectClipPathDimensions(allClipPaths[0], {
        height: '445',
        width: '638',
        x: '-0.5',
        y: '11',
      });
      // The dots clipPath is always there; the dots use it only with clipDot = false. It is sized for the active dot (r=4, strokeWidth=2).
      expectClipPathDimensions(allClipPaths[1], {
        height: '455',
        width: '638',
        x: '-0.5',
        y: '6',
      });
    });

    it('should clip in both dimensions if both axes have allowDataOverflow = true', () => {
      const { container } = render(
        <AreaChart width={500} height={500} margin={{ top: 11, right: 22, bottom: 44, left: 99 }} data={pageData}>
          <Area dataKey="pv" />
          <XAxis allowDataOverflow />
          <YAxis allowDataOverflow />
        </AreaChart>,
      );
      const area = container.querySelector('.recharts-area');
      const allClipPaths = selectAllClipPaths(area);
      expect(allClipPaths).toHaveLength(3);
      expectClipPathDimensions(allClipPaths[0], {
        height: '415',
        width: '319',
        x: '159',
        y: '11',
      });
      // The dots clipPath is always there; the dots use it only with clipDot = false. It is sized for the active dot (r=4, strokeWidth=2).
      expectClipPathDimensions(allClipPaths[1], {
        height: '425',
        width: '329',
        x: '154',
        y: '6',
      });
    });

    it('should pad the dots clipPath only in the clipped dimension when dot has clipDot = false', () => {
      const { container } = render(
        <AreaChart width={500} height={500} margin={{ top: 11, right: 22, bottom: 44, left: 99 }} data={pageData}>
          <Area dataKey="uv" dot={{ clipDot: false }} />
          <YAxis allowDataOverflow />
        </AreaChart>,
      );
      const area = container.querySelector('.recharts-area');
      const allClipPaths = selectAllClipPaths(area);
      expect(allClipPaths).toHaveLength(3);
      expectClipPathDimensions(allClipPaths[1], {
        height: '455',
        width: '638',
        x: '-0.5',
        y: '6',
      });
    });

    it('should change the dimensions of the second clipPath based on strokeWidth', () => {
      const { container } = render(
        <AreaChart width={500} height={500} margin={{ top: 11, right: 22, bottom: 44, left: 99 }} data={pageData}>
          <Area dataKey="uv" dot={{ strokeWidth: 13, clipDot: false }} />
          <YAxis allowDataOverflow />
        </AreaChart>,
      );
      const area = container.querySelector('.recharts-area');
      const allClipPaths = selectAllClipPaths(area);
      expect(allClipPaths).toHaveLength(3);
      expectClipPathDimensions(allClipPaths[1], {
        height: '464',
        width: '638',
        x: '-0.5',
        y: '1.5',
      });
    });

    it('should change the dimensions of the second clipPath based on r', () => {
      const { container } = render(
        <AreaChart width={500} height={500} margin={{ top: 11, right: 22, bottom: 44, left: 99 }} data={pageData}>
          <Area dataKey="uv" dot={{ r: 5, clipDot: false }} />
          <YAxis allowDataOverflow />
        </AreaChart>,
      );
      const area = container.querySelector('.recharts-area');
      const allClipPaths = selectAllClipPaths(area);
      expect(allClipPaths).toHaveLength(3);
      expectClipPathDimensions(allClipPaths[1], {
        height: '456',
        width: '638',
        x: '-0.5',
        y: '5.5',
      });
    });
  });
});
