import { Series } from 'victory-vendor/d3-shape';
import { StackId } from '../ChartUtils';
import { GraphicalItemId } from '../../state/graphicalItemsSlice';
import type { StackedGraphicalItem } from '../../state/types/StackedGraphicalItem';

/*
 * So chart stacks come in layers:
 *
 * - The top layer is the stack itself, which is a collection of series. The stack is identified by the `StackId` of the stack.
 *   The StackId is defined by the `stackId` prop of the graphical items.
 *   A typical stacked chart will have a single stack, but Recharts allows for multiple stacks.
 *
 * - One stack will have multiple series, which are the individual data series that make up the stack.
 *   This is the second layer of the stack.
 *   One series is represented by a single `GraphicalItem` in the stack.
 *   This function returns the identifier for the series.
 *
 * - Finally the third layer is the data point itself, which is a tuple of two numbers.
 */

/**
 * Collection of all stacks in the chart.
 * A simple stacked chart will have a single stack. Recharts allows for multiple stacks.
 * In a chart without stacks, this will be an empty object.
 */
export type AllStackGroups = Record<StackId, StackGroup>;

/**
 * One stack group is a collection of series that are stacked together.
 * The stack series and graphical items are joined by the StackSeriesIdentifier.
 *
 * Bar, Area, and RadialBar are the only graphical items that support stacking
 * (see MaybeStackedGraphicalItem's usages), and a stack is always populated from
 * exactly one of the cartesian (Area | Bar) or polar (RadialBar) domains, never a mix -
 * so this union lets selectors narrow by `item.type` without an unsafe cast.
 */
export type StackGroup = {
  readonly stackedData: ReadonlyArray<StackSeries>;
  readonly graphicalItems: ReadonlyArray<StackedGraphicalItem>;
};

/**
 * Stack series is a collection of data points. This represents one individual graphical item in the stack.
 * There are presumably other series in the stack, which are represented by other `StackSeries` objects
 * that this object will not know about.
 * The points are in the order of the data of the graphical item: point at index 2 belongs to the data entry at index 2.
 * That means the same index in two series can point to two different categories, if the items have their own data.
 * Points that stack on each other have the same `data`.
 * The coordinates of the data points in the series already include the baseline of the previous series in the stack.
 */
export type StackSeries = Series<StackDataPoint, StackSeriesIdentifier>;

/**
 * Stack data point is a tuple of two numbers:
 * first, where the previous stack series ended,
 * and second, where the current stack series ends.
 * This allows for setting the baseline of the next series in the stack.
 */
export type StackDataPoint = [number, number];

/**
 * Identifier for a series in the stack.
 * Used to join the stack series with the graphical items in the stack.
 */
export type StackSeriesIdentifier = GraphicalItemId;
