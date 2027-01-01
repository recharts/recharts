import AxisIdsExample from './AxisIdsExample';
import axisIdsExampleSource from './AxisIdsExample?raw';
import { ChartExample } from '../types.ts';

export const axisIdsExamples = {
  AxisIdsExample: {
    Component: AxisIdsExample,
    sourceCode: axisIdsExampleSource,
    name: 'Drawing a label for every axis',
  },
} satisfies Record<string, ChartExample>;
