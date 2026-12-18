// if you go lower than 3, wild wild things happen during rendering
const defaultRoundPrecision = 4;

export function round(num: number, roundPrecision: number = defaultRoundPrecision): number {
  const factor = 10 ** roundPrecision;
  const scaled = num * factor;
  /*
   * Above this range the product is no longer an exact integer, so dividing it
   * back out invents digits instead of removing them: 1e21 comes back as
   * 1.0000000000000001e+21, the opposite of what this function is for.
   * There is no fractional part to round at that size, so return the value as is.
   */
  if (Math.abs(scaled) > Number.MAX_SAFE_INTEGER) {
    return num;
  }
  const rounded = Math.round(scaled) / factor;
  if (Object.is(rounded, -0)) {
    return 0;
  }
  return rounded;
}

/**
 * This function will accept a string template literal and for each
 * variable placeholder, it will round the value to avoid long float numbers in
 * the SVG path which might cause rendering issues in some browsers.
 */
export function roundTemplateLiteral(strings: TemplateStringsArray, ...values: ReadonlyArray<number | string>) {
  return strings.reduce((result, string, i) => {
    const value = values[i - 1];
    if (typeof value === 'string') {
      return result + value + string;
    }
    if (value !== undefined) {
      return result + round(value) + string;
    }
    return result + string;
  }, '');
}
