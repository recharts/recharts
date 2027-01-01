import { ChartExample } from '../../exampleComponents/types.ts';
import { axisIdsExamples } from '../../exampleComponents/useAxisIds';

export const useAxisIdsApiExamples: ReadonlyArray<ChartExample> = [
  {
    ...axisIdsExamples.AxisIdsExample,
    defaultToolTab: 'useXAxisIds | useYAxisIds',
  },
];
