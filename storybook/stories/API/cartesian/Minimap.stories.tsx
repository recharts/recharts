import React from 'react';
import { fireEvent, within, expect } from 'storybook/test';
import { Args } from '@storybook/react-vite';
import { pageData } from '../../data';
import { Line, LineChart, Minimap, ResponsiveContainer, Tooltip, XAxis, YAxis, ZoomAndPan } from '../../../../src';
import { getStoryArgsFromArgsTypesObject } from '../props/utils';
import { MinimapArgs } from '../arg-types/MinimapArgs';

export default {
  component: Minimap,
  argTypes: MinimapArgs,
};

export const API = {
  render: (args: Args) => (
    <ResponsiveContainer width="100%" height={400}>
      <LineChart data={pageData}>
        <XAxis dataKey="name" />
        <YAxis />
        <Tooltip />
        <Line type="monotone" dataKey="uv" dot={false} isAnimationActive={false} />
        <ZoomAndPan />
        <Minimap {...args}>
          <Line type="monotone" dataKey="uv" dot={false} isAnimationActive={false} />
        </Minimap>
      </LineChart>
    </ResponsiveContainer>
  ),
  args: getStoryArgsFromArgsTypesObject(MinimapArgs),
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    const canvas = within(canvasElement);
    const sliders = await canvas.findAllByRole('slider');
    expect(sliders).toHaveLength(2);

    fireEvent.mouseDown(sliders[0], { clientX: 60 });
    fireEvent.mouseMove(window, { clientX: 160 });
    fireEvent.mouseUp(window);
  },
};

export const VerticalAxis = {
  render: (args: Args) => (
    <ResponsiveContainer width="100%" height={400}>
      <LineChart data={pageData}>
        <XAxis dataKey="name" />
        <YAxis />
        <Tooltip />
        <Line type="monotone" dataKey="uv" dot={false} isAnimationActive={false} />
        <ZoomAndPan />
        <Minimap {...args} axis="y" width={40}>
          <Line type="monotone" dataKey="uv" dot={false} isAnimationActive={false} />
        </Minimap>
      </LineChart>
    </ResponsiveContainer>
  ),
  args: getStoryArgsFromArgsTypesObject(MinimapArgs),
};

export const DualXAndY = {
  render: () => (
    <ResponsiveContainer width="100%" height={420}>
      <LineChart data={pageData} margin={{ top: 10, right: 60, bottom: 50, left: 10 }}>
        <XAxis dataKey="name" />
        <YAxis />
        <Tooltip />
        <Line type="monotone" dataKey="uv" dot={false} isAnimationActive={false} />
        <ZoomAndPan />
        <Minimap axis="x" alwaysShowText>
          <Line type="monotone" dataKey="uv" dot={false} isAnimationActive={false} />
        </Minimap>
        <Minimap axis="y" width={40} alwaysShowText>
          <Line type="monotone" dataKey="uv" stroke="#82ca9d" dot={false} isAnimationActive={false} />
        </Minimap>
      </LineChart>
    </ResponsiveContainer>
  ),
};
