// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { CoreIconTests } from '@charm-ux/core/dist/components/icon/icon.test-harness.js';
import { elementUpdated, expect } from '@open-wc/testing';
import type { FluentIcon } from './index.js';

export class FluentIconTests<T extends FluentIcon> extends CoreIconTests<T> {
  public constructor() {
    super();
    this.updateTests({
      icon: {
        description: 'icon',
        tests: {
          selected: {
            description: 'switches to selected icon when selected',
            test: async () => {
              const el = this.component;

              el.name = 'dismiss';
              el.selectedName = 'checkmark';
              el.setAttribute('selected', '');
              await elementUpdated(el);

              expect(el.shadowRoot?.querySelector('svg path')?.getAttribute('d')).to.equal(
                'M14.05 3.49c.28.3.27.77-.04 1.06l-7.93 7.47A.85.85 0 0 1 4.9 12L2.22 9.28a.75.75 0 1 1 1.06-1.06l2.24 2.27 7.47-7.04a.75.75 0 0 1 1.06.04Z'
              );
            },
          },
          selectedWithNoSelectedName: {
            description: 'defaults to unselected icon if selected but no selectedName is provided',
            test: async () => {
              const el = this.component;

              el.name = 'dismiss';
              el.selectedName = undefined;
              el.setAttribute('selected', '');
              await elementUpdated(el);

              expect(el.shadowRoot?.querySelector('svg path')?.getAttribute('d')).to.equal(
                'M4.08859 4.21569L4.14645 4.14645C4.32001 3.97288 4.58944 3.9536 4.78431 4.08859L4.85355 4.14645L10 9.293L15.1464 4.14645C15.32 3.97288 15.5894 3.9536 15.7843 4.08859L15.8536 4.14645C16.0271 4.32001 16.0464 4.58944 15.9114 4.78431L15.8536 4.85355L10.707 10L15.8536 15.1464C16.0271 15.32 16.0464 15.5894 15.9114 15.7843L15.8536 15.8536C15.68 16.0271 15.4106 16.0464 15.2157 15.9114L15.1464 15.8536L10 10.707L4.85355 15.8536C4.67999 16.0271 4.41056 16.0464 4.21569 15.9114L4.14645 15.8536C3.97288 15.68 3.9536 15.4106 4.08859 15.2157L4.14645 15.1464L9.293 10L4.14645 4.85355C3.97288 4.67999 3.9536 4.41056 4.08859 4.21569L4.14645 4.14645L4.08859 4.21569Z'
              );
            },
          },
          selectedWithNoSelectedUrl: {
            description: 'defaults to unselected icon if selected but no selectedUrl is provided',
            test: async () => {
              const el = this.component;

              el.name = 'dismiss';
              el.url = 'https://harmony.azureedge.net/npm/@harmony/enablers/6.3.1/icons/errorbadge.svg';
              el.selectedUrl = undefined;
              el.setAttribute('selected', '');
              await elementUpdated(el);

              expect(el.shadowRoot?.querySelector('svg path')?.getAttribute('d')).to.equal(
                'M4.08859 4.21569L4.14645 4.14645C4.32001 3.97288 4.58944 3.9536 4.78431 4.08859L4.85355 4.14645L10 9.293L15.1464 4.14645C15.32 3.97288 15.5894 3.9536 15.7843 4.08859L15.8536 4.14645C16.0271 4.32001 16.0464 4.58944 15.9114 4.78431L15.8536 4.85355L10.707 10L15.8536 15.1464C16.0271 15.32 16.0464 15.5894 15.9114 15.7843L15.8536 15.8536C15.68 16.0271 15.4106 16.0464 15.2157 15.9114L15.1464 15.8536L10 10.707L4.85355 15.8536C4.67999 16.0271 4.41056 16.0464 4.21569 15.9114L4.14645 15.8536C3.97288 15.68 3.9536 15.4106 4.08859 15.2157L4.14645 15.1464L9.293 10L4.14645 4.85355C3.97288 4.67999 3.9536 4.41056 4.08859 4.21569L4.14645 4.14645L4.08859 4.21569Z'
              );
            },
          },
          selectedWithNoSelectedSlot: {
            description: 'defaults to unselected icon if selected but no selected slot is provided',
            test: async () => {
              const el = this.component;

              el.innerHTML = `
                <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path
                    d="M20.5 0C31.5456 0 40.5 8.9543 40.5 20C40.5 31.0456 31.5456 40 20.5 40C9.4543 40 0.5 31.0456 0.5 20C0.5 8.9543 9.4543 0 20.5 0ZM20.5 3C11.1112 3 3.5 10.6112 3.5 20C3.5 29.3888 11.1112 37 20.5 37C29.8888 37 37.5 29.3888 37.5 20C37.5 10.6112 29.8888 3 20.5 3ZM18 22.8786L26.9394 13.9393C27.5252 13.3536 28.4748 13.3536 29.0606 13.9393C29.5932 14.4719 29.6416 15.3052 29.2058 15.8924L29.0606 16.0606L19.0606 26.0606C18.5282 26.5932 17.6948 26.6416 17.1076 26.2058L16.9394 26.0606L11.9393 21.0606C11.3536 20.4748 11.3536 19.5252 11.9393 18.9394C12.4719 18.4068 13.3052 18.3584 13.8924 18.7942L14.0607 18.9394L18 22.8786L26.9394 13.9393L18 22.8786Z"
                    fill="#212121"
                  />
                </svg>
              `;
              el.setAttribute('selected', '');
              await elementUpdated(el);

              expect(
                ((el.shadowRoot?.querySelector('slot') as HTMLSlotElement)?.assignedNodes()[1] as HTMLElement)
                  .querySelector('path')
                  ?.getAttribute('d')
              ).to.equal(
                'M20.5 0C31.5456 0 40.5 8.9543 40.5 20C40.5 31.0456 31.5456 40 20.5 40C9.4543 40 0.5 31.0456 0.5 20C0.5 8.9543 9.4543 0 20.5 0ZM20.5 3C11.1112 3 3.5 10.6112 3.5 20C3.5 29.3888 11.1112 37 20.5 37C29.8888 37 37.5 29.3888 37.5 20C37.5 10.6112 29.8888 3 20.5 3ZM18 22.8786L26.9394 13.9393C27.5252 13.3536 28.4748 13.3536 29.0606 13.9393C29.5932 14.4719 29.6416 15.3052 29.2058 15.8924L29.0606 16.0606L19.0606 26.0606C18.5282 26.5932 17.6948 26.6416 17.1076 26.2058L16.9394 26.0606L11.9393 21.0606C11.3536 20.4748 11.3536 19.5252 11.9393 18.9394C12.4719 18.4068 13.3052 18.3584 13.8924 18.7942L14.0607 18.9394L18 22.8786L26.9394 13.9393L18 22.8786Z'
              );
            },
          },
        },
      },
    });
  }
}
