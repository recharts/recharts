import React from 'react';
import { describe, it } from 'vitest';
import { Label, LabelList, Pie, PieChart, getRelativeCoordinate } from '../../src';

describe('Label types', () => {
  it('should allow calling getRelativeCoordinate with the type provided by Recharts event handler', () => {
    return (
      <Label
        onClick={e => {
          getRelativeCoordinate(e);
        }}
        onMouseDown={e => {
          getRelativeCoordinate(e);
        }}
        onMouseUp={e => {
          getRelativeCoordinate(e);
        }}
        onMouseMove={e => {
          getRelativeCoordinate(e);
        }}
        onMouseLeave={e => {
          getRelativeCoordinate(e);
        }}
        onMouseOver={e => {
          getRelativeCoordinate(e);
        }}
        onMouseOut={e => {
          getRelativeCoordinate(e);
        }}
        onMouseEnter={e => {
          getRelativeCoordinate(e);
        }}
        onTouchStart={e => {
          getRelativeCoordinate(e);
        }}
        onTouchMove={e => {
          getRelativeCoordinate(e);
        }}
        onTouchEnd={e => {
          getRelativeCoordinate(e);
        }}
      />
    );
  });

  it('should allow reading cx and cy from the viewBox in LabelList content', () => {
    return (
      <PieChart width={200} height={200}>
        <Pie data={[{ name: 'A', value: 1 }]} dataKey="value" isAnimationActive={false}>
          <LabelList
            content={props => (
              <text x={props.viewBox?.cx} y={props.viewBox?.cy}>
                {props.value}
              </text>
            )}
          />
        </Pie>
      </PieChart>
    );
  });
});
