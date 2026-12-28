import type { TextVerticalAnchor } from '../component/Text';

type Length = { value: number; unit: string };

const LENGTH_REGEX = /^([+-]?(?:\d+(?:\.\d+)?|\.\d+)(?:e[+-]?\d+)?)([a-z]*|%)$/;

/** Absolute CSS units have a fixed size in px, which is what SVG user units are. */
const PX_PER_UNIT: Partial<Record<string, number>> = {
  '': 1,
  px: 1,
  in: 96,
  pc: 16,
  pt: 96 / 72,
  cm: 96 / 2.54,
  mm: 96 / 25.4,
  q: 96 / 101.6,
};

function parseLength(input: number | string): Length | null {
  const [, number, unit] = LENGTH_REGEX.exec(String(input).trim().toLowerCase()) ?? [];
  if (number == null || unit == null) {
    return null;
  }
  const pxPerUnit = PX_PER_UNIT[unit];
  return pxPerUnit == null
    ? { value: Number(number), unit }
    : { value: Number(number) * pxPerUnit, unit: unit && 'px' };
}

const isAbsolute = ({ unit }: Length) => unit === '' || unit === 'px';

const scale = ({ value, unit }: Length, factor: number): Length => ({ value: value * factor, unit });

const format = ({ value, unit }: Length) => `${value}${unit}`;

export type FirstLineOffset = {
  /** The `dy` of the first line. Undefined if the offset cannot be computed. */
  dy: string | undefined;
  /** Extra shift in px. `dy` holds one unit only, so with mixed units the px part goes to `y`. */
  y: number;
};

export function getFirstLineOffset(
  verticalAnchor: TextVerticalAnchor,
  lineCount: number,
  lineHeight: number | string,
  capHeight: number | string,
): FirstLineOffset {
  const line = parseLength(lineHeight);
  const cap = parseLength(capHeight);

  if (verticalAnchor === 'start') {
    return { dy: cap ? format(cap) : undefined, y: 0 };
  }
  if (verticalAnchor !== 'middle') {
    return { dy: line ? format(scale(line, 1 - lineCount)) : undefined, y: 0 };
  }
  if (line == null || cap == null) {
    return { dy: undefined, y: 0 };
  }

  const up = scale(line, (1 - lineCount) / 2);
  const down = scale(cap, 0.5);
  if (up.value === 0) {
    return { dy: format(down), y: 0 };
  }
  if (down.value === 0) {
    return { dy: format(up), y: 0 };
  }
  if (up.unit === down.unit || (isAbsolute(up) && isAbsolute(down))) {
    return { dy: format({ value: up.value + down.value, unit: up.unit || down.unit }), y: 0 };
  }
  if (isAbsolute(up)) {
    return { dy: format(down), y: up.value };
  }
  if (isAbsolute(down)) {
    return { dy: format(up), y: down.value };
  }
  return { dy: undefined, y: 0 };
}
