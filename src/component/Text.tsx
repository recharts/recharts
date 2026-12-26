import * as React from 'react';
import {
  CSSProperties,
  ReactNode,
  SVGProps,
  useMemo,
  forwardRef,
  useCallback,
  useLayoutEffect,
  useRef,
  useState,
} from 'react';

import { clsx } from '../util/clsx';
import { isNullish, isNumber, isNumOrStr } from '../util/DataUtils';
import { Global } from '../util/Global';
import { getStringSize } from '../util/DOMUtils';
import { reduceCSSCalc } from '../util/ReduceCSSCalc';
import { svgPropertiesAndEvents } from '../util/svgPropertiesAndEvents';
import { isWellBehavedNumber } from '../util/isWellBehavedNumber';
import { useId } from '../util/useId';

import { useBackwardsCompatibleTheme } from '../theme/useBackwardsCompatibleTheme';
import { RechartsTheme, TextStyles } from '../theme/RechartsTheme';
import { resolveDefaultProps } from '../util/resolveDefaultProps';
import { cssStylesToSvgStyles } from '../theme/cssStylesToSvgStyles';
import { getEffectivePageBackground } from '../theme/pageBackground';
import { getLabelBackgroundZIndex, useLabelZIndex } from '../zIndex/labelBackgroundZIndex';
import { ZIndexLayer } from '../zIndex/ZIndexLayer';

const BREAKING_SPACES = /[ \f\n\r\t\v\u2028\u2029]+/;

interface Words {
  words: Array<string>;
  width: number | undefined;
}

interface WordsWithWidth {
  words: Array<string>;
  width: number;
}

interface WordWithComputedWidth {
  word: string;
  width: number;
}

interface CalculatedWordWidths {
  wordsWithComputedWidth: Array<WordWithComputedWidth>;
  spaceWidth: number;
}

type CalculateWordWidthsParam = Pick<Props, 'children' | 'breakAll' | 'style'>;

/*
 * A single lazily-created segmenter instance: constructing Intl.Segmenter is
 * measurably more expensive than segmenting with an existing one.
 * Availability itself is re-checked on every call so environments without
 * Intl.Segmenter (e.g. Firefox before 125) always take the fallback.
 */
let cachedGraphemeSegmenter: Intl.Segmenter | undefined;

const getGraphemeSegmenter = (): Intl.Segmenter | null => {
  const SegmenterImpl = typeof Intl === 'undefined' ? undefined : Intl.Segmenter;
  if (typeof SegmenterImpl !== 'function') {
    return null;
  }
  if (cachedGraphemeSegmenter === undefined) {
    cachedGraphemeSegmenter = new SegmenterImpl(undefined, { granularity: 'grapheme' });
  }
  return cachedGraphemeSegmenter;
};

/**
 * Splits text into grapheme clusters (user-perceived characters) so that `breakAll`
 * wrapping and `maxLines` truncation never tear a cluster apart: ZWJ sequences,
 * combining marks, regional indicators and emoji modifiers stay together.
 * Falls back to code-point splitting (`Array.from`) when Intl.Segmenter is not
 * available (e.g. Firefox before 125), which preserves the previous behavior.
 */
const splitIntoGraphemes = (text: string): string[] => {
  const segmenter = getGraphemeSegmenter();
  if (segmenter == null) {
    return Array.from(text);
  }
  return Array.from(segmenter.segment(text), graphemeSegment => graphemeSegment.segment);
};

const calculateWordWidths = ({ children, breakAll, style }: CalculateWordWidthsParam): CalculatedWordWidths | null => {
  try {
    let words: string[] = [];
    if (!isNullish(children)) {
      if (breakAll) {
        words = splitIntoGraphemes(children.toString());
      } else {
        words = children.toString().split(BREAKING_SPACES);
      }
    }

    const wordsWithComputedWidth = words.map(word => ({ word, width: getStringSize(word, style).width }));

    const spaceWidth = breakAll ? 0 : getStringSize('\u00A0', style).width;

    return { wordsWithComputedWidth, spaceWidth };
  } catch {
    return null;
  }
};

/**
 * @inline
 * @since 3.7
 * @public
 */
export type TextAnchor = 'start' | 'middle' | 'end' | 'inherit';

export function isValidTextAnchor(value: string | undefined): value is TextAnchor {
  return value === 'start' || value === 'middle' || value === 'end' || value === 'inherit';
}

/**
 * @inline
 * @since 3.7
 * @public
 */
export type TextVerticalAnchor = 'start' | 'middle' | 'end';

/**
 * @inline
 * @since 3.6
 * @public
 */
export type RenderableText = string | number | boolean | null | undefined;

export function isRenderableText(val: unknown): val is RenderableText {
  return isNullish(val) || typeof val === 'string' || typeof val === 'number' || typeof val === 'boolean';
}

/**
 * Props of the shape that is drawn behind the text.
 * Accepts the usual SVG `<rect>` attributes, such as `fill`, `fillOpacity`, `stroke`, `rx` and `className`.
 * Straight text uses a rectangle; text on a path uses a stroked copy of that path.
 * The position and size are measured from the rendered text.
 *
 * @since 3.11
 * @public
 */
export type TextBackgroundProps = Omit<
  SVGProps<SVGRectElement>,
  'x' | 'y' | 'width' | 'height' | 'ref' | 'children' | 'transform'
> & {
  /**
   * Space between the text and the edge of the background, in pixels.
   * A number applies the same padding on all sides, an object sets horizontal and vertical padding separately.
   *
   * @defaultValue { x: 4, y: 2 }
   */
  padding?: number | { x?: number; y?: number };
  /**
   * zIndex layer of the background in a `Label` or `LabelList` inside a chart.
   * `Text` used on its own ignores it and draws the background right before the text,
   * because `Text` has no zIndex either. Without knowing which layer the text renders in,
   * a background in any other layer could end up above its own text, so right before the text is the only safe place.
   * In a label with a nonzero zIndex, 0 becomes -1, because layer 0 renders inside the label's own layer.
   *
   * @defaultValue 100 below the label zIndex, which is `DefaultZIndexes.labelBackground` for default labels
   */
  zIndex?: number;
};

/**
 * Props of the halo (text outline) drawn around the letters, as a lighter alternative to `background`.
 * Accepts a subset of the SVG `<text>` stroke attributes.
 *
 * @since 3.11
 */
export type TextHaloProps = Pick<
  SVGProps<SVGTextElement>,
  'stroke' | 'strokeWidth' | 'strokeOpacity' | 'strokeLinejoin'
>;

interface TextProps {
  /**
   * When true, scales the text to fit within the specified width.
   * The text will be scaled down proportionally to fit the available space.
   *
   * **Important interactions:**
   * - Requires `width` to be defined to have any effect. If width is undefined, scaleToFit does nothing.
   * - When enabled, `maxLines` restrictions are bypassed and ellipsis truncation is disabled.
   * - Uses the first line's width to calculate the scale factor.
   * - The scaling transform is applied as `scale(width / lineWidth)`.
   *
   * @defaultValue false
   */
  scaleToFit?: boolean;

  /**
   * Text rotation angle in degrees.
   * Positive values rotate clockwise, negative values rotate counterclockwise.
   *
   * @defaultValue 0
   */
  angle?: number;

  /**
   * Horizontal text alignment within the text element.
   * - 'start': Text starts at the x coordinate (left-aligned for LTR text)
   * - 'middle': Text is centered on the x coordinate
   * - 'end': Text ends at the x coordinate (right-aligned for LTR text)
   * - 'inherit': Inherits the text-anchor from parent element
   *
   * **Note:** This controls horizontal alignment only and does not affect RTL text behavior.
   * This prop is also used when `textPath` is set.
   * @defaultValue 'start'
   */
  textAnchor?: TextAnchor;

  /**
   * Vertical text alignment relative to the y coordinate.
   * - 'start': Text baseline starts at y coordinate (text appears below the y position)
   * - 'middle': Text is vertically centered on the y coordinate
   * - 'end': Text baseline ends at y coordinate (text appears above the y position)
   *
   * **Note:** This controls vertical positioning only and does not affect RTL (right-to-left) text behavior.
   * The alignment calculation uses capHeight and lineHeight to determine the starting dy offset.
   * Ignored when `textPath` is set because the path controls the text's positioning.
   *
   * @defaultValue 'end'
   */
  verticalAnchor?: TextVerticalAnchor;

  /**
   * CSS styles to apply to the text element.
   * These styles are used for text measurement calculations when width constraints or scaleToFit are used.
   * Font-related properties (fontSize, fontFamily, fontWeight, etc.) are particularly important for accurate measurements.
   * When `textPath` is set, styles still apply to the rendered text, but only `scaleToFit` uses them for measurement.
   */
  style?: CSSProperties;

  /**
   * Line height for multi-line text.
   * Can be a number (height in pixels) or a string with CSS units.
   * Used to calculate spacing between lines when text wraps to multiple lines.
   * Also used in verticalAnchor calculations for positioning the text block.
   * Ignored when `textPath` is set because the text is rendered along a single path.
   * @defaultValue '1em'
   */
  lineHeight?: number | string;

  /**
   * When true, enables character-level breaking instead of word-level breaking.
   * - false: Text breaks at word boundaries (spaces, tabs, etc.)
   * - true: Text can break between any characters, useful for languages without spaces
   *
   * **Note:** Only effective when `width` is defined to enable line breaking.
   * Ignored when `textPath` is set because path text is not split into lines.
   * @defaultValue false
   */
  breakAll?: boolean;

  /**
   * The text content to render.
   * Can be a string or number. Numbers will be converted to strings.
   * undefined or null values will result in no text being rendered.
   * When `textPath` is set, the content is rendered directly inside the SVG `textPath` element.
   */
  children?: RenderableText;

  /**
   * Maximum number of lines to display when text wrapping is enabled.
   * When text exceeds this limit, it will be truncated with an ellipsis (…).
   *
   * **Important requirements for ellipsis truncation:**
   * - `width` must be defined (no effect when width is undefined)
   * - `scaleToFit` must be false (when scaleToFit is true, maxLines is bypassed)
   * - Text must actually overflow the specified maxLines or width constraints
   *
   * **Truncation behavior:**
   * - Uses binary search to find the optimal truncation point
   * - Adds ellipsis (…) at the end of the truncated text
   * - Ensures the truncated text + ellipsis fits within the constraints
   *
   * **Interaction with other props:**
   * - When `scaleToFit` is true, this property is ignored
   * - Requires `width` to be set for line breaking to occur
   * - Ignored when `textPath` is set because path text is rendered directly without truncation
   */
  maxLines?: number;
  /**
   * When width is specified, the text will automatically wrap by calculating the width of text.
   * When `textPath` is set, this prop does not wrap or constrain the path text; it only affects scaling when `scaleToFit` is enabled.
   */
  width?: number | string;
  /**
   * When set, renders the text along the SVG path described by this `d` attribute.
   * In path mode, `breakAll`, `lineHeight`, `maxLines`, and `verticalAnchor` are ignored.
   *
   * @since 3.11
   */
  textPath?: string;
  /**
   * Draws a background behind the text, for example to keep a label readable on top of a filled shape.
   *
   * - `true` draws the background with default styles.
   *   The fill is the `pageBackground` color from the theme, or white when no theme is set.
   * - An object accepts SVG `<rect>` attributes such as `fill`, `stroke` and `rx`, a `padding` and a `zIndex`.
   * - `false` or `undefined` draws no background.
   *
   * The background is sized after the text renders, so it follows the content, font, line breaks and rotation.
   * For `textPath`, the background follows the same path as the text.
   * It is not rendered during server-side rendering.
   *
   * Inside a `Label` or `LabelList` in a chart, the rectangle renders in a zIndex layer below the label,
   * so overlapping labels never cover each other's text.
   *
   * @since 3.11
   * @example <Text background>Label</Text>
   * @example <Text background={{ fill: '#fff', stroke: '#000', rx: 2, padding: { x: 6, y: 3 } }}>Label</Text>
   */
  background?: boolean | TextBackgroundProps;

  /**
   * Draws an outline around the letters of the text, as a lighter alternative to `background`.
   *
   * - `true` draws the halo with default styles.
   *   The stroke is the `pageBackground` color from the theme, or white when no theme is set.
   * - An object accepts `stroke`, `strokeWidth`, `strokeOpacity` and `strokeLinejoin` to set them explicitly.
   * - `false` or `undefined` draws no halo.
   *
   * Unlike `background`, a halo needs no measurement, so it is drawn during server-side rendering.
   *
   * @since 3.11
   * @example <Text halo>Label</Text>
   * @example <Text halo={{ stroke: '#fff', strokeWidth: 4 }}>Label</Text>
   */
  halo?: boolean | TextHaloProps;
}

/**
 * @public
 */
export type Props = Omit<SVGProps<SVGTextElement>, 'textAnchor' | 'verticalAnchor'> & TextProps;

type CalculateWordsByLinesProps = Pick<Props, 'maxLines' | 'children' | 'style' | 'breakAll'>;

const calculate = (
  words: ReadonlyArray<WordWithComputedWidth>,
  lineWidth: number | string | undefined,
  spaceWidth: number,
  scaleToFit: boolean,
): ReadonlyArray<WordsWithWidth> =>
  words.reduce((result: Array<WordsWithWidth>, { word, width }) => {
    const currentLine = result[result.length - 1];

    if (
      currentLine &&
      width != null &&
      (lineWidth == null || scaleToFit || currentLine.width + width + spaceWidth < Number(lineWidth))
    ) {
      // Word can be added to an existing line
      currentLine.words.push(word);
      currentLine.width += width + spaceWidth;
    } else {
      // Add first word to line or word is too long to scaleToFit on existing line
      const newLine: WordsWithWidth = { words: [word], width };
      result.push(newLine);
    }

    return result;
  }, []);

const findLongestLine = (words: ReadonlyArray<WordsWithWidth>): WordsWithWidth =>
  words.reduce((a: WordsWithWidth, b: WordsWithWidth) => (a.width > b.width ? a : b));

const suffix = '…';

const checkOverflow = (
  text: ReadonlyArray<string>,
  index: number,
  breakAll: TextProps['breakAll'],
  style: TextProps['style'],
  maxLines: number,
  lineWidth: number | string | undefined,
  spaceWidth: number,
  scaleToFit: boolean,
): [boolean, ReadonlyArray<Words>] => {
  const tempText = text.slice(0, index).join('');

  const words = calculateWordWidths({
    breakAll,
    style,
    children: tempText + suffix,
  });

  if (!words) {
    return [false, []];
  }

  const result: ReadonlyArray<WordsWithWidth> = calculate(
    words.wordsWithComputedWidth,
    lineWidth,
    spaceWidth,
    scaleToFit,
  );

  const doesOverflow = result.length > maxLines || findLongestLine(result).width > Number(lineWidth);

  return [doesOverflow, result];
};

const calculateWordsByLines = (
  { maxLines, children, style, breakAll }: CalculateWordsByLinesProps,
  initialWordsWithComputedWith: ReadonlyArray<WordWithComputedWidth>,
  spaceWidth: number,
  lineWidth: number | string | undefined,
  scaleToFit: boolean,
): ReadonlyArray<Words> => {
  const shouldLimitLines = isNumber(maxLines);
  const originalResult: ReadonlyArray<WordsWithWidth> = calculate(
    initialWordsWithComputedWith,
    lineWidth,
    spaceWidth,
    scaleToFit,
  );

  if (!shouldLimitLines || scaleToFit || originalResult.length === 0) {
    return originalResult;
  }

  const overflows = originalResult.length > maxLines || findLongestLine(originalResult).width > Number(lineWidth);
  if (!overflows) {
    return originalResult;
  }

  const text = splitIntoGraphemes(String(children));
  let start = 0;
  let end = text.length - 1;

  // Keep the last fitting prefix, including the final candidate in the search range.
  let trimmedResult;

  while (start <= end) {
    const middle = Math.floor((start + end) / 2);
    const [doesOverflow, result] = checkOverflow(
      text,
      middle,
      breakAll,
      style,
      maxLines,
      lineWidth,
      spaceWidth,
      scaleToFit,
    );

    if (doesOverflow) {
      end = middle - 1;
    } else {
      trimmedResult = result;
      start = middle + 1;
    }
  }

  // Fallback to originalResult (result without trimming) if we cannot find the
  // where to trim.  This should not happen :tm:
  return trimmedResult || originalResult;
};

const getWordsWithoutCalculate = (children: React.ReactNode): Array<Words> => {
  const words = !isNullish(children) ? children.toString().split(BREAKING_SPACES) : [];
  return [{ words, width: undefined }];
};

type GetWordsByLinesProps = Pick<Props, 'width' | 'scaleToFit' | 'children' | 'style' | 'breakAll' | 'maxLines'>;

export const getWordsByLines = ({ width, scaleToFit, children, style, breakAll, maxLines }: GetWordsByLinesProps) => {
  // Only perform calculations if using features that require them (multiline, scaleToFit)
  if ((width || scaleToFit) && !Global.isSsr) {
    let wordsWithComputedWidth: ReadonlyArray<WordWithComputedWidth>, spaceWidth: number;

    const wordWidths = calculateWordWidths({ breakAll, children, style });

    if (wordWidths) {
      const { wordsWithComputedWidth: wcw, spaceWidth: sw } = wordWidths;

      wordsWithComputedWidth = wcw;
      spaceWidth = sw;
    } else {
      return getWordsWithoutCalculate(children);
    }

    return calculateWordsByLines(
      { breakAll, children, maxLines, style },
      wordsWithComputedWidth,
      spaceWidth,
      width,
      Boolean(scaleToFit),
    );
  }
  return getWordsWithoutCalculate(children);
};

const DEFAULT_FILL = '#808080';

const defaultLegacyThemeProps: TextStyles = {
  fill: DEFAULT_FILL,
};

type BackgroundFill = {
  fill?: string;
};

/**
 * Without a theme, charts are designed for a white background.
 */
const defaultLegacyBackgroundProps: BackgroundFill = {
  fill: '#fff',
};

const defaultBackgroundPadding = { x: 4, y: 2 } as const;

const defaultBackgroundRadius = 4;

function selectBackgroundFill(theme: RechartsTheme): BackgroundFill | undefined {
  const pageBackground = getEffectivePageBackground(theme);
  return typeof pageBackground === 'string' ? { fill: pageBackground } : undefined;
}

type HaloStroke = {
  stroke?: string;
};

/**
 * Without a theme, charts are designed for a white background.
 */
const defaultLegacyHaloStroke: HaloStroke = { stroke: '#fff' };

const defaultHaloStrokeWidth = 3;

const defaultHaloStrokeLinejoin = 'round' as const;

function selectHaloStroke(theme: RechartsTheme): HaloStroke | undefined {
  const pageBackground = getEffectivePageBackground(theme);
  return typeof pageBackground === 'string' ? { stroke: pageBackground } : undefined;
}

/**
 * The geometry of the text bounding box, in the text's own coordinate system.
 */
export type TextBox = {
  x: number;
  y: number;
  width: number;
  height: number;
};

export type TextPathMetrics = {
  pathLength: number;
  textLength: number;
  textHeight: number;
  startOffset: number;
};

export type TextPathBackgroundGeometry = {
  start: number;
  length: number;
  strokeWidth: number;
};

export function resolveBackgroundPadding(padding: TextBackgroundProps['padding']): { x: number; y: number } {
  if (isNumber(padding)) {
    return { x: padding, y: padding };
  }
  return {
    x: padding?.x ?? defaultBackgroundPadding.x,
    y: padding?.y ?? defaultBackgroundPadding.y,
  };
}

/**
 * Returns the rectangle of the text background, or null if there is no text to put a background behind.
 * @param textBox bounding box of the text element
 * @param padding padding around the text
 * @returns background rectangle
 */
export function getTextBackgroundRect(textBox: TextBox, padding: TextBackgroundProps['padding']): TextBox | null {
  if (textBox.width <= 0 || textBox.height <= 0) {
    return null;
  }
  const { x: paddingX, y: paddingY } = resolveBackgroundPadding(padding);
  return {
    x: textBox.x - paddingX,
    y: textBox.y - paddingY,
    width: textBox.width + 2 * paddingX,
    height: textBox.height + 2 * paddingY,
  };
}

export function getTextPathBackgroundGeometry(
  metrics: TextPathMetrics,
  padding: TextBackgroundProps['padding'],
  textAnchor: TextAnchor,
): TextPathBackgroundGeometry | null {
  const { pathLength, textLength, textHeight, startOffset } = metrics;
  if (pathLength <= 0 || textLength <= 0 || textHeight <= 0) {
    return null;
  }

  const { x: paddingX, y: paddingY } = resolveBackgroundPadding(padding);
  let anchorOffset = 0;
  if (textAnchor === 'middle') {
    anchorOffset = textLength / 2;
  } else if (textAnchor === 'end') {
    anchorOffset = textLength;
  }
  const unclampedStart = startOffset - anchorOffset - paddingX;
  const unclampedEnd = startOffset - anchorOffset + textLength + paddingX;
  const start = Math.max(0, Math.min(pathLength, unclampedStart));
  const end = Math.max(0, Math.min(pathLength, unclampedEnd));

  if (end <= start) {
    return null;
  }

  return {
    start,
    length: end - start,
    strokeWidth: textHeight + 2 * paddingY,
  };
}

function isSameTextBox(a: TextBox | null, b: TextBox): boolean {
  return a != null && a.x === b.x && a.y === b.y && a.width === b.width && a.height === b.height;
}

function isSameTextPathMetrics(a: TextPathMetrics | null, b: TextPathMetrics): boolean {
  return (
    a != null &&
    a.pathLength === b.pathLength &&
    a.textLength === b.textLength &&
    a.textHeight === b.textHeight &&
    a.startOffset === b.startOffset
  );
}

function resolveTextPathStartOffset(
  textPathNode: SVGTextPathElement,
  startOffset: Props['startOffset'],
  pathLength: number,
): number {
  const resolvedOffset = textPathNode.startOffset?.baseVal.value;
  if (isWellBehavedNumber(resolvedOffset)) {
    return resolvedOffset;
  }
  if (isNumber(startOffset)) {
    return startOffset;
  }
  if (typeof startOffset === 'string') {
    const parsedOffset = Number.parseFloat(startOffset);
    if (Number.isFinite(parsedOffset)) {
      return startOffset.trim().endsWith('%') ? (parsedOffset / 100) * pathLength : parsedOffset;
    }
  }
  return 0;
}

function resolveTextPathHeight(textPathNode: SVGTextPathElement, textNode: SVGTextElement): number {
  const fontSize = Number.parseFloat(window.getComputedStyle(textPathNode).fontSize);
  return Number.isFinite(fontSize) && fontSize > 0 ? fontSize : textNode.getBBox().height;
}

function resolveBackgroundStrokeWidth(strokeWidth: TextBackgroundProps['strokeWidth']): number {
  if (strokeWidth == null) {
    return 1;
  }
  const parsedStrokeWidth = isNumber(strokeWidth) ? strokeWidth : Number.parseFloat(strokeWidth);
  return Number.isFinite(parsedStrokeWidth) ? Math.max(0, parsedStrokeWidth) : 1;
}

function resolveBackgroundSettings(background: Props['background']): TextBackgroundProps | undefined {
  if (background === true) {
    return {};
  }
  if (background == null || background === false) {
    return undefined;
  }
  return background;
}

function resolveHaloSettings(halo: Props['halo']): TextHaloProps | undefined {
  if (halo === true) {
    return {};
  }
  if (halo == null || halo === false) {
    return undefined;
  }
  return halo;
}

/**
 * Where the first line of text starts, relative to `y`.
 */
type FirstLineOffset = {
  /**
   * The `dy` of the first line, a CSS length such as `-0.645em`. Empty when it cannot be computed.
   */
  dy: string;
  /**
   * Extra shift in user units (px), added to the `y` of the first line.
   * Used for the part of the offset that cannot share a unit with `dy`.
   */
  y: number;
};

/**
 * Reads a reduced CSS length as px, which is what SVG user units are.
 * Returns null for relative units such as `em`, and for an empty string.
 */
function absoluteLengthToPx(length: string): number | null {
  if (length === '') {
    return null;
  }
  const px = Number(length.endsWith('px') ? length.slice(0, -2) : length);
  return Number.isFinite(px) ? px : null;
}

function getFirstLineOffset(
  verticalAnchor: TextVerticalAnchor,
  lineCount: number,
  lineHeight: number | string,
  capHeight: number | string,
): FirstLineOffset {
  switch (verticalAnchor) {
    case 'start':
      return { dy: reduceCSSCalc(`calc(${capHeight})`), y: 0 };
    case 'middle': {
      const linesUp = `${(lineCount - 1) / 2} * -${lineHeight}`;
      const halfCapHeight = `${capHeight} / 2`;
      const combined = reduceCSSCalc(`calc(${linesUp} + (${halfCapHeight}))`);
      if (combined !== '') {
        return { dy: combined, y: 0 };
      }
      /*
       * The two terms have different units, for example a px lineHeight and the default 0.71em capHeight.
       * SVG `dy` cannot hold an expression like `-20px + 0.355em`,
       * so the term that is in px moves to the `y` of the first line and the other one stays in `dy`.
       */
      const linesUpValue = reduceCSSCalc(`calc(${linesUp})`);
      const halfCapHeightValue = reduceCSSCalc(`calc(${halfCapHeight})`);
      const linesUpPx = absoluteLengthToPx(linesUpValue);
      if (linesUpPx != null) {
        return { dy: halfCapHeightValue, y: linesUpPx };
      }
      const halfCapHeightPx = absoluteLengthToPx(halfCapHeightValue);
      if (halfCapHeightPx != null) {
        return { dy: linesUpValue, y: halfCapHeightPx };
      }
      return { dy: '', y: 0 };
    }
    default:
      return { dy: reduceCSSCalc(`calc(${lineCount - 1} * -${lineHeight})`), y: 0 };
  }
}

export const textDefaultProps = {
  angle: 0,
  breakAll: false,
  // Magic number from d3
  capHeight: '0.71em',
  lineHeight: '1em',
  scaleToFit: false,
  textAnchor: 'start',
  // Maintain compat with existing charts / default SVG behavior
  verticalAnchor: 'end',
  x: 0,
  y: 0,
} as const satisfies Partial<Props>;

/**
 * @public
 */
export const Text = forwardRef<SVGTextElement, Props>((outsideProps, ref) => {
  const typography: TextStyles = useBackwardsCompatibleTheme<TextStyles>(
    theme => theme.typography,
    {
      fill: outsideProps.fill,
    },
    defaultLegacyThemeProps,
  );
  const propsWithDefaults = resolveDefaultProps(outsideProps, textDefaultProps);
  const textPathId = useId();
  const {
    x: propsX,
    y: propsY,
    lineHeight,
    capHeight,
    scaleToFit,
    textAnchor,
    verticalAnchor,
    style: propsStyle,
    textPath,
    background,
    halo,
    ...props
  } = propsWithDefaults;
  // Here it is important to actually remove these three props, and not put them to DOM
  const { angle, dx, dy, className, breakAll, ...textProps } = props;
  const { startOffset, ...textElementProps } = textProps;
  const { width } = textProps;

  const x = Number(propsX) + (isNumber(dx) ? dx : 0);
  const y = Number(propsY) + (isNumber(dy) ? dy : 0);

  const styleTemp: CSSProperties = useMemo(() => {
    return cssStylesToSvgStyles({
      ...typography,
      ...propsStyle,
    });
  }, [propsStyle, typography]);

  const wordsByLines: ReadonlyArray<Words> = useMemo(() => {
    return getWordsByLines({
      breakAll: props.breakAll,
      children: props.children,
      maxLines: props.maxLines,
      scaleToFit,
      style: styleTemp,
      width: props.width,
    });
  }, [props.breakAll, props.children, props.maxLines, scaleToFit, styleTemp, props.width]);

  const svgTransforms: string[] = useMemo(() => {
    const transformsMemo = [];
    const firstLine = wordsByLines[0];
    if (scaleToFit && firstLine != null) {
      const lineWidth = firstLine.width;
      transformsMemo.push(`scale(${isNumber(width) && isNumber(lineWidth) ? width / lineWidth : 1})`);
    }
    if (angle && textPath == null) {
      /*
       * textPath-driven labels are rotated using CSS transforms
       * to keep previous behavior unchanged.
       */
      transformsMemo.push(`rotate(${angle}, ${x}, ${y})`);
    }
    return transformsMemo;
  }, [scaleToFit, wordsByLines, width, angle, x, y, textPath]);

  const styleFinal: CSSProperties = useMemo(() => {
    /*
     * If the Text is driven by a textPath then we apply CSS rotations
     * where we can set transform-box: 'fill-box'
     */
    const cssTransforms = angle && textPath != null ? `rotate(${angle}deg)` : undefined;

    const temp: CSSProperties =
      cssTransforms != null
        ? {
            transform: cssTransforms,
            transformOrigin: 'center',
            transformBox: 'fill-box',
          }
        : {};
    return {
      ...temp,
      ...styleTemp,
    };
  }, [styleTemp, angle, textPath]);

  const haloSettings = resolveHaloSettings(halo);
  const haloStroke = useBackwardsCompatibleTheme<HaloStroke>(
    selectHaloStroke,
    { stroke: haloSettings?.stroke },
    defaultLegacyHaloStroke,
  );
  const haloProps: (SVGProps<SVGTextElement> & { paintOrder?: string }) | undefined =
    haloSettings == null
      ? undefined
      : {
          stroke: haloStroke.stroke,
          strokeWidth: haloSettings.strokeWidth ?? defaultHaloStrokeWidth,
          strokeLinejoin: haloSettings.strokeLinejoin ?? defaultHaloStrokeLinejoin,
          strokeOpacity: haloSettings.strokeOpacity,
          paintOrder: 'stroke fill',
        };

  const backgroundSettings = resolveBackgroundSettings(background);
  const backgroundFill = useBackwardsCompatibleTheme<BackgroundFill>(
    selectBackgroundFill,
    { fill: backgroundSettings?.fill },
    defaultLegacyBackgroundProps,
  );
  const labelZIndex = useLabelZIndex();
  const backgroundLayer = labelZIndex == null ? undefined : getLabelBackgroundZIndex(labelZIndex, background);
  const textRef = useRef<SVGTextElement | null>(null);
  const textPathRef = useRef<SVGTextPathElement | null>(null);
  const textPathDefinitionRef = useRef<SVGPathElement | null>(null);
  const setTextRef = useCallback(
    (node: SVGTextElement | null) => {
      textRef.current = node;
      if (typeof ref === 'function') {
        ref(node);
      } else if (ref != null) {
        // forwarding the element to a ref object is the purpose of this callback
        // eslint-disable-next-line no-param-reassign
        ref.current = node;
      }
    },
    [ref],
  );
  const [textBox, setTextBox] = useState<TextBox | null>(null);
  const [textPathMetrics, setTextPathMetrics] = useState<TextPathMetrics | null>(null);
  const hasBackground = backgroundSettings != null;

  /*
   * The background is sized from the rendered text, so that it follows the actual font, line breaks and anchors.
   * This runs after every render because any prop or style can change the size of the text.
   * The state update is skipped when the box stays the same, so this does not loop.
   */
  // eslint-disable-next-line react-hooks/exhaustive-deps
  useLayoutEffect(() => {
    const node = textRef.current;
    if (!hasBackground || node == null || typeof node.getBBox !== 'function') {
      return;
    }

    try {
      if (textPath != null) {
        const textPathNode = textPathRef.current;
        const pathNode = textPathDefinitionRef.current;
        if (
          textPathNode == null ||
          pathNode == null ||
          typeof textPathNode.getComputedTextLength !== 'function' ||
          typeof pathNode.getTotalLength !== 'function'
        ) {
          return;
        }

        const pathLength = pathNode.getTotalLength();
        const nextMetrics: TextPathMetrics = {
          pathLength,
          textLength: textPathNode.getComputedTextLength(),
          textHeight: resolveTextPathHeight(textPathNode, node),
          startOffset: resolveTextPathStartOffset(textPathNode, startOffset, pathLength),
        };
        if (!isSameTextPathMetrics(textPathMetrics, nextMetrics)) {
          setTextPathMetrics(nextMetrics);
        }
        return;
      }

      const { x: boxX, y: boxY, width: boxWidth, height: boxHeight } = node.getBBox();
      const nextBox: TextBox = { x: boxX, y: boxY, width: boxWidth, height: boxHeight };
      if (!isSameTextBox(textBox, nextBox)) {
        setTextBox(nextBox);
      }
    } catch {
      // SVG measurement can fail when the element is detached or unsupported by the renderer.
    }
  });

  if (!isNumOrStr(propsX) || !isNumOrStr(propsY) || wordsByLines.length === 0) {
    return null;
  }

  if (!isWellBehavedNumber(x) || !isWellBehavedNumber(y)) {
    return null;
  }

  const firstLineOffset = getFirstLineOffset(verticalAnchor, wordsByLines.length, lineHeight, capHeight);
  const firstLineY = firstLineOffset.y === 0 ? undefined : y + firstLineOffset.y;

  const transform = svgTransforms.length > 0 ? svgTransforms.join(' ') : undefined;

  const textElement = (
    <text
      transform={transform}
      {...svgPropertiesAndEvents(textElementProps)}
      /*
       * haloProps comes after textElementProps so it takes over an explicit stroke prop.
       * Overlapping labels are not specially handled: where two labels overlap, a halo can cover its neighbor's text.
       */
      {...haloProps}
      style={styleFinal}
      ref={setTextRef}
      x={x}
      y={y}
      className={clsx('recharts-text', className)}
      textAnchor={textAnchor}
    >
      {textPath == null ? (
        wordsByLines.map((line, index) => {
          const words = line.words.join(breakAll ? '' : ' ');
          return (
            // duplicate words will cause duplicate keys which is why we add the array index here
            <tspan
              x={x}
              y={index === 0 ? firstLineY : undefined}
              dy={index === 0 ? firstLineOffset.dy : lineHeight}
              key={`${words}-${index}`}
            >
              {words}
            </tspan>
          );
        })
      ) : (
        <>
          <defs>
            <path ref={textPathDefinitionRef} id={textPathId} d={textPath} />
          </defs>
          <textPath ref={textPathRef} xlinkHref={`#${textPathId}`} startOffset={startOffset}>
            {props.children}
          </textPath>
        </>
      )}
    </text>
  );

  if (backgroundSettings == null) {
    return textElement;
  }

  const { padding, className: backgroundClassName, ...backgroundRectProps } = backgroundSettings;
  const renderInBackgroundLayer = (backgroundElement: ReactNode) =>
    backgroundLayer == null ? (
      backgroundElement
    ) : (
      <ZIndexLayer zIndex={backgroundLayer}>{backgroundElement}</ZIndexLayer>
    );

  if (textPath != null) {
    const {
      fillOpacity,
      stroke: outlineStroke,
      strokeOpacity: outlineStrokeOpacity,
      strokeWidth: configuredOutlineWidth,
      ...backgroundPathProps
    } = backgroundRectProps;
    const backgroundPath =
      textPathMetrics == null ? null : getTextPathBackgroundGeometry(textPathMetrics, padding, textAnchor);
    const outlineWidth = resolveBackgroundStrokeWidth(configuredOutlineWidth);
    const hasOutline = outlineStroke != null && outlineStroke !== 'none' && outlineWidth > 0;

    const backgroundElement = backgroundPath != null && textPathMetrics != null && (
      <>
        {hasOutline && (
          <path
            {...svgPropertiesAndEvents(backgroundPathProps)}
            pointerEvents={backgroundPathProps.pointerEvents ?? styleFinal.pointerEvents ?? props.pointerEvents}
            d={textPath}
            fill="none"
            stroke={outlineStroke}
            strokeOpacity={outlineStrokeOpacity}
            strokeWidth={backgroundPath.strokeWidth + 2 * outlineWidth}
            strokeLinecap="round"
            strokeDasharray={`${backgroundPath.length}px ${textPathMetrics.pathLength}px`}
            strokeDashoffset={`${-backgroundPath.start}px`}
            className={clsx('recharts-text-background', 'recharts-text-path-background-outline', backgroundClassName)}
          />
        )}
        <path
          {...svgPropertiesAndEvents(backgroundPathProps)}
          pointerEvents={backgroundPathProps.pointerEvents ?? styleFinal.pointerEvents ?? props.pointerEvents}
          d={textPath}
          fill="none"
          stroke={backgroundFill.fill}
          strokeOpacity={fillOpacity}
          strokeWidth={backgroundPath.strokeWidth}
          strokeLinecap="round"
          strokeDasharray={`${backgroundPath.length}px ${textPathMetrics.pathLength}px`}
          strokeDashoffset={`${-backgroundPath.start}px`}
          className={clsx('recharts-text-background', 'recharts-text-path-background', backgroundClassName)}
        />
      </>
    );

    return (
      <g className="recharts-text-with-background">
        {renderInBackgroundLayer(backgroundElement)}
        {textElement}
      </g>
    );
  }

  const backgroundRect = textBox == null ? null : getTextBackgroundRect(textBox, padding);
  const backgroundElement = backgroundRect != null && (
    <rect
      rx={defaultBackgroundRadius}
      {...svgPropertiesAndEvents(backgroundRectProps)}
      pointerEvents={backgroundRectProps.pointerEvents ?? styleFinal.pointerEvents ?? props.pointerEvents}
      fill={backgroundFill.fill}
      className={clsx('recharts-text-background', backgroundClassName)}
      transform={transform}
      x={backgroundRect.x}
      y={backgroundRect.y}
      width={backgroundRect.width}
      height={backgroundRect.height}
    />
  );

  /*
   * The group is rendered even before the text is measured,
   * so that the text element keeps its place in the tree and React does not re-mount it.
   */
  return (
    <g className="recharts-text-with-background">
      {renderInBackgroundLayer(backgroundElement)}
      {textElement}
    </g>
  );
});

Text.displayName = 'Text';
