import type { HsvColor } from './color.types.js';


// Purpose: safe fallback when incoming color data is missing or invalid
const DEFAULT_COLOR: HsvColor = {
  h: 0,
  s: 1,
  v: 1,
  a: 1,
};

// tolerance value used when comparing decimal / floating-point values
const EPSILON = 0.0001;

// force any number into a range
export function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

// used for values like contrast, between 0 and 1, where we want to ensure the value is a valid unit    
export function clampUnit(value: number): number {
  return clamp(value, 0, 1);
}

// force a hue value into the range of 0-360, wrapping around if necessary
export function normalizeHue(value: number): number {
  if (!Number.isFinite(value)) return DEFAULT_COLOR.h;
  const wrapped = value % 360;
  return wrapped < 0 ? wrapped + 360 : wrapped;
}

// force a number into a finite value, or return a fallback if the value is not a number or is infinite
export function toFiniteNumber(value: unknown, fallback: number): number {
  return typeof value === 'number' && Number.isFinite(value) ? value : fallback;
}

// force a color object into a valid HSV color, filling in missing values with defaults and clamping values to valid ranges
export function normalizeHsvColor(input?: Partial<HsvColor> | null): HsvColor {
  const source = input ?? DEFAULT_COLOR;

  const h = normalizeHue(toFiniteNumber(source.h, DEFAULT_COLOR.h));
  const s = clampUnit(toFiniteNumber(source.s, DEFAULT_COLOR.s));
  const v = clampUnit(toFiniteNumber(source.v, DEFAULT_COLOR.v));
  const a = clampUnit(toFiniteNumber(source.a ?? 1, 1));

  return { h, s, v, a };
}

// compare two HSV colors for equality, with an optional tolerance value for floating-point comparisons
export function colorsEqual(a: HsvColor, b: HsvColor, epsilon: number = EPSILON): boolean {
  const left = normalizeHsvColor(a);
  const right = normalizeHsvColor(b);

  return (
    Math.abs(left.h - right.h) <= epsilon &&
    Math.abs(left.s - right.s) <= epsilon &&
    Math.abs(left.v - right.v) <= epsilon &&
    Math.abs((left.a ?? 1) - (right.a ?? 1)) <= epsilon
  );
}

// convert an HSV color to an rgb() CSS color string, used to render accurate track gradients
export function hsvToRgbString(input: Partial<HsvColor>): string {
  const { h, s, v } = normalizeHsvColor(input);

  const c = v * s;
  const x = c * (1 - Math.abs(((h / 60) % 2) - 1));
  const m = v - c;

  let r = 0;
  let g = 0;
  let b = 0;

  if (h < 60) {
    [r, g, b] = [c, x, 0];
  } else if (h < 120) {
    [r, g, b] = [x, c, 0];
  } else if (h < 180) {
    [r, g, b] = [0, c, x];
  } else if (h < 240) {
    [r, g, b] = [0, x, c];
  } else if (h < 300) {
    [r, g, b] = [x, 0, c];
  } else {
    [r, g, b] = [c, 0, x];
  }

  return `rgb(${Math.round((r + m) * 255)}, ${Math.round((g + m) * 255)}, ${Math.round((b + m) * 255)})`;
}