// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { html } from 'lit';

export const successIcon = html`<svg
  width="16"
  height="16"
  viewBox="0 0 40 40"
  fill="none"
  xmlns="http://www.w3.org/2000/svg"
>
  <path
    d="M20.5 0C31.5456 0 40.5 8.9543 40.5 20C40.5 31.0456 31.5456 40 20.5 40C9.4543 40 0.5 31.0456 0.5 20C0.5 8.9543 9.4543 0 20.5 0ZM20.5 3C11.1112 3 3.5 10.6112 3.5 20C3.5 29.3888 11.1112 37 20.5 37C29.8888 37 37.5 29.3888 37.5 20C37.5 10.6112 29.8888 3 20.5 3ZM18 22.8786L26.9394 13.9393C27.5252 13.3536 28.4748 13.3536 29.0606 13.9393C29.5932 14.4719 29.6416 15.3052 29.2058 15.8924L29.0606 16.0606L19.0606 26.0606C18.5282 26.5932 17.6948 26.6416 17.1076 26.2058L16.9394 26.0606L11.9393 21.0606C11.3536 20.4748 11.3536 19.5252 11.9393 18.9394C12.4719 18.4068 13.3052 18.3584 13.8924 18.7942L14.0607 18.9394L18 22.8786L26.9394 13.9393L18 22.8786Z"
    fill="#212121"
  />
</svg> `;

export const filledSuccessIcon = html`<svg
  slot="selected"
  class="success"
  fill="currentColor"
  aria-hidden="true"
  viewBox="0 0 12 12"
  xmlns="http://www.w3.org/2000/svg"
>
  <path
    d="M1 6a5 5 0 1 1 10 0A5 5 0 0 1 1 6Zm7.35-.9a.5.5 0 1 0-.7-.7L5.5 6.54 4.35 5.4a.5.5 0 1 0-.7.7l1.5 1.5c.2.2.5.2.7 0l2.5-2.5Z"
  />
</svg>`;

function svgUrl(body: string) {
  return `data:image/svg+xml,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">${body}</svg>`
  )}`;
}

export const errorBadgeUrl = svgUrl(
  '<circle cx="12" cy="12" r="10" fill="none" stroke="currentColor" stroke-width="2"/><path d="m8 8 8 8M16 8l-8 8" stroke="currentColor" stroke-width="2"/>'
);
export const successUrl = svgUrl(
  '<circle cx="12" cy="12" r="10" fill="none" stroke="currentColor" stroke-width="2"/><path d="m7 12 3 3 7-7" fill="none" stroke="currentColor" stroke-width="2"/>'
);
export const contactUrl = svgUrl(
  '<circle cx="12" cy="7" r="4" fill="currentColor"/><path d="M4 22v-3a8 8 0 0 1 16 0v3z" fill="currentColor"/>'
);
