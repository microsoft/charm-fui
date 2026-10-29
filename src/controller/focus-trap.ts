import type { ReactiveController } from 'lit';
import type { CharmReactiveControllerHost } from '@charm-ux/core';

/**
 * Keeps keyboard focus within a host while it is active.
 */
export class FocusTrapController implements ReactiveController {
  public constructor(protected readonly host: CharmReactiveControllerHost) {
    host.addController(this);
  }

  protected isActive = false;
  protected previousFocus: HTMLElement | null = null;

  public hostConnected() {
    this.host.addEventListener('keydown', this.handleKeyDown);
  }

  public hostDisconnected() {
    this.host.removeEventListener('keydown', this.handleKeyDown);
    this.deactivate();
  }

  public activate() {
    if (this.isActive) return;

    this.isActive = true;
    this.previousFocus = document.activeElement as HTMLElement;
    this.focusFirstElement();
  }

  public deactivate() {
    if (!this.isActive) return;

    this.isActive = false;
    this.restorePreviousFocus();
  }

  protected restorePreviousFocus() {
    this.previousFocus?.focus();
    this.previousFocus = null;
  }

  protected focusFirstElement() {
    this.getFocusableElements()[0]?.focus();
  }

  protected focusLastElement() {
    const elements = this.getFocusableElements();
    elements[elements.length - 1]?.focus();
  }

  protected isVisible(el: HTMLElement): boolean {
    const style = getComputedStyle(el);
    return (
      style.display !== 'none' &&
      style.visibility !== 'hidden' &&
      style.opacity !== '0' &&
      el.offsetWidth > 0 &&
      el.offsetHeight > 0
    );
  }

  protected getDeepActiveElement(): Element | null {
    let active: Element | null = document.activeElement;

    while (active?.shadowRoot?.activeElement) {
      active = active.shadowRoot.activeElement;
    }

    return active;
  }

  protected getComposedChildren(element: Element): Element[] {
    if (element instanceof HTMLSlotElement) {
      const assignedElements = element.assignedElements({ flatten: true });
      return assignedElements.length > 0 ? assignedElements : Array.from(element.children);
    }

    return Array.from(element.children);
  }

  protected isInert(element: Element): boolean {
    let current: Element | null = element;

    while (current) {
      if (current.hasAttribute('inert')) return true;

      const root = current.getRootNode();
      current = current.assignedSlot ?? current.parentElement ?? (root instanceof ShadowRoot ? root.host : null);
    }

    return false;
  }

  protected getFocusableElements(): HTMLElement[] {
    const elements: HTMLElement[] = [];
    const selector =
      'a[href], area[href], input:not([disabled]), select:not([disabled]), ' +
      'textarea:not([disabled]), button:not([disabled]), iframe, object, embed, ' +
      '[tabindex]:not([tabindex="-1"]), [contenteditable], [focusable]';

    const walk = (element: Element) => {
      for (const child of this.getComposedChildren(element)) {
        if (child.matches(selector) && child.tagName !== 'DIALOG') {
          elements.push(child as HTMLElement);
        }

        walk(child);
      }
    };

    const dialog = this.host.shadowRoot?.querySelector('dialog');
    if (dialog) walk(dialog);

    return elements.filter(element => !this.isInert(element) && this.isVisible(element));
  }

  protected matchesFocusableElement(activeEl: Element | null, targetEl: HTMLElement): boolean {
    if (activeEl === targetEl) return true;

    if (targetEl.shadowRoot && targetEl.shadowRoot.contains(activeEl)) {
      return true;
    }

    let current = activeEl;
    while (current?.shadowRoot) {
      if (current === targetEl) return true;
      current = current.shadowRoot.activeElement;
    }

    return false;
  }

  protected handleKeyDown = (event: KeyboardEvent) => {
    if (!this.isActive || event.key !== 'Tab') return;

    const elements = this.getFocusableElements();
    if (elements.length === 0) return;

    const firstElement = elements[0];
    const lastElement = elements[elements.length - 1];
    const activeElement = this.getDeepActiveElement();

    if (event.shiftKey && this.matchesFocusableElement(activeElement, firstElement)) {
      event.preventDefault();
      this.focusLastElement();
    } else if (!event.shiftKey && this.matchesFocusableElement(activeElement, lastElement)) {
      event.preventDefault();
      this.focusFirstElement();
    }
  };
}
