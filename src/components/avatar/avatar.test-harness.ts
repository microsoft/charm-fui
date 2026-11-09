// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { CoreAvatarTests } from '@charm-ux/core/dist/components/avatar/avatar.test-harness.js';
import { elementUpdated, expect } from '@open-wc/testing';
import { project } from '../../project-config.js';
import type { FluentAvatar } from './index.js';
import type { FluentBadge } from '../badge/badge.js';

export class FluentAvatarTests<T extends FluentAvatar> extends CoreAvatarTests<T> {
  public constructor() {
    super();
    this.updateTests({
      properties: {
        description: 'properties',
        tests: {
          nameToInitials: {
            description: 'updates the initials based on first and last name property',
            test: async () => {
              const el = this.component;
              const initialsElement = el.shadowRoot?.querySelector('[part="avatar-initials"]');

              el.name = 'Jane Doe';
              await elementUpdated(el);
              expect(initialsElement!.textContent?.replace(/\s+/g, '')).to.equal('JD');
            },
          },
          singleNameToInitials: {
            description: 'updates the initials based on a single name property',
            test: async () => {
              const el = this.component;
              const initialsElement = el.shadowRoot?.querySelector('[part="avatar-initials"]');

              el.name = 'Gene';
              await elementUpdated(el);
              expect(initialsElement!.textContent?.replace(/\s+/g, '')).to.equal('G');
            },
          },
          letterToInitials: {
            description: 'updates the initials based a single letter name property',
            test: async () => {
              const el = this.component;
              const initialsElement = el.shadowRoot?.querySelector('[part="avatar-initials"]');

              el.name = 'Q';
              await elementUpdated(el);
              expect(initialsElement!.textContent?.replace(/\s+/g, '')).to.equal('Q');
            },
          },
          threeNameToInitials: {
            description: 'should render the first and last initials based on three or more name property',
            test: async () => {
              const el = this.component;
              const initialsElement = el.shadowRoot?.querySelector('[part="avatar-initials"]');

              el.name = 'Cecil Robin Folk';
              await elementUpdated(el);
              expect(initialsElement!.textContent?.replace(/\s+/g, '')).to.equal('CF');
            },
          },
          customInitialsToInitials: {
            description: 'initials should render if custom initials are provided',
            test: async () => {
              const el = this.component;
              const initialsElement = el.shadowRoot?.querySelector('[part="avatar-initials"]');

              el.name = 'Cecil Robin Folk';
              el.initials = 'CRF';
              await elementUpdated(el);
              expect(initialsElement?.textContent?.replace(/\s+/g, '')).to.equal('CRF');
            },
          },
          defaultBadgeSize: {
            description: 'sets badge size to "extra-small" if not provided',
            test: async () => {
              const el = this.component;
              const badge = document.createElement(project.scope.tagName('badge')) as FluentBadge;
              badge.slot = 'status-indicator';
              el.appendChild(badge);
              await elementUpdated(el);
              expect(badge?.size).to.equal('extra-small');
            },
          },
          badgeSizeNotSet: {
            description: "doesn't override badge size if already set",
            test: async () => {
              const el = this.component;
              const badge = document.createElement(project.scope.tagName('badge')) as FluentBadge;
              badge.slot = 'status-indicator';
              badge.size = 'small';
              el.appendChild(badge);
              await elementUpdated(el);
              expect(badge?.size).to.equal('small');
            },
          },
          badgeSizeTiny16: {
            description: 'sets badge size to "tiny" if avatar size is 16',
            test: async () => {
              const el = this.component;
              el.size = 16;
              const badge = document.createElement(project.scope.tagName('badge')) as FluentBadge;
              badge.slot = 'status-indicator';
              el.appendChild(badge);
              await elementUpdated(el);
              expect(badge?.size).to.equal('tiny');
            },
          },
          badgeSizeTiny20: {
            description: 'sets badge size to "tiny" if avatar size is 20',
            test: async () => {
              const el = this.component;
              el.size = 20;
              const badge = document.createElement(project.scope.tagName('badge')) as FluentBadge;
              badge.slot = 'status-indicator';
              el.appendChild(badge);
              await elementUpdated(el);
              expect(badge?.size).to.equal('tiny');
            },
          },
          badgeSizeTiny24: {
            description: 'sets badge size to "tiny" if avatar size is 24',
            test: async () => {
              const el = this.component;
              el.size = 16;
              const badge = document.createElement(project.scope.tagName('badge')) as FluentBadge;
              badge.slot = 'status-indicator';
              el.appendChild(badge);
              await elementUpdated(el);
              expect(badge?.size).to.equal('tiny');
            },
          },
          badgeSizeExtraSmall28: {
            description: 'sets badge size to "extra-small" if avatar size is 28',
            test: async () => {
              const el = this.component;
              el.size = 28;
              const badge = document.createElement(project.scope.tagName('badge')) as FluentBadge;
              badge.slot = 'status-indicator';
              el.appendChild(badge);
              await elementUpdated(el);
              expect(badge?.size).to.equal('extra-small');
            },
          },
          badgeSizeExtraSmall32: {
            description: 'sets badge size to "extra-small" if avatar size is 32',
            test: async () => {
              const el = this.component;
              el.size = 32;
              const badge = document.createElement(project.scope.tagName('badge')) as FluentBadge;
              badge.slot = 'status-indicator';
              el.appendChild(badge);
              await elementUpdated(el);
              expect(badge?.size).to.equal('extra-small');
            },
          },
          badgeSizeExtraSmall36: {
            description: 'sets badge size to "extra-small" if avatar size is 36',
            test: async () => {
              const el = this.component;
              el.size = 36;
              const badge = document.createElement(project.scope.tagName('badge')) as FluentBadge;
              badge.slot = 'status-indicator';
              el.appendChild(badge);
              await elementUpdated(el);
              expect(badge?.size).to.equal('extra-small');
            },
          },
          badgeSizeSmall40: {
            description: 'sets badge size to "small" if avatar size is 40',
            test: async () => {
              const el = this.component;
              el.size = 40;
              const badge = document.createElement(project.scope.tagName('badge')) as FluentBadge;
              badge.slot = 'status-indicator';
              el.appendChild(badge);
              await elementUpdated(el);
              expect(badge?.size).to.equal('small');
            },
          },
          badgeSizeSmall48: {
            description: 'sets badge size to "small" if avatar size is 48',
            test: async () => {
              const el = this.component;
              el.size = 48;
              const badge = document.createElement(project.scope.tagName('badge')) as FluentBadge;
              badge.slot = 'status-indicator';
              el.appendChild(badge);
              await elementUpdated(el);
              expect(badge?.size).to.equal('small');
            },
          },
          badgeSizeSmall56: {
            description: 'sets badge size to "small" if avatar size is 56',
            test: async () => {
              const el = this.component;
              el.size = 56;
              const badge = document.createElement(project.scope.tagName('badge')) as FluentBadge;
              badge.slot = 'status-indicator';
              el.appendChild(badge);
              await elementUpdated(el);
              expect(badge?.size).to.equal('small');
            },
          },
          badgeSizeMedium64: {
            description: 'sets badge size to "medium" if avatar size is 64',
            test: async () => {
              const el = this.component;
              el.size = 64;
              const badge = document.createElement(project.scope.tagName('badge')) as FluentBadge;
              badge.slot = 'status-indicator';
              el.appendChild(badge);
              await elementUpdated(el);
              expect(badge?.size).to.equal('medium');
            },
          },
          badgeSizeMedium72: {
            description: 'sets badge size to "medium" if avatar size is 72',
            test: async () => {
              const el = this.component;
              el.size = 72;
              const badge = document.createElement(project.scope.tagName('badge')) as FluentBadge;
              badge.slot = 'status-indicator';
              el.appendChild(badge);
              await elementUpdated(el);
              expect(badge?.size).to.equal('medium');
            },
          },
          badgeSizeLarge96: {
            description: 'sets badge size to "large" if avatar size is 96',
            test: async () => {
              const el = this.component;
              el.size = 96;
              const badge = document.createElement(project.scope.tagName('badge')) as FluentBadge;
              badge.slot = 'status-indicator';
              el.appendChild(badge);
              await elementUpdated(el);
              expect(badge?.size).to.equal('large');
            },
          },
          badgeSizeExtraLarge120: {
            description: 'sets badge size to "extra-large" if avatar size is 120',
            test: async () => {
              const el = this.component;
              el.size = 120;
              const badge = document.createElement(project.scope.tagName('badge')) as FluentBadge;
              badge.slot = 'status-indicator';
              el.appendChild(badge);
              await elementUpdated(el);
              expect(badge?.size).to.equal('extra-large');
            },
          },
          badgeSizeExtraLarge128: {
            description: 'sets badge size to "extra-large" if avatar size is 128',
            test: async () => {
              const el = this.component;
              el.size = 128;
              const badge = document.createElement(project.scope.tagName('badge')) as FluentBadge;
              badge.slot = 'status-indicator';
              el.appendChild(badge);
              await elementUpdated(el);
              expect(badge?.size).to.equal('extra-large');
            },
          },
        },
      },
    });
  }
}
