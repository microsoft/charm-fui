// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { html } from '@open-wc/testing';
import { LitElement, TemplateResult } from 'lit';
import { customElement } from 'lit/decorators.js';
import './index.js';
import { FluentAccordionTests } from './accordion.test-harness.js';

@customElement('wrapper-element')
export class WrapperElement extends LitElement {
  protected override render(): TemplateResult {
    return html`
      <fui-accordion id="accordionId">
        <fui-accordion-item id="id1">Accordion one</fui-accordion-item>
        <fui-accordion-item id="id2">Accordion two</fui-accordion-item>
        <fui-accordion-item id="id3">Accordion three</fui-accordion-item>
      </fui-accordion>
    `;
  }
}

new FluentAccordionTests().runTests(
  config => html`
    <fui-accordion navigation="circular" ${config}>
      <fui-accordion-item id="item1">
        <span slot="heading">button</span>
        Accordion one
      </fui-accordion-item>
      <fui-accordion-item id="item2">
        <span slot="heading">button</span>
        Accordion two
      </fui-accordion-item>
      <fui-accordion-item id="item3">
        <span slot="heading">button</span>
        Accordion three
      </fui-accordion-item>
    </fui-accordion>
  `
);
