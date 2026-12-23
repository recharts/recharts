import React from 'react';
import { describe, expect, it } from 'vitest';
import { PolarAngleAxis, PolarRadiusAxis, RadialBar, RadialBarChart, Tooltip } from '../../../src';
import { createSelectorTestCase } from '../../helper/createSelectorTestCase';
import { selectPolarAxisDomain, selectPolarStackGroups } from '../../../src/state/selectors/polarSelectors';
import { RechartsRootState } from '../../../src/state/store';
import { expectLastCalledWith } from '../../helper/expectLastCalledWith';

/**
 * Reads the outer arc of a sector path, `M x,y A rx,ry,rot,large,sweep,x2,y2 ...`,
 * and returns the angle of its end point in degrees, counterclockwise from 3 o'clock.
 */
function getEndAngleOfOuterArc(d: string, cx: number, cy: number): number {
  const match = /A\s*[\d.]+,[\d.]+,[\d.-]+,\s*[01],\s*[01],\s*([\d.-]+),\s*([\d.-]+)/.exec(d);
  if (match == null) {
    throw new Error(`No arc found in ${d}`);
  }
  const degrees = (Math.atan2(cy - Number(match[2]), Number(match[1]) - cx) * 180) / Math.PI;
  return (degrees + 360) % 360;
}

/**
 * https://github.com/recharts/recharts/issues/8159
 * The numeric axis of a stacked RadialBarChart must cover the stack totals,
 * not the largest single value.
 */
const data = [
  { name: 'A', a: 20, b: 20 },
  { name: 'B', a: 30, b: 0 },
];

describe('RadialBarChart stacked numeric domain', () => {
  describe('layout=radial', () => {
    const renderTestCase = createSelectorTestCase(({ children }) => (
      <RadialBarChart width={400} height={400} data={data}>
        <PolarAngleAxis type="number" />
        <PolarRadiusAxis dataKey="name" type="category" />
        <RadialBar dataKey="a" stackId="s" isAnimationActive={false} />
        <RadialBar dataKey="b" stackId="s" isAnimationActive={false} />
        {children}
      </RadialBarChart>
    ));

    it('should make the angle axis domain cover the largest stack total', () => {
      const { spy } = renderTestCase(state => selectPolarAxisDomain(state, 'angleAxis', 0));
      expect(spy).toHaveBeenLastCalledWith([0, 40]);
    });

    it('should end each stack at the angle that matches its own total', () => {
      const { container } = renderTestCase();
      // The sector of series `a` in stack B covers 30 of the 40 domain: 270 degrees.
      const sectorB = container.querySelector('.recharts-radial-bar-sector[name="B"]');
      expect(sectorB).not.toBeNull();
      expect(getEndAngleOfOuterArc(sectorB?.getAttribute('d') ?? '', 200, 200)).toBeCloseTo(270, 0);
    });
  });

  describe('layout=centric', () => {
    const renderTestCase = createSelectorTestCase(({ children }) => (
      <RadialBarChart width={400} height={400} data={data} layout="centric">
        <PolarAngleAxis dataKey="name" type="category" />
        <PolarRadiusAxis type="number" />
        <RadialBar dataKey="a" stackId="s" isAnimationActive={false} />
        <RadialBar dataKey="b" stackId="s" isAnimationActive={false} />
        {children}
      </RadialBarChart>
    ));

    it('should make the radius axis domain cover the largest stack total', () => {
      const { spy } = renderTestCase(state => selectPolarAxisDomain(state, 'radiusAxis', 0));
      expect(spy).toHaveBeenLastCalledWith([0, 40]);
    });
  });

  describe('when the user sets a domain', () => {
    const renderTestCase = createSelectorTestCase(({ children }) => (
      <RadialBarChart width={400} height={400} data={data}>
        <PolarAngleAxis type="number" domain={[0, 100]} />
        <PolarRadiusAxis dataKey="name" type="category" />
        <RadialBar dataKey="a" stackId="s" isAnimationActive={false} />
        <RadialBar dataKey="b" stackId="s" isAnimationActive={false} />
        {children}
      </RadialBarChart>
    ));

    it('should keep the user domain', () => {
      const { spy } = renderTestCase(state => selectPolarAxisDomain(state, 'angleAxis', 0));
      expect(spy).toHaveBeenLastCalledWith([0, 100]);
    });
  });

  describe('without stackId', () => {
    const renderTestCase = createSelectorTestCase(({ children }) => (
      <RadialBarChart width={400} height={400} data={data}>
        <PolarAngleAxis type="number" />
        <PolarRadiusAxis dataKey="name" type="category" />
        <RadialBar dataKey="a" isAnimationActive={false} />
        <RadialBar dataKey="b" isAnimationActive={false} />
        {children}
      </RadialBarChart>
    ));

    it('should still use the largest single value', () => {
      const { spy } = renderTestCase(state => selectPolarAxisDomain(state, 'angleAxis', 0));
      expect(spy).toHaveBeenLastCalledWith([0, 30]);
    });
  });

  describe('when Tooltip uses a non-default axisId', () => {
    const tooltipData = [
      { name: 'A', other: 'x', a: 20, b: 20 },
      { name: 'B', other: 'x', a: 30, b: 0 },
    ];
    const renderTestCase = createSelectorTestCase(({ children }) => (
      <RadialBarChart width={400} height={400} data={tooltipData}>
        <PolarAngleAxis type="number" />
        <PolarRadiusAxis radiusAxisId={0} dataKey="name" type="category" allowDuplicatedCategory={false} />
        <PolarRadiusAxis radiusAxisId={1} dataKey="other" type="category" allowDuplicatedCategory={false} />
        <RadialBar dataKey="a" stackId="s" radiusAxisId={0} isAnimationActive={false} />
        <RadialBar dataKey="b" stackId="s" radiusAxisId={0} isAnimationActive={false} />
        <Tooltip axisId={1} />
        {children}
      </RadialBarChart>
    ));

    it('should key stacked data by the items category axis, not by the Tooltip axis', () => {
      const { spy } = renderTestCase((state: RechartsRootState) => selectPolarStackGroups(state, 'angleAxis', 0));
      expectLastCalledWith(spy, {
        s: expect.objectContaining({
          stackedData: expect.toBeRechartsStackedData([
            [
              [0, 20],
              [0, 30],
            ],
            [
              [20, 40],
              [30, 30],
            ],
          ]),
        }),
      });
    });

    it('should keep the stacked numeric domain', () => {
      const { spy } = renderTestCase(state => selectPolarAxisDomain(state, 'angleAxis', 0));
      expect(spy).toHaveBeenLastCalledWith([0, 40]);
    });
  });
});
