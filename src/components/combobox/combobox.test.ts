// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

/// <reference types="mocha" />
import { elementUpdated, expect, fixture, html } from '@open-wc/testing';
import './index.js';
import { FluentCombobox } from './combobox.js';
import { FluentComboboxOption } from '../combobox-option/combobox-option.js';
import { FluentComboboxTests } from './combobox.test-harness.js';

new FluentComboboxTests().runTests(
  config => html`
    <fui-combobox ${config} label="Combobox" placeholder="Choose an option">
      <fui-combobox-option value="option-1">Option 1</fui-combobox-option>
      <fui-combobox-option value="option-2">Option 2</fui-combobox-option>
      <fui-combobox-option value="option-3">Option 3</fui-combobox-option>
    </fui-combobox>
  `
);

describe('combobox active option relationships', () => {
  let combobox: FluentCombobox;
  let input: HTMLInputElement;
  let options: FluentComboboxOption[];

  const liveText = () => combobox.shadowRoot?.querySelector('.combobox-live-region')?.textContent?.trim();
  const expectActiveOption = (option: FluentComboboxOption | null) => {
    if (Reflect.has(input, 'ariaActiveDescendantElement')) {
      expect(input.ariaActiveDescendantElement).to.equal(option);
      expect(liveText()).to.equal('');
    } else {
      expect(input.getAttribute('aria-activedescendant')).to.equal(option?.id ?? null);
    }
    expect(combobox.querySelector('.highlighted')).to.equal(option);
  };
  const press = async (key: string) => {
    input.dispatchEvent(new KeyboardEvent('keydown', { key, bubbles: true, composed: true }));
    await elementUpdated(combobox);
  };
  const type = async (text: string) => {
    input.value = text;
    input.dispatchEvent(new InputEvent('input', { bubbles: true, composed: true }));
    await elementUpdated(combobox);
  };

  beforeEach(async () => {
    combobox = await fixture<FluentCombobox>(html`
      <fui-combobox label="Fruit">
        <fui-combobox-option-group label="Favorites">
          <fui-combobox-option value="apple" aria-label="Red apple">Apple</fui-combobox-option>
          <fui-combobox-option value="apricot">Apricot</fui-combobox-option>
        </fui-combobox-option-group>
        <fui-combobox-option-group label="More fruit">
          <fui-combobox-option value="banana">Banana</fui-combobox-option>
        </fui-combobox-option-group>
      </fui-combobox>
    `);
    input = combobox.shadowRoot!.querySelector('input')!;
    options = Array.from(combobox.querySelectorAll<FluentComboboxOption>('[combobox-option]'));
    input.focus();
  });

  it('uses the actual slotted option across shadow roots without moving input focus', async () => {
    await press('ArrowDown');
    expectActiveOption(options[0]);
    expect(input.getRootNode()).not.to.equal(options[0].getRootNode());
    await press('ArrowDown');
    expectActiveOption(options[1]);
    await press('ArrowUp');
    expectActiveOption(options[0]);
    expect(combobox.shadowRoot?.activeElement).to.equal(input);
    expect(options[0].getAttribute('aria-label')).to.equal('Red apple');
    expect(options[0].closest('[role="group"]')?.getAttribute('aria-label')).to.equal('Favorites');
    expect(options.map(option => option.value)).to.deep.equal(['apple', 'apricot', 'banana']);
  });

  it('tracks type-ahead and clears the reference for no match or an empty search', async () => {
    await type('ban');
    expectActiveOption(options[2]);
    await type('no match');
    expectActiveOption(null);
    await type('app');
    expectActiveOption(options[0]);
    await type('');
    expectActiveOption(null);
    expect(combobox.shadowRoot?.activeElement).to.equal(input);
  });

  it('clears on Escape, reopen, ArrowUp dismissal, selection, and disconnect', async () => {
    await press('ArrowDown');
    await press('Escape');
    expectActiveOption(null);
    combobox.show();
    await elementUpdated(combobox);
    expectActiveOption(null);
    await press('ArrowDown');
    await press('ArrowUp');
    expect(combobox.open).to.equal(false);
    expectActiveOption(null);
    await press('ArrowDown');
    await press('Enter');
    expect(combobox.value).to.equal('apple');
    expect(options[0].getAttribute('aria-selected')).to.equal('true');
    expectActiveOption(null);
    await press('ArrowDown');
    combobox.remove();
    await elementUpdated(combobox);
    expectActiveOption(null);
  });

  it('clears when the open property is set directly', async () => {
    await press('ArrowDown');
    expectActiveOption(options[0]);
    combobox.open = false;
    await elementUpdated(combobox);
    expectActiveOption(null);
  });

  for (const invalidation of ['removed', 'hidden', 'disabled', 'aria-hidden', 'style', 'class']) {
    it(`clears a ${invalidation} active option instead of retaining or silently replacing it`, async () => {
      await press('ArrowDown');
      if (invalidation === 'removed') {
        options[0].remove();
      } else if (invalidation === 'style') {
        options[0].style.display = 'none';
      } else if (invalidation === 'class') {
        const style = document.createElement('style');
        style.textContent = '.test-hidden-combobox-option { display: none; }';
        combobox.append(style);
        options[0].classList.add('test-hidden-combobox-option');
      } else {
        options[0].setAttribute(invalidation, invalidation === 'aria-hidden' ? 'true' : '');
      }
      await elementUpdated(combobox);
      expectActiveOption(null);
      expect(options[0].classList.contains('highlighted')).to.equal(false);
      await press('ArrowDown');
      expectActiveOption(options[1]);
    });
  }

  it('preserves active option identity and navigation after options are reordered', async () => {
    await press('ArrowDown');
    options[0].parentElement!.prepend(options[1]);
    await elementUpdated(combobox);
    expectActiveOption(options[0]);
    await press('ArrowDown');
    expectActiveOption(options[2]);
  });

  for (const invalidation of ['hidden', 'aria-hidden', 'display', 'visibility', 'class']) {
    it(`clears options in a group hidden through ${invalidation} and excludes them from navigation`, async () => {
      await press('ArrowDown');
      const group = options[0].parentElement!;
      if (invalidation === 'display') {
        group.style.display = 'none';
      } else if (invalidation === 'visibility') {
        group.style.visibility = 'hidden';
      } else if (invalidation === 'class') {
        const style = document.createElement('style');
        style.textContent = '.test-hidden-combobox-group { display: none; }';
        combobox.append(style);
        group.classList.add('test-hidden-combobox-group');
      } else {
        group.setAttribute(invalidation, invalidation === 'aria-hidden' ? 'true' : '');
      }
      await elementUpdated(combobox);
      expectActiveOption(null);
      await type('app');
      expectActiveOption(null);
      await press('ArrowDown');
      expectActiveOption(options[2]);
      expect(options[0].classList.contains('highlighted')).to.equal(false);
      expect(options[1].classList.contains('highlighted')).to.equal(false);
    });
  }

  it('does not expose an active option for an empty list or a closed freeform combobox', async () => {
    combobox.freeform = true;
    await elementUpdated(combobox);
    await type('app');
    expect(combobox.open).to.equal(false);
    expectActiveOption(null);
    options.forEach(option => option.remove());
    await press('ArrowDown');
    expectActiveOption(null);
  });

  it('preserves options explicitly made visible inside a visibility-hidden group', async () => {
    options[0].parentElement!.style.visibility = 'hidden';
    options[0].style.visibility = 'visible';
    await press('ArrowDown');
    expectActiveOption(options[0]);
    await press('ArrowDown');
    expectActiveOption(options[2]);
  });

  it('preserves grouped multiple selection and pointer activation', async () => {
    combobox.multiple = true;
    await elementUpdated(combobox);
    await press('ArrowDown');
    await press('Enter');
    expect(combobox.open).to.equal(true);
    expect(combobox.selectedOptions).to.deep.equal(['apple']);
    expect(options[0].getAttribute('aria-selected')).to.equal('true');
    expectActiveOption(options[0]);
    await press('ArrowDown');
    await press('ArrowDown');
    expectActiveOption(options[2]);
    expect(options[2].closest('[role="group"]')?.getAttribute('aria-label')).to.equal('More fruit');
    await press(' ');
    expect(combobox.selectedOptions).to.deep.equal(['apple', 'banana']);
    options[1].click();
    await elementUpdated(combobox);
    expect(combobox.selectedOptions).to.deep.equal(['apple', 'banana', 'apricot']);
    expectActiveOption(options[2]);
    expect(combobox.shadowRoot?.activeElement).to.equal(input);
    combobox.hide();
    await elementUpdated(combobox);
    expectActiveOption(null);
  });

  it('keeps ID and group/option/position announcements when element references are unsupported', async () => {
    const descriptors: { owner: object; descriptor: PropertyDescriptor }[] = [];
    try {
      // Remove only this capability for the test, including implementations that inherit it.
      for (let owner = input; owner; owner = Object.getPrototypeOf(owner)) {
        const descriptor = Object.getOwnPropertyDescriptor(owner, 'ariaActiveDescendantElement');
        if (descriptor) {
          descriptors.push({ owner, descriptor });
          expect(Reflect.deleteProperty(owner, 'ariaActiveDescendantElement')).to.equal(true);
        }
      }
      expect('ariaActiveDescendantElement' in input).to.equal(false);
      await press('ArrowDown');
      expectActiveOption(options[0]);
      expect(liveText()).to.equal('Favorites, group, Red apple, 1 of 3');
      await press('ArrowDown');
      expectActiveOption(options[1]);
      expect(liveText()).to.equal('Apricot, 2 of 3');
      await press('ArrowDown');
      expectActiveOption(options[2]);
      expect(liveText()).to.equal('More fruit, group, Banana, 3 of 3');
      await press('Escape');
      expectActiveOption(null);
      expect(liveText()).to.equal('');
    } finally {
      for (const { owner, descriptor } of descriptors) {
        Object.defineProperty(owner, 'ariaActiveDescendantElement', descriptor);
      }
    }
  });
});
