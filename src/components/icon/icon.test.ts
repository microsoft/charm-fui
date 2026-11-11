// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { elementUpdated, expect, fixture, html, oneEvent } from '@open-wc/testing';
import './index.js';
import type { FluentIcon } from './index.js';
import { FluentIconTests } from './icon.test-harness.js';
import { contactUrl, errorBadgeUrl, successUrl } from './mock-assets/mock-assets.js';

new FluentIconTests().runTests(config => html`<fui-icon ${config}></fui-icon>`);

describe('self-contained example icons', () => {
  it('loads the contact SVG without an external asset service', async () => {
    const el = await fixture<FluentIcon>(html`<fui-icon label="Contact"></fui-icon>`);
    const loaded = oneEvent(el, 'icon-load');
    el.url = contactUrl;
    await loaded;
    await elementUpdated(el);

    expect(el.shadowRoot?.querySelector('svg circle')?.getAttribute('cy')).to.equal('7');
    expect(el.shadowRoot?.querySelector('[role="img"]')?.getAttribute('aria-label')).to.equal('Contact');
  });

  it('switches between unselected and selected SVG URLs', async () => {
    const el = await fixture<FluentIcon>(html`<fui-icon></fui-icon>`);
    const loaded = oneEvent(el, 'icon-load');
    el.url = errorBadgeUrl;
    el.selectedUrl = successUrl;
    await loaded;
    await elementUpdated(el);

    expect(el.shadowRoot?.querySelector('svg path')?.getAttribute('d')).to.equal('m8 8 8 8M16 8l-8 8');

    const selectedLoaded = oneEvent(el, 'icon-load');
    el.selected = true;
    await selectedLoaded;
    await elementUpdated(el);

    expect(el.shadowRoot?.querySelector('svg path')?.getAttribute('d')).to.equal('m7 12 3 3 7-7');

    const unselectedLoaded = oneEvent(el, 'icon-load');
    el.selected = false;
    await unselectedLoaded;
    await elementUpdated(el);

    expect(el.shadowRoot?.querySelector('svg path')?.getAttribute('d')).to.equal('m8 8 8 8M16 8l-8 8');
  });
});
