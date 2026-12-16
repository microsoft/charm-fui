// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

/// <reference types="mocha" />
import { aTimeout, elementUpdated, expect, fixture, html } from '@open-wc/testing';
import { sendKeys, sendMouse } from '@web/test-runner-commands';
import { spy, stub } from 'sinon';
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
  const nextFrame = () => new Promise<void>(resolve => requestAnimationFrame(() => resolve()));
  const settleHighlight = async () => {
    await elementUpdated(combobox);
    await nextFrame();
    await elementUpdated(combobox);
  };
  const expectActiveOption = (option: FluentComboboxOption | null) => {
    const isWebKit = navigator.userAgent.includes('AppleWebKit/') && !navigator.userAgent.includes('Chrome/');
    if (Reflect.has(input, 'ariaActiveDescendantElement')) {
      expect(input.ariaActiveDescendantElement === option).to.equal(true);
      if (!isWebKit) expect(liveText()).to.equal('');
    } else {
      expect(input.getAttribute('aria-activedescendant')).to.equal(option?.id ?? null);
    }
    expect(combobox.querySelector('.highlighted')).to.equal(option);
  };
  const press = async (key: string) => {
    input.dispatchEvent(new KeyboardEvent('keydown', { key, bubbles: true, composed: true }));
    await settleHighlight();
  };
  const type = async (text: string) => {
    input.value = text;
    input.dispatchEvent(new InputEvent('input', { bubbles: true, composed: true }));
    await settleHighlight();
  };
  const useFlatOptions = async () => {
    combobox.replaceChildren(...options);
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

  const recordActiveReferences = () => {
    const ownDescriptor = Object.getOwnPropertyDescriptor(input, 'ariaActiveDescendantElement');
    let owner: object | null = input;
    let descriptor: PropertyDescriptor | undefined;
    while (owner && !descriptor) {
      descriptor = Object.getOwnPropertyDescriptor(owner, 'ariaActiveDescendantElement');
      owner = Object.getPrototypeOf(owner);
    }
    const setter = descriptor?.set;
    expect(setter).to.be.a('function');
    const records: { option: Element; exposed: boolean; expanded: string | null; inputFocused: boolean }[] = [];
    Object.defineProperty(input, 'ariaActiveDescendantElement', {
      configurable: true,
      get: () => descriptor?.get?.call(input),
      set: (option: Element | null) => {
        if (option) {
          const listbox = combobox.shadowRoot!.querySelector<HTMLElement>('.combobox-listbox')!;
          records.push({
            option,
            exposed:
              !listbox.hidden &&
              getComputedStyle(listbox).display !== 'none' &&
              listbox.getClientRects().length > 0 &&
              option.getClientRects().length > 0,
            expanded: input.getAttribute('aria-expanded'),
            inputFocused: combobox.shadowRoot!.activeElement === input,
          });
        }
        setter!.call(input, option);
      },
    });
    return {
      records,
      restore: () => {
        if (ownDescriptor) {
          Object.defineProperty(input, 'ariaActiveDescendantElement', ownDescriptor);
        } else {
          Reflect.deleteProperty(input, 'ariaActiveDescendantElement');
        }
      },
    };
  };

  for (const grouped of [false, true]) {
    it(`opens the ${grouped ? 'grouped' : 'flat'} popup with Alt+Down without activating or committing an option`, async () => {
      if (!grouped) await useFlatOptions();
      const changes = spy();
      combobox.addEventListener('change', changes);
      for (let opening = 0; opening < 2; opening++) {
        await sendKeys({ press: 'Alt+ArrowDown' });
        await settleHighlight();
        expect(combobox.open).to.equal(true);
        expect(input.getAttribute('aria-expanded')).to.equal('true');
        expectActiveOption(null);
        expect(liveText()).to.equal('');
        expect(combobox.shadowRoot!.activeElement === input).to.equal(true);
        await sendKeys({ press: 'Enter' });
        await settleHighlight();
        expect(combobox.open).to.equal(false);
        expect(combobox.value).to.equal('');
        expect(input.value).to.equal('');
        expect(changes.callCount).to.equal(0);
      }
      await sendKeys({ press: 'Alt+ArrowDown' });
      await settleHighlight();
      await sendKeys({ press: 'ArrowDown' });
      await settleHighlight();
      expectActiveOption(options[0]);
      await sendKeys({ press: 'Alt+ArrowDown' });
      await settleHighlight();
      expectActiveOption(options[0]);
      await sendKeys({ press: 'ArrowDown' });
      await settleHighlight();
      expectActiveOption(options[1]);
      await sendKeys({ press: 'Enter' });
      await settleHighlight();
      expect(combobox.value).to.equal('apricot');
      expect(changes.callCount).to.equal(1);
    });
  }

  for (const grouped of [false, true]) {
    for (const altKey of [false, true]) {
      it(`exposes the ${grouped ? 'grouped' : 'flat'} popup before assigning the opening reference with ${altKey ? 'Alt+Down then Down' : 'Down'}, including reopening`, async () => {
        if (!grouped) await useFlatOptions();
        const references = recordActiveReferences();
        try {
          for (let opening = 0; opening < 2; opening++) {
            references.records.length = 0;
            input.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowDown', altKey, bubbles: true }));
            if (altKey) {
              await settleHighlight();
              expectActiveOption(null);
              expect(references.records).to.deep.equal([]);
              input.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowDown', bubbles: true }));
            }
            expect(options[0].classList.contains('highlighted')).to.equal(true);
            if (!altKey) expect(references.records).to.deep.equal([]);
            await elementUpdated(combobox);
            await nextFrame();
            await elementUpdated(combobox);
            expect(references.records).to.deep.equal([
              { option: options[0], exposed: true, expanded: 'true', inputFocused: true },
            ]);
            expectActiveOption(options[0]);
            combobox.hide();
            await elementUpdated(combobox);
            expect(input.ariaActiveDescendantElement).to.equal(null);
          }
        } finally {
          references.restore();
        }
      });
    }
  }

  it('publishes only the current option when rapid navigation overtakes popup exposure', async () => {
    const references = recordActiveReferences();
    try {
      input.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowDown', bubbles: true }));
      await elementUpdated(combobox);
      input.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowDown', bubbles: true }));
      expect(options[1].classList.contains('highlighted')).to.equal(true);
      expect(references.records).to.deep.equal([]);
      await nextFrame();
      await elementUpdated(combobox);
      expect(references.records).to.deep.equal([
        { option: options[1], exposed: true, expanded: 'true', inputFocused: true },
      ]);
      input.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowDown', bubbles: true }));
      expect(references.records[references.records.length - 1]?.option).to.equal(options[2]);
      expect(references.records).to.have.length(2);
    } finally {
      references.restore();
    }
  });

  for (const cancellation of ['close before render', 'close after render', 'disconnect']) {
    it(`does not publish an opening reference on ${cancellation}`, async () => {
      const parent = combobox.parentElement!;
      const references = recordActiveReferences();
      try {
        input.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowDown', bubbles: true }));
        if (cancellation !== 'close before render') await elementUpdated(combobox);
        if (cancellation === 'disconnect') {
          combobox.remove();
        } else {
          combobox.hide();
        }
        await nextFrame();
        await elementUpdated(combobox);
        expect(references.records).to.deep.equal([]);
        expectActiveOption(null);
        if (cancellation === 'disconnect') parent.append(combobox);
        await elementUpdated(combobox);
        input.focus();
        input.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowDown', bubbles: true }));
        await elementUpdated(combobox);
        await nextFrame();
        await elementUpdated(combobox);
        expect(references.records).to.deep.equal([
          { option: options[0], exposed: true, expanded: 'true', inputFocused: true },
        ]);
      } finally {
        references.restore();
      }
    });
  }

  for (const multiple of [false, true]) {
    it(`preserves editable spaces in ${multiple ? 'multiple' : 'single'} mode`, async () => {
      combobox.multiple = multiple;
      options[0].value = 'New York';
      options[0].textContent = 'New York';
      options[1].value = 'New Jersey';
      options[1].textContent = 'New Jersey';
      await elementUpdated(combobox);
      await sendKeys({ type: 'New York' });
      expect(input.value).to.equal('New York');
      expect(combobox.value).to.equal('');
      expect(combobox.selectedOptions).to.deep.equal([]);
      expect(combobox.open).to.equal(true);
      await sendKeys({ press: 'Enter' });
      await settleHighlight();
      if (multiple) {
        expect(combobox.selectedOptions).to.deep.equal(['New York']);
      } else {
        expect(combobox.value).to.equal('New York');
      }
    });
  }

  it('retains a trailing space from an input event with an active option', async () => {
    await press('ArrowDown');
    input.value = 'New ';
    input.dispatchEvent(new InputEvent('input', { bubbles: true, composed: true }));
    await elementUpdated(combobox);
    expect(input.value).to.equal('New ');
  });

  it('preserves freeform spaces without opening or selecting an option', async () => {
    combobox.freeform = true;
    await elementUpdated(combobox);
    await sendKeys({ type: 'New York' });
    expect(input.value).to.equal('New York');
    expect(combobox.open).to.equal(false);
    await sendKeys({ press: 'Enter' });
    await elementUpdated(combobox);
    expect(combobox.value).to.equal('New York');
  });

  it('does not open or select through keyboard input when readonly', async () => {
    combobox.readonly = true;
    await elementUpdated(combobox);
    await sendKeys({ press: 'ArrowDown' });
    await sendKeys({ press: 'Space' });
    await sendKeys({ press: 'Enter' });
    await elementUpdated(combobox);
    expect(combobox.open).to.equal(false);
    expect(combobox.value).to.equal('');
    expect(input.value).to.equal('');
    expectActiveOption(null);
  });

  it('restores input listeners exactly once across repeated reconnects', async () => {
    const parent = combobox.parentElement!;
    const changes = spy();
    const shows = spy();
    const filters = spy();
    combobox.addEventListener('change', changes);
    combobox.addEventListener('combobox-show', shows);
    combobox.addEventListener('filter', filters);
    for (let cycle = 0; cycle < 3; cycle++) {
      changes.resetHistory();
      shows.resetHistory();
      combobox.remove();
      parent.append(combobox);
      await elementUpdated(combobox);
      input.focus();
      await sendKeys({ press: 'ArrowDown' });
      await settleHighlight();
      expect(combobox.open).to.equal(true);
      expectActiveOption(options[0]);
      await sendKeys({ press: 'ArrowDown' });
      await settleHighlight();
      expectActiveOption(options[1]);
      await sendKeys({ press: 'Enter' });
      await settleHighlight();
      expect(combobox.value).to.equal('apricot');
      expect(changes.callCount).to.equal(1);
      expect(shows.callCount).to.equal(1);
      input.value = '';
      filters.resetHistory();
      await sendKeys({ type: 'a' });
      expect(filters.callCount).to.equal(1);
      expect(input.value).to.equal('a');
      combobox.hide();
      await elementUpdated(combobox);
    }
  });

  for (const multiple of [false, true]) {
    it(`retains Space activation for a noneditable ${multiple ? 'multiple' : 'single'} input`, async () => {
      combobox.multiple = multiple;
      await elementUpdated(combobox);
      await press('ArrowDown');
      input.readOnly = true;
      input.dispatchEvent(new KeyboardEvent('keydown', { key: ' ', bubbles: true, cancelable: true }));
      await elementUpdated(combobox);
      if (multiple) {
        expect(combobox.selectedOptions).to.deep.equal(['apple']);
        expect(combobox.open).to.equal(true);
      } else {
        expect(combobox.value).to.equal('apple');
        expect(combobox.open).to.equal(false);
      }
    });
  }

  for (const nested of [false, true]) {
    it(`dismisses on rapid outside focus ${nested ? 'inside another shadow root' : 'in the document'}`, async () => {
      const wrapper = document.createElement('div');
      const root = nested ? wrapper.attachShadow({ mode: 'open' }) : wrapper;
      combobox.after(wrapper);
      const after = document.createElement('button');
      after.textContent = 'After combobox';
      root.append(after);
      const clock = stub(Date, 'now').returns(1000);
      try {
        input.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowDown', bubbles: true, composed: true }));
        after.focus();
        await settleHighlight();
        expect((nested ? wrapper.shadowRoot!.activeElement : document.activeElement) === after).to.equal(true);
        expect(combobox.open).to.equal(false);
        expect(input.getAttribute('aria-expanded')).to.equal('false');
        expectActiveOption(null);
      } finally {
        clock.restore();
        wrapper.remove();
      }
    });
  }

  it('dismisses rapid outside focus from a combobox hosted in another shadow root', async () => {
    const wrapper = document.createElement('div');
    const root = wrapper.attachShadow({ mode: 'open' });
    combobox.after(wrapper);
    const nested = document.createElement('fui-combobox') as FluentCombobox;
    nested.label = 'Nested fruit';
    nested.innerHTML = '<fui-combobox-option value="apple">Apple</fui-combobox-option>';
    const outside = document.createElement('button');
    outside.textContent = 'Outside';
    root.append(nested);
    wrapper.after(outside);
    await elementUpdated(nested);
    const nestedInput = nested.shadowRoot!.querySelector('input')!;
    const clock = stub(Date, 'now').returns(1000);
    try {
      nestedInput.focus();
      nestedInput.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowDown', bubbles: true }));
      outside.focus();
      await elementUpdated(nested);
      await nextFrame();
      expect(document.activeElement === outside).to.equal(true);
      expect(nested.open).to.equal(false);
      expect(nestedInput.getAttribute('aria-expanded')).to.equal('false');
      expect(nestedInput.ariaActiveDescendantElement === null).to.equal(true);
      expect(nestedInput.hasAttribute('aria-activedescendant')).to.equal(false);
    } finally {
      clock.restore();
      outside.remove();
      wrapper.remove();
    }
  });

  it('dismisses on a real rapid Down then Tab away', async () => {
    await useFlatOptions();
    const after = document.createElement('button');
    after.textContent = 'After combobox';
    combobox.after(after);
    const clock = stub(Date, 'now').returns(1000);
    try {
      await sendKeys({ press: 'ArrowDown' });
      await sendKeys({ press: 'Tab' });
      await settleHighlight();
      expect(document.activeElement === after).to.equal(true);
      expect(combobox.open).to.equal(false);
      expect(input.getAttribute('aria-expanded')).to.equal('false');
      expectActiveOption(null);
    } finally {
      clock.restore();
      after.remove();
    }
  });

  for (const grouped of [false, true]) {
    it(`skips the overflowing ${grouped ? 'grouped' : 'flat'} popup on real Tab navigation`, async () => {
      if (!grouped) await useFlatOptions();
      combobox.style.setProperty('--combobox-listbox-max-height', '40px');
      const before = document.createElement('button');
      before.textContent = 'Before combobox';
      const after = document.createElement('button');
      after.textContent = 'After combobox';
      combobox.before(before);
      combobox.after(after);
      try {
        await sendKeys({ press: 'ArrowDown' });
        await settleHighlight();
        const listbox = combobox.shadowRoot!.querySelector<HTMLElement>('.combobox-listbox')!;
        expect(listbox.scrollHeight).to.be.greaterThan(listbox.clientHeight);
        expectActiveOption(options[0]);
        await sendKeys({ press: 'Tab' });
        await settleHighlight();
        const destination = combobox.shadowRoot!.activeElement;
        expect(
          document.activeElement === after,
          `Tab reached ${destination?.tagName} role=${destination?.getAttribute('role')} instead of the next control`
        ).to.equal(true);
        expect(combobox.open).to.equal(false);
        expect(input.getAttribute('aria-expanded')).to.equal('false');
        expectActiveOption(null);
        await sendKeys({ press: 'Shift+Tab' });
        expect(combobox.shadowRoot!.activeElement === input).to.equal(true);
        await sendKeys({ press: 'ArrowDown' });
        await settleHighlight();
        await sendKeys({ press: 'Shift+Tab' });
        await settleHighlight();
        expect(document.activeElement === before).to.equal(true);
        expect(combobox.open).to.equal(false);
        expectActiveOption(null);
      } finally {
        before.remove();
        after.remove();
      }
    });
  }

  it('keeps rapid owned-option focus for activation but dismisses when that option loses focus outside', async () => {
    const after = document.createElement('button');
    after.textContent = 'After combobox';
    combobox.after(after);
    const clock = stub(Date, 'now').returns(1000);
    try {
      input.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowDown', bubbles: true }));
      await settleHighlight();
      options[0].focus();
      expect(document.activeElement === options[0]).to.equal(true);
      expect(combobox.open).to.equal(true);
      expectActiveOption(options[0]);
      after.focus();
      await settleHighlight();
      expect(combobox.open).to.equal(false);
      expectActiveOption(null);
      expect(combobox.value).to.equal('');
    } finally {
      clock.restore();
      after.remove();
    }
  });

  it('tracks owned shadow controls and reconciles a null blur target using actual focus', async () => {
    const control = document.createElement('span');
    control.slot = 'end';
    const root = control.attachShadow({ mode: 'open' });
    const button = document.createElement('button');
    button.textContent = 'Owned action';
    root.append(button);
    combobox.append(control);
    const after = document.createElement('button');
    after.textContent = 'After combobox';
    combobox.after(after);
    try {
      await press('ArrowDown');
      button.focus();
      expect(root.activeElement === button).to.equal(true);
      expect(combobox.open).to.equal(true);
      input.dispatchEvent(new FocusEvent('blur', { relatedTarget: null }));
      await Promise.resolve();
      expect(combobox.open).to.equal(true);
      after.focus();
      input.dispatchEvent(new FocusEvent('blur', { relatedTarget: null }));
      await settleHighlight();
      expect(combobox.open).to.equal(false);
      expectActiveOption(null);
    } finally {
      after.remove();
    }
  });

  for (const nested of [false, true]) {
    it(`uses composed ownership for rapid inside and outside clicks ${nested ? 'under an outer shadow host' : 'in the document'}`, async () => {
      const wrapper = document.createElement('div');
      const root = nested ? wrapper.attachShadow({ mode: 'open' }) : wrapper;
      combobox.after(wrapper);
      const nestedCombobox = document.createElement('fui-combobox') as FluentCombobox;
      nestedCombobox.label = 'Nested fruit';
      nestedCombobox.innerHTML = '<fui-combobox-option value="apple">Apple</fui-combobox-option>';
      const outside = document.createElement('button');
      outside.textContent = 'Outside';
      root.append(nestedCombobox, outside);
      await elementUpdated(nestedCombobox);
      const nestedInput = nestedCombobox.shadowRoot!.querySelector('input')!;
      const clock = stub(Date, 'now').returns(1000);
      try {
        nestedInput.focus();
        nestedInput.click();
        await elementUpdated(nestedCombobox);
        expect(nestedCombobox.open).to.equal(true);
        const chevron = nestedCombobox.shadowRoot!.querySelector<HTMLElement>('.combobox-chevron')!;
        chevron.click();
        await elementUpdated(nestedCombobox);
        expect(nestedCombobox.open).to.equal(false);
        chevron.click();
        await elementUpdated(nestedCombobox);
        expect(nestedCombobox.open).to.equal(true);
        outside.click();
        await elementUpdated(nestedCombobox);
        expect(nestedCombobox.open).to.equal(false);
        expect(nestedInput.getAttribute('aria-expanded')).to.equal('false');
      } finally {
        clock.restore();
        wrapper.remove();
      }
    });
  }

  it('gives option hosts an explicit negative tabindex without adding Tab stops', async () => {
    options.forEach(option => expect(option.getAttribute('tabindex')).to.equal('-1'));
    const after = document.createElement('button');
    after.textContent = 'After combobox';
    combobox.after(after);
    try {
      await press('ArrowDown');
      await sendKeys({ press: 'Tab' });
      expect(document.activeElement).to.equal(after);
    } finally {
      after.remove();
    }
  });

  it('preserves author tabindex attributes on initial connection and reconnection', async () => {
    const authored = await fixture<FluentCombobox>(html`
      <fui-combobox label="Authored focus">
        <fui-combobox-option tabindex="0">First</fui-combobox-option>
        <fui-combobox-option tabindex="-1">Second</fui-combobox-option>
        <fui-combobox-option tabindex="2">Third</fui-combobox-option>
      </fui-combobox>
    `);
    for (const option of authored.querySelectorAll('[combobox-option]')) {
      const tabindex = option.getAttribute('tabindex');
      option.remove();
      authored.append(option);
      expect(option.getAttribute('tabindex')).to.equal(tabindex);
    }
  });

  for (const tabindex of ['', 'invalid', '1.5', '999999999999999999999999']) {
    it(`preserves an authored tabindex of "${tabindex}" without breaking selection`, async () => {
      const option = document.createElement('fui-combobox-option') as FluentComboboxOption;
      option.setAttribute('tabindex', tabindex);
      option.value = 'pear';
      option.textContent = 'Pear';
      combobox.append(option);
      await elementUpdated(combobox);
      expect(option.getAttribute('tabindex')).to.equal(tabindex);
      await press('ArrowDown');
      option.click();
      await elementUpdated(combobox);
      expect(combobox.value).to.equal('pear');
      expect(option.getAttribute('aria-selected')).to.equal('true');
      expect(combobox.open).to.equal(false);
    });
  }

  it('respects native tabindex edits and removals, supplying the default only on connection', async () => {
    const option = options[0];
    option.tabIndex = 0;
    await elementUpdated(option);
    expect(option.getAttribute('tabindex')).to.equal('0');
    option.removeAttribute('tabindex');
    await elementUpdated(option);
    expect(option.hasAttribute('tabindex')).to.equal(false);
    const parent = option.parentElement!;
    option.remove();
    parent.append(option);
    await elementUpdated(combobox);
    expect(option.getAttribute('tabindex')).to.equal('-1');
  });

  for (const attribute of ['disabled', 'readonly'] as const) {
    it(`honors Boolean ${attribute} attribute presence, removal, and property changes`, async () => {
      combobox.setAttribute(attribute, 'false');
      await elementUpdated(combobox);
      expect(combobox[attribute]).to.equal(true);
      options[0].click();
      await elementUpdated(combobox);
      expect(combobox.value).to.equal('');
      combobox.removeAttribute(attribute);
      await elementUpdated(combobox);
      expect(combobox[attribute]).to.equal(false);
      options[0].click();
      await elementUpdated(combobox);
      expect(combobox.value).to.equal('apple');
      combobox[attribute] = true;
      await elementUpdated(combobox);
      expect(combobox.hasAttribute(attribute)).to.equal(true);
      options[1].click();
      await elementUpdated(combobox);
      expect(combobox.value).to.equal('apple');
      combobox[attribute] = false;
      await elementUpdated(combobox);
      expect(combobox.hasAttribute(attribute)).to.equal(false);
      options[1].click();
      await elementUpdated(combobox);
      expect(combobox.value).to.equal('apricot');
    });
  }

  it('honors option disabled attribute removal and property reflection', async () => {
    options[0].setAttribute('disabled', 'false');
    await elementUpdated(options[0]);
    expect(options[0].disabled).to.equal(true);
    options[0].click();
    await elementUpdated(combobox);
    expect(combobox.value).to.equal('');
    options[0].removeAttribute('disabled');
    await elementUpdated(options[0]);
    expect(options[0].disabled).to.equal(false);
    options[0].click();
    await elementUpdated(combobox);
    expect(combobox.value).to.equal('apple');
    options[0].disabled = true;
    await elementUpdated(options[0]);
    expect(options[0].hasAttribute('disabled')).to.equal(true);
    options[0].disabled = false;
    await elementUpdated(options[0]);
    expect(options[0].hasAttribute('disabled')).to.equal(false);
  });

  it('honors multiple attribute presence and removal without changing single-selection behavior', async () => {
    combobox.setAttribute('multiple', 'false');
    await elementUpdated(combobox);
    await press('ArrowDown');
    options[0].click();
    await elementUpdated(combobox);
    expect(combobox.multiple).to.equal(true);
    expect(combobox.selectedOptions).to.deep.equal(['apple']);
    expect(combobox.open).to.equal(true);
    combobox.removeAttribute('multiple');
    await elementUpdated(combobox);
    expect(combobox.multiple).to.equal(false);
    options[1].click();
    await elementUpdated(combobox);
    expect(combobox.value).to.equal('apricot');
    expect(combobox.open).to.equal(false);
  });

  it('handles empty, newline-separated, rich, and dynamically populated option slots', async () => {
    combobox.replaceChildren();
    await elementUpdated(combobox);
    await press('ArrowDown');
    expect(combobox.shadowRoot?.querySelector('.combobox-no-options')?.textContent).to.equal('No options available');
    expectActiveOption(null);
    const option = document.createElement('fui-combobox-option') as FluentComboboxOption;
    option.value = 'rich';
    option.innerHTML = '<strong>Rich</strong>\n<span>option</span>';
    combobox.append('\n', option, '\n', ...options, '\n');
    await elementUpdated(combobox);
    await elementUpdated(option);
    expect(combobox.shadowRoot?.querySelector('.combobox-no-options')).to.equal(null);
    expect(combobox.shadowRoot?.querySelector<HTMLSlotElement>('slot:not([name])')?.assignedElements()).to.have.length(
      4
    );
    expect(option.textContent?.trim()).to.equal('Rich\noption');
    expect(option.dispatchEvent(new MouseEvent('mousedown', { cancelable: true }))).to.equal(false);
    option.click();
    await elementUpdated(combobox);
    expect(combobox.value).to.equal('rich');
    expect(option.getAttribute('aria-selected')).to.equal('true');
  });

  for (const grouped of [false, true]) {
    it(`passes automated accessibility checks through ${grouped ? 'grouped' : 'flat'} single-selection state changes`, async () => {
      if (!grouped) await useFlatOptions();
      await expect(combobox).to.be.accessible();
      await press('ArrowDown');
      await expect(combobox).to.be.accessible();
      await press('ArrowDown');
      expectActiveOption(options[1]);
      await expect(combobox).to.be.accessible();
      await press('Enter');
      await expect(combobox).to.be.accessible();
      combobox.errorMessage = 'Choose a fruit';
      await elementUpdated(combobox);
      await expect(combobox).to.be.accessible();
      combobox.errorMessage = '';
      await elementUpdated(combobox);
      await press('ArrowDown');
      options[1].focus();
      await elementUpdated(combobox);
      expect(combobox.open).to.equal(true);
      await expect(combobox).to.be.accessible();
      options[1].click();
      await elementUpdated(combobox);
      expect(combobox.shadowRoot?.activeElement === input).to.equal(true);
      expectActiveOption(null);
      await expect(combobox).to.be.accessible();
      await press('ArrowDown');
      await expect(combobox).to.be.accessible();
      await press('Escape');
      expectActiveOption(null);
      await expect(combobox).to.be.accessible();
    });

    it(`keeps ${grouped ? 'grouped' : 'flat'} decorative icons hidden and the clear action named`, async () => {
      if (!grouped) await useFlatOptions();
      combobox.clearable = true;
      await elementUpdated(combobox);
      for (const option of options) {
        const icon = option.shadowRoot!.querySelector('[part="check-icon"]')!;
        expect(icon.getAttribute('aria-hidden')).to.equal('true');
      }
      const chevron = combobox.shadowRoot!.querySelector<HTMLElement>('[part="combobox-chevron"]')!;
      await elementUpdated(chevron);
      expect(chevron.shadowRoot!.querySelector('[part="icon-base"]')!.getAttribute('aria-hidden')).to.equal('true');
      await press('ArrowDown');
      await press('Enter');
      const clear = combobox.shadowRoot!.querySelector<HTMLButtonElement>('[part="clear-button"]')!;
      expect(clear.getAttribute('aria-label')).to.equal('Clear input');
      const dismiss = clear.querySelector<HTMLElement>('[part="dismiss-icon"]')!;
      await elementUpdated(dismiss);
      expect(dismiss.shadowRoot!.querySelector('[part="icon-base"]')!.getAttribute('aria-hidden')).to.equal('true');
      await expect(combobox).to.be.accessible();
      clear.click();
      await elementUpdated(combobox);
      expect(combobox.value).to.equal('');
      expect(combobox.shadowRoot!.querySelector('[part="clear-button"]')).to.equal(null);
      await expect(combobox).to.be.accessible();
    });
  }

  it('handles primary mousedown directly on grouped option hosts without bubbling', async () => {
    const dispatch = (option: HTMLElement, button = 0) =>
      option.dispatchEvent(new MouseEvent('mousedown', { button, bubbles: false, cancelable: true }));
    expect(dispatch(options[0])).to.equal(false);
    expect(dispatch(options[0], 2)).to.equal(true);
    options[0].disabled = true;
    await elementUpdated(options[0]);
    expect(dispatch(options[0])).to.equal(true);
    options[0].disabled = false;
    options[0].hidden = true;
    expect(dispatch(options[0])).to.equal(true);
    expect(dispatch(options[1])).to.equal(false);
    combobox.readonly = true;
    expect(dispatch(options[1])).to.equal(true);
    combobox.readonly = false;
    combobox.disabled = true;
    expect(dispatch(options[1])).to.equal(true);
  });

  it('updates direct option listeners for grouped additions, removals, and reconnection', async () => {
    const added = document.createElement('fui-combobox-option') as FluentComboboxOption;
    added.textContent = 'Pear';
    options[0].parentElement!.append(added);
    await elementUpdated(combobox);
    const dispatch = () => added.dispatchEvent(new MouseEvent('mousedown', { cancelable: true }));
    expect(dispatch()).to.equal(false);
    const removeListener = spy(added, 'removeEventListener');
    try {
      added.remove();
      await elementUpdated(combobox);
      expect(removeListener.calledWith('mousedown')).to.equal(true);
      expect(dispatch()).to.equal(true);
      options[0].parentElement!.append(added);
      await elementUpdated(combobox);
      expect(dispatch()).to.equal(false);
      const parent = combobox.parentElement!;
      combobox.remove();
      expect(dispatch()).to.equal(true);
      parent.append(combobox);
      await elementUpdated(combobox);
      expect(dispatch()).to.equal(false);
      const later = document.createElement('fui-combobox-option');
      later.textContent = 'Plum';
      added.parentElement!.append(later);
      await elementUpdated(combobox);
      expect(later.dispatchEvent(new MouseEvent('mousedown', { cancelable: true }))).to.equal(false);
    } finally {
      removeListener.restore();
    }
  });

  it('does not prevent mousedown on multiple-selection checkboxes', async () => {
    combobox.multiple = true;
    await elementUpdated(combobox);
    await aTimeout(60);
    const checkbox = options[0].querySelector('[checkbox]')!;
    expect(checkbox).not.to.equal(null);
    expect(checkbox.dispatchEvent(new MouseEvent('mousedown', { bubbles: true, cancelable: true }))).to.equal(true);
    expect(options[0].dispatchEvent(new MouseEvent('mousedown', { cancelable: true }))).to.equal(false);
  });

  it('keeps input focus through a real pointer selection and supports keyboard continuation', async () => {
    await useFlatOptions();
    await press('ArrowDown');
    await aTimeout(60);
    const rect = options[0].getBoundingClientRect();
    await sendMouse({
      type: 'click',
      position: [Math.round(rect.x + rect.width / 2), Math.round(rect.y + rect.height / 2)],
    });
    await elementUpdated(combobox);
    expect(combobox.value).to.equal('apple');
    expect(combobox.open).to.equal(false);
    expect(combobox.shadowRoot?.activeElement).to.equal(input);
    await sendKeys({ press: 'ArrowDown' });
    await settleHighlight();
    expect(combobox.open).to.equal(true);
    expectActiveOption(options[0]);
    await sendKeys({ press: 'Escape' });
    await elementUpdated(combobox);
    expect(combobox.open).to.equal(false);
  });

  it('allows owned-option focus before activation and restores input focus after committing', async () => {
    let changes = 0;
    combobox.addEventListener('change', () => changes++);
    await press('ArrowDown');
    await aTimeout(60);
    options[0].focus();
    await elementUpdated(combobox);
    expect(document.activeElement === options[0]).to.equal(true);
    expect(combobox.open).to.equal(true);
    expect(combobox.value).to.equal('');
    options[0].click();
    await elementUpdated(combobox);
    expect(combobox.value).to.equal('apple');
    expect(options[0].getAttribute('aria-selected')).to.equal('true');
    expect(changes).to.equal(1);
    expect(combobox.open).to.equal(false);
    expect(combobox.shadowRoot?.activeElement).to.equal(input);
    await sendKeys({ press: 'ArrowDown' });
    await settleHighlight();
    expect(combobox.open).to.equal(true);
    expectActiveOption(options[0]);
  });

  it('gives grouped option hosts usable bounds and focus without changing row or label layout', async () => {
    await press('ArrowDown');
    const rect = (element: Element) => {
      const { x, y, width, height } = element.getBoundingClientRect();
      return { x, y, width, height };
    };
    const layout = () => ({
      rows: options.map(option => rect(option.shadowRoot!.querySelector('.option')!)),
      labels: Array.from(combobox.querySelectorAll('[combobox-option-group]')).map(group =>
        rect(group.shadowRoot!.querySelector('.option-group-label')!)
      ),
    });

    // Compare against the previous boxless host layout, not arbitrary dimensions.
    options.forEach(option => (option.style.display = 'contents'));
    const before = layout();
    options[0].focus();
    expect(document.activeElement === options[0]).to.equal(false);
    options.forEach(option => option.style.removeProperty('display'));
    await elementUpdated(combobox);
    expect(layout()).to.deep.equal(before);
    options.forEach(option => {
      expect(getComputedStyle(option).display).to.equal('block');
      expect(option.getAttribute('tabindex')).to.equal('-1');
      expect(rect(option).width).to.be.greaterThan(0);
      expect(rect(option).height).to.be.greaterThan(0);
      expect(rect(option)).to.deep.equal(rect(option.shadowRoot!.querySelector('.option')!));
    });
    await aTimeout(60);
    options[0].focus();
    expect(document.activeElement === options[0]).to.equal(true);
    expect(combobox.open).to.equal(true);
    expect(options[0].closest('[role="group"]')?.getAttribute('aria-label')).to.equal('Favorites');
  });

  it('supports real pointer selection of grouped options and subsequent keyboard navigation', async () => {
    await press('ArrowDown');
    await aTimeout(60);
    const rect = options[0].getBoundingClientRect();
    await sendMouse({
      type: 'click',
      position: [Math.round(rect.x + rect.width / 2), Math.round(rect.y + rect.height / 2)],
    });
    await elementUpdated(combobox);
    expect(combobox.value).to.equal('apple');
    expect(combobox.open).to.equal(false);
    expect(combobox.shadowRoot?.activeElement === input).to.equal(true);
    await sendKeys({ press: 'ArrowDown' });
    await settleHighlight();
    expectActiveOption(options[0]);
  });

  for (const invalidTarget of ['disabled', 'hidden', 'foreign', 'external']) {
    it(`does not suppress input blur for a ${invalidTarget} target`, async () => {
      await press('ArrowDown');
      await aTimeout(60);
      let target: HTMLElement = options[0];
      if (invalidTarget === 'disabled') {
        options[0].disabled = true;
        await elementUpdated(options[0]);
      } else if (invalidTarget === 'hidden') {
        options[0].hidden = true;
      } else if (invalidTarget === 'foreign') {
        const other = await fixture<FluentCombobox>(html`
          <fui-combobox label="Other"><fui-combobox-option>Other option</fui-combobox-option></fui-combobox>
        `);
        target = other.querySelector<HTMLElement>('[combobox-option]')!;
      } else {
        target = document.createElement('button');
      }
      input.dispatchEvent(new FocusEvent('blur', { relatedTarget: target }));
      await elementUpdated(combobox);
      expect(combobox.open).to.equal(false);
      expect(combobox.value).to.equal('');
    });
  }

  it('restores input focus when the combobox is inside another shadow root', async () => {
    const wrapper = await fixture<HTMLElement>(html`<div></div>`);
    const root = wrapper.attachShadow({ mode: 'open' });
    const nested = document.createElement('fui-combobox') as FluentCombobox;
    nested.label = 'Nested fruit';
    nested.innerHTML = '<fui-combobox-option value="apple">Apple</fui-combobox-option>';
    root.append(nested);
    await elementUpdated(nested);
    const nestedInput = nested.shadowRoot!.querySelector('input')!;
    const option = nested.querySelector<HTMLElement>('[combobox-option]')!;
    nestedInput.focus();
    nested.show();
    await elementUpdated(nested);
    await aTimeout(60);
    option.focus();
    expect(root.activeElement === option).to.equal(true);
    expect(nested.open).to.equal(true);
    option.click();
    await elementUpdated(nested);
    expect(nested.value).to.equal('apple');
    expect(nested.open).to.equal(false);
    expect(nested.shadowRoot?.activeElement === nestedInput).to.equal(true);
  });

  it('still dismisses on external focus and window blur', async () => {
    await useFlatOptions();
    const outside = document.createElement('button');
    outside.textContent = 'Outside';
    combobox.after(outside);
    try {
      await press('ArrowDown');
      await aTimeout(60);
      outside.focus();
      await elementUpdated(combobox);
      expect(combobox.open).to.equal(false);
      input.focus();
      await press('ArrowDown');
      options[0].focus();
      await aTimeout(60);
      outside.focus();
      await elementUpdated(combobox);
      expect(combobox.open).to.equal(false);
      input.focus();
      await press('ArrowDown');
      options[0].focus();
      window.dispatchEvent(new Event('blur'));
      await elementUpdated(combobox);
      expect(combobox.open).to.equal(false);
    } finally {
      outside.remove();
    }
  });

  it('preserves multiple pointer selection without moving input focus', async () => {
    combobox.multiple = true;
    await elementUpdated(combobox);
    await press('ArrowDown');
    await aTimeout(60);
    const rect = options[0].getBoundingClientRect();
    await sendMouse({ type: 'click', position: [Math.round(rect.right - 8), Math.round(rect.y + rect.height / 2)] });
    await elementUpdated(combobox);
    expect(combobox.selectedOptions).to.deep.equal(['apple']);
    expect(combobox.open).to.equal(true);
    expect(combobox.shadowRoot?.activeElement).to.equal(input);
  });

  it('tracks the slotted highlight across shadow roots without moving input focus', async () => {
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
    await press('Enter');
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

  for (const { browser, userAgent, liveRegion } of [
    {
      browser: 'Safari',
      userAgent: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 Version/26.0 Safari/605.1.15',
      liveRegion: true,
    },
    {
      browser: 'iOS WebKit',
      userAgent:
        'Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 CriOS/140.0 Mobile/15E148 Safari/604.1',
      liveRegion: true,
    },
    {
      browser: 'Chrome',
      userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/157.0.0.0 Safari/537.36',
      liveRegion: false,
    },
    {
      browser: 'Edge',
      userAgent:
        'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/157.0.0.0 Safari/537.36 Edg/157.0.0.0',
      liveRegion: false,
    },
    {
      browser: 'Firefox',
      userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64; rv:159.0) Gecko/20100101 Firefox/159.0',
      liveRegion: false,
    },
  ]) {
    it(`uses ${liveRegion ? 'live announcements' : 'element references without live announcements'} in ${browser}`, async () => {
      const userAgentStub = stub(navigator, 'userAgent').get(() => userAgent);
      try {
        input.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowDown', bubbles: true, composed: true }));
        expect(options[0].classList.contains('highlighted')).to.equal(true);
        await settleHighlight();
        expectActiveOption(options[0]);
        expect(liveText()).to.equal(liveRegion ? 'Favorites, group, Red apple, 1 of 3' : '');
        await press('ArrowDown');
        expectActiveOption(options[1]);
        expect(liveText()).to.equal(liveRegion ? 'Apricot, 2 of 3' : '');
        await press('Escape');
        expectActiveOption(null);
        expect(liveText()).to.equal('');
        expect(combobox.shadowRoot?.activeElement).to.equal(input);
      } finally {
        userAgentStub.restore();
      }
    });
  }

  for (const grouped of [false, true]) {
    it(`publishes the WebKit ${grouped ? 'grouped' : 'flat'} opening highlight only after the popup renders`, async () => {
      const userAgentStub = stub(navigator, 'userAgent').get(
        () => 'Mozilla/5.0 AppleWebKit/605.1.15 Version/26.0 Safari/605.1.15'
      );
      try {
        if (!grouped) await useFlatOptions();
        const listbox = combobox.shadowRoot!.querySelector('.combobox-listbox')!;
        input.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowDown', bubbles: true, composed: true }));
        expect(options[0].classList.contains('highlighted')).to.equal(true);
        expect(combobox.value).to.equal('');
        expect(input.ariaActiveDescendantElement).to.equal(null);
        expect(liveText()).to.equal('');
        expect(listbox.hasAttribute('hidden')).to.equal(true);
        await elementUpdated(combobox);
        expect(listbox.hasAttribute('hidden')).to.equal(false);
        expect(input.ariaActiveDescendantElement).to.equal(null);
        expect(liveText()).to.equal('');
        await nextFrame();
        await elementUpdated(combobox);
        expectActiveOption(options[0]);
        expect(liveText()).to.equal(`${grouped ? 'Favorites, group, ' : ''}Red apple, 1 of 3`);
        expect(combobox.shadowRoot!.activeElement === input).to.equal(true);
      } finally {
        userAgentStub.restore();
      }
    });
  }

  it('publishes the latest WebKit highlight when navigation overtakes the opening announcement', async () => {
    const userAgentStub = stub(navigator, 'userAgent').get(
      () => 'Mozilla/5.0 AppleWebKit/605.1.15 Version/26.0 Safari/605.1.15'
    );
    try {
      input.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowDown', bubbles: true, composed: true }));
      await elementUpdated(combobox);
      input.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowDown', bubbles: true, composed: true }));
      expect(options[1].classList.contains('highlighted')).to.equal(true);
      expect(input.ariaActiveDescendantElement).to.equal(null);
      expect(liveText()).to.equal('');
      await nextFrame();
      await elementUpdated(combobox);
      expectActiveOption(options[1]);
      expect(liveText()).to.equal('Favorites, group, Apricot, 2 of 3');
      await press('ArrowDown');
      expectActiveOption(options[2]);
      expect(liveText()).to.equal('More fruit, group, Banana, 3 of 3');
    } finally {
      userAgentStub.restore();
    }
  });

  for (const cancellation of ['Escape', 'Enter', 'disconnect', 'remove option', 'no match']) {
    it(`discards a pending WebKit opening announcement on ${cancellation}`, async () => {
      const userAgentStub = stub(navigator, 'userAgent').get(
        () => 'Mozilla/5.0 AppleWebKit/605.1.15 Version/26.0 Safari/605.1.15'
      );
      try {
        input.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowDown', bubbles: true, composed: true }));
        await elementUpdated(combobox);
        if (cancellation === 'disconnect') {
          combobox.remove();
        } else if (cancellation === 'remove option') {
          options[0].remove();
        } else if (cancellation === 'no match') {
          input.value = 'no match';
          input.dispatchEvent(new InputEvent('input', { bubbles: true, composed: true }));
        } else {
          input.dispatchEvent(new KeyboardEvent('keydown', { key: cancellation, bubbles: true, composed: true }));
        }
        await nextFrame();
        await elementUpdated(combobox);
        expect(input.ariaActiveDescendantElement).to.equal(null);
        expect(liveText()).to.equal('');
        expect(combobox.querySelector('.highlighted')).to.equal(null);
        expect(combobox.value).to.equal(cancellation === 'Enter' ? 'apple' : '');
        if (cancellation === 'Escape' || cancellation === 'Enter') {
          await press('ArrowDown');
          expectActiveOption(options[0]);
          expect(liveText()).to.equal('Favorites, group, Red apple, 1 of 3');
        }
      } finally {
        userAgentStub.restore();
      }
    });
  }

  for (const grouped of [false, true]) {
    it(`keeps WebKit ${grouped ? 'grouped' : 'flat'} announcements through navigation, type-ahead, filtering, and reopening`, async () => {
      const userAgentStub = stub(navigator, 'userAgent').get(
        () => 'Mozilla/5.0 AppleWebKit/605.1.15 Version/26.0 Safari/605.1.15'
      );
      try {
        if (!grouped) await useFlatOptions();
        await press('ArrowDown');
        expect(liveText()).to.equal(`${grouped ? 'Favorites, group, ' : ''}Red apple, 1 of 3`);
        await press('ArrowDown');
        expect(liveText()).to.equal('Apricot, 2 of 3');
        await press('ArrowDown');
        expect(liveText()).to.equal(`${grouped ? 'More fruit, group, ' : ''}Banana, 3 of 3`);
        await press('ArrowUp');
        expect(liveText()).to.equal(`${grouped ? 'Favorites, group, ' : ''}Apricot, 2 of 3`);
        await type('app');
        expectActiveOption(options[0]);
        expect(liveText()).to.equal('Red apple, 1 of 3');
        options[1].hidden = true;
        await type('ban');
        expectActiveOption(options[2]);
        expect(liveText()).to.equal(`${grouped ? 'More fruit, group, ' : ''}Banana, 2 of 2`);
        await type('no match');
        expectActiveOption(null);
        expect(liveText()).to.equal('');
        await type('');
        options[1].hidden = false;
        await press('Escape');
        await press('ArrowDown');
        expect(liveText()).to.equal(`${grouped ? 'Favorites, group, ' : ''}Red apple, 1 of 3`);
        await press('Enter');
        expect(combobox.value).to.equal('apple');
        expect(liveText()).to.equal('');
        await press('ArrowDown');
        expectActiveOption(options[0]);
        expect(liveText()).to.equal(`${grouped ? 'Favorites, group, ' : ''}Red apple, 1 of 3`);
        expect(combobox.shadowRoot?.activeElement).to.equal(input);
      } finally {
        userAgentStub.restore();
      }
    });
  }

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
