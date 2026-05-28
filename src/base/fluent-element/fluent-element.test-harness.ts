import { CharmElementTests } from '@charm-ux/core/dist/base/charm-element/charm-element.test-harness.js';
import { CharmElement } from '@charm-ux/core';

export class FluentElementTests<T extends CharmElement> extends CharmElementTests<T> {
  public constructor() {
    super();
  }
}
