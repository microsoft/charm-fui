// THIS FILE IS AUTO-GENERATED. DO NOT EDIT. CONTENTS CAN BE CHANGED IN YOUR THEME CONFIG.

import { unsafeCSS } from "lit";

/**
 * Returns CSS variable for border radius token
 * @param {'none' | 'sm' | 'md' | 'lg' | 'xl' | 'circular'} name - The name of the border radius
 */
export function borderRadius(name) {
  return unsafeCSS(`var(--border-radius-${name})`);
}

/**
 * Returns CSS variable for border width token
 * @param {'none' | 'thin' | 'thick' | 'thicker' | 'thickest'} name - The name of the border width
 */
export function borderWidth(name) {
  return unsafeCSS(`var(--border-width-${name})`);
}

/**
 * Returns CSS variable for value in color palette
 * @param {'danger' | 'success' | 'warning' | 'caution' | 'highlight'} name - The name of the color
 * @param {'shade-50' | 'shade-40' | 'shade-30' | 'shade-20' | 'shade-10' | 'primary' | 'tint-10' | 'tint-20' | 'tint-30' | 'tint-40' | 'tint-50' | 'tint-60'} variation - The variation of the color
 */
export function color(name, variation) {
  return unsafeCSS(`var(--color-${name}-${variation})`);
}

/**
 * Returns CSS variable for for the alternative value for a color in the palette
 * @param {'danger' | 'success' | 'warning' | 'caution' | 'highlight'} name - The name of the color
 * @param {'shade-50' | 'shade-40' | 'shade-30' | 'shade-20' | 'shade-10' | 'primary' | 'tint-10' | 'tint-20' | 'tint-30' | 'tint-40' | 'tint-50' | 'tint-60'} variation - The variation of the color
 */
export function altColor(name, variation) {
  return unsafeCSS(`var(--color-${name}-${variation}-alt)`);
}

/**
 * Returns CSS variable for a value in "brand" palette
 * @param {10 | 20 | 30 | 40 | 50 | 60 | 70 | 80 | 90 | 100 | 110 | 120 | 130 | 140 | 150 | 160} variation - The variation of the neutral color
 */
export function brandColor(variation) {
  return unsafeCSS(`var(--color-brand-${variation})`);
}

/**
 * Returns CSS variable for value for the alternative color in "brand" palette
 * @param {10 | 20 | 30 | 40 | 50 | 60 | 70 | 80 | 90 | 100 | 110 | 120 | 130 | 140 | 150 | 160} variation - The variation of the neutral color
 */
export function brandAltColor(variation) {
  return unsafeCSS(`var(--color-brand-${variation}-alt)`);
}

/**
 * Returns CSS variable for a value in "neutral" palette
 * @param {0 | 2 | 4 | 6 | 8 | 10 | 12 | 14 | 16 | 18 | 20 | 22 | 24 | 26 | 28 | 30 | 32 | 34 | 36 | 38 | 40 | 42 | 44 | 46 | 48 | 50 | 52 | 54 | 56 | 58 | 60 | 62 | 64 | 66 | 68 | 70 | 72 | 74 | 76 | 78 | 80 | 82 | 84 | 86 | 88 | 90 | 92 | 94 | 96 | 98 | 100} variation - The variation of the neutral color
 */
export function neutralColor(variation) {
  return unsafeCSS(`var(--color-neutral-${variation})`);
}

/**
 * Returns CSS variable for value for the alternative color in "neutral" palette
 * @param {0 | 2 | 4 | 6 | 8 | 10 | 12 | 14 | 16 | 18 | 20 | 22 | 24 | 26 | 28 | 30 | 32 | 34 | 36 | 38 | 40 | 42 | 44 | 46 | 48 | 50 | 52 | 54 | 56 | 58 | 60 | 62 | 64 | 66 | 68 | 70 | 72 | 74 | 76 | 78 | 80 | 82 | 84 | 86 | 88 | 90 | 92 | 94 | 96 | 98 | 100} variation - The variation of the neutral color
 */
export function neutralAltColor(variation) {
  return unsafeCSS(`var(--color-neutral-${variation}-alt)`);
}

/**
 * Returns value of container queries
 * @param {'sm' | 'md' | 'lg' | 'xl'} name - The name of the container query
 */
export function containerQuery(name) {
  const value = { sm: "400px", md: "600px", lg: "800px", xl: "1000px" }[name];
  return unsafeCSS(`${value}`);
}

/**
 * Creates CSS container query block based on defined sizes
 * @param {'sm' | 'md' | 'lg' | 'xl'} name - The name of the container query
 * @param {CSSResult} styles - The styles to apply
 */
export function containerQueryBlock(name, styles) {
  return unsafeCSS(`@container (max-width: ${containerQuery(name)}) {
    ${styles}
  }`);
}

/**
 * Returns CSS variable for animation token
 * @param {'ultra-fast' | 'faster' | 'fast' | 'normal' | 'gentle' | 'slow' | 'slower' | 'ultra-slow'} name - The name of the animation
 */
export function animation(name) {
  return unsafeCSS(`var(--duration-${name})`);
}

/**
 * Returns CSS variable for font family token
 * @param {'base' | 'numeric' | 'monospace'} name - The name of the font family
 */
export function fontFamily(name) {
  return unsafeCSS(`var(--font-family-${name})`);
}

/**
 * Returns CSS variable for font size token
 * @param {'base100' | 'base200' | 'base300' | 'base400' | 'base500' | 'base600' | 'hero700' | 'hero800' | 'hero900' | 'hero1000'} name - The name of the font size
 */
export function fontSize(name) {
  return unsafeCSS(`var(--font-size-${name})`);
}

/**
 * Returns CSS variable for font weight token
 * @param {'regular' | 'medium' | 'semi-bold' | 'bold'} name - The name of the font weight
 */
export function fontWeight(name) {
  return unsafeCSS(`var(--font-weight-${name})`);
}

/**
 * Returns CSS variable for line height token
 * @param {'xs' | 'sm' | 'md' | 'lg'} name - The name of the line height
 */
export function lineHeight(name) {
  return unsafeCSS(`var(--line-height-${name})`);
}

/**
 * Returns value of media queries
 * @param {'sm' | 'md' | 'lg' | 'xl'} name - The name of the media query
 */
export function mediaQuery(name) {
  const value = { sm: "400px", md: "600px", lg: "800px", xl: "1000px" }[name];
  return unsafeCSS(`${value}`);
}

/**
 * Creates CSS media query block based on defined sizes
 * @param {'sm' | 'md' | 'lg' | 'xl'} name - The name of the media query
 * @param {CSSResult} styles - The styles to apply
 */
export function mediaQueryBlock(name, styles) {
  return unsafeCSS(`@media (max-width:${mediaQuery(name)}) {
    ${styles}
  }`);
}

/**
 * Returns CSS variable for spacing token
 * @param {0 | 2 | 4 | 8 | 16 | 28 | 64} name - The name of the spacing
 */
export function shadow(name) {
  return unsafeCSS(`var(--shadow-${name})`);
}

/**
 * Returns CSS variable for spacing token
 * @param {'none' | 'xxs' | 'xs' | 's-nudge' | 'sm' | 'm-nudge' | 'md' | 'lg' | 'xl' | 'xxl' | 'xxxl'} name - The name of the spacing
 */
export function spacing(name) {
  return unsafeCSS(`var(--spacing-${name})`);
}

/**
 * Returns CSS variable for default border
 * @param {color | size | style} [token] - Identifies a specific token. Omitting this parameter will return the entire border token.
 * @returns {string} The value of the border token
 */
export function defaultBorder(token) {
  return unsafeCSS(`var(--default-border${token ? "-" + token : ""})`);
}

// TYPOGRAPHY MIXINS

export const caption2 = unsafeCSS(`
  font-size: ${fontSize("base100")} !important;
  font-weight: ${fontWeight("regular")} !important;
`);

export const caption2Strong = unsafeCSS(`
  font-size: ${fontSize("base100")} !important;
  font-weight: ${fontWeight("semi-bold")} !important;
  line-height: ${lineHeight("sm")} !important;
`);

export const caption1 = unsafeCSS(`
  font-size: ${fontSize("base200")} !important;
  font-weight: ${fontWeight("normal")} !important;
`);

export const caption1Strong = unsafeCSS(`
  font-size: ${fontSize("base200")} !important;
  font-weight: ${fontWeight("semi-bold")} !important;
`);

export const caption1Stronger = unsafeCSS(`
  font-size: ${fontSize("base200")} !important;
  font-weight: ${fontWeight("bold")} !important;
`);

export const body1 = unsafeCSS(`
  font-size: ${fontSize("base300")} !important;
  font-weight: ${fontWeight("regular")} !important;
`);

export const body1Strong = unsafeCSS(`
  font-size: ${fontSize("base300")} !important;
  font-weight: ${fontWeight("semi-bold")} !important;
`);

export const body1Stronger = unsafeCSS(`
  font-size: ${fontSize("base300")} !important;
  font-weight: ${fontWeight("bold")} !important;
`);

export const body2 = unsafeCSS(`
  font-size: ${fontSize("base400")} !important;
  font-weight: ${fontWeight("regular")} !important;
`);

export const subtitle2 = unsafeCSS(`
  font-size: ${fontSize("base400")} !important;
  font-weight: ${fontWeight("semi-bold")} !important;
`);

export const subtitle2Stronger = unsafeCSS(`
  font-size: ${fontSize("base400")} !important;
  font-weight: ${fontWeight("bold")} !important;
`);

export const subtitle1 = unsafeCSS(`
  font-size: ${fontSize("base500")} !important;
  font-weight: ${fontWeight("semi-bold")} !important;
`);

export const title3 = unsafeCSS(`
  font-size: ${fontSize("base600")} !important;
  font-weight: ${fontWeight("semi-bold")} !important;
  line-height: ${lineHeight("sm")} !important;
`);

export const title2 = unsafeCSS(`
  font-size: ${fontSize("hero700")} !important;
  font-weight: ${fontWeight("semi-bold")} !important;
  line-height: ${lineHeight("sm")} !important;
`);

export const title1 = unsafeCSS(`
  font-size: ${fontSize("hero800")} !important;
  font-weight: ${fontWeight("semi-bold")} !important;
  line-height: ${lineHeight("sm")} !important;
`);

export const largeTitle = unsafeCSS(`
  font-size: ${fontSize("hero900")} !important;
  font-weight: ${fontWeight("semi-bold")} !important;
  line-height: ${lineHeight("sm")} !important;
`);

export const display = unsafeCSS(`
  font-size: ${fontSize("hero1000")} !important;
  font-weight: ${fontWeight("semi-bold")} !important;
  line-height: ${lineHeight("sm")} !important;
`);
