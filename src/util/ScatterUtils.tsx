import * as React from 'react';
import { ActiveShape, ShapeAnimationProps, SymbolType } from './types';
import { ScatterPointItem } from '../cartesian/Scatter';
import { InnerSymbolsProp, Symbols } from '../shape/Symbols';
import { Shape } from './ActiveShapeUtils';
import { DATA_ITEM_GRAPHICAL_ITEM_ID_ATTRIBUTE_NAME } from './Constants';
import { GraphicalItemId } from '../state/graphicalItemsSlice';
import { Layer } from '../container/Layer';

/**
 * @since 3.7
 * @public
 */
export type ScatterShapeProps = ScatterPointItem &
  ShapeAnimationProps & {
    isActive: boolean;
    index: number;
    [DATA_ITEM_GRAPHICAL_ITEM_ID_ATTRIBUTE_NAME]: GraphicalItemId;
  };

type ScatterSymbolShapeProps = ScatterShapeProps & InnerSymbolsProp;

function renderSymbols(props: ScatterSymbolShapeProps) {
  return <Symbols {...props} />;
}

export function ScatterSymbol({
  option,
  ...props
}: {
  option: ActiveShape<ScatterShapeProps & InnerSymbolsProp, SVGPathElement> | SymbolType;
} & ScatterShapeProps) {
  if (typeof option === 'string') {
    return (
      <Layer className={props.isActive ? 'recharts-active-shape' : 'recharts-shape'}>
        <Symbols type={option} {...props} />
      </Layer>
    );
  }

  return (
    <Shape<ScatterSymbolShapeProps, SVGPathElement> option={option} DefaultShape={renderSymbols} shapeProps={props} />
  );
}
