import React from 'react';
import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Dot, Line, LineChart, Tooltip, XAxis, YAxis } from '../../src';
import { readClipDot } from '../../src/shape/Dot';
import { PageData } from '../_data';
import { assertNotNull } from '../helper/assertNotNull';
import { showTooltipOnCoordinate } from './Tooltip/tooltipTestHelpers';

function clipPathOf(container: Element, selector: string): string {
  const element = container.querySelector(selector);
  assertNotNull(element);
  const clipPath = element.getAttribute('clip-path');
  assertNotNull(clipPath);
  return clipPath;
}

const SERIES_CLIP = /^url\(#clipPath-recharts-line-[^)]+\)$/;
const DOTS_CLIP = /^url\(#clipPath-dots-recharts-line-[^)]+\)$/;

describe('readClipDot', () => {
  it('is true for options that do not set clipDot', () => {
    expect(readClipDot(true)).toBe(true);
    expect(readClipDot(false)).toBe(true);
    expect(readClipDot(undefined)).toBe(true);
    expect(readClipDot({ r: 5 })).toBe(true);
    expect(readClipDot({ clipDot: undefined })).toBe(true);
    expect(readClipDot(() => null)).toBe(true);
    expect(readClipDot(<Dot />)).toBe(true);
  });

  it('is true for clipDot: true', () => {
    expect(readClipDot({ clipDot: true })).toBe(true);
  });

  it('is false for an object with clipDot: false', () => {
    expect(readClipDot({ clipDot: false })).toBe(false);
  });

  it('does not read the props of an element', () => {
    expect(readClipDot(<Dot clipDot={false} />)).toBe(true);
  });
});

describe('clipDot of a clipped Line', () => {
  function renderLine(props: Partial<React.ComponentProps<typeof Line>>) {
    return render(
      <LineChart width={400} height={400} data={PageData}>
        <XAxis dataKey="name" />
        <YAxis allowDataOverflow />
        <Line dataKey="uv" isAnimationActive={false} {...props} />
        <Tooltip />
      </LineChart>,
    );
  }

  function hoverFirstPoint(container: Element): void {
    showTooltipOnCoordinate(container, '.recharts-wrapper', { clientX: 70, clientY: 200 });
  }

  it('clips the dots with the clip path of the line by default', () => {
    const { container } = renderLine({});
    expect(clipPathOf(container, '.recharts-line-dots')).toMatch(SERIES_CLIP);
  });

  it('clips the dots with the clip path of the line when dot is an element', () => {
    const { container } = renderLine({ dot: <Dot clipDot={false} /> });
    expect(clipPathOf(container, '.recharts-line-dots')).toMatch(SERIES_CLIP);
  });

  it('clips the active dot with the clip path of the dots when activeDot sets clipDot: false', () => {
    const { container } = renderLine({ activeDot: { clipDot: false } });
    hoverFirstPoint(container);
    expect(clipPathOf(container, '.recharts-active-dot')).toMatch(DOTS_CLIP);
  });

  it('clips the active dot by its own clipDot option, not the one of dot', () => {
    const { container } = renderLine({ dot: { clipDot: false } });
    hoverFirstPoint(container);
    expect(clipPathOf(container, '.recharts-line-dots')).toMatch(DOTS_CLIP);
    expect(clipPathOf(container, '.recharts-active-dot')).toMatch(SERIES_CLIP);
  });
});
