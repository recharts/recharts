import React from 'react';
import { describe, expect, expectTypeOf, it } from 'vitest';
import { rechartsTestRender } from '../../helper/createSelectorTestCase';
import {
  RadialBar,
  RadialBarChart,
  RadialBarDataItem,
  getRelativeCoordinate,
  matchByDataKey,
  AnimationItem,
} from '../../../src';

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

describe('RadialBar with strong typing', () => {
  describe('with all implicit types', () => {
    it('should render RadialBar with correct data and correct dataKey', () => {
      const { container } = rechartsTestRender(
        <RadialBarChart data={data} width={400} height={400}>
          <RadialBar dataKey="value" isAnimationActive={false} />
        </RadialBarChart>,
      );
      expect(container.querySelectorAll('.recharts-radial-bar-sector').length).toBeGreaterThan(0);
    });

    it('should allow incorrect or non-existent dataKeys in implicit mode', () => {
      rechartsTestRender(
        <RadialBarChart data={data} width={400} height={400}>
          <RadialBar dataKey="name" isAnimationActive={false} />
          <RadialBar dataKey="foo" isAnimationActive={false} />
        </RadialBarChart>,
      );
    });
  });

  describe('with explicit RadialBar type parameters', () => {
    it('should allow correct dataKey when typed explicitly', () => {
      rechartsTestRender(
        <RadialBarChart data={data} width={400} height={400}>
          <RadialBar<ExampleDataPoint> dataKey="value" isAnimationActive={false} />
          <RadialBar<ExampleDataPoint> dataKey={(entry: ExampleDataPoint) => entry.value} isAnimationActive={false} />
        </RadialBarChart>,
      );
    });

    it('should show errors when dataKey does not match explicit typing', () => {
      rechartsTestRender(
        <RadialBarChart data={data} width={400} height={400}>
          {/* @ts-expect-error TypeScript is correct here - the dataKey does not match and this should be an error */}
          <RadialBar<ExampleDataPoint, number> dataKey="name" isAnimationActive={false} />
          <RadialBar<ExampleDataPoint, number>
            /* @ts-expect-error TypeScript is correct here - the dataKey return type does not match and this should be an error */
            dataKey={(entry: ExampleDataPoint) => entry.name}
            isAnimationActive={false}
          />
        </RadialBarChart>,
      );
    });
  });
});

describe('RadialBar event handlers', () => {
  it('should allow calling getRelativeCoordinate with the type provided by Recharts event handler', () => {
    return (
      <RadialBarChart>
        <RadialBar
          dataKey="foo"
          onClick={(_data: RadialBarDataItem, _i: number, e) => getRelativeCoordinate(e)}
          onMouseDown={(_data: RadialBarDataItem, _i: number, e) => getRelativeCoordinate(e)}
          onMouseUp={(_data: RadialBarDataItem, _i: number, e) => getRelativeCoordinate(e)}
          onMouseMove={(_data: RadialBarDataItem, _i: number, e) => getRelativeCoordinate(e)}
          onMouseLeave={(_data: RadialBarDataItem, _i: number, e) => getRelativeCoordinate(e)}
          onMouseOver={(_data: RadialBarDataItem, _i: number, e) => getRelativeCoordinate(e)}
          onMouseOut={(_data: RadialBarDataItem, _i: number, e) => getRelativeCoordinate(e)}
          onMouseEnter={(_data: RadialBarDataItem, _i: number, e) => getRelativeCoordinate(e)}
          onTouchStart={(_data: RadialBarDataItem, _i: number, e) => getRelativeCoordinate(e)}
          onTouchMove={(_data: RadialBarDataItem, _i: number, e) => getRelativeCoordinate(e)}
          onTouchEnd={(_data: RadialBarDataItem, _i: number, e) => getRelativeCoordinate(e)}
        />
      </RadialBarChart>
    );
  });
});

describe('RadialBar animationMatchBy item type', () => {
  it('should default the item payload to any', () => {
    expectTypeOf<RadialBarDataItem['payload']>().toBeAny();
    return (
      <RadialBarChart>
        <RadialBar dataKey="value" animationMatchBy={item => item.payload.anything} />
        <RadialBar dataKey="value" animationMatchBy={(item: RadialBarDataItem) => item.payload.anything} />
      </RadialBarChart>
    );
  });

  it('should carry the data point type to the item payload', () => {
    expectTypeOf<RadialBarDataItem<ExampleDataPoint>['payload']>().toEqualTypeOf<ExampleDataPoint | undefined>();
    return (
      <RadialBarChart>
        <RadialBar<ExampleDataPoint, number>
          dataKey="value"
          animationMatchBy={item => {
            expectTypeOf(item.payload).toEqualTypeOf<ExampleDataPoint | undefined>();
            return item.payload?.name ?? null;
          }}
        />
        <RadialBar<ExampleDataPoint, number>
          dataKey="value"
          // @ts-expect-error the payload has no such property
          animationMatchBy={item => item.payload?.nonexistent}
        />
        <RadialBar<ExampleDataPoint, number> dataKey="value" animationMatchBy={matchByDataKey('name')} />
      </RadialBarChart>
    );
  });
});

describe('RadialBar animationInterpolateFn item type', () => {
  it('should default the item payload to any', () => {
    return (
      <RadialBarChart>
        <RadialBar
          dataKey="value"
          animationInterpolateFn={items => {
            const first = items?.[0];
            if (first?.status === 'added') {
              expectTypeOf(first.next.payload).toBeAny();
            }
            return [];
          }}
        />
      </RadialBarChart>
    );
  });

  it('should carry the data point type to the item payload', () => {
    return (
      <RadialBarChart>
        <RadialBar<ExampleDataPoint, number>
          dataKey="value"
          animationInterpolateFn={(items, animationElapsedTime) => {
            expectTypeOf(items).toEqualTypeOf<ReadonlyArray<
              AnimationItem<RadialBarDataItem<ExampleDataPoint>>
            > | null>();
            const first = items?.[0];
            if (first?.status === 'added') {
              expectTypeOf(first.next.payload).toEqualTypeOf<ExampleDataPoint | undefined>();
            }
            return (items ?? []).flatMap(item =>
              item.status === 'removed' || animationElapsedTime < 1 ? [] : [item.next],
            );
          }}
        />
      </RadialBarChart>
    );
  });
});
