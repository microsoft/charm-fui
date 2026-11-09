// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { css } from 'lit';
import { SystemColors } from '@charm-ux/core';

export default css`
  :host {
    --ai-chat-content-gap: var(--spacing-lg);

    --ai-chat-message-margin: 0px var(--spacing-lg) 0px 0px;
    --ai-chat-message-border-radius: var(--border-radius-xl);
    --ai-chat-message-input-padding: var(--spacing-sm) var(--spacing-lg);

    --ai-chat-response-bg-color: transparent;
    --ai-chat-response-copilot-icon-size: 24px;

    --ai-chat-action-line-height: var(--line-height-xs);

    --ai-chat-disclaimer-bg-color: var(--neutral-background5);
    --ai-chat-disclaimer-fg-color: var(--neutral-foreground3);
    --ai-chat-disclaimer-font-size: var(--font-size-base100);
    --ai-chat-disclaimer-padding: calc(var(--spacing-xxs) / 2) var(--spacing-xs);

    --ai-chat-suggestion-border-radius: var(--border-radius-xl);
    --ai-chat-suggestion-button-bg-color: transparent;
    --ai-chat-suggestion-button-border-color: var(--brand-stroke2);
    --ai-chat-suggestion-button-fg-color: var(--neutral-foreground2);
    --ai-chat-suggestion-padding: calc(var(--spacing-md) / 2) var(--spacing-sm);

    --ai-chat-suggestion-button-hover-bg-color: var(--brand-background2hover);
    --ai-chat-suggestion-button-hover-border-color: var(--brand-stroke2);
    --ai-chat-suggestion-hover-fg-color: var(--brand-foreground2hover);

    --ai-chat-suggestion-button-active-bg-color: var(--brand-background2pressed);
    --ai-chat-suggestion-button-active-border-color: var(--brand-stroke2pressed);
    --ai-chat-suggestion-button-active-fg-color: var(--brand-foreground2pressed);

    --ai-chat-suggestion-button-focus-bg-color: inherit;
    --ai-chat-suggestion-button-focus-border-color: var(--brand-stroke2);
    --ai-chat-suggestion-button-focus-fg-color: var(--neutral-foreground2);

    --ai-chat-inline-citation-button-size: 14px;
    --ai-chat-inline-citation-button-border-color: var(--neutral-stroke2);

    --ai-chat-input-field-fg-color: var(--neutral-foreground1);
    --ai-chat-input-field-placeholder-color: var(--neutral-foreground4);
    --ai-chat-input-bg-color: var(--brand-background2);

    --ai-chat-reference-dialog-padding: calc(var(--spacing-md) + var(--spacing-xxs)) var(--spacing-md) var(--spacing-md)
      var(--spacing-md);
    --ai-chat-reference-title-padding: var(--spacing-xxs) var(--spacing-sm);
    --ai-chat-reference-title-gap: var(--spacing-xxs);

    --ai-chat-reference-button-bg-color: var(--neutral-background3);
    --ai-chat-reference-button-border-color: var(--neutral-stroke2);
    --ai-chat-reference-button-fg-color: var(--neutral-foreground2);

    --ai-chat-reference-button-hover-bg-color: var(--neutral-background3hover);
    --ai-chat-reference-button-hover-border-color: var(--neutral-stroke1hover);
    --ai-chat-reference-button-hover-fg-color: var(--neutral-foreground2hover);

    --ai-chat-reference-button-active-bg-color: var(--neutral-background3pressed);
    --ai-chat-reference-button-active-border-color: var(--neutral-stroke1pressed);
    --ai-chat-reference-button-active-fg-color: var(--neutral-foreground2pressed);

    --ai-chat-response-border: var(--default-border-size) var(--default-border-style) var(--transparent-stroke);
    --ai-chat-response-box-shadow: none;
    --ai-chat-response-gap: var(--spacing-sm);
    --ai-chat-response-button-border-radius: var(--border-radius-md);

    --ai-chat-citation-img-size: 20px;
    --ai-chat-send-icon-size: 20px;

    --ai-chat-actions-gap: var(--spacing-sm);
    --ai-chat-action-border: var(--default-border-size) var(--default-border-style) var(--neutral-stroke1);
    --ai-chat-action-padding: 5px 12px;

    --ai-chat-loading-box-shadow: none;
    --ai-chat-loading-button-active-fg-color: var(--brand-foreground2pressed);
    --ai-chat-loading-button-fg-color: var(--neutral-foreground2);
    --ai-chat-loading-button-font-size: var(--font-size-base200);
    --ai-chat-loading-button-hover-fg-color: var(--brand-foreground2hover);
    --ai-chat-loading-gap: var(--spacing-sm);
    --ai-chat-loading-progress-bar-indicator-color: linear-gradient(
      90deg,
      var(--fai-colorBrandFlair1) 35%,
      var(--fai-colorBrandFlair2) 70%,
      var(--fai-colorBrandFlair3) 92%
    );
    --ai-chat-loading-progress-margin-top: var(--spacing-xs);
    --ai-chat-loading-content-font-weight: var(--font-weight-semi-bold);

    --ai-chat-limiter-danger-color: var(--danger-foreground1);
    --ai-chat-limiter-gap: var(--spacing-xxs);
    --ai-chat-limiter-success-color: var(--success-foreground1);
    --ai-chat-limiter-warning-color: var(--warning-foreground1);
    --ai-chat-limiter-font-size: var(--font-size-base200);

    --ai-chat-form-send-icon-fg-color: var(--neutral-foreground2);
    --ai-chat-form-send-icon-hover-fg-color: var(--brand-foreground2hover);
    --ai-chat-form-send-icon-active-fg-color: var(--brand-foreground2pressed);

    --form-control-error-text-color: var(--danger-foreground1);
    --ai-chat-input-counter-color: var(--neutral-foreground4);

    --ai-chat-form-bg-color: var(--neutral-background1);
    --ai-chat-form-border-radius: var(--border-radius-lg);
    --ai-chat-form-border: var(--form-control-border-size) solid var(--neutral-stroke1);
    --ai-chat-form-padding: var(--spacing-md) var(--spacing-sm) var(--spacing-s-nudge) var(--spacing-md);
    --ai-chat-input-field-max-height: 250px;

    --ai-chat-form-after-transition: transform var(--duration-ultra-fast) var(--timing-function-accelerate-mid);
    --ai-chat-form-after-focus-within-transition: transform var(--duration-normal) var(--timing-function-accelerate-mid);
    --ai-chat-form-after-border-bottom: var(--border-width-thick) solid var(--compound-brand-stroke);
    --ai-chat-form-after-active-border: var(--default-border-size) var(--default-border-style)
      var(--neutral-stroke1-pressed);
    --ai-chat-form-after-active-border-bottom: var(--default-border-size) var(--default-border-style)
      var(--compound-brand-stroke-pressed);

    --ai-chat-table-color: var(--neutral-foreground1);
    --ai-chat-table-head-bg-color: var(--subtle-background);
    --ai-chat-table-row-bg-color: var(--subtle-background);
    --ai-chat-table-row-hover-bg-color: var(--subtle-background-hover);
    --ai-chat-table-row-active-bg-color: var(--subtle-background-pressed);
    --ai-chat-pre-bg-color: var(--neutral-background5);

    --fai-colorBrandFlair1: rgba(24, 90, 189, 1);
    --fai-colorBrandFlair2: rgba(71, 207, 250, 1);
    --fai-colorBrandFlair3: rgba(180, 124, 248, 1);

    display: block;
    height: 100%;
    position: relative;
    font-size: var(--font-size-base300);
  }

  button {
    cursor: pointer;
  }

  .window {
    display: flex;
    flex-direction: column;
    height: 100%;
    width: 100%;
    gap: var(--ai-chat-content-gap);
  }

  .content {
    display: flex;
    flex-direction: column;
    height: 100%;
    overflow-y: auto;
    gap: var(--ai-chat-content-gap);
    padding-block: var(--spacing-xxs);
    position: relative;
    scrollbar-width: thin;
    --focus-outline-offset: 0;
  }

  .message {
    border-radius: var(--ai-chat-message-border-radius);
    margin: var(--ai-chat-message-margin);
  }

  .message p {
    margin: 0;
  }

  .message-response,
  .message-loading {
    border: var(--ai-chat-response-border);
    background-color: var(--ai-chat-response-bg-color);
    box-shadow: var(--ai-chat-response-box-shadow);
    box-sizing: border-box;
  }

  .message-response-heading {
    display: flex;
    flex-direction: row;
    gap: var(--ai-chat-response-gap);
    font-size: var(--font-size-base300);
    font-weight: var(--font-weight-semi-bold);
  }

  .response-copilot-icon {
    width: var(--ai-chat-response-copilot-icon-size);
    height: var(--ai-chat-response-copilot-icon-size);
  }

  .message-content {
    margin-top: calc(var(--ai-chat-response-gap) / 2);
    display: flex;
    flex-direction: column;
  }

  .message-response-content {
    border-radius: var(--ai-chat-message-border-radius);
    margin-inline-start: 1px;
    padding-block: calc(var(--ai-chat-response-gap) / 2);
  }

  .loading-progress-text {
    font-weight: var(--ai-chat-loading-content-font-weight);
  }

  .actions {
    display: inline-flex;
    gap: var(--ai-chat-actions-gap);
  }

  .action {
    border-radius: var(--ai-chat-response-button-border-radius);
    border: var(--ai-chat-action-border);
    background-color: transparent;
    color: var(--neutral-foreground);
    padding: var(--ai-chat-action-padding);
    font-size: var(--font-size-base300);
    font-weight: var(--font-weight-semi-bold);
    line-height: var(--ai-chat-action-line-height);
  }

  .message-footer {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: var(--ai-chat-response-gap);
  }

  .footer-has-content {
    margin-top: calc(var(--ai-chat-response-gap) / 2);
  }

  .message-input {
    background-color: var(--ai-chat-input-bg-color);
    margin-inline-start: auto;
    max-width: 90%;
    padding: var(--ai-chat-message-input-padding);
  }

  .message-input .message-value {
    white-space: pre-line;
  }

  .response-count {
    color: var(--neutral-foreground4);
    font-size: var(--ai-chat-limiter-font-size);
  }

  .reference {
    --pop-over-dialog-padding: var(--ai-chat-reference-dialog-padding);
    --pop-over-box-shadow: var(--shadow-16);
  }

  .message-references {
    margin-top: var(--spacing-sm);
    display: flex;
    flex-direction: row;
    gap: var(--spacing-xs);
  }

  .reference-card-heading {
    display: flex;
    flex-direction: row;
    gap: var(--spacing-xs);
    align-items: center;
  }

  .reference-title {
    align-items: center;
    background-color: var(--ai-chat-reference-button-bg-color);
    border: var(--default-border-size) var(--default-border-style) var(--ai-chat-reference-button-border-color);
    border-radius: var(--ai-chat-response-button-border-radius);
    box-sizing: border-box;
    color: var(--ai-chat-reference-button-fg-color);
    column-gap: var(--ai-chat-reference-title-gap);
    display: flex;
    flex-shrink: 0;
    justify-content: center;
    max-width: 100%;
    min-height: 24px;
    padding: var(--ai-chat-reference-title-padding);
    text-decoration: none;
  }

  .reference-title:hover {
    background-color: var(--ai-chat-reference-button-hover-bg-color);
    color: var(--ai-chat-reference-button-hover-fg-color);
    border: var(--default-border-size) var(--default-border-style) var(--ai-chat-reference-button-hover-border-color);
  }

  .reference-title:hover:active {
    background-color: var(--ai-chat-reference-button-active-bg-color);
    color: var(--ai-chat-reference-button-active-fg-color);
    border: var(--default-border-size) var(--default-border-style) var(--ai-chat-reference-button-active-border-color);
  }

  .reference-title:hover .reference-divider {
    --divider-border: var(--default-border-size) var(--default-border-style)
      var(--ai-chat-reference-button-active-border-color);
  }

  .reference-title:hover:active .reference-divider {
    --divider-border: var(--default-border-size) var(--default-border-style)
      var(--ai-chat-reference-button-active-border-color);
  }

  .citation-number {
    font-weight: var(--font-weight-semi-bold);
    font-size: var(--font-size-base100);
  }

  .reference-divider {
    --divider-vertical-min-height: 0px;
    height: 16px;
    width: 9px;
  }

  .reference-title-content {
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    font-size: var(--font-size-base200);
    word-break: break-word;
  }

  .reference-card .reference-title-content {
    font-weight: var(--font-weight-semi-bold);
  }

  .reference-card {
    display: flex;
    flex-direction: column;
  }

  .reference-card-subtitle {
    display: flex;
    flex-direction: row;
    font-size: var(--font-size-base100);
  }

  .reference-card [button] {
    align-self: flex-start;
    margin-top: var(--spacing-sm);
  }

  .citation-media img {
    width: var(--ai-chat-citation-img-size);
  }

  .citation-media {
    width: 24px;
    height: 24px;
    display: flex;
    align-items: center;
  }

  .reference-title .citation-media,
  .reference-title .citation-media img {
    width: 16px;
    height: 16px;
  }

  .reference-card-excerpt {
    font-size: var(--font-size-base300);
    color: var(--neutral-foreground3);
  }

  .citation {
    background-color: var(--neutral-background3);
    color: var(--neutral-foreground2);
    border-radius: var(--ai-chat-response-button-border-radius);
    border: var(--default-border-size) var(--default-border-style) var(--ai-chat-inline-citation-button-border-color);
    font-weight: var(--font-weight-semi-bold);
    font-size: var(--font-size-base100);
    display: inline-flex;
    width: var(--ai-chat-inline-citation-button-size);
    height: var(--ai-chat-inline-citation-button-size);
    justify-content: center;
    box-sizing: border-box;
    align-items: center;
  }

  .citation:hover {
    background-color: var(--ai-chat-reference-button-hover-bg-color);
    color: var(--ai-chat-citation-hover-fg-color);
    --ai-chat-inline-citation-button-border-color: var(--ai-chat-reference-button-hover-border-color);
  }

  .citation:hover:active {
    background-color: var(--ai-chat-suggestion-button-active-bg-color);
    color: var(--ai-chat-suggestion-button-active-fg-color);
    --ai-chat-inline-citation-button-border-color: var(--ai-chat-suggestion-button-active-border-color);
  }

  .disclaimer {
    background-color: var(--ai-chat-disclaimer-bg-color);
    border-radius: var(--ai-chat-response-button-border-radius);
    color: var(--ai-chat-disclaimer-fg-color);
    display: inline-block;
    font-size: var(--ai-chat-disclaimer-font-size);
    font-weight: var(--font-weight-regular);
    line-height: var(--line-height-md);
    padding: var(--ai-chat-disclaimer-padding);
  }

  .message-response .citation {
    cursor: pointer;
    top: -2px;
    min-width: auto;
  }

  .loading {
    display: grid;
    gap: var(--ai-chat-loading-gap);
  }

  .message-loading {
    box-shadow: var(--ai-chat-loading-box-shadow);
  }

  .loading-stop {
    justify-self: center;
  }

  .stop-generation-button,
  .regenerate-button {
    font-size: var(--ai-chat-loading-button-font-size);
    --button-font-weight: var(--font-weight-regular);
    --button-icon-size: 13px;
  }

  .stop-generation-icon,
  .regenerate-icon {
    color: var(--ai-chat-loading-button-fg-color);
  }

  .stop-generation-button:hover .stop-generation-icon,
  .regenerate-button:hover .regenerate-icon {
    color: var(--ai-chat-loading-button-hover-fg-color);
  }

  .stop-generation-button:hover:active .stop-generation-icon,
  .regenerate-button:hover:active .regenerate-icon {
    color: var(--ai-chat-loading-button-active-fg-color);
  }

  .message-loading {
    display: flex;
    flex-direction: column;
    margin-top: var(--ai-chat-loading-progress-margin-top);
  }

  .loading-label {
    font-weight: var(--font-weight-semi-bold);
  }

  .loading-progress {
    --progress-bar-indicator-color: var(--ai-chat-loading-progress-bar-indicator-color);
    --progress-bar-height: 4px;
    margin-bottom: -5px;
  }

  .regenerate {
    display: flex;
    justify-content: center;
  }

  .footer {
    display: flex;
    flex-direction: column;
    gap: var(--ai-chat-response-gap);
    position: sticky;
  }

  .prompt-guide {
    align-self: flex-end;
    --button-font-weight: var(--font-weight-regular);
  }

  .prompt-guide [icon] {
    width: 20px;
    height: 20px;
  }

  .message-references {
    grid-area: 1 / 1 / 1 / span 2;
  }

  .suggestions {
    text-align: start;
    display: flex;
    flex-direction: row-reverse;
    flex-wrap: wrap-reverse;
    align-items: var(--ai-chat-suggestions-align-items);
    justify-content: start;
    gap: var(--ai-chat-response-gap);
    margin-block: var(--spacing-sm);
  }

  .suggestion {
    border-radius: var(--ai-chat-suggestion-border-radius);
    border: solid 1px var(--ai-chat-suggestion-button-border-color);
    background-color: var(--ai-chat-suggestion-button-bg-color);
    color: var(--ai-chat-suggestion-button-fg-color);
    padding: var(--ai-chat-suggestion-padding);
    line-height: 1;
    font-size: var(--font-size-base200);
    line-height: var(--line-height-xs);
  }

  .suggestion:hover {
    cursor: pointer;
    background-color: var(--ai-chat-suggestion-button-hover-bg-color);
    color: var(--ai-chat-suggestion-hover-fg-color);
    --ai-chat-suggestion-button-border-color: var(--ai-chat-suggestion-button-hover-border-color);
  }

  .suggestion:hover:active {
    cursor: pointer;
    background-color: var(--ai-chat-suggestion-button-active-bg-color);
    color: var(--ai-chat-suggestion-button-active-fg-color);
    --ai-chat-suggestion-button-border-color: var(--ai-chat-suggestion-button-active-border-color);
  }

  .suggestion:focus {
    cursor: pointer;
    background-color: var(--ai-chat-suggestion-button-focus-bg-color);
    color: var(--ai-chat-suggestion-button-focus-fg-color);
    --ai-chat-suggestion-button-border-color: var(--ai-chat-suggestion-button-focus-border-color);
  }

  .prompt-guide {
    --button-icon-padding-y: var(--spacing-xxs);
    --button-icon-padding-x: var(--spacing-xxs);
    --button-content-gap: var(--spacing-xs);
    font-size: var(--font-size-base200);
    font-weight: var(--font-weight-regular);
    line-height: var(--line-height-sm);
  }

  /* Conversation limiter styles */
  .response-count-message {
    display: flex;
    flex-direction: row;
    align-items: center;
    gap: var(--ai-chat-limiter-gap);
    margin-bottom: var(--spacing-xxs);
    --popup-auto-size-available-width: 240px;
  }

  .response-count-message label {
    margin-inline-end: var(--spacing-xxs);
    text-wrap: nowrap;
  }

  .response-count-message [button]::part(button-control) {
    --button-padding-x: var(--spacing-xxs);
    --button-padding-y: var(--spacing-xxs);
  }

  .response-count-message [button]::part(button-control):focus-visible {
    --focus-outline-offset: 0;
  }

  .response-count-message [button] [part='ai-chat-response-count-icon-active'] {
    display: none;
  }

  .response-count-message [button]:hover [part='ai-chat-response-count-icon'],
  .response-count-message [button]:active [part='ai-chat-response-count-icon'],
  .response-count-message [tooltip][open] [part='ai-chat-response-count-icon'] {
    display: none;
  }

  .response-count-message [button]:hover [part='ai-chat-response-count-icon-active'],
  .response-count-message [tooltip][open] [part='ai-chat-response-count-icon-active'] {
    display: block;
    color: var(--button-hover-fg-color);
  }

  .response-count-message [button]:active [part='ai-chat-response-count-icon-active'] {
    color: var(--button-active-fg-color);
  }

  .response-count-message [tooltip]::part(body) {
    line-height: var(--line-height-sm);
    text-align: start;
  }

  .form-send-icon[selected] {
    color: var(--ai-chat-form-send-icon-hover-fg-color);
  }

  .form-send-icon[selected]:active {
    color: var(--ai-chat-form-send-icon-active-fg-color);
  }

  ::slotted([slot='input-footer-actions']) {
    --button-active-bg-color: transparent;
    --button-active-border-color: transparent;
    --button-border-color: transparent;
    --button-hover-bg-color: transparent;
    --button-hover-border-color: transparent;
    --button-icon-padding-y: 0px;
    --button-icon-size: 20px;
    --button-padding-y: 0px;
  }

  .form {
    grid-template-areas: 'input input' 'attachments attachments' 'error error' 'count actions';
    grid-template-columns: auto auto;
    grid-template-rows: 1fr auto auto auto;
    padding: var(--ai-chat-form-padding);
    box-sizing: border-box;
    display: grid;
    justify-items: start;
    background-color: var(--ai-chat-form-bg-color);
    border: var(--ai-chat-form-border);
    border-radius: var(--ai-chat-form-border-radius);
    position: relative;
    margin: 0px;
  }

  .form-control-error-text {
    color: var(--form-control-error-text-color);
    align-items: center;
    display: flex;
    gap: var(--spacing-xs);
    font-size: var(--font-size-base200);
    grid-area: error;
    margin-top: var(--spacing-xs);
  }

  :host([disable-input]) .form,
  :host([disable-input]) .form-input,
  .form-send-button[aria-disabled='true'] {
    --form-control-placeholder-color: var(--neutral-foreground-disabled);
    color: var(--form-control-disabled-fg-color);
    cursor: not-allowed;
  }

  .form-input {
    border-style: none;
    margin: 0px;
    background-color: transparent;
    box-sizing: border-box;
    color: var(--ai-chat-input-field-fg-color);
    grid-area: input;
    outline-style: none;
    overflow-y: auto;
    resize: none;
    font-family: var(--font-family-base);
    font-size: var(--font-size-base300);
    font-weight: var(--font-weight-regular);
    justify-self: stretch;
    max-height: var(--ai-chat-input-field-max-height);
  }

  :host(:not([disable-input])) .form::after {
    box-sizing: border-box;
    position: absolute;
    content: '';
    bottom: -1px;
    left: 0px;
    right: 0px;
    height: max(var(--border-width-thick), var(--border-radius-md));
    clip-path: inset(calc(100% - var(--border-width-thick)) 0 0 0);
    border-bottom: var(--ai-chat-form-after-border-bottom);
    border-bottom-left-radius: var(--border-radius-md);
    border-bottom-right-radius: var(--border-radius-md);
    transform: scaleX(0);
    transition: var(--ai-chat-form-after-transition);
  }

  :host(:not([disable-input])) .form:focus-within::after {
    transform: scaleX(1);
    transition: var(--ai-chat-form-after-focus-within-transition);
  }

  :host(:not([disable-input])) .form:active::after {
    border: var(--ai-chat-form-after-active-border);
    border-block-end: var(--ai-chat-form-after-active-border-bottom);
  }

  .form-input:focus {
    outline: none;
  }

  .form-input::placeholder {
    color: var(--ai-chat-input-field-placeholder-color);
    user-select: none;
  }

  .form-footer {
    grid-area: actions;
    display: flex;
    align-items: end;
    align-items: center;
    justify-content: flex-end;
    grid-row-start: actions;
    grid-column-end: actions;
    grid-column-start: actions;
    grid-row-end: actions;
    flex-wrap: wrap;
    display: flex;
    box-sizing: border-box;
    width: 100%;
  }

  .form-footer-buttons {
    display: flex;
    align-items: center;
  }

  .form-input-counter {
    color: var(--ai-chat-input-counter-color);
    font-size: var(--font-size-base100);
    line-height: var(--line-height-xs);
    font-weight: var(--font-weight-regular);
    grid-area: count;
    align-self: center;
    padding: var(--spacing-xs);
  }

  .form-input-counter-error {
    color: var(--form-control-error-text-color);
  }

  .form-footer button {
    background-color: transparent;
    color: var(--ai-chat-form-send-icon-fg-color);
    cursor: pointer;
    padding: 1px 4px;
    font-size: var(--ai-chat-send-icon-size);
    border: none;
  }

  /* table styles */

  .message table {
    border-collapse: separate !important;
    border-spacing: 0;
    min-width: 100%;
    table-layout: fixed;
    font-size: var(--font-size-base300);
    color: var(--ai-chat-table-color);
  }

  .message table tbody {
    background-color: var(--table-bg-color);
    color: var(--ai-chat-table-color);
  }

  .message table tr th,
  .message table tr td {
    vertical-align: top;
    background-color: inherit;
    padding: var(--spacing-sm);
    border: var(--default-border);
  }

  .message table tr th {
    font-weight: var(--font-weight-bold);
    text-align: start;
  }

  .message table thead tr {
    background-color: var(--table-head-bg-color);
  }

  .message table tbody tr {
    background-color: var(--ai-chat-table-row-bg-color);
  }

  .message table tbody tr:hover {
    background-color: var(--ai-chat-table-row-hover-bg-color);
  }

  .message table tbody tr:hover:active {
    background-color: var(--ai-chat-table-row-active-bg-color);
  }

  .message pre {
    overflow-x: auto;
    background-color: var(--ai-chat-pre-bg-color);
    padding: var(--spacing-lg);
    border-radius: var(--border-radius-md);
  }

  /* Animation */
  .message-has-animation {
    animation: message-movement var(--duration-ultra-slow) var(--timing-function-decelerate-mid);
    transition: opacity var(--duration-ultra-fast) ease-in;
  }

  .suggestion {
    animation: slideUp var(--duration-ultra-slow) var(--timing-function-accelerate-max);
  }

  .suggestion-exit {
    animation: slideDown var(--duration-ultra-slow) var(--timing-function-accelerate-max);
  }

  @keyframes message-movement {
    0% {
      transform: scale(0.92);
      opacity: 0;
    }
    100% {
      transform: scale(1);
      opacity: 1;
    }
  }

  @keyframes slideDown {
    0%,
    30% {
      opacity: 1;
    }

    100% {
      opacity: 0;
    }
  }

  @keyframes slideUp {
    0%,
    30% {
      opacity: 0;
      transform: scale(0.8);
    }

    100% {
      opacity: 1;
      transform: scale(1);
    }
  }

  /* High contrast */
  @media screen and (forced-colors: active) {
    .message pre {
      background-color: ${SystemColors.Canvas};
      border: var(--default-border-size) var(--default-border-style) ${SystemColors.CanvasText};
    }
  }
`;
