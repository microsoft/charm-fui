// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { html } from 'lit/static-html.js';
import { property, queryAssignedElements, state } from 'lit/decorators.js';
import { CharmElement } from '@charm-ux/core';

import Button from '../button/button.js';
import Icon from '../icon/icon.js';

import type { FluentCarouselItem } from '../carousel-item/carousel-item.js';

import styles from './carousel.styles.js';
import FluentCarouselNav from '../carousel-nav/carousel-nav.js';

/**
 * A Carousel component is a sliding window of elements controlled by previous, next, and direct pagination buttons.
 *
 * @tag fui-carousel
 * @since 1.0.0
 * @status early-release
 * @figma https://www.figma.com/design/sYs7FK5EFbIxedSGbGIZQa/Carousel?m=auto
 *
 * @dependency button
 * @dependency icon
 *
 * @csspart heading-container - The container for the carousel heading.
 * @csspart heading - The carousel heading element.
 * @csspart description - The carousel description element.
 * @csspart slides-container - The container for the carousel slides.
 * @csspart track - The scrolling track that contains all slides.
 * @csspart nav - The navigation container containing chevrons, nav component, and play/pause.
 * @csspart chevron-left - The left chevron navigation button.
 * @csspart chevron-right - The right chevron navigation button.
 * @csspart play-pause - The play/pause button for autoplay.
 *
 * @cssproperty --carousel-height - The height of the carousel.
 * @cssproperty --carousel-nav-gap - The gap between items in the navigation bar.
 * @cssproperty --carousel-nav-background - The background color of the navigation bar in overlay mode.
 * @cssproperty --carousel-heading-font-size - The font size of the carousel heading.
 * @cssproperty --carousel-description-font-size - The font size of the carousel description.
 * @cssproperty --chevron-border-radius - The border radius of the chevron buttons.
 * @cssproperty --chevron-padding-x - The horizontal padding of the chevron buttons.
 * @cssproperty --chevron-padding-y - The vertical padding of the chevron buttons.
 *
 * @event navigation - when slides change, regardless of source; includes the new activeSlide value
 * @event paused - when the user pauses the slideshow, if it was being auto played
 * @event played - when the user plays the slideshow, if autoplay was previously active
 * 
 * @slot default - Contains the carousel items (`<fui-carousel-item>`), which are the individual slides of the carousel.
 * @slot nav - Contains the carousel navigation element (`fui-carousel-nav`)

 **/

export class FluentCarousel extends CharmElement {
  public static override styles = [...super.styles, styles];
  public static override baseName = 'carousel';

  public static override get dependencies(): (typeof CharmElement)[] {
    return [Button, Icon];
  }

  /**
   * Descriptive heading for the carousel that appears above the carousel content.
   */
  @property({ reflect: true })
  public heading?: string;

  /**
   * Subheading or description for the carousel that appears below the heading-- only displays if heading is set.
   */
  @property({ reflect: true })
  public description?: string;

  /**
   * Whether the carousel should loop back to the first slide after reaching the last slide.
   */
  @property({ reflect: true, type: Boolean })
  public loop?: boolean;

  /**
   * Whether the carousel should peek at the next slide.
   */
  @property({ reflect: true, type: Boolean })
  public peek?: boolean;

  /**
   * @ignore
   * Whether the carousel should peek at the next slide.
   */
  @property({ reflect: true, type: Boolean, attribute: 'at-start' })
  public atStart?: boolean;

  /**
   * @ignore
   * Whether the carousel should peek at the next slide.
   */
  @property({ reflect: true, type: Boolean, attribute: 'at-end' })
  public atEnd?: boolean;

  /**
   * If set, slides will autoplay with the specified delay in milliseconds, and a play/pause button will be added to navigation controls.
   */
  @property({ reflect: true, type: Number })
  public autoplay?: number;

  /**
   * Whether the navigation controls should be overlaid on the carousel content.
   */
  @property({ reflect: true, attribute: 'nav-overlay', type: Boolean })
  public navOverlay?: boolean;

  /**
   * Whether the navigation controls should be on top of the carousel content.
   */
  @property({ reflect: true, attribute: 'nav-top', type: Boolean })
  public navTop?: boolean;

  /**
   * Chevron placement for carousel navigation:
   * - `grouped`: Both chevrons are grouped together on the left and right edges of the carousel.
   * - `edges`: Chevrons are placed on the far left and right edges of the carousel  (default).
   * - `center`: Both chevrons are centered vertically on the left and right sides of the carousel.
   * - `center-overlay`: Both chevrons are centered vertically and horizontally in an overlay on top of the carousel content.
   */
  @property({ reflect: true })
  public chevrons: 'grouped' | 'edges' | 'center' | 'center-overlay' = 'edges';

  /**
   * The index of the currently active slide (0-based, real slides only — does not include loop clones).
   */
  @property({ attribute: 'active-slide', type: Number })
  public activeSlide = 0;

  @queryAssignedElements({ slot: '' })
  protected childItems!: FluentCarouselItem[];

  /**
   * autoplay state when autoplay is enabled
   */
  @state()
  protected playing: boolean = true;

  private autoplayInterval?: ReturnType<typeof setInterval>;

  /**
   * The current track position including clone offsets for loop mode.
   * - Normal mode:  0..N-1  (maps 1:1 to activeSlide)
   * - Loop mode:    0 = clone-of-last, 1..N = real slides, N+1 = clone-of-first
   *
   * This is what drives the CSS `--active-index` variable.
   */
  @state()
  private _trackIndex: number = 0;

  /**
   * True while a loop wrap-around transition is in flight (clone → real snap).
   * Prevents `updated()` from clobbering the clone track position before the
   * transition fires.
   */
  private _loopTransitioning: boolean = false;

  public override disconnectedCallback(): void {
    super.disconnectedCallback();
    this.stopAutoplay();
  }

  public override updated(changedProperties: Map<string | number | symbol, unknown>): void {
    super.updated(changedProperties);

    if (changedProperties.has('activeSlide') && !this._loopTransitioning) {
      // External write to activeSlide — animate to the new position.
      // Guard the bounds first (could be set to an invalid value externally).
      const total = this.carouselItems.length;
      if (total === 0) return;

      const clamped = Math.max(0, Math.min(this.activeSlide, total - 1));
      if (clamped !== this.activeSlide) {
        this.activeSlide = clamped; // will re-trigger updated, skip this branch
        return;
      }

      this._trackIndex = this.realToTrack(this.activeSlide);
      this.syncAttributes();
    }

    if (changedProperties.has('autoplay')) {
      if (this.autoplay) {
        this.startAutoplay();
      } else {
        this.stopAutoplay();
      }
    }

    if (changedProperties.has('loop')) {
      if (this.loop) {
        this.addLoopClones();
        // Immediately reposition to real first slide (track 1) with no transition.
        this.jumpToTrack(this.realToTrack(this.activeSlide));
      } else {
        // Remove clones and reposition.
        this.removeLoopClones();
        this._trackIndex = this.activeSlide;
        this.requestUpdate();
      }
    }
  }
  protected initializeSlottedElements() {
    const total = this.carouselItems.length;
    if (this.activeSlide >= total) {
      this.activeSlide = Math.max(0, total - 1);
    }
    this._trackIndex = this.realToTrack(this.activeSlide);
    this.syncAttributes();
    this.updateNavProperties();
  }

  /** Update carousel-nav properties with current state. */
  private updateNavProperties(): void {
    const nav = this.querySelector<FluentCarouselNav>('[slot="nav"]');
    if (!nav || nav?.getAttribute('carousel-nav') === null) return;

    // Validate it's actually a carousel-nav by comparing the tag name
    // scope.tag() returns a Lit static object, so we need to get its string value

    // Update the nav component with current state
    nav.items = this.carouselItems;
    nav.activeIndex = this.activeSlide;
    nav.goTo = (index: number) => this.navigateTo(index);
    nav.requestUpdate();
  }

  /** Real (non-clone) carousel items. */
  protected get carouselItems() {
    return this.childItems.filter(item => !item.dataset.clone) as FluentCarouselItem[];
  }

  /**
   * Convert a 0-based real slide index to a track index.
   * In loop mode the track has a clone prepended, so all real slides are +1.
   */
  protected realToTrack(realIndex: number): number {
    return this.loop ? realIndex + 1 : realIndex;
  }

  /**
   * Navigate to a real (0-based) slide index with a smooth CSS transition.
   * This is the primary navigation method for chevrons, autoplay, and external callers.
   *
   * In loop mode, going one past the end animates through the clone-of-first before
   * snapping back; going one before the start animates through the clone-of-last.
   */
  protected navigateTo(realIndex: number): void {
    const total = this.carouselItems.length;
    if (total === 0) return;

    if (this.loop) {
      if (realIndex < 0) {
        // Animate backward into clone-of-last (track 0), then snap to real last.
        this._loopTransitioning = true;
        this._trackIndex = 0;
        this.activeSlide = total - 1;
      } else if (realIndex >= total) {
        // Animate forward into clone-of-first (track N+1), then snap to real first.
        this._loopTransitioning = true;
        this._trackIndex = total + 1;
        this.activeSlide = 0;
      } else {
        this._loopTransitioning = false;
        this._trackIndex = this.realToTrack(realIndex);
        this.activeSlide = realIndex;
      }
    } else {
      const clamped = Math.max(0, Math.min(realIndex, total - 1));
      this._trackIndex = clamped;
      this.activeSlide = clamped;
    }

    this.syncAttributes();
    this.updateNavProperties();
    this.emit('navigation', { detail: { activeSlide: this.activeSlide } });
    this.requestUpdate();
  }

  /**
   * Instantly reposition the track to a given track index without a CSS transition.
   * Used after a loop wrap-around transition completes so the clone snaps back to
   * the real counterpart slide invisibly.
   */
  protected jumpToTrack(trackIndex: number): void {
    const track = this.renderRoot.querySelector('.carousel-track') as HTMLElement;
    if (!track) return;

    track.style.transition = 'none';
    track.style.setProperty('--active-index', String(trackIndex));
    this._trackIndex = trackIndex;

    // Force a reflow so the browser registers the change before we restore transition.
    void track.offsetWidth;
    track.style.transition = '';
    this._loopTransitioning = false;
    this.requestUpdate();
  }

  /**
   * Called when the CSS transition on the track ends.
   * If we just slid into a clone position, snap silently to the real counterpart.
   */
  protected onItemTransitionEnd(): void {
    if (!this.loop) return;

    const total = this.carouselItems.length;

    if (this._trackIndex === 0) {
      // Finished animating to clone-of-last → snap to real last slide.
      this.jumpToTrack(this.realToTrack(total - 1));
    } else if (this._trackIndex === total + 1) {
      // Finished animating to clone-of-first → snap to real first slide.
      this.jumpToTrack(this.realToTrack(0));
    }
  }

  /**
   * Add a clone of the last item before the first real item, and a clone of the
   * first item after the last real item for looping. Clones are marked with `data-clone="true"` so they can be removed later.
   */
  protected addLoopClones(): void {
    const items = this.carouselItems;
    if (items.length === 0) return;

    const cloneFirst = items[0].cloneNode(true) as HTMLElement;
    cloneFirst.dataset.clone = 'true';
    cloneFirst.removeAttribute('active');
    cloneFirst.removeAttribute('aria-current');
    items[items.length - 1].after(cloneFirst);

    const cloneLast = items[items.length - 1].cloneNode(true) as HTMLElement;
    cloneLast.removeAttribute('active');
    cloneLast.removeAttribute('aria-current');
    cloneLast.dataset.clone = 'true';
    items[0].before(cloneLast);
  }

  protected removeLoopClones(): void {
    this.childItems.filter(item => item.dataset.clone).forEach(clone => clone.remove());
  }

  /**
   * Mark the active carousel-item based on `activeSlide` (real index, not track index).
   */
  protected syncAttributes(): void {
    this.carouselItems.forEach((item, index) => {
      item.active = index === this.activeSlide;
    });
    if (!this.loop) {
      this.atStart = this.activeSlide === 0;
      this.atEnd = this.activeSlide === this.carouselItems.length - 1;
    } else {
      this.atStart = false;
      this.atEnd = false;
    }
  }

  protected startAutoplay(): void {
    if (!this.autoplay) return;
    this.stopAutoplay();
    this.autoplayInterval = setInterval(() => {
      if (!this.playing) return;

      const atEnd = this.activeSlide === this.carouselItems.length - 1;
      if (atEnd && !this.loop) {
        this.playing = false;
      } else {
        this.navigateTo(this.activeSlide + 1);
      }
    }, this.autoplay);
  }

  protected stopAutoplay(): void {
    if (this.autoplayInterval) {
      clearInterval(this.autoplayInterval);
      this.autoplayInterval = undefined;
    }
  }

  protected togglePlay(): void {
    this.playing = !this.playing;
    this.emit(this.playing ? 'played' : 'paused');
  }

  protected slidesContainerTemplate() {
    const chevronsAbsolute = this.chevrons === 'center' || this.chevrons === 'center-overlay';
    return html`<div part="slides-container" class="slides-container">
      <div
        part="track"
        class="carousel-track"
        @transitionend="${() => this.onItemTransitionEnd()}"
        style=${`--active-index: ${this._trackIndex}`}
      >
        <slot @slotchange=${this.initializeSlottedElements}></slot>
      </div>
      ${this.navOverlay ? this.navigationTemplate() : ''}
      ${chevronsAbsolute ? html`${this.leftChevronTemplate()} ${this.rightChevronTemplate()}` : ''}
    </div>`;
  }

  protected playPauseTemplate() {
    if (!this.autoplay) return '';
    return html`<${this.scope.tag('button')} appearance="subtle" size="small" class="carousel-play-pause" part="play-pause" icon-only @click=${() => this.togglePlay()}>
    <${this.scope.tag('icon')} width="20px" height="20px" name="${this.playing ? 'pause-circle' : 'play-circle'}" label="${this.playing ? 'pause' : 'play'}"></${this.scope.tag('icon')}>
  </${this.scope.tag('button')}>`;
  }

  protected rightChevronTemplate() {
    // Always use real activeSlide index — navigateTo handles loop wrapping.
    return html`<${this.scope.tag('button')}
        appearance="subtle"
        class="carousel-chevron carousel-chevron-right"
        part="chevron-right"
        icon-only
        @click=${() => this.navigateTo(this.activeSlide + 1)}>
      <${this.scope.tag('icon')} name="chevron-right" label="move right"></${this.scope.tag('icon')}>
    </${this.scope.tag('button')}>`;
  }

  protected leftChevronTemplate() {
    // Always use real activeSlide index — navigateTo handles loop wrapping.
    return html`<${this.scope.tag('button')}
        appearance="subtle"
        class="carousel-chevron carousel-chevron-left"
        part="chevron-left"
        icon-only
        @click=${() => this.navigateTo(this.activeSlide - 1)}>
      <${this.scope.tag('icon')} class="chevron-left" name="chevron-right" label="move left"></${this.scope.tag('icon')}>
    </${this.scope.tag('button')}>`;
  }

  protected navigationTemplate() {
    const chevronsAbsolute = this.chevrons === 'center' || this.chevrons === 'center-overlay';
    return html`<div part="nav" class="carousel-nav">
      ${this.playPauseTemplate()} ${chevronsAbsolute ? '' : this.leftChevronTemplate()}
      <slot name="nav" @slotchange=${() => this.updateNavProperties()}></slot>
      ${chevronsAbsolute ? '' : this.rightChevronTemplate()}
    </div>`;
  }

  public override render() {
    return html`<div class="heading-container">
        <div part="heading-container">
          ${this.heading ? html`<h2 part="heading" class="carousel-heading">${this.heading}</h2>` : ''}
          ${this.description ? html`<p part="description" class="carousel-description">${this.description}</p>` : ''}
        </div>
        ${this.navTop ? this.navigationTemplate() : ''}
      </div>
      ${this.slidesContainerTemplate()} ${this.navOverlay || this.navTop ? '' : this.navigationTemplate()}`;
  }
}

export default FluentCarousel;
