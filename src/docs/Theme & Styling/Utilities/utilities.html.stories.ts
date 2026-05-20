import { html } from 'lit';
import { fluentThemeConfig } from '../../../themes/fluent/theme-config.js';

export default {
  title: 'Theme/CSS Utilities',
};

const colors = fluentThemeConfig?.tokens?.primitives?.color || {};
const fluentSemanticColors = fluentThemeConfig?.tokens?.semantics?.extendedTokens || {};

export const BorderRadii = {
  render: () => html`
    <h2>Token Name</h2>
    <div class="d-flex gap-sm mb-xl">
      ${Object.keys(fluentThemeConfig?.tokens?.primitives?.borderRadius || {}).map(
        key => html`<span class="br-${key} p-sm bg-neutral-80 b-thin">${key}</span>`
      )}
    </div>

    <h2>CSS Utilities</h2>
    <div class="d-flex gap-sm">
      ${Object.keys(fluentThemeConfig?.tokens?.primitives?.borderRadius || {}).map(
        key => html`<span class="br-${key} p-xl bg-neutral-80 b-thin">br-${key}</span>`
      )}
    </div>
  `,
};

export const ColorTokenNames = {
  render: () =>
    html`${Object.keys(colors).map(
      color =>
        html` <div class="mb-xl">
          <span class="font-bold" style="width: 80px;">${color}</span>
          <br />
          <div class="d-flex align-center flex-wrap">
            ${Object.keys(colors[color]).map(
              variation =>
                html`<span
                  class="bg-${toKebabCase(color)}-${toKebabCase(variation)} p-sm"
                  style="height: 95px; width: 95px;"
                  >${toKebabCase(variation)}</span
                >`
            )}
          </div>
        </div>`
    )}`,
};

export const ColorCSSUtilities = {
  render: () =>
    html`${Object.keys(colors).map(
      color =>
        html` <div class="mb-xl">
          <span class="font-bold" style="width: 80px;">${color}</span>
          <br />
          <div class="d-flex align-center flex-wrap">
            ${Object.keys(colors[color]).map(
              variation =>
                html`<span class="bg-${toKebabCase(color)}-${toKebabCase(variation)} p-sm" style="width: 180px;"
                  >bg-${toKebabCase(color)}-${toKebabCase(variation)}</span
                >`
            )}
          </div>
          <br />
          <div class="d-flex align-center flex-wrap">
            ${Object.keys(colors[color]).map(
              variation =>
                html`<span class="fg-${toKebabCase(color)}-${toKebabCase(variation)} p-sm" style="width: 180px;"
                  >fg-${toKebabCase(color)}-${toKebabCase(variation)}</span
                >`
            )}
          </div>
        </div>`
    )}`,
};

export const FontFamilies = {
  render: () => html`
    <h2>Token Name</h2>
    <div class="d-flex flex-column gap-sm mb-xl">
      ${Object.keys(fluentThemeConfig?.tokens?.primitives?.fontFamily || {}).map(
        key => html`<span class="font-${key}">${key}</span>`
      )}
    </div>

    <h2>CSS Utilities</h2>
    <div class="d-flex flex-column gap-sm">
      ${Object.keys(fluentThemeConfig?.tokens?.primitives?.fontFamily || {}).map(
        key => html`<span class="font-${key}">font-${key}</span>`
      )}
    </div>
  `,
};

export const FontSizes = {
  render: () => html`
    <h2>Token Name</h2>
    <div class="d-flex flex-column gap-sm mb-xl">
      ${Object.keys(fluentThemeConfig?.tokens?.primitives?.fontSize || {}).map(
        key => html`<span class="font-${toKebabCase(key)}">${toKebabCase(key)}</span>`
      )}
    </div>

    <h2>CSS Utilities</h2>
    <div class="d-flex flex-column gap-sm mb-xl">
      ${Object.keys(fluentThemeConfig?.tokens?.primitives?.fontSize || {}).map(
        key => html`<span class="font-${toKebabCase(key)}">font-${toKebabCase(key)}</span>`
      )}
    </div>
  `,
};

export const FontWeights = {
  render: () => html`
    <h2>Token Name</h2>
    <div class="d-flex flex-column gap-sm mb-xl">
      ${Object.keys(fluentThemeConfig?.tokens?.primitives?.fontWeight || {}).map(
        key => html`<span class="font-${toKebabCase(key)}">${toKebabCase(key)}</span>`
      )}
    </div>

    <h2>CSS Utilities</h2>
    <div class="d-flex flex-column gap-sm">
      ${Object.keys(fluentThemeConfig?.tokens?.primitives?.fontWeight || {}).map(
        key => html`<span class="font-${toKebabCase(key)}">font-${toKebabCase(key)}</span>`
      )}
    </div>
  `,
};

export const LineHeights = {
  render: () => html`
    <h2>Token Name</h2>
    <div class="d-flex flex-column gap-sm mb-xl">
      ${Object.keys(fluentThemeConfig?.tokens?.primitives?.lineHeight || {}).map(
        key => html`<span class="lh-${key} bg-neutral-80">${key}</span>`
      )}
    </div>

    <h2>CSS Utilities</h2>
    <div class="d-flex flex-column gap-sm">
      ${Object.keys(fluentThemeConfig?.tokens?.primitives?.lineHeight || {}).map(
        key => html`<span class="lh-${key} bg-neutral-80">lh-${key}</span>`
      )}
    </div>
  `,
};

export const Shadows = {
  render: () => html`
    <h2>Token Name</h2>
    <div class="d-flex gap-xl">
      ${Object.keys(fluentThemeConfig?.tokens?.primitives?.shadow || {}).map(
        key => html`<span class="shadow-${toKebabCase(key)} p-lg bg-neutral-80">${key}</span>`
      )}
    </div>

    <h2>CSS Utilities</h2>
    <div class="d-flex gap-xl">
      ${Object.keys(fluentThemeConfig?.tokens?.primitives?.shadow || {}).map(
        key => html`<span class="shadow-${toKebabCase(key)} p-xl bg-neutral-80">shadow-${toKebabCase(key)}</span>`
      )}
    </div>
  `,
};

export const SpacingTokens = {
  render: () =>
    html` <h2>Token Name</h2>
      <div class="d-flex flex-column gap-sm" style="max-width: 200px;">
        ${Object.keys(fluentThemeConfig?.tokens?.primitives?.spacing || {}).map(
          key =>
            html`<div class="bg-danger-primary">
              <div class="bg-neutral-90 p-sm m-${toKebabCase(key)} lh-none">${toKebabCase(key)}</div>
            </div>`
        )}
      </div>`,
};

const property = { m: 'margin', p: 'padding' };
const direction = { none: '', t: 'top', b: 'bottom', s: 'start', e: 'end', x: 'horizontal', y: 'vertical' };
export const SpacingUtilities = {
  render: () =>
    html` <h2>CSS Utilities</h2>

      ${Object.keys(property).map(
        prop => html`
          ${Object.keys(direction).map(
            dir =>
              html` <h3 class="font-bold">${property[prop]} ${direction[dir]}</h3>
                <div class="d-flex align-start gap-sm mb-lg">
                  ${Object.keys(fluentThemeConfig?.tokens?.primitives?.spacing || {}).map(
                    token =>
                      html`<div class="bg-success-primary">
                        <div
                          class="bg-neutral-90 p-sm ${dir === 'none' ? 'm' : `m${dir}`}-${toKebabCase(token)} lh-none"
                        >
                          ${dir === 'none' ? prop : `${prop}${dir}`}-${toKebabCase(token)}
                        </div>
                      </div>`
                  )}
                </div>`
          )}
        `
      )}`,
};

export const StrokeWidths = {
  render: () => html`
    <h2>Token Name</h2>
    <div class="mb-xl">
      ${Object.keys(fluentThemeConfig?.tokens?.primitives?.borderWidth || {}).map(
        key => html`
          <span>${key}</span>
          <hr class="b-${key} b-neutral-50 mt-none mb-md" />
        `
      )}
    </div>

    <h2>CSS Utilities</h2>
    <div class="">
      ${Object.keys(fluentThemeConfig?.tokens?.primitives?.borderWidth || {}).map(
        key => html`
          <span>b-${key}</span>
          <hr class="b-${key} b-neutral-50 mt-none mb-md" />
        `
      )}
    </div>
  `,
};

export const FluentSemanticColorTokens = {
  render: () =>
    html`<div class="">
      <table>
        <thead>
          <tr>
            <th>React Token</th>
            <th>Variable Name</th>
          </tr>
        </thead>
        <tbody>
          ${Object.keys(fluentSemanticColors).map(
            key =>
              html` <tr>
                <td>color${capitalizeFirstLetter(key)}</td>
                <td>--${toKebabCase(key)}</td>
                <td class="p-xl" style="background-color: var(--${toKebabCase(key)})"></td>
              </tr>`
          )}
        </tbody>
      </table>
    </div>`,
};

const typeValues = [
  'caption2',
  'caption2Strong',
  'caption1',
  'caption1Strong',
  'caption1Stronger',
  'body1',
  'body1Strong',
  'body1Stronger',
  'body2',
  'subtitle2',
  'subtitle2Stronger',
  'subtitle1',
  'title3',
  'title2',
  'title1',
  'largeTitle',
  'display',
];

export const Typography = {
  render: () => html`
    <style>
      th,
      td {
        padding: 0.75rem;
      }
    </style>
    <table>
      <thead>
        <tr>
          <th>Name/Helper</th>
          <th>CSS Utility</th>
          <th>Example</th>
        </tr>
      </thead>
      <tbody>
        ${typeValues.map(
          key =>
            html` <tr>
              <td>${key}</td>
              <td>${toKebabCase(key)}</td>
              <td class="${toKebabCase(key)}">Sample text</td>
            </tr>`
        )}
      </tbody>
    </table>
  `,
};

function capitalizeFirstLetter(string) {
  return string.charAt(0).toUpperCase() + string.slice(1);
}

function toKebabCase(value: string): string {
  return value
    .replace(/([a-z])([A-Z])/g, '$1-$2')
    .replace(/\s/g, '-')
    .toLowerCase();
}
