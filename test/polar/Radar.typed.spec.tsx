import React from 'react';
import { describe, expect, expectTypeOf, it } from 'vitest';
import { rechartsTestRender } from '../helper/createSelectorTestCase';
import {
  RadarProps,
  InternalRadarProps,
  Radar,
  RadarChart,
  getRelativeCoordinate,
  RadarPoint,
  matchByDataKey,
  AnimationItem,
} from '../../src';

type ExampleDataPoint = {
  value: number;
  name: string;
};

const data: ReadonlyArray<ExampleDataPoint> = [
  { value: 100, name: 'a' },
  { value: 80, name: 'b' },
  { value: 60, name: 'c' },
  { value: 40, name: 'd' },
  { value: 20, name: 'e' },
];

describe('Radar with strong typing', () => {
  describe('with all implicit types', () => {
    it('should render Radar with correct data and correct dataKey', () => {
      const { container } = rechartsTestRender(
        <RadarChart data={data} width={400} height={400}>
          <Radar dataKey="value" isAnimationActive={false} />
        </RadarChart>,
      );
      expect(container.querySelectorAll('.recharts-radar-polygon')).toHaveLength(1);
    });

    it('should allow incorrect or non-existent dataKeys in implicit mode', () => {
      rechartsTestRender(
        <RadarChart data={data} width={400} height={400}>
          <Radar dataKey="name" isAnimationActive={false} />
          <Radar dataKey="foo" isAnimationActive={false} />
        </RadarChart>,
      );
    });
  });

  describe('with explicit Radar type parameters', () => {
    it('should allow correct dataKey when typed explicitly', () => {
      rechartsTestRender(
        <RadarChart data={data} width={400} height={400}>
          <Radar<ExampleDataPoint> dataKey="value" isAnimationActive={false} />
          <Radar<ExampleDataPoint> dataKey={(entry: ExampleDataPoint) => entry.value} isAnimationActive={false} />
        </RadarChart>,
      );
    });

    it('should show errors when dataKey does not match explicit typing', () => {
      rechartsTestRender(
        <RadarChart data={data} width={400} height={400}>
          {/* @ts-expect-error TypeScript is correct here - the dataKey does not match and this should be an error */}
          <Radar<ExampleDataPoint, number> dataKey="name" isAnimationActive={false} />
          <Radar<ExampleDataPoint, number>
            /* @ts-expect-error TypeScript is correct here - the dataKey return type does not match and this should be an error */
            dataKey={(entry: ExampleDataPoint) => entry.name}
            isAnimationActive={false}
          />
        </RadarChart>,
      );
    });
  });
});

describe('Radar event handlers', () => {
  it('should forward mouse enter and leave events from the polygon path', () => {
    type Handler = NonNullable<RadarProps['onMouseEnter' | 'onMouseLeave']>;
    expectTypeOf<Parameters<Handler>[1]>().toEqualTypeOf<React.MouseEvent<SVGPathElement>>();
  });

  it('should allow calling getRelativeCoordinate with the type provided by Recharts event handler', () => {
    return (
      <RadarChart width={100} height={100}>
        <Radar
          dataKey="foo"
          onClick={e => getRelativeCoordinate(e)}
          onMouseDown={e => getRelativeCoordinate(e)}
          onMouseUp={e => getRelativeCoordinate(e)}
          onMouseMove={e => getRelativeCoordinate(e)}
          onMouseLeave={(_data: InternalRadarProps, e) => getRelativeCoordinate(e)}
          onMouseOver={e => getRelativeCoordinate(e)}
          onMouseOut={e => getRelativeCoordinate(e)}
          onMouseEnter={(_data: InternalRadarProps, e) => getRelativeCoordinate(e)}
          onTouchStart={e => getRelativeCoordinate(e)}
          onTouchMove={e => getRelativeCoordinate(e)}
          onTouchEnd={e => getRelativeCoordinate(e)}
        />
      </RadarChart>
    );
  });
});

describe('Radar animationMatchBy item type', () => {
  it('should default the item payload to any', () => {
    expectTypeOf<RadarPoint['payload']>().toBeAny();
    return (
      <RadarChart>
        <Radar dataKey="value" animationMatchBy={item => item.payload.anything} />
        <Radar dataKey="value" animationMatchBy={(item: RadarPoint) => item.payload.anything} />
      </RadarChart>
    );
  });

  it('should carry the data point type to the item payload', () => {
    expectTypeOf<RadarPoint<ExampleDataPoint>['payload']>().toEqualTypeOf<ExampleDataPoint | undefined>();
    return (
      <RadarChart>
        <Radar<ExampleDataPoint, number>
          dataKey="value"
          animationMatchBy={item => {
            expectTypeOf(item.payload).toEqualTypeOf<ExampleDataPoint | undefined>();
            return item.payload?.name ?? null;
          }}
        />
        <Radar<ExampleDataPoint, number>
          dataKey="value"
          // @ts-expect-error the payload has no such property
          animationMatchBy={item => item.payload?.nonexistent}
        />
        <Radar<ExampleDataPoint, number> dataKey="value" animationMatchBy={matchByDataKey('name')} />
      </RadarChart>
    );
  });
});

describe('Radar animationInterpolateFn item type', () => {
  it('should default the item payload to any', () => {
    return (
      <RadarChart>
        <Radar
          dataKey="value"
          animationInterpolateFn={items => {
            const first = items?.[0];
            if (first?.status === 'added') {
              expectTypeOf(first.next.payload).toBeAny();
            }
            return [];
          }}
        />
      </RadarChart>
    );
  });

  it('should carry the data point type to the item payload', () => {
    return (
      <RadarChart>
        <Radar<ExampleDataPoint, number>
          dataKey="value"
          animationInterpolateFn={(items, animationElapsedTime) => {
            expectTypeOf(items).toEqualTypeOf<ReadonlyArray<AnimationItem<RadarPoint<ExampleDataPoint>>> | null>();
            const first = items?.[0];
            if (first?.status === 'added') {
              expectTypeOf(first.next.payload).toEqualTypeOf<ExampleDataPoint | undefined>();
            }
            return (items ?? []).flatMap(item =>
              item.status === 'removed' || animationElapsedTime < 1 ? [] : [item.next],
            );
          }}
        />
      </RadarChart>
    );
  });
});
