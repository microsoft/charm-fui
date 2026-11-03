import type { FluentAccordionItem } from "./react/FluentAccordionItem.d.ts";
import type { FluentAccordion } from "./react/FluentAccordion.d.ts";
import type { FluentAiChat } from "./react/FluentAiChat.d.ts";
import type { FluentAlphaSlider } from "./react/FluentAlphaSlider.d.ts";
import type { FluentAvatar } from "./react/FluentAvatar.d.ts";
import type { FluentBadge } from "./react/FluentBadge.d.ts";
import type { FluentBreadcrumbItem } from "./react/FluentBreadcrumbItem.d.ts";
import type { FluentBreadcrumb } from "./react/FluentBreadcrumb.d.ts";
import type { FluentButtonGroupOverflow } from "./react/FluentButtonGroupOverflow.d.ts";
import type { FluentButtonGroup } from "./react/FluentButtonGroup.d.ts";
import type { FluentButton } from "./react/FluentButton.d.ts";
import type { FluentCard } from "./react/FluentCard.d.ts";
import type { FluentCarouselItem } from "./react/FluentCarouselItem.d.ts";
import type { FluentCarouselNav } from "./react/FluentCarouselNav.d.ts";
import type { FluentCarousel } from "./react/FluentCarousel.d.ts";
import type { FluentChainOfThoughtIndicator } from "./react/FluentChainOfThoughtIndicator.d.ts";
import type { FluentChainOfThoughtItem } from "./react/FluentChainOfThoughtItem.d.ts";
import type { FluentChainOfThought } from "./react/FluentChainOfThought.d.ts";
import type { FluentCheckbox } from "./react/FluentCheckbox.d.ts";
import type { FluentColorArea } from "./react/FluentColorArea.d.ts";
import type { FluentColorPicker } from "./react/FluentColorPicker.d.ts";
import type { FluentColorSlider } from "./react/FluentColorSlider.d.ts";
import type { FluentComboboxOptionGroup } from "./react/FluentComboboxOptionGroup.d.ts";
import type { FluentComboboxOption } from "./react/FluentComboboxOption.d.ts";
import type { FluentCombobox } from "./react/FluentCombobox.d.ts";
import type { FluentDataGrid } from "./react/FluentDataGrid.d.ts";
import type {
  FluentDialog,
  DialogRequestCloseEvent,
} from "./react/FluentDialog.d.ts";
import type { FluentDisclosure } from "./react/FluentDisclosure.d.ts";
import type { FluentDivider } from "./react/FluentDivider.d.ts";
import type { FluentDrawer } from "./react/FluentDrawer.d.ts";
import type { FluentFeedbackButtons } from "./react/FluentFeedbackButtons.d.ts";
import type { FluentIcon, IconErrorEvent } from "./react/FluentIcon.d.ts";
import type { FluentInput } from "./react/FluentInput.d.ts";
import type { FluentMenuGroup } from "./react/FluentMenuGroup.d.ts";
import type { FluentMenuItem } from "./react/FluentMenuItem.d.ts";
import type {
  FluentMenu,
  MenuRequestCloseEvent,
} from "./react/FluentMenu.d.ts";
import type { FluentMessageBar } from "./react/FluentMessageBar.d.ts";
import type { FluentNavHeading } from "./react/FluentNavHeading.d.ts";
import type { FluentNavItem } from "./react/FluentNavItem.d.ts";
import type { FluentOverflow } from "./react/FluentOverflow.d.ts";
import type { FluentPersona } from "./react/FluentPersona.d.ts";
import type { FluentPopOver } from "./react/FluentPopOver.d.ts";
import type { FluentProgressBar } from "./react/FluentProgressBar.d.ts";
import type {
  FluentPushPane,
  PushPaneRequestCloseEvent,
} from "./react/FluentPushPane.d.ts";
import type { FluentRadioGroup } from "./react/FluentRadioGroup.d.ts";
import type { FluentRadio } from "./react/FluentRadio.d.ts";
import type { FluentScopedStyles } from "./react/FluentScopedStyles.d.ts";
import type { FluentSearchBox } from "./react/FluentSearchBox.d.ts";
import type { FluentSelect } from "./react/FluentSelect.d.ts";
import type { FluentSideNav } from "./react/FluentSideNav.d.ts";
import type { FluentSkeleton } from "./react/FluentSkeleton.d.ts";
import type { FluentSlider } from "./react/FluentSlider.d.ts";
import type { FluentSpinner } from "./react/FluentSpinner.d.ts";
import type { FluentSwitch } from "./react/FluentSwitch.d.ts";
import type { FluentTabPanel } from "./react/FluentTabPanel.d.ts";
import type { FluentTab } from "./react/FluentTab.d.ts";
import type { FluentTabs, TabsChangeEvent } from "./react/FluentTabs.d.ts";
import type { FluentTag } from "./react/FluentTag.d.ts";
import type { FluentTeachingPopover } from "./react/FluentTeachingPopover.d.ts";
import type { FluentTextArea } from "./react/FluentTextArea.d.ts";
import type { FluentToolbar } from "./react/FluentToolbar.d.ts";
import type { FluentTooltip } from "./react/FluentTooltip.d.ts";
import type { FluentTreeItem } from "./react/FluentTreeItem.d.ts";
import type { FluentTree } from "./react/FluentTree.d.ts";

/**
 * This type can be used to create scoped tags for your components.
 *
 * Usage:
 *
 * ```ts
 * import type { ScopedElements } from "path/to/library/jsx-integration";
 *
 * declare module "my-library" {
 *   namespace JSX {
 *     interface IntrinsicElements
 *       extends ScopedElements<'test-', ''> {}
 *   }
 * }
 * ```
 *
 * @deprecated Runtime scoped elements result in duplicate types and can confusing for developers. It is recommended to use the `prefix` and `suffix` options to generate new types instead.
 */
export type ScopedElements<
  Prefix extends string = "",
  Suffix extends string = "",
> = {
  [Key in keyof CustomElements as `${Prefix}${Key}${Suffix}`]: CustomElements[Key];
};

/**
 * A generic type for strongly typing custom events with their targets
 * @template T - The type of the event target (extends EventTarget)
 * @template D - The type of the detail payload for the custom event
 */
type TypedEvent<T extends EventTarget, E = Event> = E & {
  target: T;
};

type BaseProps<T extends HTMLElement> = {
  /** Content added between the opening and closing tags of the element */
  children?: any;
  /** Used for declaratively styling one or more elements using CSS (Cascading Stylesheets) */
  class?: string;
  /** Used for declaratively styling one or more elements using CSS (Cascading Stylesheets) */
  className?: string;
  /** Takes an object where the key is the class name(s) and the value is a boolean expression. When true, the class is applied, and when false, it is removed. */
  classList?: Record<string, boolean | undefined>;
  /** Specifies the text direction of the element. */
  dir?: "ltr" | "rtl";
  /** Contains a space-separated list of the part names of the element that should be exposed on the host element. */
  exportparts?: string;
  /** For <label> and <output>, lets you associate the label with some control. */
  htmlFor?: string;
  /** Specifies whether the element should be hidden. */
  hidden?: boolean | string;
  /** A unique identifier for the element. */
  id?: string;
  /** Keys tell React which array item each component corresponds to */
  key?: string | number;
  /** Specifies the language of the element. */
  lang?: string;
  /** Contains a space-separated list of the part names of the element. Part names allows CSS to select and style specific elements in a shadow tree via the ::part pseudo-element. */
  part?: string;
  /** Use the ref attribute with a variable to assign a DOM element to the variable once the element is rendered. */
  ref?: T | ((e: T) => void);
  /** Adds a reference for a custom element slot */
  slot?: string;
  /** Prop for setting inline styles */
  style?: Record<string, string | number>;
  /** Overrides the default Tab button behavior. Avoid using values other than -1 and 0. */
  tabIndex?: number;
  /** Specifies the tooltip text for the element. */
  title?: string;
  /** Passing 'no' excludes the element content from being translated. */
  translate?: "yes" | "no";
  /** The popover global attribute is used to designate an element as a popover element. */
  popover?: "auto" | "hint" | "manual";
  /** Turns an element element into a popover control button; takes the ID of the popover element to control as its value. */
  popovertarget?: "top" | "bottom" | "left" | "right" | "auto";
  /** Specifies the action to be performed on a popover element being controlled by a control element. */
  popovertargetaction?: "show" | "hide" | "toggle";
};

type BaseEvents = {};

/** `FluentAccordionItem` component event */
export type FluentAccordionItemElementEvent<E = Event> = TypedEvent<
  FluentAccordionItem,
  E
>;

export type FluentAccordionItemProps = {
  /** The dir global attribute is an enumerated attribute that indicates the directionality of the element's text. */
  dir?: FluentAccordionItem["dir"];
  /** Disables the emitted click event. */
  disabled?: FluentAccordionItem["disabled"];
  /** Determines whether the expand icon position: 'start' or 'end'. */
  "expand-icon-position"?: FluentAccordionItem["expandIconPosition"];
  /** Determines whether the expand icon position: 'start' or 'end'. */
  expandIconPosition?: FluentAccordionItem["expandIconPosition"];
  /** The content of the toggle element. Can be used in lieu of the slot if only a string is needed. */
  heading?: FluentAccordionItem["heading"];
  /** The header level value (1-6) for summary, when summary is rendered as a header. */
  "heading-level"?: FluentAccordionItem["headingLevel"];
  /** The header level value (1-6) for summary, when summary is rendered as a header. */
  headingLevel?: FluentAccordionItem["headingLevel"];
  /** Indicates whether or not the component is open. Can be used in lieu of show/hide methods. */
  open?: FluentAccordionItem["open"];

  /** Dispatched when the accordion item is expanded or collapsed. */
  "onaccordion-item-open-change"?: (e: FluentAccordionItemElementEvent) => void;
  /** Emitted when the component is ready. */
  onready?: (e: FluentAccordionItemElementEvent) => void;
};

export type FluentAccordionItemSolidJsProps = {
  /** The dir global attribute is an enumerated attribute that indicates the directionality of the element's text. */
  "prop:dir"?: FluentAccordionItem["dir"];
  /** Disables the emitted click event. */
  "prop:disabled"?: FluentAccordionItem["disabled"];
  /** Determines whether the expand icon position: 'start' or 'end'. */
  "attr:expand-icon-position"?: FluentAccordionItem["expandIconPosition"];
  /** Determines whether the expand icon position: 'start' or 'end'. */
  "prop:expandIconPosition"?: FluentAccordionItem["expandIconPosition"];
  /** The content of the toggle element. Can be used in lieu of the slot if only a string is needed. */
  "prop:heading"?: FluentAccordionItem["heading"];
  /** The header level value (1-6) for summary, when summary is rendered as a header. */
  "attr:heading-level"?: FluentAccordionItem["headingLevel"];
  /** The header level value (1-6) for summary, when summary is rendered as a header. */
  "prop:headingLevel"?: FluentAccordionItem["headingLevel"];
  /** Indicates whether or not the component is open. Can be used in lieu of show/hide methods. */
  "prop:open"?: FluentAccordionItem["open"];
  /** Dispatched when the accordion item is expanded or collapsed. */
  "on:accordion-item-open-change"?: (
    e: FluentAccordionItemElementEvent,
  ) => void;
  /** Emitted when the component is ready. */
  "on:ready"?: (e: FluentAccordionItemElementEvent) => void;

  /** Set the innerHTML of the element */
  innerHTML?: string;
  /** Set the textContent of the element */
  textContent?: string | number;
};

/** `FluentAccordion` component event */
export type FluentAccordionElementEvent<E = Event> = TypedEvent<
  FluentAccordion,
  E
>;

export type FluentAccordionProps = {
  /** Sets the size of the accordion and accepts predefined size values.
It reflects its value to the attribute for styling purposes. The available sizes are:
- 'small': Sets the accordion to a small size.
- 'medium': Sets the accordion to a medium size. This is the default size.
- 'large': Sets the accordion to a large size.
- 'extra-large': Sets the accordion to an extra-large size. */
  size?: FluentAccordion["size"];
  /** The dir global attribute is an enumerated attribute that indicates the directionality of the element's text. */
  dir?: FluentAccordion["dir"];
  /** If set, allows only one child accordion-item to be open at a time. */
  "open-single"?: FluentAccordion["openSingle"];
  /** If set, allows only one child accordion-item to be open at a time. */
  openSingle?: FluentAccordion["openSingle"];

  /** Emitted when the component is ready. */
  onready?: (e: FluentAccordionElementEvent) => void;
};

export type FluentAccordionSolidJsProps = {
  /** Sets the size of the accordion and accepts predefined size values.
It reflects its value to the attribute for styling purposes. The available sizes are:
- 'small': Sets the accordion to a small size.
- 'medium': Sets the accordion to a medium size. This is the default size.
- 'large': Sets the accordion to a large size.
- 'extra-large': Sets the accordion to an extra-large size. */
  "prop:size"?: FluentAccordion["size"];
  /** The dir global attribute is an enumerated attribute that indicates the directionality of the element's text. */
  "prop:dir"?: FluentAccordion["dir"];
  /** If set, allows only one child accordion-item to be open at a time. */
  "bool:open-single"?: FluentAccordion["openSingle"];
  /** If set, allows only one child accordion-item to be open at a time. */
  "prop:openSingle"?: FluentAccordion["openSingle"];
  /** Emitted when the component is ready. */
  "on:ready"?: (e: FluentAccordionElementEvent) => void;

  /** Set the innerHTML of the element */
  innerHTML?: string;
  /** Set the textContent of the element */
  textContent?: string | number;
};

/** `FluentAiChat` component event */
export type FluentAiChatElementEvent<E = Event> = TypedEvent<FluentAiChat, E>;
/** `ai-chat-action` event type */
export type FluentAiChatAiChatActionElementEvent =
  FluentAiChatElementEvent<Action>;
/** `ai-chat-feedback` event type */
export type FluentAiChatAiChatFeedbackElementEvent =
  FluentAiChatElementEvent<AiChatFeedback>;
/** `ai-chat-input` event type */
export type FluentAiChatAiChatInputElementEvent =
  FluentAiChatElementEvent<AiChatInput>;

export type FluentAiChatProps = {
  /** Allows user to type in input when the input length is longer than the maxlength. */
  "allow-input-over-maxlength"?: FluentAiChat["allowInputOverMaxlength"];
  /** Allows user to type in input when the input length is longer than the maxlength. */
  allowInputOverMaxlength?: FluentAiChat["allowInputOverMaxlength"];
  /** The label of the citation button with a number in it used by assistive technologies. */
  "citation-label"?: FluentAiChat["citationLabel"];
  /** The label of the citation button with a number in it used by assistive technologies. */
  citationLabel?: FluentAiChat["citationLabel"];
  /** Disables the input and submission button so that users are not able to add input to the chat window. */
  "disable-input"?: FluentAiChat["disableInput"];
  /** Disables the input and submission button so that users are not able to add input to the chat window. */
  disableInput?: FluentAiChat["disableInput"];
  /** The error message of the input. */
  "error-message"?: FluentAiChat["errorMessage"];
  /** The error message of the input. */
  errorMessage?: FluentAiChat["errorMessage"];
  /** The heading in the response chat. */
  heading?: FluentAiChat["heading"];
  /** The number of remaining responses in the conversation before the reponse count start showing. */
  "hide-response-count-until-remaining"?: FluentAiChat["hideResponseCountUntilRemaining"];
  /** The number of remaining responses in the conversation before the reponse count start showing. */
  hideResponseCountUntilRemaining?: FluentAiChat["hideResponseCountUntilRemaining"];
  /** Hides empty state. */
  "hide-stop-generation-button"?: FluentAiChat["hideStopGenerationButton"];
  /** Hides empty state. */
  hideStopGenerationButton?: FluentAiChat["hideStopGenerationButton"];
  /** The label used by assistive technologies for the input field. */
  inputLabel?: FluentAiChat["inputLabel"];
  /** The label used by assistive technologies. */
  label?: FluentAiChat["label"];
  /** Enables the loading state of the component. */
  loading?: FluentAiChat["loading"];
  /** The default progress text in loading. */
  "loading-label"?: FluentAiChat["loadingLabel"];
  /** The default progress text in loading. */
  loadingLabel?: FluentAiChat["loadingLabel"];
  /** The label of the stop generation button in the loading state. */
  "loading-stop-generation-button-label"?: FluentAiChat["stopGenerationButtonLabel"];
  /** The label of the stop generation button in the loading state. */
  stopGenerationButtonLabel?: FluentAiChat["stopGenerationButtonLabel"];
  /** The maximum number of responses in the conversation. */
  "max-response-count"?: FluentAiChat["maxResponseCount"];
  /** The maximum number of responses in the conversation. */
  maxResponseCount?: FluentAiChat["maxResponseCount"];
  /** The maximum number of characters allowed for the input. */
  maxlength?: FluentAiChat["maxlength"];
  /** The label for the AI Chat messages for assistive technologies before reading the content of the message. */
  "message-label"?: FluentAiChat["messageLabel"];
  /** The label for the AI Chat messages for assistive technologies before reading the content of the message. */
  messageLabel?: FluentAiChat["messageLabel"];
  /** The placeholder text for the input. */
  placeholder?: FluentAiChat["placeholder"];
  /** Show the prompt guide button. This will also hide the refresh button. */
  "prompt-guide"?: FluentAiChat["promptGuide"];
  /** Show the prompt guide button. This will also hide the refresh button. */
  promptGuide?: FluentAiChat["promptGuide"];
  /** The label of the regeneration button after the loading state. */
  "regenerate-button-label"?: FluentAiChat["RegenerateButtonLabel"];
  /** The label of the regeneration button after the loading state. */
  RegenerateButtonLabel?: FluentAiChat["RegenerateButtonLabel"];
  /** Save the in sessionStorage and restore it when the component is reloaded. */
  "save-transcript"?: FluentAiChat["saveTranscript"];
  /** Save the in sessionStorage and restore it when the component is reloaded. */
  saveTranscript?: FluentAiChat["saveTranscript"];
  /** The label of the send icon in the input used by assistive technologies. */
  "send-icon-label"?: FluentAiChat["sendIconLabel"];
  /** The label of the send icon in the input used by assistive technologies. */
  sendIconLabel?: FluentAiChat["sendIconLabel"];
  /** The label for the suggestions for assistive technologies before reading the content of the suggestions. */
  "suggestions-label"?: FluentAiChat["suggestionsLabel"];
  /** The label for the suggestions for assistive technologies before reading the content of the suggestions. */
  suggestionsLabel?: FluentAiChat["suggestionsLabel"];
  /** The dir global attribute is an enumerated attribute that indicates the directionality of the element's text. */
  dir?: FluentAiChat["dir"];
  /** The placeholder text for the input. */
  suggestions?: FluentAiChat["suggestions"];
  /** A record of the conversation. */
  transcript?: FluentAiChat["transcript"];

  /** Emitted when the user clicks on an actionable insight. */
  "onai-chat-action"?: (e: FluentAiChatAiChatActionElementEvent) => void;
  /** Emitted when the user clicks on the stop generation button. */
  "onai-chat-cancel"?: (e: FluentAiChatElementEvent) => void;
  /** Emitted when the user clicks on feedback options. */
  "onai-chat-feedback"?: (e: FluentAiChatAiChatFeedbackElementEvent) => void;
  /** Emitted when the user submits a question or request. */
  "onai-chat-input"?: (e: FluentAiChatAiChatInputElementEvent) => void;
  /** Emitted when the user clicks the prompt guide button. */
  "onai-chat-prompt-guide"?: (e: FluentAiChatElementEvent) => void;
  /** Emitted when the user clicks on the regenerate button. */
  "onai-chat-regenerate"?: (e: FluentAiChatElementEvent) => void;
  /** Emitted when the component is ready. */
  onready?: (e: FluentAiChatElementEvent) => void;
};

export type FluentAiChatSolidJsProps = {
  /** Allows user to type in input when the input length is longer than the maxlength. */
  "bool:allow-input-over-maxlength"?: FluentAiChat["allowInputOverMaxlength"];
  /** Allows user to type in input when the input length is longer than the maxlength. */
  "prop:allowInputOverMaxlength"?: FluentAiChat["allowInputOverMaxlength"];
  /** The label of the citation button with a number in it used by assistive technologies. */
  "attr:citation-label"?: FluentAiChat["citationLabel"];
  /** The label of the citation button with a number in it used by assistive technologies. */
  "prop:citationLabel"?: FluentAiChat["citationLabel"];
  /** Disables the input and submission button so that users are not able to add input to the chat window. */
  "bool:disable-input"?: FluentAiChat["disableInput"];
  /** Disables the input and submission button so that users are not able to add input to the chat window. */
  "prop:disableInput"?: FluentAiChat["disableInput"];
  /** The error message of the input. */
  "attr:error-message"?: FluentAiChat["errorMessage"];
  /** The error message of the input. */
  "prop:errorMessage"?: FluentAiChat["errorMessage"];
  /** The heading in the response chat. */
  "prop:heading"?: FluentAiChat["heading"];
  /** The number of remaining responses in the conversation before the reponse count start showing. */
  "attr:hide-response-count-until-remaining"?: FluentAiChat["hideResponseCountUntilRemaining"];
  /** The number of remaining responses in the conversation before the reponse count start showing. */
  "prop:hideResponseCountUntilRemaining"?: FluentAiChat["hideResponseCountUntilRemaining"];
  /** Hides empty state. */
  "bool:hide-stop-generation-button"?: FluentAiChat["hideStopGenerationButton"];
  /** Hides empty state. */
  "prop:hideStopGenerationButton"?: FluentAiChat["hideStopGenerationButton"];
  /** The label used by assistive technologies for the input field. */
  "prop:inputLabel"?: FluentAiChat["inputLabel"];
  /** The label used by assistive technologies. */
  "prop:label"?: FluentAiChat["label"];
  /** Enables the loading state of the component. */
  "prop:loading"?: FluentAiChat["loading"];
  /** The default progress text in loading. */
  "attr:loading-label"?: FluentAiChat["loadingLabel"];
  /** The default progress text in loading. */
  "prop:loadingLabel"?: FluentAiChat["loadingLabel"];
  /** The label of the stop generation button in the loading state. */
  "attr:loading-stop-generation-button-label"?: FluentAiChat["stopGenerationButtonLabel"];
  /** The label of the stop generation button in the loading state. */
  "prop:stopGenerationButtonLabel"?: FluentAiChat["stopGenerationButtonLabel"];
  /** The maximum number of responses in the conversation. */
  "attr:max-response-count"?: FluentAiChat["maxResponseCount"];
  /** The maximum number of responses in the conversation. */
  "prop:maxResponseCount"?: FluentAiChat["maxResponseCount"];
  /** The maximum number of characters allowed for the input. */
  "prop:maxlength"?: FluentAiChat["maxlength"];
  /** The label for the AI Chat messages for assistive technologies before reading the content of the message. */
  "attr:message-label"?: FluentAiChat["messageLabel"];
  /** The label for the AI Chat messages for assistive technologies before reading the content of the message. */
  "prop:messageLabel"?: FluentAiChat["messageLabel"];
  /** The placeholder text for the input. */
  "prop:placeholder"?: FluentAiChat["placeholder"];
  /** Show the prompt guide button. This will also hide the refresh button. */
  "bool:prompt-guide"?: FluentAiChat["promptGuide"];
  /** Show the prompt guide button. This will also hide the refresh button. */
  "prop:promptGuide"?: FluentAiChat["promptGuide"];
  /** The label of the regeneration button after the loading state. */
  "attr:regenerate-button-label"?: FluentAiChat["RegenerateButtonLabel"];
  /** The label of the regeneration button after the loading state. */
  "prop:RegenerateButtonLabel"?: FluentAiChat["RegenerateButtonLabel"];
  /** Save the in sessionStorage and restore it when the component is reloaded. */
  "bool:save-transcript"?: FluentAiChat["saveTranscript"];
  /** Save the in sessionStorage and restore it when the component is reloaded. */
  "prop:saveTranscript"?: FluentAiChat["saveTranscript"];
  /** The label of the send icon in the input used by assistive technologies. */
  "attr:send-icon-label"?: FluentAiChat["sendIconLabel"];
  /** The label of the send icon in the input used by assistive technologies. */
  "prop:sendIconLabel"?: FluentAiChat["sendIconLabel"];
  /** The label for the suggestions for assistive technologies before reading the content of the suggestions. */
  "attr:suggestions-label"?: FluentAiChat["suggestionsLabel"];
  /** The label for the suggestions for assistive technologies before reading the content of the suggestions. */
  "prop:suggestionsLabel"?: FluentAiChat["suggestionsLabel"];
  /** The dir global attribute is an enumerated attribute that indicates the directionality of the element's text. */
  "prop:dir"?: FluentAiChat["dir"];
  /** The placeholder text for the input. */
  "prop:suggestions"?: FluentAiChat["suggestions"];
  /** A record of the conversation. */
  "prop:transcript"?: FluentAiChat["transcript"];
  /** Emitted when the user clicks on an actionable insight. */
  "on:ai-chat-action"?: (e: FluentAiChatAiChatActionElementEvent) => void;
  /** Emitted when the user clicks on the stop generation button. */
  "on:ai-chat-cancel"?: (e: FluentAiChatElementEvent) => void;
  /** Emitted when the user clicks on feedback options. */
  "on:ai-chat-feedback"?: (e: FluentAiChatAiChatFeedbackElementEvent) => void;
  /** Emitted when the user submits a question or request. */
  "on:ai-chat-input"?: (e: FluentAiChatAiChatInputElementEvent) => void;
  /** Emitted when the user clicks the prompt guide button. */
  "on:ai-chat-prompt-guide"?: (e: FluentAiChatElementEvent) => void;
  /** Emitted when the user clicks on the regenerate button. */
  "on:ai-chat-regenerate"?: (e: FluentAiChatElementEvent) => void;
  /** Emitted when the component is ready. */
  "on:ready"?: (e: FluentAiChatElementEvent) => void;

  /** Set the innerHTML of the element */
  innerHTML?: string;
  /** Set the textContent of the element */
  textContent?: string | number;
};

/** `FluentAlphaSlider` component event */
export type FluentAlphaSliderElementEvent<E = Event> = TypedEvent<
  FluentAlphaSlider,
  E
>;

export type FluentAlphaSliderProps = {
  /**  */
  disabled?: FluentAlphaSlider["disabled"];
  /**  */
  shape?: FluentAlphaSlider["shape"];
  /** The dir global attribute is an enumerated attribute that indicates the directionality of the element's text. */
  dir?: FluentAlphaSlider["dir"];
  /**  */
  color?: FluentAlphaSlider["color"];

  /** Fired on commit. Detail: `{ color, channel: 'alpha' }` */
  onchange?: (e: FluentAlphaSliderElementEvent) => void;
  /** Fired continuously while dragging. Detail: `{ color, channel: 'alpha' }` */
  oninput?: (e: FluentAlphaSliderElementEvent) => void;
  /** Emitted when the component is ready. */
  onready?: (e: FluentAlphaSliderElementEvent) => void;
};

export type FluentAlphaSliderSolidJsProps = {
  /**  */
  "prop:disabled"?: FluentAlphaSlider["disabled"];
  /**  */
  "prop:shape"?: FluentAlphaSlider["shape"];
  /** The dir global attribute is an enumerated attribute that indicates the directionality of the element's text. */
  "prop:dir"?: FluentAlphaSlider["dir"];
  /**  */
  "prop:color"?: FluentAlphaSlider["color"];
  /** Fired on commit. Detail: `{ color, channel: 'alpha' }` */
  "on:change"?: (e: FluentAlphaSliderElementEvent) => void;
  /** Fired continuously while dragging. Detail: `{ color, channel: 'alpha' }` */
  "on:input"?: (e: FluentAlphaSliderElementEvent) => void;
  /** Emitted when the component is ready. */
  "on:ready"?: (e: FluentAlphaSliderElementEvent) => void;

  /** Set the innerHTML of the element */
  innerHTML?: string;
  /** Set the textContent of the element */
  textContent?: string | number;
};

/** `FluentAvatar` component event */
export type FluentAvatarElementEvent<E = Event> = TypedEvent<FluentAvatar, E>;

export type FluentAvatarProps = {
  /** Indicates whether the avatar is in an active state. */
  active?: FluentAvatar["active"];
  /** Indicates the appearance of the active state. */
  "active-appearance"?: FluentAvatar["activeAppearance"];
  /** Indicates the appearance of the active state. */
  activeAppearance?: FluentAvatar["activeAppearance"];
  /** Defines the color theme of the avatar. */
  color?: FluentAvatar["color"];
  /** Property to determine the color based on an ID */
  "id-for-color"?: FluentAvatar["idForColor"];
  /** Property to determine the color based on an ID */
  idForColor?: FluentAvatar["idForColor"];
  /** The name of the avatar user */
  name?: FluentAvatar["name"];
  /** Specifies the shape of the avatar. */
  shape?: FluentAvatar["shape"];
  /** Controls the size of the avatar. */
  size?: FluentAvatar["size"];
  /** The dir global attribute is an enumerated attribute that indicates the directionality of the element's text. */
  dir?: FluentAvatar["dir"];
  /** The image URL for the user's avatar. */
  image?: FluentAvatar["image"];
  /** The initials of the represented user. */
  initials?: FluentAvatar["initials"];
  /** The alt text for the avatar. */
  label?: FluentAvatar["label"];

  /** Emitted when the component is ready. */
  onready?: (e: FluentAvatarElementEvent) => void;
};

export type FluentAvatarSolidJsProps = {
  /** Indicates whether the avatar is in an active state. */
  "prop:active"?: FluentAvatar["active"];
  /** Indicates the appearance of the active state. */
  "attr:active-appearance"?: FluentAvatar["activeAppearance"];
  /** Indicates the appearance of the active state. */
  "prop:activeAppearance"?: FluentAvatar["activeAppearance"];
  /** Defines the color theme of the avatar. */
  "prop:color"?: FluentAvatar["color"];
  /** Property to determine the color based on an ID */
  "attr:id-for-color"?: FluentAvatar["idForColor"];
  /** Property to determine the color based on an ID */
  "prop:idForColor"?: FluentAvatar["idForColor"];
  /** The name of the avatar user */
  "prop:name"?: FluentAvatar["name"];
  /** Specifies the shape of the avatar. */
  "prop:shape"?: FluentAvatar["shape"];
  /** Controls the size of the avatar. */
  "prop:size"?: FluentAvatar["size"];
  /** The dir global attribute is an enumerated attribute that indicates the directionality of the element's text. */
  "prop:dir"?: FluentAvatar["dir"];
  /** The image URL for the user's avatar. */
  "prop:image"?: FluentAvatar["image"];
  /** The initials of the represented user. */
  "prop:initials"?: FluentAvatar["initials"];
  /** The alt text for the avatar. */
  "prop:label"?: FluentAvatar["label"];
  /** Emitted when the component is ready. */
  "on:ready"?: (e: FluentAvatarElementEvent) => void;

  /** Set the innerHTML of the element */
  innerHTML?: string;
  /** Set the textContent of the element */
  textContent?: string | number;
};

/** `FluentBadge` component event */
export type FluentBadgeElementEvent<E = Event> = TypedEvent<FluentBadge, E>;

export type FluentBadgeProps = {
  /** Determines the visual appearance of the badge. */
  appearance?: FluentBadge["appearance"];
  /** Determines the background color of the badge. */
  color?: FluentBadge["color"];
  /** Determines presence out-of-office state. */
  "out-of-office"?: FluentBadge["outOfOffice"];
  /** Determines presence out-of-office state. */
  outOfOffice?: FluentBadge["outOfOffice"];
  /** Determines the shape of the badge. */
  shape?: FluentBadge["shape"];
  /** Determines the size of the badge. */
  size?: FluentBadge["size"];
  /** Determines status visual rendering of badge. */
  status?: FluentBadge["status"];
  /** The dir global attribute is an enumerated attribute that indicates the directionality of the element's text. */
  dir?: FluentBadge["dir"];

  /** Emitted when the component is ready. */
  onready?: (e: FluentBadgeElementEvent) => void;
};

export type FluentBadgeSolidJsProps = {
  /** Determines the visual appearance of the badge. */
  "prop:appearance"?: FluentBadge["appearance"];
  /** Determines the background color of the badge. */
  "prop:color"?: FluentBadge["color"];
  /** Determines presence out-of-office state. */
  "bool:out-of-office"?: FluentBadge["outOfOffice"];
  /** Determines presence out-of-office state. */
  "prop:outOfOffice"?: FluentBadge["outOfOffice"];
  /** Determines the shape of the badge. */
  "prop:shape"?: FluentBadge["shape"];
  /** Determines the size of the badge. */
  "prop:size"?: FluentBadge["size"];
  /** Determines status visual rendering of badge. */
  "prop:status"?: FluentBadge["status"];
  /** The dir global attribute is an enumerated attribute that indicates the directionality of the element's text. */
  "prop:dir"?: FluentBadge["dir"];
  /** Emitted when the component is ready. */
  "on:ready"?: (e: FluentBadgeElementEvent) => void;

  /** Set the innerHTML of the element */
  innerHTML?: string;
  /** Set the textContent of the element */
  textContent?: string | number;
};

/** `FluentBreadcrumbItem` component event */
export type FluentBreadcrumbItemElementEvent<E = Event> = TypedEvent<
  FluentBreadcrumbItem,
  E
>;

export type FluentBreadcrumbItemProps = {
  /** Defines active state of the breadcrumb. */
  active?: FluentBreadcrumbItem["active"];
  /** The size of the breadcrumb. */
  size?: FluentBreadcrumbItem["size"];
  /** Auto focuses the component on page load. */
  autofocus?: FluentBreadcrumbItem["autofocus"];
  /** Sets `aria-current` on the div. */
  current?: FluentBreadcrumbItem["current"];
  /** The dir global attribute is an enumerated attribute that indicates the directionality of the element's text. */
  dir?: FluentBreadcrumbItem["dir"];
  /** When set, the underlying button will be rendered as an `<a>` with this `href`
instead of a `<button>`. */
  href?: FluentBreadcrumbItem["href"];
  /** Defining which referrer is sent when fetching the resource.
Only applies to links. */
  referrerpolicy?: FluentBreadcrumbItem["referrerPolicy"];
  /** Defining which referrer is sent when fetching the resource.
Only applies to links. */
  referrerPolicy?: FluentBreadcrumbItem["referrerPolicy"];
  /** When true, will render the separator content. */
  separator?: FluentBreadcrumbItem["separator"];
  /** Tells the browser where to open the link. Only used when `href` is set. */
  target?: FluentBreadcrumbItem["target"];

  /** Emitted when the component is ready. */
  onready?: (e: FluentBreadcrumbItemElementEvent) => void;
};

export type FluentBreadcrumbItemSolidJsProps = {
  /** Defines active state of the breadcrumb. */
  "prop:active"?: FluentBreadcrumbItem["active"];
  /** The size of the breadcrumb. */
  "prop:size"?: FluentBreadcrumbItem["size"];
  /** Auto focuses the component on page load. */
  "prop:autofocus"?: FluentBreadcrumbItem["autofocus"];
  /** Sets `aria-current` on the div. */
  "prop:current"?: FluentBreadcrumbItem["current"];
  /** The dir global attribute is an enumerated attribute that indicates the directionality of the element's text. */
  "prop:dir"?: FluentBreadcrumbItem["dir"];
  /** When set, the underlying button will be rendered as an `<a>` with this `href`
instead of a `<button>`. */
  "prop:href"?: FluentBreadcrumbItem["href"];
  /** Defining which referrer is sent when fetching the resource.
Only applies to links. */
  "attr:referrerpolicy"?: FluentBreadcrumbItem["referrerPolicy"];
  /** Defining which referrer is sent when fetching the resource.
Only applies to links. */
  "prop:referrerPolicy"?: FluentBreadcrumbItem["referrerPolicy"];
  /** When true, will render the separator content. */
  "prop:separator"?: FluentBreadcrumbItem["separator"];
  /** Tells the browser where to open the link. Only used when `href` is set. */
  "prop:target"?: FluentBreadcrumbItem["target"];
  /** Emitted when the component is ready. */
  "on:ready"?: (e: FluentBreadcrumbItemElementEvent) => void;

  /** Set the innerHTML of the element */
  innerHTML?: string;
  /** Set the textContent of the element */
  textContent?: string | number;
};

/** `FluentBreadcrumb` component event */
export type FluentBreadcrumbElementEvent<E = Event> = TypedEvent<
  FluentBreadcrumb,
  E
>;

export type FluentBreadcrumbProps = {
  /** The size of the breadcrumb. */
  size?: FluentBreadcrumb["size"];
  /** The dir global attribute is an enumerated attribute that indicates the directionality of the element's text. */
  dir?: FluentBreadcrumb["dir"];
  /** The `aria-label` for the entire breadcrumb. Will not be displayed, but is required for accessibility. */
  label?: FluentBreadcrumb["label"];

  /** Emitted when the component is ready. */
  onready?: (e: FluentBreadcrumbElementEvent) => void;
};

export type FluentBreadcrumbSolidJsProps = {
  /** The size of the breadcrumb. */
  "prop:size"?: FluentBreadcrumb["size"];
  /** The dir global attribute is an enumerated attribute that indicates the directionality of the element's text. */
  "prop:dir"?: FluentBreadcrumb["dir"];
  /** The `aria-label` for the entire breadcrumb. Will not be displayed, but is required for accessibility. */
  "prop:label"?: FluentBreadcrumb["label"];
  /** Emitted when the component is ready. */
  "on:ready"?: (e: FluentBreadcrumbElementEvent) => void;

  /** Set the innerHTML of the element */
  innerHTML?: string;
  /** Set the textContent of the element */
  textContent?: string | number;
};

/** `FluentButtonGroupOverflow` component event */
export type FluentButtonGroupOverflowElementEvent<E = Event> = TypedEvent<
  FluentButtonGroupOverflow,
  E
>;

export type FluentButtonGroupOverflowProps = {
  /** The dir global attribute is an enumerated attribute that indicates the directionality of the element's text. */
  dir?: FluentButtonGroupOverflow["dir"];
  /** Enable this option to prevent the overflow menu from being clipped when the component is placed inside a container with `overflow: auto|hidden|scroll`. */
  "fixed-placement"?: FluentButtonGroupOverflow["fixedPlacement"];
  /** Enable this option to prevent the overflow menu from being clipped when the component is placed inside a container with `overflow: auto|hidden|scroll`. */
  fixedPlacement?: FluentButtonGroupOverflow["fixedPlacement"];
  /** Label for the icon button in the overflow menu. */
  label?: FluentButtonGroupOverflow["label"];
  /** Location of overflow menu. Default is end. */
  "menu-position"?: FluentButtonGroupOverflow["menuPosition"];
  /** Location of overflow menu. Default is end. */
  menuPosition?: FluentButtonGroupOverflow["menuPosition"];
  /** Minimum number of values to always display, even if they overflow the container. */
  min?: FluentButtonGroupOverflow["min"];
  /** Side to start hiding/adding elements when collapsing/expanding. */
  "overflow-direction"?: FluentButtonGroupOverflow["overflowDirection"];
  /** Side to start hiding/adding elements when collapsing/expanding. */
  overflowDirection?: FluentButtonGroupOverflow["overflowDirection"];
  /** Whether or not there are overflowing elements. Readonly. */
  overflowing?: FluentButtonGroupOverflow["overflowing"];

  /** Emitted when an resize causes items to overflow or to no longer overflow. */
  onoverflow?: (e: FluentButtonGroupOverflowElementEvent) => void;
  /** Emitted when the component is ready. */
  onready?: (e: FluentButtonGroupOverflowElementEvent) => void;
};

export type FluentButtonGroupOverflowSolidJsProps = {
  /** The dir global attribute is an enumerated attribute that indicates the directionality of the element's text. */
  "prop:dir"?: FluentButtonGroupOverflow["dir"];
  /** Enable this option to prevent the overflow menu from being clipped when the component is placed inside a container with `overflow: auto|hidden|scroll`. */
  "bool:fixed-placement"?: FluentButtonGroupOverflow["fixedPlacement"];
  /** Enable this option to prevent the overflow menu from being clipped when the component is placed inside a container with `overflow: auto|hidden|scroll`. */
  "prop:fixedPlacement"?: FluentButtonGroupOverflow["fixedPlacement"];
  /** Label for the icon button in the overflow menu. */
  "prop:label"?: FluentButtonGroupOverflow["label"];
  /** Location of overflow menu. Default is end. */
  "attr:menu-position"?: FluentButtonGroupOverflow["menuPosition"];
  /** Location of overflow menu. Default is end. */
  "prop:menuPosition"?: FluentButtonGroupOverflow["menuPosition"];
  /** Minimum number of values to always display, even if they overflow the container. */
  "prop:min"?: FluentButtonGroupOverflow["min"];
  /** Side to start hiding/adding elements when collapsing/expanding. */
  "attr:overflow-direction"?: FluentButtonGroupOverflow["overflowDirection"];
  /** Side to start hiding/adding elements when collapsing/expanding. */
  "prop:overflowDirection"?: FluentButtonGroupOverflow["overflowDirection"];
  /** Whether or not there are overflowing elements. Readonly. */
  "prop:overflowing"?: FluentButtonGroupOverflow["overflowing"];
  /** Emitted when an resize causes items to overflow or to no longer overflow. */
  "on:overflow"?: (e: FluentButtonGroupOverflowElementEvent) => void;
  /** Emitted when the component is ready. */
  "on:ready"?: (e: FluentButtonGroupOverflowElementEvent) => void;

  /** Set the innerHTML of the element */
  innerHTML?: string;
  /** Set the textContent of the element */
  textContent?: string | number;
};

/** `FluentButtonGroup` component event */
export type FluentButtonGroupElementEvent<E = Event> = TypedEvent<
  FluentButtonGroup,
  E
>;

export type FluentButtonGroupProps = {
  /** The dir global attribute is an enumerated attribute that indicates the directionality of the element's text. */
  dir?: FluentButtonGroup["dir"];
  /** A label to use for the button group's aria-label attribute. */
  label?: FluentButtonGroup["label"];
  /** When set to 'single', only one button in the group can be selected at a time, multiple buttons can be selected when set to 'multiple' */
  select?: FluentButtonGroup["select"];
  /** Splits the buttons in the group by removing gap and border radius */
  split?: FluentButtonGroup["split"];
  /** When set, the button group will behave like a toolbar with a roving tab index, arrow keyboard interaction, and a role of toolbar */
  toolbar?: FluentButtonGroup["toolbar"];
  /** Vertically stacks the buttons in the group */
  vertical?: FluentButtonGroup["vertical"];

  /** Listens for change events from child buttons when their state changes. */
  onchange?: (e: FluentButtonGroupElementEvent) => void;
  /** Emitted when the component is ready. */
  onready?: (e: FluentButtonGroupElementEvent) => void;
};

export type FluentButtonGroupSolidJsProps = {
  /** The dir global attribute is an enumerated attribute that indicates the directionality of the element's text. */
  "prop:dir"?: FluentButtonGroup["dir"];
  /** A label to use for the button group's aria-label attribute. */
  "prop:label"?: FluentButtonGroup["label"];
  /** When set to 'single', only one button in the group can be selected at a time, multiple buttons can be selected when set to 'multiple' */
  "prop:select"?: FluentButtonGroup["select"];
  /** Splits the buttons in the group by removing gap and border radius */
  "prop:split"?: FluentButtonGroup["split"];
  /** When set, the button group will behave like a toolbar with a roving tab index, arrow keyboard interaction, and a role of toolbar */
  "prop:toolbar"?: FluentButtonGroup["toolbar"];
  /** Vertically stacks the buttons in the group */
  "prop:vertical"?: FluentButtonGroup["vertical"];
  /** Listens for change events from child buttons when their state changes. */
  "on:change"?: (e: FluentButtonGroupElementEvent) => void;
  /** Emitted when the component is ready. */
  "on:ready"?: (e: FluentButtonGroupElementEvent) => void;

  /** Set the innerHTML of the element */
  innerHTML?: string;
  /** Set the textContent of the element */
  textContent?: string | number;
};

/** `FluentButton` component event */
export type FluentButtonElementEvent<E = Event> = TypedEvent<FluentButton, E>;

export type FluentButtonProps = {
  /** Appearance of the button */
  appearance?: FluentButton["appearance"];
  /** Shape of the button */
  shape?: FluentButton["shape"];
  /** Size of the button */
  size?: FluentButton["size"];
  /** An optional toggle that allows text to wrap. Helper for longer text scenarios. */
  "allow-wrap"?: FluentButton["allowWrap"];
  /** An optional toggle that allows text to wrap. Helper for longer text scenarios. */
  allowWrap?: FluentButton["allowWrap"];
  /** Auto focuses the component on page load. */
  autofocus?: FluentButton["autofocus"];
  /** Sets "aria-current" on the internal button or link. */
  current?: FluentButton["current"];
  /** The dir global attribute is an enumerated attribute that indicates the directionality of the element's text. */
  dir?: FluentButton["dir"];
  /** Disables the component on page load. */
  disabled?: FluentButton["disabled"];
  /** Downloads the linked file as the filename.
Only used when `href` is set. */
  download?: FluentButton["download"];
  /** Sets "aria-expanded" on the internal button or link. */
  expanded?: FluentButton["expanded"];
  /** referencing a dismissible element's ID, this button will hide it when clicked */
  hides?: FluentButton["hides"];
  /** When set, the underlying button will be rendered as an `<a>` with this `href`
instead of a `<button>`. */
  href?: FluentButton["href"];
  /** Allows component to render using only the icon as visual element.
Optional, default is false, associated attribute is 'icon-only' */
  "icon-only"?: FluentButton["iconOnly"];
  /** Allows component to render using only the icon as visual element.
Optional, default is false, associated attribute is 'icon-only' */
  iconOnly?: FluentButton["iconOnly"];
  /** An optional name for the button. Ignored when `href` is set. */
  name?: FluentButton["name"];
  /** Sets "aria-pressed" on the internal button or link. */
  pressed?: FluentButton["pressed"];
  /** Defining which referrer is sent when fetching the resource.
Only applies to links. */
  referrerpolicy?: FluentButton["referrerPolicy"];
  /** Defining which referrer is sent when fetching the resource.
Only applies to links. */
  referrerPolicy?: FluentButton["referrerPolicy"];
  /** referencing a dismissible element's ID, this button will show it when clicked */
  shows?: FluentButton["shows"];
  /** Tells the browser where to open the link. Only used when `href` is set. */
  target?: FluentButton["target"];
  /** Allows a toggling behavior on the component that emits change event if not disabled.
Only when is a button. */
  toggle?: FluentButton["toggle"];
  /** referencing a dismissible element's ID, this button will show/hide it when clicked */
  toggles?: FluentButton["toggles"];
  /** Allows the component to be treated standalone or part of a form.
The type of button. When the type is `submit`, the button will submit the surrounding form. Note that the default
value is `button` instead of `submit`, which is opposite of how native `<button>` elements behave. */
  type?: FluentButton["type"];
  /** An optional value for the button. Ignored when `href` is set. */
  value?: FluentButton["value"];

  /** Emitted when the compound state of the button changes. */
  "onbutton-compound-change"?: (e: FluentButtonElementEvent) => void;
  /** Custom event that indicates when focus is lost. */
  onblur?: (e: FluentButtonElementEvent) => void;
  /** Custom event that indicates the current toggling state through e.target.pressed. */
  onchange?: (e: FluentButtonElementEvent) => void;
  /** Custom event that indicates when focus is gained. */
  onfocus?: (e: FluentButtonElementEvent) => void;
  /** Emitted when the component is ready. */
  onready?: (e: FluentButtonElementEvent) => void;
};

export type FluentButtonSolidJsProps = {
  /** Appearance of the button */
  "prop:appearance"?: FluentButton["appearance"];
  /** Shape of the button */
  "prop:shape"?: FluentButton["shape"];
  /** Size of the button */
  "prop:size"?: FluentButton["size"];
  /** An optional toggle that allows text to wrap. Helper for longer text scenarios. */
  "bool:allow-wrap"?: FluentButton["allowWrap"];
  /** An optional toggle that allows text to wrap. Helper for longer text scenarios. */
  "prop:allowWrap"?: FluentButton["allowWrap"];
  /** Auto focuses the component on page load. */
  "prop:autofocus"?: FluentButton["autofocus"];
  /** Sets "aria-current" on the internal button or link. */
  "prop:current"?: FluentButton["current"];
  /** The dir global attribute is an enumerated attribute that indicates the directionality of the element's text. */
  "prop:dir"?: FluentButton["dir"];
  /** Disables the component on page load. */
  "prop:disabled"?: FluentButton["disabled"];
  /** Downloads the linked file as the filename.
Only used when `href` is set. */
  "prop:download"?: FluentButton["download"];
  /** Sets "aria-expanded" on the internal button or link. */
  "prop:expanded"?: FluentButton["expanded"];
  /** referencing a dismissible element's ID, this button will hide it when clicked */
  "prop:hides"?: FluentButton["hides"];
  /** When set, the underlying button will be rendered as an `<a>` with this `href`
instead of a `<button>`. */
  "prop:href"?: FluentButton["href"];
  /** Allows component to render using only the icon as visual element.
Optional, default is false, associated attribute is 'icon-only' */
  "bool:icon-only"?: FluentButton["iconOnly"];
  /** Allows component to render using only the icon as visual element.
Optional, default is false, associated attribute is 'icon-only' */
  "prop:iconOnly"?: FluentButton["iconOnly"];
  /** An optional name for the button. Ignored when `href` is set. */
  "prop:name"?: FluentButton["name"];
  /** Sets "aria-pressed" on the internal button or link. */
  "prop:pressed"?: FluentButton["pressed"];
  /** Defining which referrer is sent when fetching the resource.
Only applies to links. */
  "attr:referrerpolicy"?: FluentButton["referrerPolicy"];
  /** Defining which referrer is sent when fetching the resource.
Only applies to links. */
  "prop:referrerPolicy"?: FluentButton["referrerPolicy"];
  /** referencing a dismissible element's ID, this button will show it when clicked */
  "prop:shows"?: FluentButton["shows"];
  /** Tells the browser where to open the link. Only used when `href` is set. */
  "prop:target"?: FluentButton["target"];
  /** Allows a toggling behavior on the component that emits change event if not disabled.
Only when is a button. */
  "prop:toggle"?: FluentButton["toggle"];
  /** referencing a dismissible element's ID, this button will show/hide it when clicked */
  "prop:toggles"?: FluentButton["toggles"];
  /** Allows the component to be treated standalone or part of a form.
The type of button. When the type is `submit`, the button will submit the surrounding form. Note that the default
value is `button` instead of `submit`, which is opposite of how native `<button>` elements behave. */
  "prop:type"?: FluentButton["type"];
  /** An optional value for the button. Ignored when `href` is set. */
  "prop:value"?: FluentButton["value"];
  /** Emitted when the compound state of the button changes. */
  "on:button-compound-change"?: (e: FluentButtonElementEvent) => void;
  /** Custom event that indicates when focus is lost. */
  "on:blur"?: (e: FluentButtonElementEvent) => void;
  /** Custom event that indicates the current toggling state through e.target.pressed. */
  "on:change"?: (e: FluentButtonElementEvent) => void;
  /** Custom event that indicates when focus is gained. */
  "on:focus"?: (e: FluentButtonElementEvent) => void;
  /** Emitted when the component is ready. */
  "on:ready"?: (e: FluentButtonElementEvent) => void;

  /** Set the innerHTML of the element */
  innerHTML?: string;
  /** Set the textContent of the element */
  textContent?: string | number;
};

/** `FluentCard` component event */
export type FluentCardElementEvent<E = Event> = TypedEvent<FluentCard, E>;

export type FluentCardProps = {
  /** The appearance property defines the visual style of the component. */
  appearance?: FluentCard["appearance"];
  /** The size property defines the size of the card. */
  size?: FluentCard["size"];
  /** The dir global attribute is an enumerated attribute that indicates the directionality of the element's text. */
  dir?: FluentCard["dir"];
  /** Provides a heading for the card. */
  heading?: FluentCard["heading"];
  /** A flag used to change visual positioning of any media (default 'top'). */
  "media-position"?: FluentCard["mediaPosition"];
  /** A flag used to change visual positioning of any media (default 'top'). */
  mediaPosition?: FluentCard["mediaPosition"];
  /** Provides a subheading for the card. */
  subheading?: FluentCard["subheading"];

  /** Emitted when the component is ready. */
  onready?: (e: FluentCardElementEvent) => void;
};

export type FluentCardSolidJsProps = {
  /** The appearance property defines the visual style of the component. */
  "prop:appearance"?: FluentCard["appearance"];
  /** The size property defines the size of the card. */
  "prop:size"?: FluentCard["size"];
  /** The dir global attribute is an enumerated attribute that indicates the directionality of the element's text. */
  "prop:dir"?: FluentCard["dir"];
  /** Provides a heading for the card. */
  "prop:heading"?: FluentCard["heading"];
  /** A flag used to change visual positioning of any media (default 'top'). */
  "attr:media-position"?: FluentCard["mediaPosition"];
  /** A flag used to change visual positioning of any media (default 'top'). */
  "prop:mediaPosition"?: FluentCard["mediaPosition"];
  /** Provides a subheading for the card. */
  "prop:subheading"?: FluentCard["subheading"];
  /** Emitted when the component is ready. */
  "on:ready"?: (e: FluentCardElementEvent) => void;

  /** Set the innerHTML of the element */
  innerHTML?: string;
  /** Set the textContent of the element */
  textContent?: string | number;
};

/** `FluentCarouselItem` component event */
export type FluentCarouselItemElementEvent<E = Event> = TypedEvent<
  FluentCarouselItem,
  E
>;

export type FluentCarouselItemProps = {
  /** Whether the carousel item is currently active. */
  active?: FluentCarouselItem["active"];
  /** The dir global attribute is an enumerated attribute that indicates the directionality of the element's text. */
  dir?: FluentCarouselItem["dir"];

  /** Emitted when the component is ready. */
  onready?: (e: FluentCarouselItemElementEvent) => void;
};

export type FluentCarouselItemSolidJsProps = {
  /** Whether the carousel item is currently active. */
  "prop:active"?: FluentCarouselItem["active"];
  /** The dir global attribute is an enumerated attribute that indicates the directionality of the element's text. */
  "prop:dir"?: FluentCarouselItem["dir"];
  /** Emitted when the component is ready. */
  "on:ready"?: (e: FluentCarouselItemElementEvent) => void;

  /** Set the innerHTML of the element */
  innerHTML?: string;
  /** Set the textContent of the element */
  textContent?: string | number;
};

/** `FluentCarouselNav` component event */
export type FluentCarouselNavElementEvent<E = Event> = TypedEvent<
  FluentCarouselNav,
  E
>;

export type FluentCarouselNavProps = {
  /**  */
  activeIndex?: FluentCarouselNav["activeIndex"];
  /**  */
  goTo?: FluentCarouselNav["goTo"];
  /**  */
  items?: FluentCarouselNav["items"];
  /** The type of navigation for the carousel. */
  "nav-type"?: FluentCarouselNav["navType"];
  /** The type of navigation for the carousel. */
  navType?: FluentCarouselNav["navType"];
  /** The dir global attribute is an enumerated attribute that indicates the directionality of the element's text. */
  dir?: FluentCarouselNav["dir"];

  /** Emitted when the component is ready. */
  onready?: (e: FluentCarouselNavElementEvent) => void;
};

export type FluentCarouselNavSolidJsProps = {
  /**  */
  "prop:activeIndex"?: FluentCarouselNav["activeIndex"];
  /**  */
  "prop:goTo"?: FluentCarouselNav["goTo"];
  /**  */
  "prop:items"?: FluentCarouselNav["items"];
  /** The type of navigation for the carousel. */
  "attr:nav-type"?: FluentCarouselNav["navType"];
  /** The type of navigation for the carousel. */
  "prop:navType"?: FluentCarouselNav["navType"];
  /** The dir global attribute is an enumerated attribute that indicates the directionality of the element's text. */
  "prop:dir"?: FluentCarouselNav["dir"];
  /** Emitted when the component is ready. */
  "on:ready"?: (e: FluentCarouselNavElementEvent) => void;

  /** Set the innerHTML of the element */
  innerHTML?: string;
  /** Set the textContent of the element */
  textContent?: string | number;
};

/** `FluentCarousel` component event */
export type FluentCarouselElementEvent<E = Event> = TypedEvent<
  FluentCarousel,
  E
>;

export type FluentCarouselProps = {
  /** The index of the currently active slide (0-based, real slides only — does not include loop clones). */
  "active-slide"?: FluentCarousel["activeSlide"];
  /** The index of the currently active slide (0-based, real slides only — does not include loop clones). */
  activeSlide?: FluentCarousel["activeSlide"];
  /** If set, slides will autoplay with the specified delay in milliseconds, and a play/pause button will be added to navigation controls. */
  autoplay?: FluentCarousel["autoplay"];
  /** Chevron placement for carousel navigation:
- `grouped`: Both chevrons are grouped together on the left and right edges of the carousel.
- `edges`: Chevrons are placed on the far left and right edges of the carousel  (default).
- `center`: Both chevrons are centered vertically on the left and right sides of the carousel.
- `center-overlay`: Both chevrons are centered vertically and horizontally in an overlay on top of the carousel content. */
  chevrons?: FluentCarousel["chevrons"];
  /** Subheading or description for the carousel that appears below the heading-- only displays if heading is set. */
  description?: FluentCarousel["description"];
  /** Descriptive heading for the carousel that appears above the carousel content. */
  heading?: FluentCarousel["heading"];
  /** Whether the carousel should loop back to the first slide after reaching the last slide. */
  loop?: FluentCarousel["loop"];
  /** Whether the navigation controls should be overlaid on the carousel content. */
  "nav-overlay"?: FluentCarousel["navOverlay"];
  /** Whether the navigation controls should be overlaid on the carousel content. */
  navOverlay?: FluentCarousel["navOverlay"];
  /** Whether the navigation controls should be on top of the carousel content. */
  "nav-top"?: FluentCarousel["navTop"];
  /** Whether the navigation controls should be on top of the carousel content. */
  navTop?: FluentCarousel["navTop"];
  /** Whether the carousel should peek at the next slide. */
  peek?: FluentCarousel["peek"];
  /** The dir global attribute is an enumerated attribute that indicates the directionality of the element's text. */
  dir?: FluentCarousel["dir"];

  /** when slides change, regardless of source; includes the new activeSlide value */
  onnavigation?: (e: FluentCarouselElementEvent) => void;
  /** when the user pauses the slideshow, if it was being auto played */
  onpaused?: (e: FluentCarouselElementEvent) => void;
  /** when the user plays the slideshow, if autoplay was previously active */
  onplayed?: (e: FluentCarouselElementEvent) => void;
  /** Emitted when the component is ready. */
  onready?: (e: FluentCarouselElementEvent) => void;
};

export type FluentCarouselSolidJsProps = {
  /** The index of the currently active slide (0-based, real slides only — does not include loop clones). */
  "attr:active-slide"?: FluentCarousel["activeSlide"];
  /** The index of the currently active slide (0-based, real slides only — does not include loop clones). */
  "prop:activeSlide"?: FluentCarousel["activeSlide"];
  /** If set, slides will autoplay with the specified delay in milliseconds, and a play/pause button will be added to navigation controls. */
  "prop:autoplay"?: FluentCarousel["autoplay"];
  /** Chevron placement for carousel navigation:
- `grouped`: Both chevrons are grouped together on the left and right edges of the carousel.
- `edges`: Chevrons are placed on the far left and right edges of the carousel  (default).
- `center`: Both chevrons are centered vertically on the left and right sides of the carousel.
- `center-overlay`: Both chevrons are centered vertically and horizontally in an overlay on top of the carousel content. */
  "prop:chevrons"?: FluentCarousel["chevrons"];
  /** Subheading or description for the carousel that appears below the heading-- only displays if heading is set. */
  "prop:description"?: FluentCarousel["description"];
  /** Descriptive heading for the carousel that appears above the carousel content. */
  "prop:heading"?: FluentCarousel["heading"];
  /** Whether the carousel should loop back to the first slide after reaching the last slide. */
  "prop:loop"?: FluentCarousel["loop"];
  /** Whether the navigation controls should be overlaid on the carousel content. */
  "bool:nav-overlay"?: FluentCarousel["navOverlay"];
  /** Whether the navigation controls should be overlaid on the carousel content. */
  "prop:navOverlay"?: FluentCarousel["navOverlay"];
  /** Whether the navigation controls should be on top of the carousel content. */
  "bool:nav-top"?: FluentCarousel["navTop"];
  /** Whether the navigation controls should be on top of the carousel content. */
  "prop:navTop"?: FluentCarousel["navTop"];
  /** Whether the carousel should peek at the next slide. */
  "prop:peek"?: FluentCarousel["peek"];
  /** The dir global attribute is an enumerated attribute that indicates the directionality of the element's text. */
  "prop:dir"?: FluentCarousel["dir"];
  /** when slides change, regardless of source; includes the new activeSlide value */
  "on:navigation"?: (e: FluentCarouselElementEvent) => void;
  /** when the user pauses the slideshow, if it was being auto played */
  "on:paused"?: (e: FluentCarouselElementEvent) => void;
  /** when the user plays the slideshow, if autoplay was previously active */
  "on:played"?: (e: FluentCarouselElementEvent) => void;
  /** Emitted when the component is ready. */
  "on:ready"?: (e: FluentCarouselElementEvent) => void;

  /** Set the innerHTML of the element */
  innerHTML?: string;
  /** Set the textContent of the element */
  textContent?: string | number;
};

/** `FluentChainOfThoughtIndicator` component event */
export type FluentChainOfThoughtIndicatorElementEvent<E = Event> = TypedEvent<
  FluentChainOfThoughtIndicator,
  E
>;

export type FluentChainOfThoughtIndicatorProps = {
  /** The dir global attribute is an enumerated attribute that indicates the directionality of the element's text. */
  dir?: FluentChainOfThoughtIndicator["dir"];

  /** Emitted when the component is ready. */
  onready?: (e: FluentChainOfThoughtIndicatorElementEvent) => void;
};

export type FluentChainOfThoughtIndicatorSolidJsProps = {
  /** The dir global attribute is an enumerated attribute that indicates the directionality of the element's text. */
  "prop:dir"?: FluentChainOfThoughtIndicator["dir"];
  /** Emitted when the component is ready. */
  "on:ready"?: (e: FluentChainOfThoughtIndicatorElementEvent) => void;

  /** Set the innerHTML of the element */
  innerHTML?: string;
  /** Set the textContent of the element */
  textContent?: string | number;
};

/** `FluentChainOfThoughtItem` component event */
export type FluentChainOfThoughtItemElementEvent<E = Event> = TypedEvent<
  FluentChainOfThoughtItem,
  E
>;

export type FluentChainOfThoughtItemProps = {
  /** Whether this item is in progress and should display the progress indicator */
  active?: FluentChainOfThoughtItem["active"];
  /** The content/step description for this item */
  content?: FluentChainOfThoughtItem["content"];
  /** The header text for this step */
  "header-text"?: FluentChainOfThoughtItem["headerText"];
  /** The header text for this step */
  headerText?: FluentChainOfThoughtItem["headerText"];
  /** Text that will show inside a muted container below the content after a search icon */
  "interstitial-text"?: FluentChainOfThoughtItem["interstitialText"];
  /** Text that will show inside a muted container below the content after a search icon */
  interstitialText?: FluentChainOfThoughtItem["interstitialText"];
  /** The dir global attribute is an enumerated attribute that indicates the directionality of the element's text. */
  dir?: FluentChainOfThoughtItem["dir"];

  /** Emitted when the component is ready. */
  onready?: (e: FluentChainOfThoughtItemElementEvent) => void;
};

export type FluentChainOfThoughtItemSolidJsProps = {
  /** Whether this item is in progress and should display the progress indicator */
  "prop:active"?: FluentChainOfThoughtItem["active"];
  /** The content/step description for this item */
  "prop:content"?: FluentChainOfThoughtItem["content"];
  /** The header text for this step */
  "attr:header-text"?: FluentChainOfThoughtItem["headerText"];
  /** The header text for this step */
  "prop:headerText"?: FluentChainOfThoughtItem["headerText"];
  /** Text that will show inside a muted container below the content after a search icon */
  "attr:interstitial-text"?: FluentChainOfThoughtItem["interstitialText"];
  /** Text that will show inside a muted container below the content after a search icon */
  "prop:interstitialText"?: FluentChainOfThoughtItem["interstitialText"];
  /** The dir global attribute is an enumerated attribute that indicates the directionality of the element's text. */
  "prop:dir"?: FluentChainOfThoughtItem["dir"];
  /** Emitted when the component is ready. */
  "on:ready"?: (e: FluentChainOfThoughtItemElementEvent) => void;

  /** Set the innerHTML of the element */
  innerHTML?: string;
  /** Set the textContent of the element */
  textContent?: string | number;
};

/** `FluentChainOfThought` component event */
export type FluentChainOfThoughtElementEvent<E = Event> = TypedEvent<
  FluentChainOfThought,
  E
>;

export type FluentChainOfThoughtProps = {
  /** The description of the current step (shown when collapsed) */
  "current-step"?: FluentChainOfThought["currentStep"];
  /** The description of the current step (shown when collapsed) */
  currentStep?: FluentChainOfThought["currentStep"];
  /** Controls whether the chain of thought list is visible */
  expanded?: FluentChainOfThought["expanded"];
  /** The header text describing the current step or activity */
  "header-text"?: FluentChainOfThought["headerText"];
  /** The header text describing the current step or activity */
  headerText?: FluentChainOfThought["headerText"];
  /** The message to announce to screen readers indicating the current progress */
  "progress-message"?: FluentChainOfThought["progressMessage"];
  /** The message to announce to screen readers indicating the current progress */
  progressMessage?: FluentChainOfThought["progressMessage"];
  /** Determines whether the Chain of Thought is currently in progress or finished */
  "progress-state"?: FluentChainOfThought["progressState"];
  /** Determines whether the Chain of Thought is currently in progress or finished */
  progressState?: FluentChainOfThought["progressState"];
  /** The dir global attribute is an enumerated attribute that indicates the directionality of the element's text. */
  dir?: FluentChainOfThought["dir"];

  /** Triggered when the expanded value changes */
  "onexpand-change"?: (e: FluentChainOfThoughtElementEvent) => void;
  /** Emitted when the component is ready. */
  onready?: (e: FluentChainOfThoughtElementEvent) => void;
};

export type FluentChainOfThoughtSolidJsProps = {
  /** The description of the current step (shown when collapsed) */
  "attr:current-step"?: FluentChainOfThought["currentStep"];
  /** The description of the current step (shown when collapsed) */
  "prop:currentStep"?: FluentChainOfThought["currentStep"];
  /** Controls whether the chain of thought list is visible */
  "prop:expanded"?: FluentChainOfThought["expanded"];
  /** The header text describing the current step or activity */
  "attr:header-text"?: FluentChainOfThought["headerText"];
  /** The header text describing the current step or activity */
  "prop:headerText"?: FluentChainOfThought["headerText"];
  /** The message to announce to screen readers indicating the current progress */
  "attr:progress-message"?: FluentChainOfThought["progressMessage"];
  /** The message to announce to screen readers indicating the current progress */
  "prop:progressMessage"?: FluentChainOfThought["progressMessage"];
  /** Determines whether the Chain of Thought is currently in progress or finished */
  "attr:progress-state"?: FluentChainOfThought["progressState"];
  /** Determines whether the Chain of Thought is currently in progress or finished */
  "prop:progressState"?: FluentChainOfThought["progressState"];
  /** The dir global attribute is an enumerated attribute that indicates the directionality of the element's text. */
  "prop:dir"?: FluentChainOfThought["dir"];
  /** Triggered when the expanded value changes */
  "on:expand-change"?: (e: FluentChainOfThoughtElementEvent) => void;
  /** Emitted when the component is ready. */
  "on:ready"?: (e: FluentChainOfThoughtElementEvent) => void;

  /** Set the innerHTML of the element */
  innerHTML?: string;
  /** Set the textContent of the element */
  textContent?: string | number;
};

/** `FluentCheckbox` component event */
export type FluentCheckboxElementEvent<E = Event> = TypedEvent<
  FluentCheckbox,
  E
>;

export type FluentCheckboxProps = {
  /** The shape of the checkbox. */
  shape?: FluentCheckbox["shape"];
  /** The size of the checkbox. */
  size?: FluentCheckbox["size"];
  /** Focus on the input on page load. */
  autofocus?: FluentCheckbox["autofocus"];
  /** Draws the checkbox in a checked state. */
  checked?: FluentCheckbox["checked"];
  /** The dir global attribute is an enumerated attribute that indicates the directionality of the element's text. */
  dir?: FluentCheckbox["dir"];
  /** Disables the input. */
  disabled?: FluentCheckbox["disabled"];
  /** The input's error message. */
  "error-message"?: FluentCheckbox["errorMessage"];
  /** The input's error message. */
  errorMessage?: FluentCheckbox["errorMessage"];
  /** The input's help text. Alternatively, you can use the help-text slot. */
  "help-text"?: FluentCheckbox["helpText"];
  /** The input's help text. Alternatively, you can use the help-text slot. */
  helpText?: FluentCheckbox["helpText"];
  /** Hides the input label and help text. */
  "hide-label"?: FluentCheckbox["hideLabel"];
  /** Hides the input label and help text. */
  hideLabel?: FluentCheckbox["hideLabel"];
  /** Draws the checkbox in an indeterminate state. */
  indeterminate?: FluentCheckbox["indeterminate"];
  /** This will be true when the control is in an invalid state. Validity is determined by the `required` prop. */
  invalid?: FluentCheckbox["invalid"];
  /** The input's label. If you need to display HTML, you can use the `label` slot instead. */
  label?: FluentCheckbox["label"];
  /** The position of the label */
  "label-position"?: FluentCheckbox["labelPosition"];
  /** The position of the label */
  labelPosition?: FluentCheckbox["labelPosition"];
  /** The input's name attribute. */
  name?: FluentCheckbox["name"];
  /** Makes the input readonly. */
  readonly?: FluentCheckbox["readonly"];
  /** Makes the input a required field. */
  required?: FluentCheckbox["required"];
  /** The input's value attribute. */
  value?: FluentCheckbox["value"];

  /** Emitted when the control loses focus. */
  onblur?: (e: FluentCheckboxElementEvent) => void;
  /** Emitted when the control's checked state changes. */
  onchange?: (e: FluentCheckboxElementEvent) => void;
  /** Emitted when the control gains focus. */
  onfocus?: (e: FluentCheckboxElementEvent) => void;
  /** Emitted when the value of the control changes. */
  oninput?: (e: FluentCheckboxElementEvent) => void;
  /** Emitted when the component is ready. */
  onready?: (e: FluentCheckboxElementEvent) => void;
};

export type FluentCheckboxSolidJsProps = {
  /** The shape of the checkbox. */
  "prop:shape"?: FluentCheckbox["shape"];
  /** The size of the checkbox. */
  "prop:size"?: FluentCheckbox["size"];
  /** Focus on the input on page load. */
  "prop:autofocus"?: FluentCheckbox["autofocus"];
  /** Draws the checkbox in a checked state. */
  "prop:checked"?: FluentCheckbox["checked"];
  /** The dir global attribute is an enumerated attribute that indicates the directionality of the element's text. */
  "prop:dir"?: FluentCheckbox["dir"];
  /** Disables the input. */
  "prop:disabled"?: FluentCheckbox["disabled"];
  /** The input's error message. */
  "attr:error-message"?: FluentCheckbox["errorMessage"];
  /** The input's error message. */
  "prop:errorMessage"?: FluentCheckbox["errorMessage"];
  /** The input's help text. Alternatively, you can use the help-text slot. */
  "attr:help-text"?: FluentCheckbox["helpText"];
  /** The input's help text. Alternatively, you can use the help-text slot. */
  "prop:helpText"?: FluentCheckbox["helpText"];
  /** Hides the input label and help text. */
  "bool:hide-label"?: FluentCheckbox["hideLabel"];
  /** Hides the input label and help text. */
  "prop:hideLabel"?: FluentCheckbox["hideLabel"];
  /** Draws the checkbox in an indeterminate state. */
  "prop:indeterminate"?: FluentCheckbox["indeterminate"];
  /** This will be true when the control is in an invalid state. Validity is determined by the `required` prop. */
  "prop:invalid"?: FluentCheckbox["invalid"];
  /** The input's label. If you need to display HTML, you can use the `label` slot instead. */
  "prop:label"?: FluentCheckbox["label"];
  /** The position of the label */
  "attr:label-position"?: FluentCheckbox["labelPosition"];
  /** The position of the label */
  "prop:labelPosition"?: FluentCheckbox["labelPosition"];
  /** The input's name attribute. */
  "prop:name"?: FluentCheckbox["name"];
  /** Makes the input readonly. */
  "prop:readonly"?: FluentCheckbox["readonly"];
  /** Makes the input a required field. */
  "prop:required"?: FluentCheckbox["required"];
  /** The input's value attribute. */
  "prop:value"?: FluentCheckbox["value"];
  /** Emitted when the control loses focus. */
  "on:blur"?: (e: FluentCheckboxElementEvent) => void;
  /** Emitted when the control's checked state changes. */
  "on:change"?: (e: FluentCheckboxElementEvent) => void;
  /** Emitted when the control gains focus. */
  "on:focus"?: (e: FluentCheckboxElementEvent) => void;
  /** Emitted when the value of the control changes. */
  "on:input"?: (e: FluentCheckboxElementEvent) => void;
  /** Emitted when the component is ready. */
  "on:ready"?: (e: FluentCheckboxElementEvent) => void;

  /** Set the innerHTML of the element */
  innerHTML?: string;
  /** Set the textContent of the element */
  textContent?: string | number;
};

/** `FluentColorArea` component event */
export type FluentColorAreaElementEvent<E = Event> = TypedEvent<
  FluentColorArea,
  E
>;

export type FluentColorAreaProps = {
  /**  */
  disabled?: FluentColorArea["disabled"];
  /**  */
  hue?: FluentColorArea["hue"];
  /**  */
  shape?: FluentColorArea["shape"];
  /** The dir global attribute is an enumerated attribute that indicates the directionality of the element's text. */
  dir?: FluentColorArea["dir"];
  /**  */
  color?: FluentColorArea["color"];

  /** Fired on pointer release. Detail: `{ color, channel: 'area' }` */
  onchange?: (e: FluentColorAreaElementEvent) => void;
  /** Fired continuously while dragging. Detail: `{ color, channel: 'area' }` */
  oninput?: (e: FluentColorAreaElementEvent) => void;
  /** Emitted when the component is ready. */
  onready?: (e: FluentColorAreaElementEvent) => void;
};

export type FluentColorAreaSolidJsProps = {
  /**  */
  "prop:disabled"?: FluentColorArea["disabled"];
  /**  */
  "prop:hue"?: FluentColorArea["hue"];
  /**  */
  "prop:shape"?: FluentColorArea["shape"];
  /** The dir global attribute is an enumerated attribute that indicates the directionality of the element's text. */
  "prop:dir"?: FluentColorArea["dir"];
  /**  */
  "prop:color"?: FluentColorArea["color"];
  /** Fired on pointer release. Detail: `{ color, channel: 'area' }` */
  "on:change"?: (e: FluentColorAreaElementEvent) => void;
  /** Fired continuously while dragging. Detail: `{ color, channel: 'area' }` */
  "on:input"?: (e: FluentColorAreaElementEvent) => void;
  /** Emitted when the component is ready. */
  "on:ready"?: (e: FluentColorAreaElementEvent) => void;

  /** Set the innerHTML of the element */
  innerHTML?: string;
  /** Set the textContent of the element */
  textContent?: string | number;
};

/** `FluentColorPicker` component event */
export type FluentColorPickerElementEvent<E = Event> = TypedEvent<
  FluentColorPicker,
  E
>;

export type FluentColorPickerProps = {
  /**  */
  disabled?: FluentColorPicker["disabled"];
  /**  */
  shape?: FluentColorPicker["shape"];
  /** The dir global attribute is an enumerated attribute that indicates the directionality of the element's text. */
  dir?: FluentColorPicker["dir"];
  /**  */
  color?: FluentColorPicker["color"];
  /**  */
  defaultColor?: FluentColorPicker["defaultColor"];

  /** Fired on commit and reset. Detail: `{ color, channel? }` */
  "oncolor-change"?: (e: FluentColorPickerElementEvent) => void;
  /** Fired continuously during interaction. Detail: `{ color, channel? }` */
  "oncolor-input"?: (e: FluentColorPickerElementEvent) => void;
  /** Emitted when the component is ready. */
  onready?: (e: FluentColorPickerElementEvent) => void;
};

export type FluentColorPickerSolidJsProps = {
  /**  */
  "prop:disabled"?: FluentColorPicker["disabled"];
  /**  */
  "prop:shape"?: FluentColorPicker["shape"];
  /** The dir global attribute is an enumerated attribute that indicates the directionality of the element's text. */
  "prop:dir"?: FluentColorPicker["dir"];
  /**  */
  "prop:color"?: FluentColorPicker["color"];
  /**  */
  "prop:defaultColor"?: FluentColorPicker["defaultColor"];
  /** Fired on commit and reset. Detail: `{ color, channel? }` */
  "on:color-change"?: (e: FluentColorPickerElementEvent) => void;
  /** Fired continuously during interaction. Detail: `{ color, channel? }` */
  "on:color-input"?: (e: FluentColorPickerElementEvent) => void;
  /** Emitted when the component is ready. */
  "on:ready"?: (e: FluentColorPickerElementEvent) => void;

  /** Set the innerHTML of the element */
  innerHTML?: string;
  /** Set the textContent of the element */
  textContent?: string | number;
};

/** `FluentColorSlider` component event */
export type FluentColorSliderElementEvent<E = Event> = TypedEvent<
  FluentColorSlider,
  E
>;

export type FluentColorSliderProps = {
  /**  */
  channel?: FluentColorSlider["channel"];
  /**  */
  disabled?: FluentColorSlider["disabled"];
  /**  */
  shape?: FluentColorSlider["shape"];
  /** The dir global attribute is an enumerated attribute that indicates the directionality of the element's text. */
  dir?: FluentColorSlider["dir"];
  /**  */
  color?: FluentColorSlider["color"];

  /** Fired on commit. Detail: `{ color, channel }` */
  onchange?: (e: FluentColorSliderElementEvent) => void;
  /** Fired continuously while dragging. Detail: `{ color, channel }` */
  oninput?: (e: FluentColorSliderElementEvent) => void;
  /** Emitted when the component is ready. */
  onready?: (e: FluentColorSliderElementEvent) => void;
};

export type FluentColorSliderSolidJsProps = {
  /**  */
  "prop:channel"?: FluentColorSlider["channel"];
  /**  */
  "prop:disabled"?: FluentColorSlider["disabled"];
  /**  */
  "prop:shape"?: FluentColorSlider["shape"];
  /** The dir global attribute is an enumerated attribute that indicates the directionality of the element's text. */
  "prop:dir"?: FluentColorSlider["dir"];
  /**  */
  "prop:color"?: FluentColorSlider["color"];
  /** Fired on commit. Detail: `{ color, channel }` */
  "on:change"?: (e: FluentColorSliderElementEvent) => void;
  /** Fired continuously while dragging. Detail: `{ color, channel }` */
  "on:input"?: (e: FluentColorSliderElementEvent) => void;
  /** Emitted when the component is ready. */
  "on:ready"?: (e: FluentColorSliderElementEvent) => void;

  /** Set the innerHTML of the element */
  innerHTML?: string;
  /** Set the textContent of the element */
  textContent?: string | number;
};

/** `FluentComboboxOptionGroup` component event */
export type FluentComboboxOptionGroupElementEvent<E = Event> = TypedEvent<
  FluentComboboxOptionGroup,
  E
>;

export type FluentComboboxOptionGroupProps = {
  /** Whether the option group is disabled */
  disabled?: FluentComboboxOptionGroup["disabled"];
  /** The label for the option group */
  label?: FluentComboboxOptionGroup["label"];
  /** The dir global attribute is an enumerated attribute that indicates the directionality of the element's text. */
  dir?: FluentComboboxOptionGroup["dir"];

  /** Emitted when the component is ready. */
  onready?: (e: FluentComboboxOptionGroupElementEvent) => void;
};

export type FluentComboboxOptionGroupSolidJsProps = {
  /** Whether the option group is disabled */
  "prop:disabled"?: FluentComboboxOptionGroup["disabled"];
  /** The label for the option group */
  "prop:label"?: FluentComboboxOptionGroup["label"];
  /** The dir global attribute is an enumerated attribute that indicates the directionality of the element's text. */
  "prop:dir"?: FluentComboboxOptionGroup["dir"];
  /** Emitted when the component is ready. */
  "on:ready"?: (e: FluentComboboxOptionGroupElementEvent) => void;

  /** Set the innerHTML of the element */
  innerHTML?: string;
  /** Set the textContent of the element */
  textContent?: string | number;
};

/** `FluentComboboxOption` component event */
export type FluentComboboxOptionElementEvent<E = Event> = TypedEvent<
  FluentComboboxOption,
  E
>;

export type FluentComboboxOptionProps = {
  /** Whether the option is disabled */
  disabled?: FluentComboboxOption["disabled"];
  /** Whether the parent combobox is in multiselect mode (set by parent) */
  multiple?: FluentComboboxOption["multiple"];
  /** Optional text label when not using slot content */
  text?: FluentComboboxOption["text"];
  /** The value of the option (what gets selected) */
  value?: FluentComboboxOption["_internalValue"];
  /** The value of the option (what gets selected) */
  _internalValue?: FluentComboboxOption["_internalValue"];
  /** The dir global attribute is an enumerated attribute that indicates the directionality of the element's text. */
  dir?: FluentComboboxOption["dir"];

  /** Emitted when the component is ready. */
  onready?: (e: FluentComboboxOptionElementEvent) => void;
};

export type FluentComboboxOptionSolidJsProps = {
  /** Whether the option is disabled */
  "prop:disabled"?: FluentComboboxOption["disabled"];
  /** Whether the parent combobox is in multiselect mode (set by parent) */
  "prop:multiple"?: FluentComboboxOption["multiple"];
  /** Optional text label when not using slot content */
  "prop:text"?: FluentComboboxOption["text"];
  /** The value of the option (what gets selected) */
  "attr:value"?: FluentComboboxOption["_internalValue"];
  /** The value of the option (what gets selected) */
  "prop:_internalValue"?: FluentComboboxOption["_internalValue"];
  /** The dir global attribute is an enumerated attribute that indicates the directionality of the element's text. */
  "prop:dir"?: FluentComboboxOption["dir"];
  /** Emitted when the component is ready. */
  "on:ready"?: (e: FluentComboboxOptionElementEvent) => void;

  /** Set the innerHTML of the element */
  innerHTML?: string;
  /** Set the textContent of the element */
  textContent?: string | number;
};

/** `FluentCombobox` component event */
export type FluentComboboxElementEvent<E = Event> = TypedEvent<
  FluentCombobox,
  E
>;

export type FluentComboboxProps = {
  /** Whether the combobox shows a clear button */
  clearable?: FluentCombobox["clearable"];
  /** Allows users to enter their own value rather than selecting from available options */
  freeform?: FluentCombobox["freeform"];
  /** The combo box's label. If you need to display HTML, you can use the `label` slot instead. */
  label?: FluentCombobox["label"];
  /** The number of options visible in the list at one time */
  "list-size"?: FluentCombobox["listSize"];
  /** The number of options visible in the list at one time */
  listSize?: FluentCombobox["listSize"];
  /** Indicates that multiple options can be selected in the list */
  multiple?: FluentCombobox["multiple"];
  /** Whether the dropdown is open */
  open?: FluentCombobox["open"];
  /** Array of selected option values (only used in multiple mode) */
  selectedOptions?: FluentCombobox["selectedOptions"];
  /**  */
  autocomplete?: FluentCombobox["autocomplete"];
  /**  */
  type?: FluentCombobox["type"];

  /** Dispatched when the clear button is activated */
  onclear?: (e: FluentComboboxElementEvent) => void;
  /** Dispatched when the user types to filter the options */
  onfilter?: (e: FluentComboboxElementEvent) => void;
};

export type FluentComboboxSolidJsProps = {
  /** Whether the combobox shows a clear button */
  "prop:clearable"?: FluentCombobox["clearable"];
  /** Allows users to enter their own value rather than selecting from available options */
  "prop:freeform"?: FluentCombobox["freeform"];
  /** The combo box's label. If you need to display HTML, you can use the `label` slot instead. */
  "prop:label"?: FluentCombobox["label"];
  /** The number of options visible in the list at one time */
  "attr:list-size"?: FluentCombobox["listSize"];
  /** The number of options visible in the list at one time */
  "prop:listSize"?: FluentCombobox["listSize"];
  /** Indicates that multiple options can be selected in the list */
  "prop:multiple"?: FluentCombobox["multiple"];
  /** Whether the dropdown is open */
  "prop:open"?: FluentCombobox["open"];
  /** Array of selected option values (only used in multiple mode) */
  "prop:selectedOptions"?: FluentCombobox["selectedOptions"];
  /**  */
  "prop:autocomplete"?: FluentCombobox["autocomplete"];
  /**  */
  "prop:type"?: FluentCombobox["type"];
  /** Dispatched when the clear button is activated */
  "on:clear"?: (e: FluentComboboxElementEvent) => void;
  /** Dispatched when the user types to filter the options */
  "on:filter"?: (e: FluentComboboxElementEvent) => void;

  /** Set the innerHTML of the element */
  innerHTML?: string;
  /** Set the textContent of the element */
  textContent?: string | number;
};

/** `FluentDataGrid` component event */
export type FluentDataGridElementEvent<E = Event> = TypedEvent<
  FluentDataGrid,
  E
>;
/** `after-row-collapse` event type */
export type FluentDataGridAfterRowCollapseElementEvent =
  FluentDataGridElementEvent<Row>;
/** `after-row-expand` event type */
export type FluentDataGridAfterRowExpandElementEvent =
  FluentDataGridElementEvent<Row>;
/** `bulk-select` event type */
export type FluentDataGridBulkSelectElementEvent =
  FluentDataGridElementEvent<string>;
/** `expand-all-change` event type */
export type FluentDataGridExpandAllChangeElementEvent =
  FluentDataGridElementEvent<boolean>;
/** `row-collapse` event type */
export type FluentDataGridRowCollapseElementEvent =
  FluentDataGridElementEvent<Row>;
/** `row-expand` event type */
export type FluentDataGridRowExpandElementEvent =
  FluentDataGridElementEvent<Row>;
/** `row-invoke` event type */
export type FluentDataGridRowInvokeElementEvent =
  FluentDataGridElementEvent<Row>;
/** `row-select-change` event type */
export type FluentDataGridRowSelectChangeElementEvent =
  FluentDataGridElementEvent<Row>;
/** `select-all-change` event type */
export type FluentDataGridSelectAllChangeElementEvent =
  FluentDataGridElementEvent<boolean>;
/** `sort` event type */
export type FluentDataGridSortElementEvent = FluentDataGridElementEvent<SortBy>;

export type FluentDataGridProps = {
  /** Label for the "collapse all rows" button. */
  "collapse-all-rows-label"?: FluentDataGrid["collapseAllRowsLabel"];
  /** Label for the "collapse all rows" button. */
  collapseAllRowsLabel?: FluentDataGrid["collapseAllRowsLabel"];
  /** Label for the "collapse row" button. */
  "collapse-row-label"?: FluentDataGrid["collapseRowLabel"];
  /** Label for the "collapse row" button. */
  collapseRowLabel?: FluentDataGrid["collapseRowLabel"];
  /** Label for the "expand all rows" button. */
  "expand-all-rows-label"?: FluentDataGrid["expandAllRowsLabel"];
  /** Label for the "expand all rows" button. */
  expandAllRowsLabel?: FluentDataGrid["expandAllRowsLabel"];
  /** Enables expanding/collapsing a row when clicking it. */
  "expand-on-click"?: FluentDataGrid["expandOnClick"];
  /** Enables expanding/collapsing a row when clicking it. */
  expandOnClick?: FluentDataGrid["expandOnClick"];
  /** Label for the "expand row" button. */
  "expand-row-label"?: FluentDataGrid["expandRowLabel"];
  /** Label for the "expand row" button. */
  expandRowLabel?: FluentDataGrid["expandRowLabel"];
  /** Fixes the first column to the left of the screen when table is scrolled. */
  "fixed-column"?: FluentDataGrid["fixedColumn"];
  /** Fixes the first column to the left of the screen when table is scrolled. */
  fixedColumn?: FluentDataGrid["fixedColumn"];
  /** Fixes the table headings to the top of the screen when table is scrolled. */
  "fixed-heading"?: FluentDataGrid["fixedHeading"];
  /** Fixes the table headings to the top of the screen when table is scrolled. */
  fixedHeading?: FluentDataGrid["fixedHeading"];
  /** Enable this option to prevent the select options dropdown from being clipped when the component is placed inside a container with `overflow: auto|hidden|scroll`. */
  "fixed-placement"?: FluentDataGrid["fixedPlacement"];
  /** Enable this option to prevent the select options dropdown from being clipped when the component is placed inside a container with `overflow: auto|hidden|scroll`. */
  fixedPlacement?: FluentDataGrid["fixedPlacement"];
  /** Hide the "select all" checkbox. */
  "hide-select-all"?: FluentDataGrid["hideSelectAll"];
  /** Hide the "select all" checkbox. */
  hideSelectAll?: FluentDataGrid["hideSelectAll"];
  /** Used to provide screen readers with a label for the data grid. */
  label?: FluentDataGrid["label"];
  /** Enables lazy loading behavior. */
  lazy?: FluentDataGrid["lazy"];
  /** Puts table in a loading state. */
  loading?: FluentDataGrid["loading"];
  /** Label for the "more options" dropdown. */
  "more-options-label"?: FluentDataGrid["moreOptionsLabel"];
  /** Label for the "more options" dropdown. */
  moreOptionsLabel?: FluentDataGrid["moreOptionsLabel"];
  /** String displayed when no results are found. */
  "no-results-label"?: FluentDataGrid["noResultsLabel"];
  /** String displayed when no results are found. */
  noResultsLabel?: FluentDataGrid["noResultsLabel"];
  /** Turns off internal scrollbars. Use this if you want to handle overflow scrolling outside of the table. Make sure to handle both vertical and horizontal scrolling. */
  "no-scroll"?: FluentDataGrid["noScroll"];
  /** Turns off internal scrollbars. Use this if you want to handle overflow scrolling outside of the table. Make sure to handle both vertical and horizontal scrolling. */
  noScroll?: FluentDataGrid["noScroll"];
  /** Shows checkbox or radio control on each row and a "select all" checkbox in header if 'multiple' is selected. */
  select?: FluentDataGrid["select"];
  /** Toggles the "select all" checkbox when `select` is set to "multiple". */
  "select-all"?: FluentDataGrid["selectAll"];
  /** Toggles the "select all" checkbox when `select` is set to "multiple". */
  selectAll?: FluentDataGrid["selectAll"];
  /** Set the "select all" checkbox to indeterminate state. */
  "select-all-indeterminate"?: FluentDataGrid["selectAllIndeterminate"];
  /** Set the "select all" checkbox to indeterminate state. */
  selectAllIndeterminate?: FluentDataGrid["selectAllIndeterminate"];
  /** Label for the bulk select checkbox. */
  "select-all-label"?: FluentDataGrid["selectAllLabel"];
  /** Label for the bulk select checkbox. */
  selectAllLabel?: FluentDataGrid["selectAllLabel"];
  /** Enables toggling selection when clicking the row. */
  "select-on-click"?: FluentDataGrid["selectOnClick"];
  /** Enables toggling selection when clicking the row. */
  selectOnClick?: FluentDataGrid["selectOnClick"];
  /** Label for the row selection checkbox. */
  "select-row-label"?: FluentDataGrid["selectRowLabel"];
  /** Label for the row selection checkbox. */
  selectRowLabel?: FluentDataGrid["selectRowLabel"];
  /** Field that data is sorted by. */
  "sort-by"?: FluentDataGrid["sortBy"];
  /** Field that data is sorted by. */
  sortBy?: FluentDataGrid["sortBy"];
  /** Indicates if field is sorted descending. */
  "sort-descending"?: FluentDataGrid["sortDescending"];
  /** Indicates if field is sorted descending. */
  sortDescending?: FluentDataGrid["sortDescending"];
  /** The dir global attribute is an enumerated attribute that indicates the directionality of the element's text. */
  dir?: FluentDataGrid["dir"];
  /** Used to generate custom selections in a multiselect table */
  bulkSelectOptions?: FluentDataGrid["bulkSelectOptions"];
  /** The table columns and their configuration. */
  columns?: FluentDataGrid["columns"];
  /** When lazy loading is on, set this function to return a promise that resolves to an array of child rows for the
provided parent row. */
  loadChildren?: FluentDataGrid["loadChildren"];
  /** The table rows and their configuration. */
  rows?: FluentDataGrid["rows"];

  /** Emitted after a row collapses. */
  "onafter-row-collapse"?: (
    e: FluentDataGridAfterRowCollapseElementEvent,
  ) => void;
  /** Emitted after a row expands and children are loaded. */
  "onafter-row-expand"?: (e: FluentDataGridAfterRowExpandElementEvent) => void;
  /** Emitted when a bulk-select option is clicked. */
  "onbulk-select"?: (e: FluentDataGridBulkSelectElementEvent) => void;
  /** Emitted when a expand all toggle is clicked. */
  "onexpand-all-change"?: (
    e: FluentDataGridExpandAllChangeElementEvent,
  ) => void;
  /** Emitted when the component has completed its initial render. */
  onready?: (e: FluentDataGridElementEvent) => void;
  /** Emitted when a row collapses. */
  "onrow-collapse"?: (e: FluentDataGridRowCollapseElementEvent) => void;
  /** Emitted when a row expands. */
  "onrow-expand"?: (e: FluentDataGridRowExpandElementEvent) => void;
  /** Emitted when a row is clicked or enter key is pressed on it. */
  "onrow-invoke"?: (e: FluentDataGridRowInvokeElementEvent) => void;
  /** Emitted when selectable row is toggled. */
  "onrow-select-change"?: (
    e: FluentDataGridRowSelectChangeElementEvent,
  ) => void;
  /** Emitted when "select all" checkbox is toggled. */
  "onselect-all-change"?: (
    e: FluentDataGridSelectAllChangeElementEvent,
  ) => void;
  /** Emitted when a sortable column header is clicked. */
  onsort?: (e: FluentDataGridSortElementEvent) => void;
};

export type FluentDataGridSolidJsProps = {
  /** Label for the "collapse all rows" button. */
  "attr:collapse-all-rows-label"?: FluentDataGrid["collapseAllRowsLabel"];
  /** Label for the "collapse all rows" button. */
  "prop:collapseAllRowsLabel"?: FluentDataGrid["collapseAllRowsLabel"];
  /** Label for the "collapse row" button. */
  "attr:collapse-row-label"?: FluentDataGrid["collapseRowLabel"];
  /** Label for the "collapse row" button. */
  "prop:collapseRowLabel"?: FluentDataGrid["collapseRowLabel"];
  /** Label for the "expand all rows" button. */
  "attr:expand-all-rows-label"?: FluentDataGrid["expandAllRowsLabel"];
  /** Label for the "expand all rows" button. */
  "prop:expandAllRowsLabel"?: FluentDataGrid["expandAllRowsLabel"];
  /** Enables expanding/collapsing a row when clicking it. */
  "bool:expand-on-click"?: FluentDataGrid["expandOnClick"];
  /** Enables expanding/collapsing a row when clicking it. */
  "prop:expandOnClick"?: FluentDataGrid["expandOnClick"];
  /** Label for the "expand row" button. */
  "attr:expand-row-label"?: FluentDataGrid["expandRowLabel"];
  /** Label for the "expand row" button. */
  "prop:expandRowLabel"?: FluentDataGrid["expandRowLabel"];
  /** Fixes the first column to the left of the screen when table is scrolled. */
  "bool:fixed-column"?: FluentDataGrid["fixedColumn"];
  /** Fixes the first column to the left of the screen when table is scrolled. */
  "prop:fixedColumn"?: FluentDataGrid["fixedColumn"];
  /** Fixes the table headings to the top of the screen when table is scrolled. */
  "bool:fixed-heading"?: FluentDataGrid["fixedHeading"];
  /** Fixes the table headings to the top of the screen when table is scrolled. */
  "prop:fixedHeading"?: FluentDataGrid["fixedHeading"];
  /** Enable this option to prevent the select options dropdown from being clipped when the component is placed inside a container with `overflow: auto|hidden|scroll`. */
  "bool:fixed-placement"?: FluentDataGrid["fixedPlacement"];
  /** Enable this option to prevent the select options dropdown from being clipped when the component is placed inside a container with `overflow: auto|hidden|scroll`. */
  "prop:fixedPlacement"?: FluentDataGrid["fixedPlacement"];
  /** Hide the "select all" checkbox. */
  "bool:hide-select-all"?: FluentDataGrid["hideSelectAll"];
  /** Hide the "select all" checkbox. */
  "prop:hideSelectAll"?: FluentDataGrid["hideSelectAll"];
  /** Used to provide screen readers with a label for the data grid. */
  "prop:label"?: FluentDataGrid["label"];
  /** Enables lazy loading behavior. */
  "prop:lazy"?: FluentDataGrid["lazy"];
  /** Puts table in a loading state. */
  "prop:loading"?: FluentDataGrid["loading"];
  /** Label for the "more options" dropdown. */
  "attr:more-options-label"?: FluentDataGrid["moreOptionsLabel"];
  /** Label for the "more options" dropdown. */
  "prop:moreOptionsLabel"?: FluentDataGrid["moreOptionsLabel"];
  /** String displayed when no results are found. */
  "attr:no-results-label"?: FluentDataGrid["noResultsLabel"];
  /** String displayed when no results are found. */
  "prop:noResultsLabel"?: FluentDataGrid["noResultsLabel"];
  /** Turns off internal scrollbars. Use this if you want to handle overflow scrolling outside of the table. Make sure to handle both vertical and horizontal scrolling. */
  "bool:no-scroll"?: FluentDataGrid["noScroll"];
  /** Turns off internal scrollbars. Use this if you want to handle overflow scrolling outside of the table. Make sure to handle both vertical and horizontal scrolling. */
  "prop:noScroll"?: FluentDataGrid["noScroll"];
  /** Shows checkbox or radio control on each row and a "select all" checkbox in header if 'multiple' is selected. */
  "prop:select"?: FluentDataGrid["select"];
  /** Toggles the "select all" checkbox when `select` is set to "multiple". */
  "bool:select-all"?: FluentDataGrid["selectAll"];
  /** Toggles the "select all" checkbox when `select` is set to "multiple". */
  "prop:selectAll"?: FluentDataGrid["selectAll"];
  /** Set the "select all" checkbox to indeterminate state. */
  "bool:select-all-indeterminate"?: FluentDataGrid["selectAllIndeterminate"];
  /** Set the "select all" checkbox to indeterminate state. */
  "prop:selectAllIndeterminate"?: FluentDataGrid["selectAllIndeterminate"];
  /** Label for the bulk select checkbox. */
  "attr:select-all-label"?: FluentDataGrid["selectAllLabel"];
  /** Label for the bulk select checkbox. */
  "prop:selectAllLabel"?: FluentDataGrid["selectAllLabel"];
  /** Enables toggling selection when clicking the row. */
  "bool:select-on-click"?: FluentDataGrid["selectOnClick"];
  /** Enables toggling selection when clicking the row. */
  "prop:selectOnClick"?: FluentDataGrid["selectOnClick"];
  /** Label for the row selection checkbox. */
  "attr:select-row-label"?: FluentDataGrid["selectRowLabel"];
  /** Label for the row selection checkbox. */
  "prop:selectRowLabel"?: FluentDataGrid["selectRowLabel"];
  /** Field that data is sorted by. */
  "attr:sort-by"?: FluentDataGrid["sortBy"];
  /** Field that data is sorted by. */
  "prop:sortBy"?: FluentDataGrid["sortBy"];
  /** Indicates if field is sorted descending. */
  "bool:sort-descending"?: FluentDataGrid["sortDescending"];
  /** Indicates if field is sorted descending. */
  "prop:sortDescending"?: FluentDataGrid["sortDescending"];
  /** The dir global attribute is an enumerated attribute that indicates the directionality of the element's text. */
  "prop:dir"?: FluentDataGrid["dir"];
  /** Used to generate custom selections in a multiselect table */
  "prop:bulkSelectOptions"?: FluentDataGrid["bulkSelectOptions"];
  /** The table columns and their configuration. */
  "prop:columns"?: FluentDataGrid["columns"];
  /** When lazy loading is on, set this function to return a promise that resolves to an array of child rows for the
provided parent row. */
  "prop:loadChildren"?: FluentDataGrid["loadChildren"];
  /** The table rows and their configuration. */
  "prop:rows"?: FluentDataGrid["rows"];
  /** Emitted after a row collapses. */
  "on:after-row-collapse"?: (
    e: FluentDataGridAfterRowCollapseElementEvent,
  ) => void;
  /** Emitted after a row expands and children are loaded. */
  "on:after-row-expand"?: (e: FluentDataGridAfterRowExpandElementEvent) => void;
  /** Emitted when a bulk-select option is clicked. */
  "on:bulk-select"?: (e: FluentDataGridBulkSelectElementEvent) => void;
  /** Emitted when a expand all toggle is clicked. */
  "on:expand-all-change"?: (
    e: FluentDataGridExpandAllChangeElementEvent,
  ) => void;
  /** Emitted when the component has completed its initial render. */
  "on:ready"?: (e: FluentDataGridElementEvent) => void;
  /** Emitted when a row collapses. */
  "on:row-collapse"?: (e: FluentDataGridRowCollapseElementEvent) => void;
  /** Emitted when a row expands. */
  "on:row-expand"?: (e: FluentDataGridRowExpandElementEvent) => void;
  /** Emitted when a row is clicked or enter key is pressed on it. */
  "on:row-invoke"?: (e: FluentDataGridRowInvokeElementEvent) => void;
  /** Emitted when selectable row is toggled. */
  "on:row-select-change"?: (
    e: FluentDataGridRowSelectChangeElementEvent,
  ) => void;
  /** Emitted when "select all" checkbox is toggled. */
  "on:select-all-change"?: (
    e: FluentDataGridSelectAllChangeElementEvent,
  ) => void;
  /** Emitted when a sortable column header is clicked. */
  "on:sort"?: (e: FluentDataGridSortElementEvent) => void;

  /** Set the innerHTML of the element */
  innerHTML?: string;
  /** Set the textContent of the element */
  textContent?: string | number;
};

/** `FluentDialog` component event */
export type FluentDialogElementEvent<E = Event> = TypedEvent<FluentDialog, E>;
/** `dialog-request-close` event type */
export type FluentDialogDialogRequestCloseElementEvent =
  FluentDialogElementEvent<DialogRequestCloseEvent>;

export type FluentDialogProps = {
  /** The size of the dialog when the `position` is not center. */
  size?: FluentDialog["size"];
  /** Keeps keyboard focus within the dialog while it is open. */
  "trap-focus"?: FluentDialog["trapFocus"];
  /** Keeps keyboard focus within the dialog while it is open. */
  trapFocus?: FluentDialog["trapFocus"];
  /** Indicates whether the dialog can only be closed programmatically or by clicking the close button. */
  alert?: FluentDialog["alert"];
  /** The label for the close button. */
  "close-button-label"?: FluentDialog["closeButtonLabel"];
  /** The label for the close button. */
  closeButtonLabel?: FluentDialog["closeButtonLabel"];
  /** The dir global attribute is an enumerated attribute that indicates the directionality of the element's text. */
  dir?: FluentDialog["dir"];
  /** The optional header of the dialog. */
  heading?: FluentDialog["heading"];
  /** Hides the close button when it is not focused. */
  "hide-close-button"?: FluentDialog["hideCloseButton"];
  /** Hides the close button when it is not focused. */
  hideCloseButton?: FluentDialog["hideCloseButton"];
  /** Removes the header. This will also remove the default close button. If using prevent default on dialog-request-close please provide a way for the user to close the dialog. */
  "no-header"?: FluentDialog["noHeader"];
  /** Removes the header. This will also remove the default close button. If using prevent default on dialog-request-close please provide a way for the user to close the dialog. */
  noHeader?: FluentDialog["noHeader"];
  /** Indicates whether or not the component is open. Can be used in lieu of show/hide methods. */
  open?: FluentDialog["open"];
  /** Position of the dialog. */
  position?: FluentDialog["position"];

  /** Emitted after the dialog closes and all transitions are complete. */
  "ondialog-after-hide"?: (e: FluentDialogElementEvent) => void;
  /** Emitted after the dialog opens and all transitions are complete. */
  "ondialog-after-show"?: (e: FluentDialogElementEvent) => void;
  /** Emitted when the dialog closes. */
  "ondialog-hide"?: (e: FluentDialogElementEvent) => void;
  /** Emitted when the user attempts to close the dialog. If the event is canceled, the dialog will not close. */
  "ondialog-request-close"?: (
    e: FluentDialogDialogRequestCloseElementEvent,
  ) => void;
  /** Emitted when the dialog opens. */
  "ondialog-show"?: (e: FluentDialogElementEvent) => void;
  /** Emitted when the component is ready. */
  onready?: (e: FluentDialogElementEvent) => void;
};

export type FluentDialogSolidJsProps = {
  /** The size of the dialog when the `position` is not center. */
  "prop:size"?: FluentDialog["size"];
  /** Keeps keyboard focus within the dialog while it is open. */
  "bool:trap-focus"?: FluentDialog["trapFocus"];
  /** Keeps keyboard focus within the dialog while it is open. */
  "prop:trapFocus"?: FluentDialog["trapFocus"];
  /** Indicates whether the dialog can only be closed programmatically or by clicking the close button. */
  "prop:alert"?: FluentDialog["alert"];
  /** The label for the close button. */
  "attr:close-button-label"?: FluentDialog["closeButtonLabel"];
  /** The label for the close button. */
  "prop:closeButtonLabel"?: FluentDialog["closeButtonLabel"];
  /** The dir global attribute is an enumerated attribute that indicates the directionality of the element's text. */
  "prop:dir"?: FluentDialog["dir"];
  /** The optional header of the dialog. */
  "prop:heading"?: FluentDialog["heading"];
  /** Hides the close button when it is not focused. */
  "bool:hide-close-button"?: FluentDialog["hideCloseButton"];
  /** Hides the close button when it is not focused. */
  "prop:hideCloseButton"?: FluentDialog["hideCloseButton"];
  /** Removes the header. This will also remove the default close button. If using prevent default on dialog-request-close please provide a way for the user to close the dialog. */
  "bool:no-header"?: FluentDialog["noHeader"];
  /** Removes the header. This will also remove the default close button. If using prevent default on dialog-request-close please provide a way for the user to close the dialog. */
  "prop:noHeader"?: FluentDialog["noHeader"];
  /** Indicates whether or not the component is open. Can be used in lieu of show/hide methods. */
  "prop:open"?: FluentDialog["open"];
  /** Position of the dialog. */
  "prop:position"?: FluentDialog["position"];
  /** Emitted after the dialog closes and all transitions are complete. */
  "on:dialog-after-hide"?: (e: FluentDialogElementEvent) => void;
  /** Emitted after the dialog opens and all transitions are complete. */
  "on:dialog-after-show"?: (e: FluentDialogElementEvent) => void;
  /** Emitted when the dialog closes. */
  "on:dialog-hide"?: (e: FluentDialogElementEvent) => void;
  /** Emitted when the user attempts to close the dialog. If the event is canceled, the dialog will not close. */
  "on:dialog-request-close"?: (
    e: FluentDialogDialogRequestCloseElementEvent,
  ) => void;
  /** Emitted when the dialog opens. */
  "on:dialog-show"?: (e: FluentDialogElementEvent) => void;
  /** Emitted when the component is ready. */
  "on:ready"?: (e: FluentDialogElementEvent) => void;

  /** Set the innerHTML of the element */
  innerHTML?: string;
  /** Set the textContent of the element */
  textContent?: string | number;
};

/** `FluentDisclosure` component event */
export type FluentDisclosureElementEvent<E = Event> = TypedEvent<
  FluentDisclosure,
  E
>;

export type FluentDisclosureProps = {
  /** Controls the expand direction of the component. */
  "content-below"?: FluentDisclosure["contentBelow"];
  /** Controls the expand direction of the component. */
  contentBelow?: FluentDisclosure["contentBelow"];
  /** The dir global attribute is an enumerated attribute that indicates the directionality of the element's text. */
  dir?: FluentDisclosure["dir"];
  /** Indicates whether or not the component is open. Can be used in lieu of show/hide methods. */
  open?: FluentDisclosure["open"];

  /** Emitted after the disclosure has hidden and all animations are complete. */
  "ondisclosure-after-hide"?: (e: FluentDisclosureElementEvent) => void;
  /** Emitted after the disclosure has shown and all animations are complete. */
  "ondisclosure-after-show"?: (e: FluentDisclosureElementEvent) => void;
  /** Emitted when the disclosure begins to hide. */
  "ondisclosure-hide"?: (e: FluentDisclosureElementEvent) => void;
  /** Emitted when the disclosure begins to show. */
  "ondisclosure-show"?: (e: FluentDisclosureElementEvent) => void;
  /** Emitted when the component is ready. */
  onready?: (e: FluentDisclosureElementEvent) => void;
};

export type FluentDisclosureSolidJsProps = {
  /** Controls the expand direction of the component. */
  "bool:content-below"?: FluentDisclosure["contentBelow"];
  /** Controls the expand direction of the component. */
  "prop:contentBelow"?: FluentDisclosure["contentBelow"];
  /** The dir global attribute is an enumerated attribute that indicates the directionality of the element's text. */
  "prop:dir"?: FluentDisclosure["dir"];
  /** Indicates whether or not the component is open. Can be used in lieu of show/hide methods. */
  "prop:open"?: FluentDisclosure["open"];
  /** Emitted after the disclosure has hidden and all animations are complete. */
  "on:disclosure-after-hide"?: (e: FluentDisclosureElementEvent) => void;
  /** Emitted after the disclosure has shown and all animations are complete. */
  "on:disclosure-after-show"?: (e: FluentDisclosureElementEvent) => void;
  /** Emitted when the disclosure begins to hide. */
  "on:disclosure-hide"?: (e: FluentDisclosureElementEvent) => void;
  /** Emitted when the disclosure begins to show. */
  "on:disclosure-show"?: (e: FluentDisclosureElementEvent) => void;
  /** Emitted when the component is ready. */
  "on:ready"?: (e: FluentDisclosureElementEvent) => void;

  /** Set the innerHTML of the element */
  innerHTML?: string;
  /** Set the textContent of the element */
  textContent?: string | number;
};

/** `FluentDivider` component event */
export type FluentDividerElementEvent<E = Event> = TypedEvent<FluentDivider, E>;

export type FluentDividerProps = {
  /** A divider can have one of the preset appearances. When not specified, the divider has its default appearance. */
  appearance?: FluentDivider["appearance"];
  /** Determines the alignment of the content within the divider. */
  "align-content"?: FluentDivider["alignContent"];
  /** Determines the alignment of the content within the divider. */
  alignContent?: FluentDivider["alignContent"];
  /** The dir global attribute is an enumerated attribute that indicates the directionality of the element's text. */
  dir?: FluentDivider["dir"];
  /** Adds padding to the beginning and end of the divider. */
  inset?: FluentDivider["inset"];
  /** The divider's orientation. */
  orientation?: FluentDivider["orientation"];
  /** Renders the divider as a presentational element instead of a content separator when set to true. */
  presentation?: FluentDivider["presentation"];

  /** Emitted when the component is ready. */
  onready?: (e: FluentDividerElementEvent) => void;
};

export type FluentDividerSolidJsProps = {
  /** A divider can have one of the preset appearances. When not specified, the divider has its default appearance. */
  "prop:appearance"?: FluentDivider["appearance"];
  /** Determines the alignment of the content within the divider. */
  "attr:align-content"?: FluentDivider["alignContent"];
  /** Determines the alignment of the content within the divider. */
  "prop:alignContent"?: FluentDivider["alignContent"];
  /** The dir global attribute is an enumerated attribute that indicates the directionality of the element's text. */
  "prop:dir"?: FluentDivider["dir"];
  /** Adds padding to the beginning and end of the divider. */
  "prop:inset"?: FluentDivider["inset"];
  /** The divider's orientation. */
  "prop:orientation"?: FluentDivider["orientation"];
  /** Renders the divider as a presentational element instead of a content separator when set to true. */
  "prop:presentation"?: FluentDivider["presentation"];
  /** Emitted when the component is ready. */
  "on:ready"?: (e: FluentDividerElementEvent) => void;

  /** Set the innerHTML of the element */
  innerHTML?: string;
  /** Set the textContent of the element */
  textContent?: string | number;
};

/** `FluentDrawer` component event */
export type FluentDrawerElementEvent<E = Event> = TypedEvent<FluentDrawer, E>;
/** `drawer-request-close` event type */
export type FluentDrawerDrawerRequestCloseElementEvent =
  FluentDrawerElementEvent<DialogRequestCloseEvent>;

export type FluentDrawerProps = {
  /** The label for the push pane close button. */
  "close-button-label"?: FluentDrawer["closeButtonLabel"];
  /** The label for the push pane close button. */
  closeButtonLabel?: FluentDrawer["closeButtonLabel"];
  /** The heading to display at the top of the pane opposite the close button. */
  heading?: FluentDrawer["heading"];
  /** Hides the close button when it is not focused. */
  "hide-close-button"?: FluentDrawer["hideCloseButton"];
  /** Hides the close button when it is not focused. */
  hideCloseButton?: FluentDrawer["hideCloseButton"];
  /** Indicates whether or not the component is inline. */
  inline?: FluentDrawer["inline"];
  /** Removes the header. This will also remove the default close button. If using prevent default on drawer-request-close please provide a way for the user to close the drawer. */
  "no-header"?: FluentDrawer["noHeader"];
  /** Removes the header. This will also remove the default close button. If using prevent default on drawer-request-close please provide a way for the user to close the drawer. */
  noHeader?: FluentDrawer["noHeader"];
  /** Position of the dialog. */
  position?: FluentDrawer["position"];
  /** Controls the size of the drawer. */
  size?: FluentDrawer["size"];
  /** The dir global attribute is an enumerated attribute that indicates the directionality of the element's text. */
  dir?: FluentDrawer["dir"];
  /** Indicates whether or not the component is open. Can be used in lieu of show/hide methods. */
  open?: FluentDrawer["open"];

  /** Emitted after the drawer closes and all transitions are complete. */
  "ondrawer-after-hide"?: (e: FluentDrawerElementEvent) => void;
  /** Emitted after the drawer opens and all transitions are complete. */
  "ondrawer-after-show"?: (e: FluentDrawerElementEvent) => void;
  /** Emitted when the drawer closes. */
  "ondrawer-hide"?: (e: FluentDrawerElementEvent) => void;
  /** Emitted when the user attempts to close the dialog. If the event is canceled, the dialog will not close. */
  "ondrawer-request-close"?: (
    e: FluentDrawerDrawerRequestCloseElementEvent,
  ) => void;
  /** Emitted when the drawer opens. */
  "ondrawer-show"?: (e: FluentDrawerElementEvent) => void;
  /** Emitted when the component is ready. */
  onready?: (e: FluentDrawerElementEvent) => void;
};

export type FluentDrawerSolidJsProps = {
  /** The label for the push pane close button. */
  "attr:close-button-label"?: FluentDrawer["closeButtonLabel"];
  /** The label for the push pane close button. */
  "prop:closeButtonLabel"?: FluentDrawer["closeButtonLabel"];
  /** The heading to display at the top of the pane opposite the close button. */
  "prop:heading"?: FluentDrawer["heading"];
  /** Hides the close button when it is not focused. */
  "bool:hide-close-button"?: FluentDrawer["hideCloseButton"];
  /** Hides the close button when it is not focused. */
  "prop:hideCloseButton"?: FluentDrawer["hideCloseButton"];
  /** Indicates whether or not the component is inline. */
  "prop:inline"?: FluentDrawer["inline"];
  /** Removes the header. This will also remove the default close button. If using prevent default on drawer-request-close please provide a way for the user to close the drawer. */
  "bool:no-header"?: FluentDrawer["noHeader"];
  /** Removes the header. This will also remove the default close button. If using prevent default on drawer-request-close please provide a way for the user to close the drawer. */
  "prop:noHeader"?: FluentDrawer["noHeader"];
  /** Position of the dialog. */
  "prop:position"?: FluentDrawer["position"];
  /** Controls the size of the drawer. */
  "prop:size"?: FluentDrawer["size"];
  /** The dir global attribute is an enumerated attribute that indicates the directionality of the element's text. */
  "prop:dir"?: FluentDrawer["dir"];
  /** Indicates whether or not the component is open. Can be used in lieu of show/hide methods. */
  "prop:open"?: FluentDrawer["open"];
  /** Emitted after the drawer closes and all transitions are complete. */
  "on:drawer-after-hide"?: (e: FluentDrawerElementEvent) => void;
  /** Emitted after the drawer opens and all transitions are complete. */
  "on:drawer-after-show"?: (e: FluentDrawerElementEvent) => void;
  /** Emitted when the drawer closes. */
  "on:drawer-hide"?: (e: FluentDrawerElementEvent) => void;
  /** Emitted when the user attempts to close the dialog. If the event is canceled, the dialog will not close. */
  "on:drawer-request-close"?: (
    e: FluentDrawerDrawerRequestCloseElementEvent,
  ) => void;
  /** Emitted when the drawer opens. */
  "on:drawer-show"?: (e: FluentDrawerElementEvent) => void;
  /** Emitted when the component is ready. */
  "on:ready"?: (e: FluentDrawerElementEvent) => void;

  /** Set the innerHTML of the element */
  innerHTML?: string;
  /** Set the textContent of the element */
  textContent?: string | number;
};

/** `FluentFeedbackButtons` component event */
export type FluentFeedbackButtonsElementEvent<E = Event> = TypedEvent<
  FluentFeedbackButtons,
  E
>;

export type FluentFeedbackButtonsProps = {
  /** Which buttons to include. */
  buttons?: FluentFeedbackButtons["buttons"];
  /** Disables the feedback-buttons. */
  disabled?: FluentFeedbackButtons["disabled"];
  /** Label for the "dislike" button for assistive devices. Defaults to text for "Dislike". */
  "dislike-label"?: FluentFeedbackButtons["dislikeLabel"];
  /** Label for the "dislike" button for assistive devices. Defaults to text for "Dislike". */
  dislikeLabel?: FluentFeedbackButtons["dislikeLabel"];
  /** Label for the feedback buttons group for assistive devices. */
  label?: FluentFeedbackButtons["label"];
  /** Label for the "like" button for assistive devices. Defaults to text for "Like". */
  "like-label"?: FluentFeedbackButtons["likeLabel"];
  /** Label for the "like" button for assistive devices. Defaults to text for "Like". */
  likeLabel?: FluentFeedbackButtons["likeLabel"];
  /** Current feedback-buttons value. */
  value?: FluentFeedbackButtons["value"];
  /** The dir global attribute is an enumerated attribute that indicates the directionality of the element's text. */
  dir?: FluentFeedbackButtons["dir"];

  /** Event emitted when `value` is changed. */
  "onfeedback-buttons-change"?: (e: FluentFeedbackButtonsElementEvent) => void;
  /** Emitted when the component is ready. */
  onready?: (e: FluentFeedbackButtonsElementEvent) => void;
};

export type FluentFeedbackButtonsSolidJsProps = {
  /** Which buttons to include. */
  "prop:buttons"?: FluentFeedbackButtons["buttons"];
  /** Disables the feedback-buttons. */
  "prop:disabled"?: FluentFeedbackButtons["disabled"];
  /** Label for the "dislike" button for assistive devices. Defaults to text for "Dislike". */
  "attr:dislike-label"?: FluentFeedbackButtons["dislikeLabel"];
  /** Label for the "dislike" button for assistive devices. Defaults to text for "Dislike". */
  "prop:dislikeLabel"?: FluentFeedbackButtons["dislikeLabel"];
  /** Label for the feedback buttons group for assistive devices. */
  "prop:label"?: FluentFeedbackButtons["label"];
  /** Label for the "like" button for assistive devices. Defaults to text for "Like". */
  "attr:like-label"?: FluentFeedbackButtons["likeLabel"];
  /** Label for the "like" button for assistive devices. Defaults to text for "Like". */
  "prop:likeLabel"?: FluentFeedbackButtons["likeLabel"];
  /** Current feedback-buttons value. */
  "prop:value"?: FluentFeedbackButtons["value"];
  /** The dir global attribute is an enumerated attribute that indicates the directionality of the element's text. */
  "prop:dir"?: FluentFeedbackButtons["dir"];
  /** Event emitted when `value` is changed. */
  "on:feedback-buttons-change"?: (e: FluentFeedbackButtonsElementEvent) => void;
  /** Emitted when the component is ready. */
  "on:ready"?: (e: FluentFeedbackButtonsElementEvent) => void;

  /** Set the innerHTML of the element */
  innerHTML?: string;
  /** Set the textContent of the element */
  textContent?: string | number;
};

/** `FluentIcon` component event */
export type FluentIconElementEvent<E = Event> = TypedEvent<FluentIcon, E>;
/** `icon-error` event type */
export type FluentIconIconErrorElementEvent =
  FluentIconElementEvent<IconErrorEvent>;

export type FluentIconProps = {
  /** Determines if selected icon is displayed - requires slotted `selected` slot or `selectedUrl` to be set */
  selected?: FluentIcon["selected"];
  /** The name of the selected icon to draw */
  "selected-name"?: FluentIcon["selectedName"];
  /** The name of the selected icon to draw */
  selectedName?: FluentIcon["selectedName"];
  /** A string that points to a selected icon URL */
  "selected-url"?: FluentIcon["selectedUrl"];
  /** A string that points to a selected icon URL */
  selectedUrl?: FluentIcon["selectedUrl"];
  /** The dir global attribute is an enumerated attribute that indicates the directionality of the element's text. */
  dir?: FluentIcon["dir"];
  /** Label of the icon for assertive technologies. This is required for accessibility. */
  label?: FluentIcon["label"];
  /** The name of the icon to draw. */
  name?: FluentIcon["name"];
  /** A string that points to an external SVG. */
  url?: FluentIcon["url"];

  /** Emitted when the icon fails to load. */
  "onicon-error"?: (e: FluentIconIconErrorElementEvent) => void;
  /** Emitted when the icon has loaded. */
  "onicon-load"?: (e: FluentIconElementEvent) => void;
  /** Emitted when the component is ready. */
  onready?: (e: FluentIconElementEvent) => void;
};

export type FluentIconSolidJsProps = {
  /** Determines if selected icon is displayed - requires slotted `selected` slot or `selectedUrl` to be set */
  "prop:selected"?: FluentIcon["selected"];
  /** The name of the selected icon to draw */
  "attr:selected-name"?: FluentIcon["selectedName"];
  /** The name of the selected icon to draw */
  "prop:selectedName"?: FluentIcon["selectedName"];
  /** A string that points to a selected icon URL */
  "attr:selected-url"?: FluentIcon["selectedUrl"];
  /** A string that points to a selected icon URL */
  "prop:selectedUrl"?: FluentIcon["selectedUrl"];
  /** The dir global attribute is an enumerated attribute that indicates the directionality of the element's text. */
  "prop:dir"?: FluentIcon["dir"];
  /** Label of the icon for assertive technologies. This is required for accessibility. */
  "prop:label"?: FluentIcon["label"];
  /** The name of the icon to draw. */
  "prop:name"?: FluentIcon["name"];
  /** A string that points to an external SVG. */
  "prop:url"?: FluentIcon["url"];
  /** Emitted when the icon fails to load. */
  "on:icon-error"?: (e: FluentIconIconErrorElementEvent) => void;
  /** Emitted when the icon has loaded. */
  "on:icon-load"?: (e: FluentIconElementEvent) => void;
  /** Emitted when the component is ready. */
  "on:ready"?: (e: FluentIconElementEvent) => void;

  /** Set the innerHTML of the element */
  innerHTML?: string;
  /** Set the textContent of the element */
  textContent?: string | number;
};

/** `FluentInput` component event */
export type FluentInputElementEvent<E = Event> = TypedEvent<FluentInput, E>;

export type FluentInputProps = {
  /** Controls the appearance of the input. */
  appearance?: FluentInput["appearance"];
  /** Controls the size of the input. */
  size?: FluentInput["size"];
  /** Controls whether and how text input is automatically capitalized as it is entered/edited by the user. */
  autocapitalize?: FluentInput["autocapitalize"];
  /** Permission the user agent has to provide automated assistance in filling out form field values and the type of
information expected in the field. */
  autocomplete?: FluentInput["autocomplete"];
  /** Focus on the input on page load. */
  autofocus?: FluentInput["autofocus"];
  /** The dir global attribute is an enumerated attribute that indicates the directionality of the element's text. */
  dir?: FluentInput["dir"];
  /** Disables the input. */
  disabled?: FluentInput["disabled"];
  /** Used to customize the label or icon of the Enter key on virtual keyboards. */
  enterkeyhint?: FluentInput["enterkeyhint"];
  /** The input's error message. */
  "error-message"?: FluentInput["errorMessage"];
  /** The input's error message. */
  errorMessage?: FluentInput["errorMessage"];
  /** The input's help text. Alternatively, you can use the help-text slot. */
  "help-text"?: FluentInput["helpText"];
  /** The input's help text. Alternatively, you can use the help-text slot. */
  helpText?: FluentInput["helpText"];
  /** Hides the input label and help text. */
  "hide-label"?: FluentInput["hideLabel"];
  /** Hides the input label and help text. */
  hideLabel?: FluentInput["hideLabel"];
  /** Hints at the type of data that might be entered by the user while editing the element or its contents. */
  inputmode?: FluentInput["inputmode"];
  /** This will be true when the control is in an invalid state. Validity is determined by the `required` prop. */
  invalid?: FluentInput["invalid"];
  /** The input's label. If you need to display HTML, you can use the `label` slot instead. */
  label?: FluentInput["label"];
  /** The position of the label */
  "label-position"?: FluentInput["labelPosition"];
  /** The position of the label */
  labelPosition?: FluentInput["labelPosition"];
  /** The input's max attribute. */
  max?: FluentInput["max"];
  /** The input's maxlength attribute. */
  maxlength?: FluentInput["maxlength"];
  /** The input's min attribute. */
  min?: FluentInput["min"];
  /** The input's minlength attribute. */
  minlength?: FluentInput["minlength"];
  /** The input's name attribute. */
  name?: FluentInput["name"];
  /** A pattern to validate input against. */
  pattern?: FluentInput["pattern"];
  /** The input's placeholder text. */
  placeholder?: FluentInput["placeholder"];
  /** Makes the input readonly. */
  readonly?: FluentInput["readonly"];
  /** Makes the input a required field. */
  required?: FluentInput["required"];
  /** Enables spell checking on the input. */
  spellcheck?: FluentInput["spellcheck"];
  /** The input's step attribute. */
  step?: FluentInput["step"];
  /**  */
  type?: FluentInput["type"];
  /** The input's value attribute. */
  value?: FluentInput["value"];
  /** Gets or sets the current value as a `Date` object. Only valid when `type` is `date`. */
  valueAsDate?: FluentInput["valueAsDate"];
  /** Gets or sets the current value as a number. */
  valueAsNumber?: FluentInput["valueAsNumber"];

  /** Emitted when an alteration to the control's value is committed by the user. */
  onchange?: (e: FluentInputElementEvent) => void;
  /** Emitted when the value is being changed by the user. */
  oninput?: (e: FluentInputElementEvent) => void;
  /** Emitted when the component is ready. */
  onready?: (e: FluentInputElementEvent) => void;
};

export type FluentInputSolidJsProps = {
  /** Controls the appearance of the input. */
  "prop:appearance"?: FluentInput["appearance"];
  /** Controls the size of the input. */
  "prop:size"?: FluentInput["size"];
  /** Controls whether and how text input is automatically capitalized as it is entered/edited by the user. */
  "prop:autocapitalize"?: FluentInput["autocapitalize"];
  /** Permission the user agent has to provide automated assistance in filling out form field values and the type of
information expected in the field. */
  "prop:autocomplete"?: FluentInput["autocomplete"];
  /** Focus on the input on page load. */
  "prop:autofocus"?: FluentInput["autofocus"];
  /** The dir global attribute is an enumerated attribute that indicates the directionality of the element's text. */
  "prop:dir"?: FluentInput["dir"];
  /** Disables the input. */
  "prop:disabled"?: FluentInput["disabled"];
  /** Used to customize the label or icon of the Enter key on virtual keyboards. */
  "prop:enterkeyhint"?: FluentInput["enterkeyhint"];
  /** The input's error message. */
  "attr:error-message"?: FluentInput["errorMessage"];
  /** The input's error message. */
  "prop:errorMessage"?: FluentInput["errorMessage"];
  /** The input's help text. Alternatively, you can use the help-text slot. */
  "attr:help-text"?: FluentInput["helpText"];
  /** The input's help text. Alternatively, you can use the help-text slot. */
  "prop:helpText"?: FluentInput["helpText"];
  /** Hides the input label and help text. */
  "bool:hide-label"?: FluentInput["hideLabel"];
  /** Hides the input label and help text. */
  "prop:hideLabel"?: FluentInput["hideLabel"];
  /** Hints at the type of data that might be entered by the user while editing the element or its contents. */
  "prop:inputmode"?: FluentInput["inputmode"];
  /** This will be true when the control is in an invalid state. Validity is determined by the `required` prop. */
  "prop:invalid"?: FluentInput["invalid"];
  /** The input's label. If you need to display HTML, you can use the `label` slot instead. */
  "prop:label"?: FluentInput["label"];
  /** The position of the label */
  "attr:label-position"?: FluentInput["labelPosition"];
  /** The position of the label */
  "prop:labelPosition"?: FluentInput["labelPosition"];
  /** The input's max attribute. */
  "prop:max"?: FluentInput["max"];
  /** The input's maxlength attribute. */
  "prop:maxlength"?: FluentInput["maxlength"];
  /** The input's min attribute. */
  "prop:min"?: FluentInput["min"];
  /** The input's minlength attribute. */
  "prop:minlength"?: FluentInput["minlength"];
  /** The input's name attribute. */
  "prop:name"?: FluentInput["name"];
  /** A pattern to validate input against. */
  "prop:pattern"?: FluentInput["pattern"];
  /** The input's placeholder text. */
  "prop:placeholder"?: FluentInput["placeholder"];
  /** Makes the input readonly. */
  "prop:readonly"?: FluentInput["readonly"];
  /** Makes the input a required field. */
  "prop:required"?: FluentInput["required"];
  /** Enables spell checking on the input. */
  "prop:spellcheck"?: FluentInput["spellcheck"];
  /** The input's step attribute. */
  "prop:step"?: FluentInput["step"];
  /**  */
  "prop:type"?: FluentInput["type"];
  /** The input's value attribute. */
  "prop:value"?: FluentInput["value"];
  /** Gets or sets the current value as a `Date` object. Only valid when `type` is `date`. */
  "prop:valueAsDate"?: FluentInput["valueAsDate"];
  /** Gets or sets the current value as a number. */
  "prop:valueAsNumber"?: FluentInput["valueAsNumber"];
  /** Emitted when an alteration to the control's value is committed by the user. */
  "on:change"?: (e: FluentInputElementEvent) => void;
  /** Emitted when the value is being changed by the user. */
  "on:input"?: (e: FluentInputElementEvent) => void;
  /** Emitted when the component is ready. */
  "on:ready"?: (e: FluentInputElementEvent) => void;

  /** Set the innerHTML of the element */
  innerHTML?: string;
  /** Set the textContent of the element */
  textContent?: string | number;
};

/** `FluentMenuGroup` component event */
export type FluentMenuGroupElementEvent<E = Event> = TypedEvent<
  FluentMenuGroup,
  E
>;

export type FluentMenuGroupProps = {
  /** The dir global attribute is an enumerated attribute that indicates the directionality of the element's text. */
  dir?: FluentMenuGroup["dir"];
  /** The heading text for the menu group. */
  heading?: FluentMenuGroup["heading"];
  /** Determines if the elements inside the group are selectable as "single" (only one selected at a time) or "multiple" (checkbox behavior). */
  select?: FluentMenuGroup["select"];

  /** Emitted when a menu item is selected within the group. */
  "onmenu-group-select"?: (e: FluentMenuGroupElementEvent) => void;
  /** Emitted when the component is ready. */
  onready?: (e: FluentMenuGroupElementEvent) => void;
};

export type FluentMenuGroupSolidJsProps = {
  /** The dir global attribute is an enumerated attribute that indicates the directionality of the element's text. */
  "prop:dir"?: FluentMenuGroup["dir"];
  /** The heading text for the menu group. */
  "prop:heading"?: FluentMenuGroup["heading"];
  /** Determines if the elements inside the group are selectable as "single" (only one selected at a time) or "multiple" (checkbox behavior). */
  "prop:select"?: FluentMenuGroup["select"];
  /** Emitted when a menu item is selected within the group. */
  "on:menu-group-select"?: (e: FluentMenuGroupElementEvent) => void;
  /** Emitted when the component is ready. */
  "on:ready"?: (e: FluentMenuGroupElementEvent) => void;

  /** Set the innerHTML of the element */
  innerHTML?: string;
  /** Set the textContent of the element */
  textContent?: string | number;
};

/** `FluentMenuItem` component event */
export type FluentMenuItemElementEvent<E = Event> = TypedEvent<
  FluentMenuItem,
  E
>;

export type FluentMenuItemProps = {
  /** Indicates whether the menu item is checked. */
  checked?: FluentMenuItem["checked"];
  /** Sets `aria-current` on the internal link. */
  current?: FluentMenuItem["current"];
  /** The dir global attribute is an enumerated attribute that indicates the directionality of the element's text. */
  dir?: FluentMenuItem["dir"];
  /** Disables the emitted click event. */
  disabled?: FluentMenuItem["disabled"];
  /** Expands the menu item to reveal a submenu. */
  expanded?: FluentMenuItem["expanded"];
  /** When set, the underlying menu item will be rendered as an `<a>` with this `href` instead of a `<span>`. */
  href?: FluentMenuItem["href"];
  /** The role of the menu item. */
  role?: FluentMenuItem["role"];
  /** Controls the placement of the submenu popup. */
  "sub-menu-placement"?: FluentMenuItem["subMenuPlacement"];
  /** Controls the placement of the submenu popup. */
  subMenuPlacement?: FluentMenuItem["subMenuPlacement"];
  /** Tells the browser where to open the link. Only used when `href` is set. */
  target?: FluentMenuItem["target"];
  /** Indicates whether the menu item contains a submenu. */
  hasSubmenu?: FluentMenuItem["hasSubmenu"];

  /** Emitted when the item's expanded state changes. */
  "onexpanded-change"?: (e: FluentMenuItemElementEvent) => void;
  /** Emitted when the menu item is change. */
  "onmenu-item-change"?: (e: FluentMenuItemElementEvent) => void;
  /** Emitted when the component is ready. */
  onready?: (e: FluentMenuItemElementEvent) => void;
};

export type FluentMenuItemSolidJsProps = {
  /** Indicates whether the menu item is checked. */
  "prop:checked"?: FluentMenuItem["checked"];
  /** Sets `aria-current` on the internal link. */
  "prop:current"?: FluentMenuItem["current"];
  /** The dir global attribute is an enumerated attribute that indicates the directionality of the element's text. */
  "prop:dir"?: FluentMenuItem["dir"];
  /** Disables the emitted click event. */
  "prop:disabled"?: FluentMenuItem["disabled"];
  /** Expands the menu item to reveal a submenu. */
  "prop:expanded"?: FluentMenuItem["expanded"];
  /** When set, the underlying menu item will be rendered as an `<a>` with this `href` instead of a `<span>`. */
  "prop:href"?: FluentMenuItem["href"];
  /** The role of the menu item. */
  "prop:role"?: FluentMenuItem["role"];
  /** Controls the placement of the submenu popup. */
  "attr:sub-menu-placement"?: FluentMenuItem["subMenuPlacement"];
  /** Controls the placement of the submenu popup. */
  "prop:subMenuPlacement"?: FluentMenuItem["subMenuPlacement"];
  /** Tells the browser where to open the link. Only used when `href` is set. */
  "prop:target"?: FluentMenuItem["target"];
  /** Indicates whether the menu item contains a submenu. */
  "prop:hasSubmenu"?: FluentMenuItem["hasSubmenu"];
  /** Emitted when the item's expanded state changes. */
  "on:expanded-change"?: (e: FluentMenuItemElementEvent) => void;
  /** Emitted when the menu item is change. */
  "on:menu-item-change"?: (e: FluentMenuItemElementEvent) => void;
  /** Emitted when the component is ready. */
  "on:ready"?: (e: FluentMenuItemElementEvent) => void;

  /** Set the innerHTML of the element */
  innerHTML?: string;
  /** Set the textContent of the element */
  textContent?: string | number;
};

/** `FluentMenu` component event */
export type FluentMenuElementEvent<E = Event> = TypedEvent<FluentMenu, E>;
/** `menu-request-close` event type */
export type FluentMenuMenuRequestCloseElementEvent =
  FluentMenuElementEvent<MenuRequestCloseEvent>;

export type FluentMenuProps = {
  /** The dir global attribute is an enumerated attribute that indicates the directionality of the element's text. */
  dir?: FluentMenu["dir"];
  /** Prevents the menu from being clipped when the component is placed inside a container with `overflow` of 'auto', 'hidden' , or 'scroll'. */
  "fixed-placement"?: FluentMenu["fixedPlacement"];
  /** Prevents the menu from being clipped when the component is placed inside a container with `overflow` of 'auto', 'hidden' , or 'scroll'. */
  fixedPlacement?: FluentMenu["fixedPlacement"];
  /** Indicates whether or not the component is open. Can be used in lieu of show/hide methods. */
  open?: FluentMenu["open"];
  /** The placement of the menu. */
  placement?: FluentMenu["placement"];
  /**  */
  popup?: FluentMenu["popup"];

  /** Emitted after the menu content closes and transitions are complete. */
  "onmenu-after-hide"?: (e: FluentMenuElementEvent) => void;
  /** Emitted after the menu content is shown and transitions are complete. */
  "onmenu-after-show"?: (e: FluentMenuElementEvent) => void;
  /** Emitted when the menu content closes. */
  "onmenu-hide"?: (e: FluentMenuElementEvent) => void;
  /** Emitted when the user attempts to close the menu. */
  "onmenu-request-close"?: (e: FluentMenuMenuRequestCloseElementEvent) => void;
  /** Emitted when the menu content is shown. */
  "onmenu-show"?: (e: FluentMenuElementEvent) => void;
  /** Emitted when the component has completed its initial render. */
  onready?: (e: FluentMenuElementEvent) => void;
};

export type FluentMenuSolidJsProps = {
  /** The dir global attribute is an enumerated attribute that indicates the directionality of the element's text. */
  "prop:dir"?: FluentMenu["dir"];
  /** Prevents the menu from being clipped when the component is placed inside a container with `overflow` of 'auto', 'hidden' , or 'scroll'. */
  "bool:fixed-placement"?: FluentMenu["fixedPlacement"];
  /** Prevents the menu from being clipped when the component is placed inside a container with `overflow` of 'auto', 'hidden' , or 'scroll'. */
  "prop:fixedPlacement"?: FluentMenu["fixedPlacement"];
  /** Indicates whether or not the component is open. Can be used in lieu of show/hide methods. */
  "prop:open"?: FluentMenu["open"];
  /** The placement of the menu. */
  "prop:placement"?: FluentMenu["placement"];
  /**  */
  "prop:popup"?: FluentMenu["popup"];
  /** Emitted after the menu content closes and transitions are complete. */
  "on:menu-after-hide"?: (e: FluentMenuElementEvent) => void;
  /** Emitted after the menu content is shown and transitions are complete. */
  "on:menu-after-show"?: (e: FluentMenuElementEvent) => void;
  /** Emitted when the menu content closes. */
  "on:menu-hide"?: (e: FluentMenuElementEvent) => void;
  /** Emitted when the user attempts to close the menu. */
  "on:menu-request-close"?: (e: FluentMenuMenuRequestCloseElementEvent) => void;
  /** Emitted when the menu content is shown. */
  "on:menu-show"?: (e: FluentMenuElementEvent) => void;
  /** Emitted when the component has completed its initial render. */
  "on:ready"?: (e: FluentMenuElementEvent) => void;

  /** Set the innerHTML of the element */
  innerHTML?: string;
  /** Set the textContent of the element */
  textContent?: string | number;
};

/** `FluentMessageBar` component event */
export type FluentMessageBarElementEvent<E = Event> = TypedEvent<
  FluentMessageBar,
  E
>;

export type FluentMessageBarProps = {
  /** The intent of the message bar. */
  intent?: FluentMessageBar["intent"];
  /** The layout type of the message bar. */
  layout?: FluentMessageBar["layout"];
  /** The shape of the message bar. */
  shape?: FluentMessageBar["shape"];
  /** The label for the close button. */
  closeLabel?: FluentMessageBar["closeLabel"];
  /** The dir global attribute is an enumerated attribute that indicates the directionality of the element's text. */
  dir?: FluentMessageBar["dir"];
  /** Shows the close button. */
  dismissible?: FluentMessageBar["dismissible"];
  /** The heading of the alert. */
  heading?: FluentMessageBar["heading"];
  /** Indicates whether or not the component is open. Can be used in lieu of show/hide methods. */
  open?: FluentMessageBar["open"];
  /** If set, it will add the `aria-live` attribute with the value on the element where `role="alert"` is set. */
  politeness?: FluentMessageBar["politeness"];

  /** Emitted after the alert is closed and the transitions are complete. */
  "onmessage-bar-after-hide"?: (e: FluentMessageBarElementEvent) => void;
  /** Emitted after the alert is opened and the transitions are complete. */
  "onmessage-bar-after-show"?: (e: FluentMessageBarElementEvent) => void;
  /** Emitted when the alert is closed. */
  "onmessage-bar-hide"?: (e: FluentMessageBarElementEvent) => void;
  /** Emitted when the alert is opened. */
  "onmessage-bar-show"?: (e: FluentMessageBarElementEvent) => void;
  /** Emitted after the alert is closed and the transitions are complete. */
  "onalert-after-hide"?: (e: FluentMessageBarElementEvent) => void;
  /** Emitted after the alert is opened and the transitions are complete. */
  "onalert-after-show"?: (e: FluentMessageBarElementEvent) => void;
  /** Emitted when the alert is closed. */
  "onalert-hide"?: (e: FluentMessageBarElementEvent) => void;
  /** Emitted when the alert is opened. */
  "onalert-show"?: (e: FluentMessageBarElementEvent) => void;
  /** Emitted when the component is ready. */
  onready?: (e: FluentMessageBarElementEvent) => void;
};

export type FluentMessageBarSolidJsProps = {
  /** The intent of the message bar. */
  "prop:intent"?: FluentMessageBar["intent"];
  /** The layout type of the message bar. */
  "prop:layout"?: FluentMessageBar["layout"];
  /** The shape of the message bar. */
  "prop:shape"?: FluentMessageBar["shape"];
  /** The label for the close button. */
  "prop:closeLabel"?: FluentMessageBar["closeLabel"];
  /** The dir global attribute is an enumerated attribute that indicates the directionality of the element's text. */
  "prop:dir"?: FluentMessageBar["dir"];
  /** Shows the close button. */
  "prop:dismissible"?: FluentMessageBar["dismissible"];
  /** The heading of the alert. */
  "prop:heading"?: FluentMessageBar["heading"];
  /** Indicates whether or not the component is open. Can be used in lieu of show/hide methods. */
  "prop:open"?: FluentMessageBar["open"];
  /** If set, it will add the `aria-live` attribute with the value on the element where `role="alert"` is set. */
  "prop:politeness"?: FluentMessageBar["politeness"];
  /** Emitted after the alert is closed and the transitions are complete. */
  "on:message-bar-after-hide"?: (e: FluentMessageBarElementEvent) => void;
  /** Emitted after the alert is opened and the transitions are complete. */
  "on:message-bar-after-show"?: (e: FluentMessageBarElementEvent) => void;
  /** Emitted when the alert is closed. */
  "on:message-bar-hide"?: (e: FluentMessageBarElementEvent) => void;
  /** Emitted when the alert is opened. */
  "on:message-bar-show"?: (e: FluentMessageBarElementEvent) => void;
  /** Emitted after the alert is closed and the transitions are complete. */
  "on:alert-after-hide"?: (e: FluentMessageBarElementEvent) => void;
  /** Emitted after the alert is opened and the transitions are complete. */
  "on:alert-after-show"?: (e: FluentMessageBarElementEvent) => void;
  /** Emitted when the alert is closed. */
  "on:alert-hide"?: (e: FluentMessageBarElementEvent) => void;
  /** Emitted when the alert is opened. */
  "on:alert-show"?: (e: FluentMessageBarElementEvent) => void;
  /** Emitted when the component is ready. */
  "on:ready"?: (e: FluentMessageBarElementEvent) => void;

  /** Set the innerHTML of the element */
  innerHTML?: string;
  /** Set the textContent of the element */
  textContent?: string | number;
};

/** `FluentNavHeading` component event */
export type FluentNavHeadingElementEvent<E = Event> = TypedEvent<
  FluentNavHeading,
  E
>;

export type FluentNavHeadingProps = {
  /** The dir global attribute is an enumerated attribute that indicates the directionality of the element's text. */
  dir?: FluentNavHeading["dir"];

  /** Emitted when the component is ready. */
  onready?: (e: FluentNavHeadingElementEvent) => void;
};

export type FluentNavHeadingSolidJsProps = {
  /** The dir global attribute is an enumerated attribute that indicates the directionality of the element's text. */
  "prop:dir"?: FluentNavHeading["dir"];
  /** Emitted when the component is ready. */
  "on:ready"?: (e: FluentNavHeadingElementEvent) => void;

  /** Set the innerHTML of the element */
  innerHTML?: string;
  /** Set the textContent of the element */
  textContent?: string | number;
};

/** `FluentNavItem` component event */
export type FluentNavItemElementEvent<E = Event> = TypedEvent<FluentNavItem, E>;

export type FluentNavItemProps = {
  /** Represents whether the nav item is currently disabled. */
  disabled?: FluentNavItem["disabled"];
  /** Sets the expanded state of the nav item. */
  expanded?: FluentNavItem["expanded"];
  /** Represents the href of the nav item. */
  href?: FluentNavItem["href"];
  /** Represents the label of the nav item. */
  label?: FluentNavItem["label"];
  /** Sets the selected state of the nav item */
  selected?: FluentNavItem["selected"];
  /** Represents whether the nav item is split control. */
  split?: FluentNavItem["split"];
  /** Represents the target of the nav item. */
  target?: FluentNavItem["target"];
  /** Label for the expand toggle button */
  "toggle-label"?: FluentNavItem["toggleLabel"];
  /** Label for the expand toggle button */
  toggleLabel?: FluentNavItem["toggleLabel"];
  /** The dir global attribute is an enumerated attribute that indicates the directionality of the element's text. */
  dir?: FluentNavItem["dir"];

  /** Dispatched when the nav item is expanded. */
  "onnav-item-expand"?: (e: FluentNavItemElementEvent) => void;
  /** Dispatched when the nav item is selected. */
  "onnav-item-select"?: (e: FluentNavItemElementEvent) => void;
  /** Emitted when the component is ready. */
  onready?: (e: FluentNavItemElementEvent) => void;
};

export type FluentNavItemSolidJsProps = {
  /** Represents whether the nav item is currently disabled. */
  "prop:disabled"?: FluentNavItem["disabled"];
  /** Sets the expanded state of the nav item. */
  "prop:expanded"?: FluentNavItem["expanded"];
  /** Represents the href of the nav item. */
  "prop:href"?: FluentNavItem["href"];
  /** Represents the label of the nav item. */
  "prop:label"?: FluentNavItem["label"];
  /** Sets the selected state of the nav item */
  "prop:selected"?: FluentNavItem["selected"];
  /** Represents whether the nav item is split control. */
  "prop:split"?: FluentNavItem["split"];
  /** Represents the target of the nav item. */
  "prop:target"?: FluentNavItem["target"];
  /** Label for the expand toggle button */
  "attr:toggle-label"?: FluentNavItem["toggleLabel"];
  /** Label for the expand toggle button */
  "prop:toggleLabel"?: FluentNavItem["toggleLabel"];
  /** The dir global attribute is an enumerated attribute that indicates the directionality of the element's text. */
  "prop:dir"?: FluentNavItem["dir"];
  /** Dispatched when the nav item is expanded. */
  "on:nav-item-expand"?: (e: FluentNavItemElementEvent) => void;
  /** Dispatched when the nav item is selected. */
  "on:nav-item-select"?: (e: FluentNavItemElementEvent) => void;
  /** Emitted when the component is ready. */
  "on:ready"?: (e: FluentNavItemElementEvent) => void;

  /** Set the innerHTML of the element */
  innerHTML?: string;
  /** Set the textContent of the element */
  textContent?: string | number;
};

/** `FluentOverflow` component event */
export type FluentOverflowElementEvent<E = Event> = TypedEvent<
  FluentOverflow,
  E
>;

export type FluentOverflowProps = {
  /** The dir global attribute is an enumerated attribute that indicates the directionality of the element's text. */
  dir?: FluentOverflow["dir"];
  /** Enable this option to prevent the overflow menu from being clipped when the component is placed inside a container with `overflow: auto|hidden|scroll`. */
  "fixed-placement"?: FluentOverflow["fixedPlacement"];
  /** Enable this option to prevent the overflow menu from being clipped when the component is placed inside a container with `overflow: auto|hidden|scroll`. */
  fixedPlacement?: FluentOverflow["fixedPlacement"];
  /** Label for the icon button in the overflow menu. */
  label?: FluentOverflow["label"];
  /** Location of overflow menu. Default is end. */
  "menu-position"?: FluentOverflow["menuPosition"];
  /** Location of overflow menu. Default is end. */
  menuPosition?: FluentOverflow["menuPosition"];
  /** Minimum number of values to always display, even if they overflow the container. */
  min?: FluentOverflow["min"];
  /** Side to start hiding/adding elements when collapsing/expanding. */
  "overflow-direction"?: FluentOverflow["overflowDirection"];
  /** Side to start hiding/adding elements when collapsing/expanding. */
  overflowDirection?: FluentOverflow["overflowDirection"];
  /** Whether or not there are overflowing elements. Readonly. */
  overflowing?: FluentOverflow["overflowing"];

  /** Emitted when an resize causes items to overflow or to no longer overflow. */
  onoverflow?: (e: FluentOverflowElementEvent) => void;
  /** Emitted when the component is ready. */
  onready?: (e: FluentOverflowElementEvent) => void;
};

export type FluentOverflowSolidJsProps = {
  /** The dir global attribute is an enumerated attribute that indicates the directionality of the element's text. */
  "prop:dir"?: FluentOverflow["dir"];
  /** Enable this option to prevent the overflow menu from being clipped when the component is placed inside a container with `overflow: auto|hidden|scroll`. */
  "bool:fixed-placement"?: FluentOverflow["fixedPlacement"];
  /** Enable this option to prevent the overflow menu from being clipped when the component is placed inside a container with `overflow: auto|hidden|scroll`. */
  "prop:fixedPlacement"?: FluentOverflow["fixedPlacement"];
  /** Label for the icon button in the overflow menu. */
  "prop:label"?: FluentOverflow["label"];
  /** Location of overflow menu. Default is end. */
  "attr:menu-position"?: FluentOverflow["menuPosition"];
  /** Location of overflow menu. Default is end. */
  "prop:menuPosition"?: FluentOverflow["menuPosition"];
  /** Minimum number of values to always display, even if they overflow the container. */
  "prop:min"?: FluentOverflow["min"];
  /** Side to start hiding/adding elements when collapsing/expanding. */
  "attr:overflow-direction"?: FluentOverflow["overflowDirection"];
  /** Side to start hiding/adding elements when collapsing/expanding. */
  "prop:overflowDirection"?: FluentOverflow["overflowDirection"];
  /** Whether or not there are overflowing elements. Readonly. */
  "prop:overflowing"?: FluentOverflow["overflowing"];
  /** Emitted when an resize causes items to overflow or to no longer overflow. */
  "on:overflow"?: (e: FluentOverflowElementEvent) => void;
  /** Emitted when the component is ready. */
  "on:ready"?: (e: FluentOverflowElementEvent) => void;

  /** Set the innerHTML of the element */
  innerHTML?: string;
  /** Set the textContent of the element */
  textContent?: string | number;
};

/** `FluentPersona` component event */
export type FluentPersonaElementEvent<E = Event> = TypedEvent<FluentPersona, E>;

export type FluentPersonaProps = {
  /** Specifies whether the persona is out of office. */
  "out-of-office"?: FluentPersona["outOfOffice"];
  /** Specifies whether the persona is out of office. */
  outOfOffice?: FluentPersona["outOfOffice"];
  /** Specifies the presence of the persona. */
  presence?: FluentPersona["presence"];
  /** Specifies whether the persona should only display the presence icon. */
  "presence-only"?: FluentPersona["presenceOnly"];
  /** Specifies whether the persona should only display the presence icon. */
  presenceOnly?: FluentPersona["presenceOnly"];
  /** Specifies the size of the persona. */
  size?: FluentPersona["size"];
  /** Specifies the text alignment of the persona. */
  "text-alignment"?: FluentPersona["textAlignment"];
  /** Specifies the text alignment of the persona. */
  textAlignment?: FluentPersona["textAlignment"];
  /** Specifies the text position of the persona. */
  "text-position"?: FluentPersona["textPosition"];
  /** Specifies the text position of the persona. */
  textPosition?: FluentPersona["textPosition"];
  /** The dir global attribute is an enumerated attribute that indicates the directionality of the element's text. */
  dir?: FluentPersona["dir"];

  /** Emitted when the component is ready. */
  onready?: (e: FluentPersonaElementEvent) => void;
};

export type FluentPersonaSolidJsProps = {
  /** Specifies whether the persona is out of office. */
  "bool:out-of-office"?: FluentPersona["outOfOffice"];
  /** Specifies whether the persona is out of office. */
  "prop:outOfOffice"?: FluentPersona["outOfOffice"];
  /** Specifies the presence of the persona. */
  "prop:presence"?: FluentPersona["presence"];
  /** Specifies whether the persona should only display the presence icon. */
  "bool:presence-only"?: FluentPersona["presenceOnly"];
  /** Specifies whether the persona should only display the presence icon. */
  "prop:presenceOnly"?: FluentPersona["presenceOnly"];
  /** Specifies the size of the persona. */
  "prop:size"?: FluentPersona["size"];
  /** Specifies the text alignment of the persona. */
  "attr:text-alignment"?: FluentPersona["textAlignment"];
  /** Specifies the text alignment of the persona. */
  "prop:textAlignment"?: FluentPersona["textAlignment"];
  /** Specifies the text position of the persona. */
  "attr:text-position"?: FluentPersona["textPosition"];
  /** Specifies the text position of the persona. */
  "prop:textPosition"?: FluentPersona["textPosition"];
  /** The dir global attribute is an enumerated attribute that indicates the directionality of the element's text. */
  "prop:dir"?: FluentPersona["dir"];
  /** Emitted when the component is ready. */
  "on:ready"?: (e: FluentPersonaElementEvent) => void;

  /** Set the innerHTML of the element */
  innerHTML?: string;
  /** Set the textContent of the element */
  textContent?: string | number;
};

/** `FluentPopOver` component event */
export type FluentPopOverElementEvent<E = Event> = TypedEvent<FluentPopOver, E>;
/** `popup-request-close` event type */
export type FluentPopOverPopupRequestCloseElementEvent =
  FluentPopOverElementEvent<
    CustomEvent<{ source: "document" | "trigger" | "escape" }>
  >;

export type FluentPopOverProps = {
  /** Appearance of the pop over. */
  appearance?: FluentPopOver["appearance"];
  /** The amount of space between the arrow and the edges of the dialog. */
  "arrow-offset"?: FluentPopOver["arrowOffset"];
  /** The amount of space between the arrow and the edges of the dialog. */
  arrowOffset?: FluentPopOver["arrowOffset"];
  /** Set the popup to use a fixed position strategy. The default strategy works well in most cases, but if overflow is clipped, using a fixed position strategy can often workaround it. */
  "fixed-placement"?: FluentPopOver["fixedPlacement"];
  /** Set the popup to use a fixed position strategy. The default strategy works well in most cases, but if overflow is clipped, using a fixed position strategy can often workaround it. */
  fixedPlacement?: FluentPopOver["fixedPlacement"];
  /** The heading text. Alternatively, you can use the `heading` slot. */
  heading?: FluentPopOver["heading"];
  /** Hides the arrow. */
  "hide-arrow"?: FluentPopOver["hideArrow"];
  /** Hides the arrow. */
  hideArrow?: FluentPopOver["hideArrow"];
  /** The minimum amount of space allowed between the edge of the dialog and the edge of the viewport. */
  "viewport-threshold"?: FluentPopOver["viewportThreshold"];
  /** The minimum amount of space allowed between the edge of the dialog and the edge of the viewport. */
  viewportThreshold?: FluentPopOver["viewportThreshold"];
  /** The element the popup will be anchored to. If the anchor lives outside of the popup, you can provide its `id` or a reference to it here. If the anchor lives inside the popup, use the `anchor` slot instead. */
  anchor?: FluentPopOver["anchor"];
  /** Attaches an arrow to the popup. The arrow's size and color can be customized using the `--popup-arrow-size` and `--popup-arrow-color` custom properties. For additional customizations, you can also target the arrow using `::part(arrow)` in your stylesheet. */
  arrow?: FluentPopOver["arrow"];
  /** The amount of padding between the arrow and the edges of the popup. If the popup has a border-radius, for example, this will prevent it from overflowing the corners. */
  "arrow-padding"?: FluentPopOver["arrowPadding"];
  /** The amount of padding between the arrow and the edges of the popup. If the popup has a border-radius, for example, this will prevent it from overflowing the corners. */
  arrowPadding?: FluentPopOver["arrowPadding"];
  /** The placement of the arrow. */
  "arrow-placement"?: FluentPopOver["arrowPlacement"];
  /** The placement of the arrow. */
  arrowPlacement?: FluentPopOver["arrowPlacement"];
  /** When set, this will cause the popup to automatically resize itself to prevent it from overflowing. */
  "auto-size"?: FluentPopOver["autoSize"];
  /** When set, this will cause the popup to automatically resize itself to prevent it from overflowing. */
  autoSize?: FluentPopOver["autoSize"];
  /** The amount of padding, in pixels, to exceed before the auto-size behavior will occur. */
  "auto-size-padding"?: FluentPopOver["autoSizePadding"];
  /** The amount of padding, in pixels, to exceed before the auto-size behavior will occur. */
  autoSizePadding?: FluentPopOver["autoSizePadding"];
  /** Sets the role of the overlay content. */
  "content-role"?: FluentPopOver["contentRole"];
  /** Sets the role of the overlay content. */
  contentRole?: FluentPopOver["contentRole"];
  /** The dir global attribute is an enumerated attribute that indicates the directionality of the element's text. */
  dir?: FluentPopOver["dir"];
  /** The distance in pixels from which to offset the panel away from its anchor. */
  distance?: FluentPopOver["distance"];
  /** When set, placement of the popup will flip to the opposite site to keep it in view. You can use `flipFallbackPlacements` to further configure how the fallback placement is determined. */
  flip?: FluentPopOver["flip"];
  /** If the preferred placement doesn't fit, popup will be tested in these fallback placements until one fits. Must be a string of any number of placements separated by a space, e.g. "top bottom left". If no placement fits, the flip fallback strategy will be used instead. */
  "flip-fallback-placements"?: FluentPopOver["flipFallbackPlacements"];
  /** If the preferred placement doesn't fit, popup will be tested in these fallback placements until one fits. Must be a string of any number of placements separated by a space, e.g. "top bottom left". If no placement fits, the flip fallback strategy will be used instead. */
  flipFallbackPlacements?: FluentPopOver["flipFallbackPlacements"];
  /** When neither the preferred placement nor the fallback placements fit, this value will be used to determine whether the popup should be positioned as it was initially preferred or using the best available fit based on available space. */
  "flip-fallback-strategy"?: FluentPopOver["flipFallbackStrategy"];
  /** When neither the preferred placement nor the fallback placements fit, this value will be used to determine whether the popup should be positioned as it was initially preferred or using the best available fit based on available space. */
  flipFallbackStrategy?: FluentPopOver["flipFallbackStrategy"];
  /** The amount of padding, in pixels, to exceed before the flip behavior will occur. */
  "flip-padding"?: FluentPopOver["flipPadding"];
  /** The amount of padding, in pixels, to exceed before the flip behavior will occur. */
  flipPadding?: FluentPopOver["flipPadding"];
  /** The flip boundary describes clipping element(s) that overflow will be checked relative to when flipping. By default, the boundary includes overflow ancestors that will cause the element to be clipped. If needed, you can change the boundary by passing a reference to one or more elements to this property. */
  flipBoundary?: FluentPopOver["flipBoundary"];
  /** Provides keyboard focus trapping within the overlay content. */
  "focus-trap"?: FluentPopOver["focusTrap"];
  /** Provides keyboard focus trapping within the overlay content. */
  focusTrap?: FluentPopOver["focusTrap"];
  /** The `aria-label` of the popup for assistive technologies. */
  label?: FluentPopOver["label"];
  /** Indicates whether or not the component is open. Can be used in lieu of show/hide methods. */
  open?: FluentPopOver["open"];
  /** The preferred placement of the popup. Note that the actual placement will vary as configured to keep the panel inside of the viewport. */
  placement?: FluentPopOver["placement"];
  /** Moves the popup along the axis to keep it in view when clipped. */
  shift?: FluentPopOver["shift"];
  /** The amount of padding, in pixels, to exceed before the shift behavior will occur. */
  "shift-padding"?: FluentPopOver["shiftPadding"];
  /** The amount of padding, in pixels, to exceed before the shift behavior will occur. */
  shiftPadding?: FluentPopOver["shiftPadding"];
  /** The shift boundary describes clipping element(s) that overflow will be checked relative to when shifting. By default, the boundary includes overflow ancestors that will cause the element to be clipped. If needed, you can change the boundary by passing a reference to one or more elements to this property. */
  shiftBoundary?: FluentPopOver["shiftBoundary"];
  /** The distance in pixels from which to offset the panel along its anchor. */
  skidding?: FluentPopOver["skidding"];
  /** Determines how the popup is positioned. The `absolute` strategy works well in most cases, but if overflow is clipped, using a `fixed` position strategy can often workaround it. */
  strategy?: FluentPopOver["strategy"];
  /** Syncs the popup's width or height to that of the anchor element. */
  sync?: FluentPopOver["sync"];
  /** The auto-size boundary describes clipping element(s) that overflow will be checked relative to when resizing. By default, the boundary includes overflow ancestors that will cause the element to be clipped. If needed, you can change the boundary by passing a reference to one or more elements to this property. */
  autoSizeBoundary?: FluentPopOver["autoSizeBoundary"];

  /** Emitted after the pop-over is closed and all transitions are complete. */
  "onpop-over-after-hide"?: (e: FluentPopOverElementEvent) => void;
  /** Emitted after the pop-over is visible and all transitions are complete. */
  "onpop-over-after-show"?: (e: FluentPopOverElementEvent) => void;
  /** Emitted when the pop-over closes. */
  "onpop-over-hide"?: (e: FluentPopOverElementEvent) => void;
  /** Emitted when the pop-over is shown. */
  "onpop-over-show"?: (e: FluentPopOverElementEvent) => void;
  /** @ignore */
  "onpopup-after-hide"?: (e: FluentPopOverElementEvent) => void;
  /** @ignore */
  "onpopup-after-show"?: (e: FluentPopOverElementEvent) => void;
  /** @ignore */
  "onpopup-hide"?: (e: FluentPopOverElementEvent) => void;
  /** Emitted before the pop-over is closed. This may occur by clicking the document outside of the pop-over, clicking the trigger button, pressing the escape key, or clicking the close button. */
  "onpopup-request-close"?: (
    e: FluentPopOverPopupRequestCloseElementEvent,
  ) => void;
  /** @ignore */
  "onpopup-show"?: (e: FluentPopOverElementEvent) => void;
  /** PopupRepositionEvent. Emitted when the popup is repositioned. This event can fire a lot, so avoid putting expensive operations in your listener or consider debouncing it. */
  "onpopup-reposition"?: (e: FluentPopOverElementEvent) => void;
  /** Emitted when the component is ready. */
  onready?: (e: FluentPopOverElementEvent) => void;
};

export type FluentPopOverSolidJsProps = {
  /** Appearance of the pop over. */
  "prop:appearance"?: FluentPopOver["appearance"];
  /** The amount of space between the arrow and the edges of the dialog. */
  "attr:arrow-offset"?: FluentPopOver["arrowOffset"];
  /** The amount of space between the arrow and the edges of the dialog. */
  "prop:arrowOffset"?: FluentPopOver["arrowOffset"];
  /** Set the popup to use a fixed position strategy. The default strategy works well in most cases, but if overflow is clipped, using a fixed position strategy can often workaround it. */
  "bool:fixed-placement"?: FluentPopOver["fixedPlacement"];
  /** Set the popup to use a fixed position strategy. The default strategy works well in most cases, but if overflow is clipped, using a fixed position strategy can often workaround it. */
  "prop:fixedPlacement"?: FluentPopOver["fixedPlacement"];
  /** The heading text. Alternatively, you can use the `heading` slot. */
  "prop:heading"?: FluentPopOver["heading"];
  /** Hides the arrow. */
  "bool:hide-arrow"?: FluentPopOver["hideArrow"];
  /** Hides the arrow. */
  "prop:hideArrow"?: FluentPopOver["hideArrow"];
  /** The minimum amount of space allowed between the edge of the dialog and the edge of the viewport. */
  "attr:viewport-threshold"?: FluentPopOver["viewportThreshold"];
  /** The minimum amount of space allowed between the edge of the dialog and the edge of the viewport. */
  "prop:viewportThreshold"?: FluentPopOver["viewportThreshold"];
  /** The element the popup will be anchored to. If the anchor lives outside of the popup, you can provide its `id` or a reference to it here. If the anchor lives inside the popup, use the `anchor` slot instead. */
  "prop:anchor"?: FluentPopOver["anchor"];
  /** Attaches an arrow to the popup. The arrow's size and color can be customized using the `--popup-arrow-size` and `--popup-arrow-color` custom properties. For additional customizations, you can also target the arrow using `::part(arrow)` in your stylesheet. */
  "prop:arrow"?: FluentPopOver["arrow"];
  /** The amount of padding between the arrow and the edges of the popup. If the popup has a border-radius, for example, this will prevent it from overflowing the corners. */
  "attr:arrow-padding"?: FluentPopOver["arrowPadding"];
  /** The amount of padding between the arrow and the edges of the popup. If the popup has a border-radius, for example, this will prevent it from overflowing the corners. */
  "prop:arrowPadding"?: FluentPopOver["arrowPadding"];
  /** The placement of the arrow. */
  "attr:arrow-placement"?: FluentPopOver["arrowPlacement"];
  /** The placement of the arrow. */
  "prop:arrowPlacement"?: FluentPopOver["arrowPlacement"];
  /** When set, this will cause the popup to automatically resize itself to prevent it from overflowing. */
  "attr:auto-size"?: FluentPopOver["autoSize"];
  /** When set, this will cause the popup to automatically resize itself to prevent it from overflowing. */
  "prop:autoSize"?: FluentPopOver["autoSize"];
  /** The amount of padding, in pixels, to exceed before the auto-size behavior will occur. */
  "attr:auto-size-padding"?: FluentPopOver["autoSizePadding"];
  /** The amount of padding, in pixels, to exceed before the auto-size behavior will occur. */
  "prop:autoSizePadding"?: FluentPopOver["autoSizePadding"];
  /** Sets the role of the overlay content. */
  "attr:content-role"?: FluentPopOver["contentRole"];
  /** Sets the role of the overlay content. */
  "prop:contentRole"?: FluentPopOver["contentRole"];
  /** The dir global attribute is an enumerated attribute that indicates the directionality of the element's text. */
  "prop:dir"?: FluentPopOver["dir"];
  /** The distance in pixels from which to offset the panel away from its anchor. */
  "prop:distance"?: FluentPopOver["distance"];
  /** When set, placement of the popup will flip to the opposite site to keep it in view. You can use `flipFallbackPlacements` to further configure how the fallback placement is determined. */
  "prop:flip"?: FluentPopOver["flip"];
  /** If the preferred placement doesn't fit, popup will be tested in these fallback placements until one fits. Must be a string of any number of placements separated by a space, e.g. "top bottom left". If no placement fits, the flip fallback strategy will be used instead. */
  "attr:flip-fallback-placements"?: FluentPopOver["flipFallbackPlacements"];
  /** If the preferred placement doesn't fit, popup will be tested in these fallback placements until one fits. Must be a string of any number of placements separated by a space, e.g. "top bottom left". If no placement fits, the flip fallback strategy will be used instead. */
  "prop:flipFallbackPlacements"?: FluentPopOver["flipFallbackPlacements"];
  /** When neither the preferred placement nor the fallback placements fit, this value will be used to determine whether the popup should be positioned as it was initially preferred or using the best available fit based on available space. */
  "attr:flip-fallback-strategy"?: FluentPopOver["flipFallbackStrategy"];
  /** When neither the preferred placement nor the fallback placements fit, this value will be used to determine whether the popup should be positioned as it was initially preferred or using the best available fit based on available space. */
  "prop:flipFallbackStrategy"?: FluentPopOver["flipFallbackStrategy"];
  /** The amount of padding, in pixels, to exceed before the flip behavior will occur. */
  "attr:flip-padding"?: FluentPopOver["flipPadding"];
  /** The amount of padding, in pixels, to exceed before the flip behavior will occur. */
  "prop:flipPadding"?: FluentPopOver["flipPadding"];
  /** The flip boundary describes clipping element(s) that overflow will be checked relative to when flipping. By default, the boundary includes overflow ancestors that will cause the element to be clipped. If needed, you can change the boundary by passing a reference to one or more elements to this property. */
  "prop:flipBoundary"?: FluentPopOver["flipBoundary"];
  /** Provides keyboard focus trapping within the overlay content. */
  "bool:focus-trap"?: FluentPopOver["focusTrap"];
  /** Provides keyboard focus trapping within the overlay content. */
  "prop:focusTrap"?: FluentPopOver["focusTrap"];
  /** The `aria-label` of the popup for assistive technologies. */
  "prop:label"?: FluentPopOver["label"];
  /** Indicates whether or not the component is open. Can be used in lieu of show/hide methods. */
  "prop:open"?: FluentPopOver["open"];
  /** The preferred placement of the popup. Note that the actual placement will vary as configured to keep the panel inside of the viewport. */
  "prop:placement"?: FluentPopOver["placement"];
  /** Moves the popup along the axis to keep it in view when clipped. */
  "prop:shift"?: FluentPopOver["shift"];
  /** The amount of padding, in pixels, to exceed before the shift behavior will occur. */
  "attr:shift-padding"?: FluentPopOver["shiftPadding"];
  /** The amount of padding, in pixels, to exceed before the shift behavior will occur. */
  "prop:shiftPadding"?: FluentPopOver["shiftPadding"];
  /** The shift boundary describes clipping element(s) that overflow will be checked relative to when shifting. By default, the boundary includes overflow ancestors that will cause the element to be clipped. If needed, you can change the boundary by passing a reference to one or more elements to this property. */
  "prop:shiftBoundary"?: FluentPopOver["shiftBoundary"];
  /** The distance in pixels from which to offset the panel along its anchor. */
  "prop:skidding"?: FluentPopOver["skidding"];
  /** Determines how the popup is positioned. The `absolute` strategy works well in most cases, but if overflow is clipped, using a `fixed` position strategy can often workaround it. */
  "prop:strategy"?: FluentPopOver["strategy"];
  /** Syncs the popup's width or height to that of the anchor element. */
  "prop:sync"?: FluentPopOver["sync"];
  /** The auto-size boundary describes clipping element(s) that overflow will be checked relative to when resizing. By default, the boundary includes overflow ancestors that will cause the element to be clipped. If needed, you can change the boundary by passing a reference to one or more elements to this property. */
  "prop:autoSizeBoundary"?: FluentPopOver["autoSizeBoundary"];
  /** Emitted after the pop-over is closed and all transitions are complete. */
  "on:pop-over-after-hide"?: (e: FluentPopOverElementEvent) => void;
  /** Emitted after the pop-over is visible and all transitions are complete. */
  "on:pop-over-after-show"?: (e: FluentPopOverElementEvent) => void;
  /** Emitted when the pop-over closes. */
  "on:pop-over-hide"?: (e: FluentPopOverElementEvent) => void;
  /** Emitted when the pop-over is shown. */
  "on:pop-over-show"?: (e: FluentPopOverElementEvent) => void;
  /** @ignore */
  "on:popup-after-hide"?: (e: FluentPopOverElementEvent) => void;
  /** @ignore */
  "on:popup-after-show"?: (e: FluentPopOverElementEvent) => void;
  /** @ignore */
  "on:popup-hide"?: (e: FluentPopOverElementEvent) => void;
  /** Emitted before the pop-over is closed. This may occur by clicking the document outside of the pop-over, clicking the trigger button, pressing the escape key, or clicking the close button. */
  "on:popup-request-close"?: (
    e: FluentPopOverPopupRequestCloseElementEvent,
  ) => void;
  /** @ignore */
  "on:popup-show"?: (e: FluentPopOverElementEvent) => void;
  /** PopupRepositionEvent. Emitted when the popup is repositioned. This event can fire a lot, so avoid putting expensive operations in your listener or consider debouncing it. */
  "on:popup-reposition"?: (e: FluentPopOverElementEvent) => void;
  /** Emitted when the component is ready. */
  "on:ready"?: (e: FluentPopOverElementEvent) => void;

  /** Set the innerHTML of the element */
  innerHTML?: string;
  /** Set the textContent of the element */
  textContent?: string | number;
};

/** `FluentProgressBar` component event */
export type FluentProgressBarElementEvent<E = Event> = TypedEvent<
  FluentProgressBar,
  E
>;

export type FluentProgressBarProps = {
  /** Defines the color theme of the progress bar. */
  color?: FluentProgressBar["color"];
  /** The shape of the bar and track. */
  shape?: FluentProgressBar["shape"];
  /** The thickness of the progress bar. */
  thickness?: FluentProgressBar["thickness"];
  /** The dir global attribute is an enumerated attribute that indicates the directionality of the element's text. */
  dir?: FluentProgressBar["dir"];
  /** The input's help text. Alternatively, you can use the help-text slot. */
  "help-text"?: FluentProgressBar["helpText"];
  /** The input's help text. Alternatively, you can use the help-text slot. */
  helpText?: FluentProgressBar["helpText"];
  /** Hides the input label and help text. */
  "hide-label"?: FluentProgressBar["hideLabel"];
  /** Hides the input label and help text. */
  hideLabel?: FluentProgressBar["hideLabel"];
  /** When true, percentage is ignored, the label is hidden, and the progress bar is drawn in an indeterminate state. */
  indeterminate?: FluentProgressBar["indeterminate"];
  /** A custom label for the progress bar's aria label. */
  label?: FluentProgressBar["label"];
  /** The maximum value, which indicates the task is complete.. */
  max?: FluentProgressBar["max"];
  /** Update the role of the progress bar from 'progressbar' to 'meter' to indicate that it measures a specific value instead of progress towards a specific task. */
  meter?: FluentProgressBar["meter"];
  /** The current progress, 0 to `max` or 100 if max is not defined. */
  value?: FluentProgressBar["value"];

  /** Emitted when the component is ready. */
  onready?: (e: FluentProgressBarElementEvent) => void;
};

export type FluentProgressBarSolidJsProps = {
  /** Defines the color theme of the progress bar. */
  "prop:color"?: FluentProgressBar["color"];
  /** The shape of the bar and track. */
  "prop:shape"?: FluentProgressBar["shape"];
  /** The thickness of the progress bar. */
  "prop:thickness"?: FluentProgressBar["thickness"];
  /** The dir global attribute is an enumerated attribute that indicates the directionality of the element's text. */
  "prop:dir"?: FluentProgressBar["dir"];
  /** The input's help text. Alternatively, you can use the help-text slot. */
  "attr:help-text"?: FluentProgressBar["helpText"];
  /** The input's help text. Alternatively, you can use the help-text slot. */
  "prop:helpText"?: FluentProgressBar["helpText"];
  /** Hides the input label and help text. */
  "bool:hide-label"?: FluentProgressBar["hideLabel"];
  /** Hides the input label and help text. */
  "prop:hideLabel"?: FluentProgressBar["hideLabel"];
  /** When true, percentage is ignored, the label is hidden, and the progress bar is drawn in an indeterminate state. */
  "prop:indeterminate"?: FluentProgressBar["indeterminate"];
  /** A custom label for the progress bar's aria label. */
  "prop:label"?: FluentProgressBar["label"];
  /** The maximum value, which indicates the task is complete.. */
  "prop:max"?: FluentProgressBar["max"];
  /** Update the role of the progress bar from 'progressbar' to 'meter' to indicate that it measures a specific value instead of progress towards a specific task. */
  "prop:meter"?: FluentProgressBar["meter"];
  /** The current progress, 0 to `max` or 100 if max is not defined. */
  "prop:value"?: FluentProgressBar["value"];
  /** Emitted when the component is ready. */
  "on:ready"?: (e: FluentProgressBarElementEvent) => void;

  /** Set the innerHTML of the element */
  innerHTML?: string;
  /** Set the textContent of the element */
  textContent?: string | number;
};

/** `FluentPushPane` component event */
export type FluentPushPaneElementEvent<E = Event> = TypedEvent<
  FluentPushPane,
  E
>;
/** `push-pane-request-close` event type */
export type FluentPushPanePushPaneRequestCloseElementEvent =
  FluentPushPaneElementEvent<PushPaneRequestCloseEvent>;

export type FluentPushPaneProps = {
  /** The size of the push pane. */
  size?: FluentPushPane["size"];
  /** The label for the close button. */
  "close-button-label"?: FluentPushPane["closeButtonLabel"];
  /** The label for the close button. */
  closeButtonLabel?: FluentPushPane["closeButtonLabel"];
  /** The dir global attribute is an enumerated attribute that indicates the directionality of the element's text. */
  dir?: FluentPushPane["dir"];
  /** The heading to display at the top of the pane opposite the close button. */
  heading?: FluentPushPane["heading"];
  /** Hides the close button when it is not focused. */
  "hide-close-button"?: FluentPushPane["hideCloseButton"];
  /** Hides the close button when it is not focused. */
  hideCloseButton?: FluentPushPane["hideCloseButton"];
  /** Removes the header. This will also remove the default close button. If using prevent default on he-fly-in-request-close please provide a way for the user to close the fly-in-panel. */
  "no-header"?: FluentPushPane["noHeader"];
  /** Removes the header. This will also remove the default close button. If using prevent default on he-fly-in-request-close please provide a way for the user to close the fly-in-panel. */
  noHeader?: FluentPushPane["noHeader"];
  /** Indicates whether or not the component is open. Can be used in lieu of show/hide methods. */
  open?: FluentPushPane["open"];
  /** The layout edge from which the pane opens. */
  position?: FluentPushPane["position"];

  /** Emitted after the pane closes. */
  "onpush-pane-after-hide"?: (e: FluentPushPaneElementEvent) => void;
  /** Emitted after the pane opens. */
  "onpush-pane-after-show"?: (e: FluentPushPaneElementEvent) => void;
  /** Emitted when the pane closes. */
  "onpush-pane-hide"?: (e: FluentPushPaneElementEvent) => void;
  /** Emitted when the pane is requested to close. */
  "onpush-pane-request-close"?: (
    e: FluentPushPanePushPaneRequestCloseElementEvent,
  ) => void;
  /** Emitted when the pane opens. */
  "onpush-pane-show"?: (e: FluentPushPaneElementEvent) => void;
  /** Emitted when the component is ready. */
  onready?: (e: FluentPushPaneElementEvent) => void;
};

export type FluentPushPaneSolidJsProps = {
  /** The size of the push pane. */
  "prop:size"?: FluentPushPane["size"];
  /** The label for the close button. */
  "attr:close-button-label"?: FluentPushPane["closeButtonLabel"];
  /** The label for the close button. */
  "prop:closeButtonLabel"?: FluentPushPane["closeButtonLabel"];
  /** The dir global attribute is an enumerated attribute that indicates the directionality of the element's text. */
  "prop:dir"?: FluentPushPane["dir"];
  /** The heading to display at the top of the pane opposite the close button. */
  "prop:heading"?: FluentPushPane["heading"];
  /** Hides the close button when it is not focused. */
  "bool:hide-close-button"?: FluentPushPane["hideCloseButton"];
  /** Hides the close button when it is not focused. */
  "prop:hideCloseButton"?: FluentPushPane["hideCloseButton"];
  /** Removes the header. This will also remove the default close button. If using prevent default on he-fly-in-request-close please provide a way for the user to close the fly-in-panel. */
  "bool:no-header"?: FluentPushPane["noHeader"];
  /** Removes the header. This will also remove the default close button. If using prevent default on he-fly-in-request-close please provide a way for the user to close the fly-in-panel. */
  "prop:noHeader"?: FluentPushPane["noHeader"];
  /** Indicates whether or not the component is open. Can be used in lieu of show/hide methods. */
  "prop:open"?: FluentPushPane["open"];
  /** The layout edge from which the pane opens. */
  "prop:position"?: FluentPushPane["position"];
  /** Emitted after the pane closes. */
  "on:push-pane-after-hide"?: (e: FluentPushPaneElementEvent) => void;
  /** Emitted after the pane opens. */
  "on:push-pane-after-show"?: (e: FluentPushPaneElementEvent) => void;
  /** Emitted when the pane closes. */
  "on:push-pane-hide"?: (e: FluentPushPaneElementEvent) => void;
  /** Emitted when the pane is requested to close. */
  "on:push-pane-request-close"?: (
    e: FluentPushPanePushPaneRequestCloseElementEvent,
  ) => void;
  /** Emitted when the pane opens. */
  "on:push-pane-show"?: (e: FluentPushPaneElementEvent) => void;
  /** Emitted when the component is ready. */
  "on:ready"?: (e: FluentPushPaneElementEvent) => void;

  /** Set the innerHTML of the element */
  innerHTML?: string;
  /** Set the textContent of the element */
  textContent?: string | number;
};

/** `FluentRadioGroup` component event */
export type FluentRadioGroupElementEvent<E = Event> = TypedEvent<
  FluentRadioGroup,
  E
>;

export type FluentRadioGroupProps = {
  /** Focus on the input on page load. */
  autofocus?: FluentRadioGroup["autofocus"];
  /** The dir global attribute is an enumerated attribute that indicates the directionality of the element's text. */
  dir?: FluentRadioGroup["dir"];
  /** Disables the input. */
  disabled?: FluentRadioGroup["disabled"];
  /** The input's error message. */
  "error-message"?: FluentRadioGroup["errorMessage"];
  /** The input's error message. */
  errorMessage?: FluentRadioGroup["errorMessage"];
  /** The input's help text. Alternatively, you can use the help-text slot. */
  "help-text"?: FluentRadioGroup["helpText"];
  /** The input's help text. Alternatively, you can use the help-text slot. */
  helpText?: FluentRadioGroup["helpText"];
  /** Hides the input label and help text. */
  "hide-label"?: FluentRadioGroup["hideLabel"];
  /** Hides the input label and help text. */
  hideLabel?: FluentRadioGroup["hideLabel"];
  /** This will be true when the control is in an invalid state. Validity is determined by the `required` prop. */
  invalid?: FluentRadioGroup["invalid"];
  /** The input's label. If you need to display HTML, you can use the `label` slot instead. */
  label?: FluentRadioGroup["label"];
  /** The position of the label */
  "label-position"?: FluentRadioGroup["labelPosition"];
  /** The position of the label */
  labelPosition?: FluentRadioGroup["labelPosition"];
  /** How the radio items are laid out in the group. */
  layout?: FluentRadioGroup["layout"];
  /** The input's name attribute. */
  name?: FluentRadioGroup["name"];
  /** Makes the input readonly. */
  readonly?: FluentRadioGroup["readonly"];
  /** Makes the input a required field. */
  required?: FluentRadioGroup["required"];
  /** The input's value attribute. */
  value?: FluentRadioGroup["value"];

  /** Emitted when the radio group loses focus. */
  onblur?: (e: FluentRadioGroupElementEvent) => void;
  /** Emitted when the radio group's selected value changes. */
  onchange?: (e: FluentRadioGroupElementEvent) => void;
  /** Emitted when the radio group gains focus. */
  onfocus?: (e: FluentRadioGroupElementEvent) => void;
  /** fires when the value of the element has been changed as a direct result of a user action */
  oninput?: (e: FluentRadioGroupElementEvent) => void;
  /** Emitted when the component is ready. */
  onready?: (e: FluentRadioGroupElementEvent) => void;
};

export type FluentRadioGroupSolidJsProps = {
  /** Focus on the input on page load. */
  "prop:autofocus"?: FluentRadioGroup["autofocus"];
  /** The dir global attribute is an enumerated attribute that indicates the directionality of the element's text. */
  "prop:dir"?: FluentRadioGroup["dir"];
  /** Disables the input. */
  "prop:disabled"?: FluentRadioGroup["disabled"];
  /** The input's error message. */
  "attr:error-message"?: FluentRadioGroup["errorMessage"];
  /** The input's error message. */
  "prop:errorMessage"?: FluentRadioGroup["errorMessage"];
  /** The input's help text. Alternatively, you can use the help-text slot. */
  "attr:help-text"?: FluentRadioGroup["helpText"];
  /** The input's help text. Alternatively, you can use the help-text slot. */
  "prop:helpText"?: FluentRadioGroup["helpText"];
  /** Hides the input label and help text. */
  "bool:hide-label"?: FluentRadioGroup["hideLabel"];
  /** Hides the input label and help text. */
  "prop:hideLabel"?: FluentRadioGroup["hideLabel"];
  /** This will be true when the control is in an invalid state. Validity is determined by the `required` prop. */
  "prop:invalid"?: FluentRadioGroup["invalid"];
  /** The input's label. If you need to display HTML, you can use the `label` slot instead. */
  "prop:label"?: FluentRadioGroup["label"];
  /** The position of the label */
  "attr:label-position"?: FluentRadioGroup["labelPosition"];
  /** The position of the label */
  "prop:labelPosition"?: FluentRadioGroup["labelPosition"];
  /** How the radio items are laid out in the group. */
  "prop:layout"?: FluentRadioGroup["layout"];
  /** The input's name attribute. */
  "prop:name"?: FluentRadioGroup["name"];
  /** Makes the input readonly. */
  "prop:readonly"?: FluentRadioGroup["readonly"];
  /** Makes the input a required field. */
  "prop:required"?: FluentRadioGroup["required"];
  /** The input's value attribute. */
  "prop:value"?: FluentRadioGroup["value"];
  /** Emitted when the radio group loses focus. */
  "on:blur"?: (e: FluentRadioGroupElementEvent) => void;
  /** Emitted when the radio group's selected value changes. */
  "on:change"?: (e: FluentRadioGroupElementEvent) => void;
  /** Emitted when the radio group gains focus. */
  "on:focus"?: (e: FluentRadioGroupElementEvent) => void;
  /** fires when the value of the element has been changed as a direct result of a user action */
  "on:input"?: (e: FluentRadioGroupElementEvent) => void;
  /** Emitted when the component is ready. */
  "on:ready"?: (e: FluentRadioGroupElementEvent) => void;

  /** Set the innerHTML of the element */
  innerHTML?: string;
  /** Set the textContent of the element */
  textContent?: string | number;
};

/** `FluentRadio` component event */
export type FluentRadioElementEvent<E = Event> = TypedEvent<FluentRadio, E>;

export type FluentRadioProps = {
  /** Focus on the radio on page load. */
  autofocus?: FluentRadio["autofocus"];
  /** This toggles the selected status for the radio and is for use when a radio button is used outside of a radio group. When used within a radio group, this value be overridden by the radio group's value. */
  checked?: FluentRadio["checked"];
  /** The dir global attribute is an enumerated attribute that indicates the directionality of the element's text. */
  dir?: FluentRadio["dir"];
  /** Disables the radio. */
  disabled?: FluentRadio["disabled"];
  /** Hides the input label. */
  "hide-label"?: FluentRadio["hideLabel"];
  /** Hides the input label. */
  hideLabel?: FluentRadio["hideLabel"];
  /** The input's label. Alternatively, you can use the default slot. */
  label?: FluentRadio["label"];
  /** Makes the input readonly. */
  readonly?: FluentRadio["readonly"];
  /** The radio's value attribute. */
  value?: FluentRadio["value"];
  /** The layout direction of the radio. */
  vertical?: FluentRadio["vertical"];

  /** Emitted when the control loses focus. */
  onblur?: (e: FluentRadioElementEvent) => void;
  /** Emitted when the control gains focus. */
  onfocus?: (e: FluentRadioElementEvent) => void;
  /** Emitted when the component has completed its initial render. */
  onready?: (e: FluentRadioElementEvent) => void;
  /** Emitted when the radio is selected. */
  onselected?: (e: FluentRadioElementEvent) => void;
};

export type FluentRadioSolidJsProps = {
  /** Focus on the radio on page load. */
  "prop:autofocus"?: FluentRadio["autofocus"];
  /** This toggles the selected status for the radio and is for use when a radio button is used outside of a radio group. When used within a radio group, this value be overridden by the radio group's value. */
  "prop:checked"?: FluentRadio["checked"];
  /** The dir global attribute is an enumerated attribute that indicates the directionality of the element's text. */
  "prop:dir"?: FluentRadio["dir"];
  /** Disables the radio. */
  "prop:disabled"?: FluentRadio["disabled"];
  /** Hides the input label. */
  "bool:hide-label"?: FluentRadio["hideLabel"];
  /** Hides the input label. */
  "prop:hideLabel"?: FluentRadio["hideLabel"];
  /** The input's label. Alternatively, you can use the default slot. */
  "prop:label"?: FluentRadio["label"];
  /** Makes the input readonly. */
  "prop:readonly"?: FluentRadio["readonly"];
  /** The radio's value attribute. */
  "prop:value"?: FluentRadio["value"];
  /** The layout direction of the radio. */
  "prop:vertical"?: FluentRadio["vertical"];
  /** Emitted when the control loses focus. */
  "on:blur"?: (e: FluentRadioElementEvent) => void;
  /** Emitted when the control gains focus. */
  "on:focus"?: (e: FluentRadioElementEvent) => void;
  /** Emitted when the component has completed its initial render. */
  "on:ready"?: (e: FluentRadioElementEvent) => void;
  /** Emitted when the radio is selected. */
  "on:selected"?: (e: FluentRadioElementEvent) => void;

  /** Set the innerHTML of the element */
  innerHTML?: string;
  /** Set the textContent of the element */
  textContent?: string | number;
};

/** `FluentScopedStyles` component event */
export type FluentScopedStylesElementEvent<E = Event> = TypedEvent<
  FluentScopedStyles,
  E
>;

export type FluentScopedStylesProps = {
  /** CSS styles to scope to this element. Alternatively you can slot `<link>` tags in the `stylesheets` slot. */
  css?: FluentScopedStyles["css"];
  /** The dir global attribute is an enumerated attribute that indicates the directionality of the element's text. */
  dir?: FluentScopedStyles["dir"];

  /** Emitted when the component has completed its initial render. */
  onready?: (e: FluentScopedStylesElementEvent) => void;
  /** Emitted when the styles are loaded. */
  "onstyles-loaded"?: (e: FluentScopedStylesElementEvent) => void;
};

export type FluentScopedStylesSolidJsProps = {
  /** CSS styles to scope to this element. Alternatively you can slot `<link>` tags in the `stylesheets` slot. */
  "prop:css"?: FluentScopedStyles["css"];
  /** The dir global attribute is an enumerated attribute that indicates the directionality of the element's text. */
  "prop:dir"?: FluentScopedStyles["dir"];
  /** Emitted when the component has completed its initial render. */
  "on:ready"?: (e: FluentScopedStylesElementEvent) => void;
  /** Emitted when the styles are loaded. */
  "on:styles-loaded"?: (e: FluentScopedStylesElementEvent) => void;

  /** Set the innerHTML of the element */
  innerHTML?: string;
  /** Set the textContent of the element */
  textContent?: string | number;
};

/** `FluentSearchBox` component event */
export type FluentSearchBoxElementEvent<E = Event> = TypedEvent<
  FluentSearchBox,
  E
>;

export type FluentSearchBoxProps = {
  /** Controls the appearance of the input. */
  appearance?: FluentSearchBox["appearance"];
  /** Controls the size of the input. */
  size?: FluentSearchBox["size"];
  /** Controls whether and how text input is automatically capitalized as it is entered/edited by the user. */
  autocapitalize?: FluentSearchBox["autocapitalize"];
  /** Permission the user agent has to provide automated assistance in filling out form field values and the type of
information expected in the field. */
  autocomplete?: FluentSearchBox["autocomplete"];
  /** Focus on the input on page load. */
  autofocus?: FluentSearchBox["autofocus"];
  /** The dir global attribute is an enumerated attribute that indicates the directionality of the element's text. */
  dir?: FluentSearchBox["dir"];
  /** Disables the input. */
  disabled?: FluentSearchBox["disabled"];
  /** Used to customize the label or icon of the Enter key on virtual keyboards. */
  enterkeyhint?: FluentSearchBox["enterkeyhint"];
  /** The input's error message. */
  "error-message"?: FluentSearchBox["errorMessage"];
  /** The input's error message. */
  errorMessage?: FluentSearchBox["errorMessage"];
  /** The input's help text. Alternatively, you can use the help-text slot. */
  "help-text"?: FluentSearchBox["helpText"];
  /** The input's help text. Alternatively, you can use the help-text slot. */
  helpText?: FluentSearchBox["helpText"];
  /** Hides the input label and help text. */
  "hide-label"?: FluentSearchBox["hideLabel"];
  /** Hides the input label and help text. */
  hideLabel?: FluentSearchBox["hideLabel"];
  /** Hints at the type of data that might be entered by the user while editing the element or its contents. */
  inputmode?: FluentSearchBox["inputmode"];
  /** This will be true when the control is in an invalid state. Validity is determined by the `required` prop. */
  invalid?: FluentSearchBox["invalid"];
  /** The input's label. If you need to display HTML, you can use the `label` slot instead. */
  label?: FluentSearchBox["label"];
  /** The position of the label */
  "label-position"?: FluentSearchBox["labelPosition"];
  /** The position of the label */
  labelPosition?: FluentSearchBox["labelPosition"];
  /** The input's max attribute. */
  max?: FluentSearchBox["max"];
  /** The input's maxlength attribute. */
  maxlength?: FluentSearchBox["maxlength"];
  /** The input's min attribute. */
  min?: FluentSearchBox["min"];
  /** The input's minlength attribute. */
  minlength?: FluentSearchBox["minlength"];
  /** The input's name attribute. */
  name?: FluentSearchBox["name"];
  /** A pattern to validate input against. */
  pattern?: FluentSearchBox["pattern"];
  /** The input's placeholder text. */
  placeholder?: FluentSearchBox["placeholder"];
  /** Makes the input readonly. */
  readonly?: FluentSearchBox["readonly"];
  /** Makes the input a required field. */
  required?: FluentSearchBox["required"];
  /** Enables spell checking on the input. */
  spellcheck?: FluentSearchBox["spellcheck"];
  /** The input's step attribute. */
  step?: FluentSearchBox["step"];
  /**  */
  type?: FluentSearchBox["type"];
  /** The input's value attribute. */
  value?: FluentSearchBox["value"];
  /** Gets or sets the current value as a `Date` object. Only valid when `type` is `date`. */
  valueAsDate?: FluentSearchBox["valueAsDate"];
  /** Gets or sets the current value as a number. */
  valueAsNumber?: FluentSearchBox["valueAsNumber"];

  /** Dispatched when the clear button is clicked */
  onclear?: (e: FluentSearchBoxElementEvent) => void;
  /** Dispatched when the enter key is pressed */
  onsearch?: (e: FluentSearchBoxElementEvent) => void;
  /** Emitted when an alteration to the control's value is committed by the user. */
  onchange?: (e: FluentSearchBoxElementEvent) => void;
  /** Emitted when the value is being changed by the user. */
  oninput?: (e: FluentSearchBoxElementEvent) => void;
  /** Emitted when the component is ready. */
  onready?: (e: FluentSearchBoxElementEvent) => void;
};

export type FluentSearchBoxSolidJsProps = {
  /** Controls the appearance of the input. */
  "prop:appearance"?: FluentSearchBox["appearance"];
  /** Controls the size of the input. */
  "prop:size"?: FluentSearchBox["size"];
  /** Controls whether and how text input is automatically capitalized as it is entered/edited by the user. */
  "prop:autocapitalize"?: FluentSearchBox["autocapitalize"];
  /** Permission the user agent has to provide automated assistance in filling out form field values and the type of
information expected in the field. */
  "prop:autocomplete"?: FluentSearchBox["autocomplete"];
  /** Focus on the input on page load. */
  "prop:autofocus"?: FluentSearchBox["autofocus"];
  /** The dir global attribute is an enumerated attribute that indicates the directionality of the element's text. */
  "prop:dir"?: FluentSearchBox["dir"];
  /** Disables the input. */
  "prop:disabled"?: FluentSearchBox["disabled"];
  /** Used to customize the label or icon of the Enter key on virtual keyboards. */
  "prop:enterkeyhint"?: FluentSearchBox["enterkeyhint"];
  /** The input's error message. */
  "attr:error-message"?: FluentSearchBox["errorMessage"];
  /** The input's error message. */
  "prop:errorMessage"?: FluentSearchBox["errorMessage"];
  /** The input's help text. Alternatively, you can use the help-text slot. */
  "attr:help-text"?: FluentSearchBox["helpText"];
  /** The input's help text. Alternatively, you can use the help-text slot. */
  "prop:helpText"?: FluentSearchBox["helpText"];
  /** Hides the input label and help text. */
  "bool:hide-label"?: FluentSearchBox["hideLabel"];
  /** Hides the input label and help text. */
  "prop:hideLabel"?: FluentSearchBox["hideLabel"];
  /** Hints at the type of data that might be entered by the user while editing the element or its contents. */
  "prop:inputmode"?: FluentSearchBox["inputmode"];
  /** This will be true when the control is in an invalid state. Validity is determined by the `required` prop. */
  "prop:invalid"?: FluentSearchBox["invalid"];
  /** The input's label. If you need to display HTML, you can use the `label` slot instead. */
  "prop:label"?: FluentSearchBox["label"];
  /** The position of the label */
  "attr:label-position"?: FluentSearchBox["labelPosition"];
  /** The position of the label */
  "prop:labelPosition"?: FluentSearchBox["labelPosition"];
  /** The input's max attribute. */
  "prop:max"?: FluentSearchBox["max"];
  /** The input's maxlength attribute. */
  "prop:maxlength"?: FluentSearchBox["maxlength"];
  /** The input's min attribute. */
  "prop:min"?: FluentSearchBox["min"];
  /** The input's minlength attribute. */
  "prop:minlength"?: FluentSearchBox["minlength"];
  /** The input's name attribute. */
  "prop:name"?: FluentSearchBox["name"];
  /** A pattern to validate input against. */
  "prop:pattern"?: FluentSearchBox["pattern"];
  /** The input's placeholder text. */
  "prop:placeholder"?: FluentSearchBox["placeholder"];
  /** Makes the input readonly. */
  "prop:readonly"?: FluentSearchBox["readonly"];
  /** Makes the input a required field. */
  "prop:required"?: FluentSearchBox["required"];
  /** Enables spell checking on the input. */
  "prop:spellcheck"?: FluentSearchBox["spellcheck"];
  /** The input's step attribute. */
  "prop:step"?: FluentSearchBox["step"];
  /**  */
  "prop:type"?: FluentSearchBox["type"];
  /** The input's value attribute. */
  "prop:value"?: FluentSearchBox["value"];
  /** Gets or sets the current value as a `Date` object. Only valid when `type` is `date`. */
  "prop:valueAsDate"?: FluentSearchBox["valueAsDate"];
  /** Gets or sets the current value as a number. */
  "prop:valueAsNumber"?: FluentSearchBox["valueAsNumber"];
  /** Dispatched when the clear button is clicked */
  "on:clear"?: (e: FluentSearchBoxElementEvent) => void;
  /** Dispatched when the enter key is pressed */
  "on:search"?: (e: FluentSearchBoxElementEvent) => void;
  /** Emitted when an alteration to the control's value is committed by the user. */
  "on:change"?: (e: FluentSearchBoxElementEvent) => void;
  /** Emitted when the value is being changed by the user. */
  "on:input"?: (e: FluentSearchBoxElementEvent) => void;
  /** Emitted when the component is ready. */
  "on:ready"?: (e: FluentSearchBoxElementEvent) => void;

  /** Set the innerHTML of the element */
  innerHTML?: string;
  /** Set the textContent of the element */
  textContent?: string | number;
};

/** `FluentSelect` component event */
export type FluentSelectElementEvent<E = Event> = TypedEvent<FluentSelect, E>;

export type FluentSelectProps = {
  /** Controls the appearance of the select. */
  appearance?: FluentSelect["appearance"];
  /** Placeholder text displayed when no option is selected. */
  placeholder?: FluentSelect["placeholder"];
  /** Controls the size of the select. Uses `select-size` attribute to avoid conflict with the native `size` attribute. */
  "select-size"?: FluentSelect["selectSize"];
  /** Controls the size of the select. Uses `select-size` attribute to avoid conflict with the native `size` attribute. */
  selectSize?: FluentSelect["selectSize"];
  /** Focus on the input on page load. */
  autofocus?: FluentSelect["autofocus"];
  /** The dir global attribute is an enumerated attribute that indicates the directionality of the element's text. */
  dir?: FluentSelect["dir"];
  /** Disables the input. */
  disabled?: FluentSelect["disabled"];
  /** The input's error message. */
  "error-message"?: FluentSelect["errorMessage"];
  /** The input's error message. */
  errorMessage?: FluentSelect["errorMessage"];
  /** The input's help text. Alternatively, you can use the help-text slot. */
  "help-text"?: FluentSelect["helpText"];
  /** The input's help text. Alternatively, you can use the help-text slot. */
  helpText?: FluentSelect["helpText"];
  /** Hides the input label and help text. */
  "hide-label"?: FluentSelect["hideLabel"];
  /** Hides the input label and help text. */
  hideLabel?: FluentSelect["hideLabel"];
  /** This will be true when the control is in an invalid state. Validity is determined by the `required` prop. */
  invalid?: FluentSelect["invalid"];
  /** The input's label. If you need to display HTML, you can use the `label` slot instead. */
  label?: FluentSelect["label"];
  /** The position of the label */
  "label-position"?: FluentSelect["labelPosition"];
  /** The position of the label */
  labelPosition?: FluentSelect["labelPosition"];
  /** This Boolean attribute indicates that multiple options can be selected in the list. * */
  multiple?: FluentSelect["multiple"];
  /** The input's name attribute. */
  name?: FluentSelect["name"];
  /** Makes the input readonly. */
  readonly?: FluentSelect["readonly"];
  /** Makes the input a required field. */
  required?: FluentSelect["required"];
  /** This attribute represents the number of rows in the list that should be visible at one time * */
  size?: FluentSelect["size"];
  /** The input's value attribute. */
  value?: FluentSelect["value"];

  /** Custom event that indicates a new selection has been made through e.target.value. */
  onchange?: (e: FluentSelectElementEvent) => void;
  /** Custom event that indicates a new selection has been made through e.target.value. */
  oninput?: (e: FluentSelectElementEvent) => void;
  /** Emitted when the component is ready. */
  onready?: (e: FluentSelectElementEvent) => void;
};

export type FluentSelectSolidJsProps = {
  /** Controls the appearance of the select. */
  "prop:appearance"?: FluentSelect["appearance"];
  /** Placeholder text displayed when no option is selected. */
  "prop:placeholder"?: FluentSelect["placeholder"];
  /** Controls the size of the select. Uses `select-size` attribute to avoid conflict with the native `size` attribute. */
  "attr:select-size"?: FluentSelect["selectSize"];
  /** Controls the size of the select. Uses `select-size` attribute to avoid conflict with the native `size` attribute. */
  "prop:selectSize"?: FluentSelect["selectSize"];
  /** Focus on the input on page load. */
  "prop:autofocus"?: FluentSelect["autofocus"];
  /** The dir global attribute is an enumerated attribute that indicates the directionality of the element's text. */
  "prop:dir"?: FluentSelect["dir"];
  /** Disables the input. */
  "prop:disabled"?: FluentSelect["disabled"];
  /** The input's error message. */
  "attr:error-message"?: FluentSelect["errorMessage"];
  /** The input's error message. */
  "prop:errorMessage"?: FluentSelect["errorMessage"];
  /** The input's help text. Alternatively, you can use the help-text slot. */
  "attr:help-text"?: FluentSelect["helpText"];
  /** The input's help text. Alternatively, you can use the help-text slot. */
  "prop:helpText"?: FluentSelect["helpText"];
  /** Hides the input label and help text. */
  "bool:hide-label"?: FluentSelect["hideLabel"];
  /** Hides the input label and help text. */
  "prop:hideLabel"?: FluentSelect["hideLabel"];
  /** This will be true when the control is in an invalid state. Validity is determined by the `required` prop. */
  "prop:invalid"?: FluentSelect["invalid"];
  /** The input's label. If you need to display HTML, you can use the `label` slot instead. */
  "prop:label"?: FluentSelect["label"];
  /** The position of the label */
  "attr:label-position"?: FluentSelect["labelPosition"];
  /** The position of the label */
  "prop:labelPosition"?: FluentSelect["labelPosition"];
  /** This Boolean attribute indicates that multiple options can be selected in the list. * */
  "prop:multiple"?: FluentSelect["multiple"];
  /** The input's name attribute. */
  "prop:name"?: FluentSelect["name"];
  /** Makes the input readonly. */
  "prop:readonly"?: FluentSelect["readonly"];
  /** Makes the input a required field. */
  "prop:required"?: FluentSelect["required"];
  /** This attribute represents the number of rows in the list that should be visible at one time * */
  "prop:size"?: FluentSelect["size"];
  /** The input's value attribute. */
  "prop:value"?: FluentSelect["value"];
  /** Custom event that indicates a new selection has been made through e.target.value. */
  "on:change"?: (e: FluentSelectElementEvent) => void;
  /** Custom event that indicates a new selection has been made through e.target.value. */
  "on:input"?: (e: FluentSelectElementEvent) => void;
  /** Emitted when the component is ready. */
  "on:ready"?: (e: FluentSelectElementEvent) => void;

  /** Set the innerHTML of the element */
  innerHTML?: string;
  /** Set the textContent of the element */
  textContent?: string | number;
};

/** `FluentSideNav` component event */
export type FluentSideNavElementEvent<E = Event> = TypedEvent<FluentSideNav, E>;

export type FluentSideNavProps = {
  /** Represents the expand mode for the side nav. */
  "expand-mode"?: FluentSideNav["expandMode"];
  /** Represents the expand mode for the side nav. */
  expandMode?: FluentSideNav["expandMode"];
  /** Represents the size of the nav item component. */
  size?: FluentSideNav["size"];
  /** The dir global attribute is an enumerated attribute that indicates the directionality of the element's text. */
  dir?: FluentSideNav["dir"];
  /** Represents the currently selected nav item. */
  selectedItem?: FluentSideNav["selectedItem"];

  /** Emitted when the component is ready. */
  onready?: (e: FluentSideNavElementEvent) => void;
};

export type FluentSideNavSolidJsProps = {
  /** Represents the expand mode for the side nav. */
  "attr:expand-mode"?: FluentSideNav["expandMode"];
  /** Represents the expand mode for the side nav. */
  "prop:expandMode"?: FluentSideNav["expandMode"];
  /** Represents the size of the nav item component. */
  "prop:size"?: FluentSideNav["size"];
  /** The dir global attribute is an enumerated attribute that indicates the directionality of the element's text. */
  "prop:dir"?: FluentSideNav["dir"];
  /** Represents the currently selected nav item. */
  "prop:selectedItem"?: FluentSideNav["selectedItem"];
  /** Emitted when the component is ready. */
  "on:ready"?: (e: FluentSideNavElementEvent) => void;

  /** Set the innerHTML of the element */
  innerHTML?: string;
  /** Set the textContent of the element */
  textContent?: string | number;
};

/** `FluentSkeleton` component event */
export type FluentSkeletonElementEvent<E = Event> = TypedEvent<
  FluentSkeleton,
  E
>;

export type FluentSkeletonProps = {
  /** The animation type of the skeleton. */
  animation?: FluentSkeleton["animation"];
  /** The appearance of the skeleton. */
  appearance?: FluentSkeleton["appearance"];
  /** The dir global attribute is an enumerated attribute that indicates the directionality of the element's text. */
  dir?: FluentSkeleton["dir"];
  /** The shape of the Skeleton. */
  shape?: FluentSkeleton["shape"];

  /** Emitted when the component is ready. */
  onready?: (e: FluentSkeletonElementEvent) => void;
};

export type FluentSkeletonSolidJsProps = {
  /** The animation type of the skeleton. */
  "prop:animation"?: FluentSkeleton["animation"];
  /** The appearance of the skeleton. */
  "prop:appearance"?: FluentSkeleton["appearance"];
  /** The dir global attribute is an enumerated attribute that indicates the directionality of the element's text. */
  "prop:dir"?: FluentSkeleton["dir"];
  /** The shape of the Skeleton. */
  "prop:shape"?: FluentSkeleton["shape"];
  /** Emitted when the component is ready. */
  "on:ready"?: (e: FluentSkeletonElementEvent) => void;

  /** Set the innerHTML of the element */
  innerHTML?: string;
  /** Set the textContent of the element */
  textContent?: string | number;
};

/** `FluentSlider` component event */
export type FluentSliderElementEvent<E = Event> = TypedEvent<FluentSlider, E>;

export type FluentSliderProps = {
  /** The input's maximum value. */
  max?: FluentSlider["max"];
  /** The input's minimum value. */
  min?: FluentSlider["min"];
  /** Orientation of the slider. */
  orientation?: FluentSlider["orientation"];
  /** The size of the slider. */
  size?: FluentSlider["size"];
  /** Stepping interval to specify the level of granularity allowed for value. */
  step?: FluentSlider["step"];
  /**  */
  type?: FluentSlider["type"];
  /** Controls whether and how text input is automatically capitalized as it is entered/edited by the user. */
  autocapitalize?: FluentSlider["autocapitalize"];
  /** Permission the user agent has to provide automated assistance in filling out form field values and the type of
information expected in the field. */
  autocomplete?: FluentSlider["autocomplete"];
  /** Focus on the input on page load. */
  autofocus?: FluentSlider["autofocus"];
  /** The dir global attribute is an enumerated attribute that indicates the directionality of the element's text. */
  dir?: FluentSlider["dir"];
  /** Disables the input. */
  disabled?: FluentSlider["disabled"];
  /** Used to customize the label or icon of the Enter key on virtual keyboards. */
  enterkeyhint?: FluentSlider["enterkeyhint"];
  /** The input's error message. */
  "error-message"?: FluentSlider["errorMessage"];
  /** The input's error message. */
  errorMessage?: FluentSlider["errorMessage"];
  /** The input's help text. Alternatively, you can use the help-text slot. */
  "help-text"?: FluentSlider["helpText"];
  /** The input's help text. Alternatively, you can use the help-text slot. */
  helpText?: FluentSlider["helpText"];
  /** Hides the input label and help text. */
  "hide-label"?: FluentSlider["hideLabel"];
  /** Hides the input label and help text. */
  hideLabel?: FluentSlider["hideLabel"];
  /** Hints at the type of data that might be entered by the user while editing the element or its contents. */
  inputmode?: FluentSlider["inputmode"];
  /** This will be true when the control is in an invalid state. Validity is determined by the `required` prop. */
  invalid?: FluentSlider["invalid"];
  /** The input's label. If you need to display HTML, you can use the `label` slot instead. */
  label?: FluentSlider["label"];
  /** The position of the label */
  "label-position"?: FluentSlider["labelPosition"];
  /** The position of the label */
  labelPosition?: FluentSlider["labelPosition"];
  /** The input's maxlength attribute. */
  maxlength?: FluentSlider["maxlength"];
  /** The input's minlength attribute. */
  minlength?: FluentSlider["minlength"];
  /** The input's name attribute. */
  name?: FluentSlider["name"];
  /** A pattern to validate input against. */
  pattern?: FluentSlider["pattern"];
  /** The input's placeholder text. */
  placeholder?: FluentSlider["placeholder"];
  /** Makes the input readonly. */
  readonly?: FluentSlider["readonly"];
  /** Makes the input a required field. */
  required?: FluentSlider["required"];
  /** Enables spell checking on the input. */
  spellcheck?: FluentSlider["spellcheck"];
  /** The input's value attribute. */
  value?: FluentSlider["value"];
  /** Gets or sets the current value as a `Date` object. Only valid when `type` is `date`. */
  valueAsDate?: FluentSlider["valueAsDate"];
  /** Gets or sets the current value as a number. */
  valueAsNumber?: FluentSlider["valueAsNumber"];

  /** Emitted when an alteration to the control's value is committed by the user. */
  onchange?: (e: FluentSliderElementEvent) => void;
  /** Emitted when the value is being changed by the user. */
  oninput?: (e: FluentSliderElementEvent) => void;
  /** Emitted when the component is ready. */
  onready?: (e: FluentSliderElementEvent) => void;
};

export type FluentSliderSolidJsProps = {
  /** The input's maximum value. */
  "prop:max"?: FluentSlider["max"];
  /** The input's minimum value. */
  "prop:min"?: FluentSlider["min"];
  /** Orientation of the slider. */
  "prop:orientation"?: FluentSlider["orientation"];
  /** The size of the slider. */
  "prop:size"?: FluentSlider["size"];
  /** Stepping interval to specify the level of granularity allowed for value. */
  "prop:step"?: FluentSlider["step"];
  /**  */
  "prop:type"?: FluentSlider["type"];
  /** Controls whether and how text input is automatically capitalized as it is entered/edited by the user. */
  "prop:autocapitalize"?: FluentSlider["autocapitalize"];
  /** Permission the user agent has to provide automated assistance in filling out form field values and the type of
information expected in the field. */
  "prop:autocomplete"?: FluentSlider["autocomplete"];
  /** Focus on the input on page load. */
  "prop:autofocus"?: FluentSlider["autofocus"];
  /** The dir global attribute is an enumerated attribute that indicates the directionality of the element's text. */
  "prop:dir"?: FluentSlider["dir"];
  /** Disables the input. */
  "prop:disabled"?: FluentSlider["disabled"];
  /** Used to customize the label or icon of the Enter key on virtual keyboards. */
  "prop:enterkeyhint"?: FluentSlider["enterkeyhint"];
  /** The input's error message. */
  "attr:error-message"?: FluentSlider["errorMessage"];
  /** The input's error message. */
  "prop:errorMessage"?: FluentSlider["errorMessage"];
  /** The input's help text. Alternatively, you can use the help-text slot. */
  "attr:help-text"?: FluentSlider["helpText"];
  /** The input's help text. Alternatively, you can use the help-text slot. */
  "prop:helpText"?: FluentSlider["helpText"];
  /** Hides the input label and help text. */
  "bool:hide-label"?: FluentSlider["hideLabel"];
  /** Hides the input label and help text. */
  "prop:hideLabel"?: FluentSlider["hideLabel"];
  /** Hints at the type of data that might be entered by the user while editing the element or its contents. */
  "prop:inputmode"?: FluentSlider["inputmode"];
  /** This will be true when the control is in an invalid state. Validity is determined by the `required` prop. */
  "prop:invalid"?: FluentSlider["invalid"];
  /** The input's label. If you need to display HTML, you can use the `label` slot instead. */
  "prop:label"?: FluentSlider["label"];
  /** The position of the label */
  "attr:label-position"?: FluentSlider["labelPosition"];
  /** The position of the label */
  "prop:labelPosition"?: FluentSlider["labelPosition"];
  /** The input's maxlength attribute. */
  "prop:maxlength"?: FluentSlider["maxlength"];
  /** The input's minlength attribute. */
  "prop:minlength"?: FluentSlider["minlength"];
  /** The input's name attribute. */
  "prop:name"?: FluentSlider["name"];
  /** A pattern to validate input against. */
  "prop:pattern"?: FluentSlider["pattern"];
  /** The input's placeholder text. */
  "prop:placeholder"?: FluentSlider["placeholder"];
  /** Makes the input readonly. */
  "prop:readonly"?: FluentSlider["readonly"];
  /** Makes the input a required field. */
  "prop:required"?: FluentSlider["required"];
  /** Enables spell checking on the input. */
  "prop:spellcheck"?: FluentSlider["spellcheck"];
  /** The input's value attribute. */
  "prop:value"?: FluentSlider["value"];
  /** Gets or sets the current value as a `Date` object. Only valid when `type` is `date`. */
  "prop:valueAsDate"?: FluentSlider["valueAsDate"];
  /** Gets or sets the current value as a number. */
  "prop:valueAsNumber"?: FluentSlider["valueAsNumber"];
  /** Emitted when an alteration to the control's value is committed by the user. */
  "on:change"?: (e: FluentSliderElementEvent) => void;
  /** Emitted when the value is being changed by the user. */
  "on:input"?: (e: FluentSliderElementEvent) => void;
  /** Emitted when the component is ready. */
  "on:ready"?: (e: FluentSliderElementEvent) => void;

  /** Set the innerHTML of the element */
  innerHTML?: string;
  /** Set the textContent of the element */
  textContent?: string | number;
};

/** `FluentSpinner` component event */
export type FluentSpinnerElementEvent<E = Event> = TypedEvent<FluentSpinner, E>;

export type FluentSpinnerProps = {
  /** Controls the appearance of the spinner. */
  appearance?: FluentSpinner["appearance"];
  /** Controls the size of the spinner. */
  size?: FluentSpinner["size"];
  /** The dir global attribute is an enumerated attribute that indicates the directionality of the element's text. */
  dir?: FluentSpinner["dir"];
  /** A custom label rendered under the progress ring. */
  label?: FluentSpinner["label"];
  /** The position of the progress label. */
  "label-position"?: FluentSpinner["labelPosition"];
  /** The position of the progress label. */
  labelPosition?: FluentSpinner["labelPosition"];

  /** Emitted when the component is ready. */
  onready?: (e: FluentSpinnerElementEvent) => void;
};

export type FluentSpinnerSolidJsProps = {
  /** Controls the appearance of the spinner. */
  "prop:appearance"?: FluentSpinner["appearance"];
  /** Controls the size of the spinner. */
  "prop:size"?: FluentSpinner["size"];
  /** The dir global attribute is an enumerated attribute that indicates the directionality of the element's text. */
  "prop:dir"?: FluentSpinner["dir"];
  /** A custom label rendered under the progress ring. */
  "prop:label"?: FluentSpinner["label"];
  /** The position of the progress label. */
  "attr:label-position"?: FluentSpinner["labelPosition"];
  /** The position of the progress label. */
  "prop:labelPosition"?: FluentSpinner["labelPosition"];
  /** Emitted when the component is ready. */
  "on:ready"?: (e: FluentSpinnerElementEvent) => void;

  /** Set the innerHTML of the element */
  innerHTML?: string;
  /** Set the textContent of the element */
  textContent?: string | number;
};

/** `FluentSwitch` component event */
export type FluentSwitchElementEvent<E = Event> = TypedEvent<FluentSwitch, E>;

export type FluentSwitchProps = {
  /** Focus on the input on page load. */
  autofocus?: FluentSwitch["autofocus"];
  /** Draws the switch in a checked state. */
  checked?: FluentSwitch["checked"];
  /** The dir global attribute is an enumerated attribute that indicates the directionality of the element's text. */
  dir?: FluentSwitch["dir"];
  /** Disables the input. */
  disabled?: FluentSwitch["disabled"];
  /** The input's error message. */
  "error-message"?: FluentSwitch["errorMessage"];
  /** The input's error message. */
  errorMessage?: FluentSwitch["errorMessage"];
  /** The input's help text. Alternatively, you can use the help-text slot. */
  "help-text"?: FluentSwitch["helpText"];
  /** The input's help text. Alternatively, you can use the help-text slot. */
  helpText?: FluentSwitch["helpText"];
  /** Hides the input label and help text. */
  "hide-label"?: FluentSwitch["hideLabel"];
  /** Hides the input label and help text. */
  hideLabel?: FluentSwitch["hideLabel"];
  /** This will be true when the control is in an invalid state. Validity is determined by the `required` prop. */
  invalid?: FluentSwitch["invalid"];
  /** The input's label. If you need to display HTML, you can use the `label` slot instead. */
  label?: FluentSwitch["label"];
  /** The position of the label */
  "label-position"?: FluentSwitch["labelPosition"];
  /** The position of the label */
  labelPosition?: FluentSwitch["labelPosition"];
  /** The input's name attribute. */
  name?: FluentSwitch["name"];
  /** Makes the input readonly. */
  readonly?: FluentSwitch["readonly"];
  /** Makes the input a required field. */
  required?: FluentSwitch["required"];
  /** The input's value attribute. */
  value?: FluentSwitch["value"];

  /** Emitted when the control loses focus. */
  onblur?: (e: FluentSwitchElementEvent) => void;
  /** Emitted when the control's checked state changes. */
  onchange?: (e: FluentSwitchElementEvent) => void;
  /** Emitted when the control gains focus. */
  onfocus?: (e: FluentSwitchElementEvent) => void;
  /** fires when the value of the element has been changed as a direct result of a user action */
  oninput?: (e: FluentSwitchElementEvent) => void;
  /** Emitted when the component has completed its initial render. */
  onready?: (e: FluentSwitchElementEvent) => void;
};

export type FluentSwitchSolidJsProps = {
  /** Focus on the input on page load. */
  "prop:autofocus"?: FluentSwitch["autofocus"];
  /** Draws the switch in a checked state. */
  "prop:checked"?: FluentSwitch["checked"];
  /** The dir global attribute is an enumerated attribute that indicates the directionality of the element's text. */
  "prop:dir"?: FluentSwitch["dir"];
  /** Disables the input. */
  "prop:disabled"?: FluentSwitch["disabled"];
  /** The input's error message. */
  "attr:error-message"?: FluentSwitch["errorMessage"];
  /** The input's error message. */
  "prop:errorMessage"?: FluentSwitch["errorMessage"];
  /** The input's help text. Alternatively, you can use the help-text slot. */
  "attr:help-text"?: FluentSwitch["helpText"];
  /** The input's help text. Alternatively, you can use the help-text slot. */
  "prop:helpText"?: FluentSwitch["helpText"];
  /** Hides the input label and help text. */
  "bool:hide-label"?: FluentSwitch["hideLabel"];
  /** Hides the input label and help text. */
  "prop:hideLabel"?: FluentSwitch["hideLabel"];
  /** This will be true when the control is in an invalid state. Validity is determined by the `required` prop. */
  "prop:invalid"?: FluentSwitch["invalid"];
  /** The input's label. If you need to display HTML, you can use the `label` slot instead. */
  "prop:label"?: FluentSwitch["label"];
  /** The position of the label */
  "attr:label-position"?: FluentSwitch["labelPosition"];
  /** The position of the label */
  "prop:labelPosition"?: FluentSwitch["labelPosition"];
  /** The input's name attribute. */
  "prop:name"?: FluentSwitch["name"];
  /** Makes the input readonly. */
  "prop:readonly"?: FluentSwitch["readonly"];
  /** Makes the input a required field. */
  "prop:required"?: FluentSwitch["required"];
  /** The input's value attribute. */
  "prop:value"?: FluentSwitch["value"];
  /** Emitted when the control loses focus. */
  "on:blur"?: (e: FluentSwitchElementEvent) => void;
  /** Emitted when the control's checked state changes. */
  "on:change"?: (e: FluentSwitchElementEvent) => void;
  /** Emitted when the control gains focus. */
  "on:focus"?: (e: FluentSwitchElementEvent) => void;
  /** fires when the value of the element has been changed as a direct result of a user action */
  "on:input"?: (e: FluentSwitchElementEvent) => void;
  /** Emitted when the component has completed its initial render. */
  "on:ready"?: (e: FluentSwitchElementEvent) => void;

  /** Set the innerHTML of the element */
  innerHTML?: string;
  /** Set the textContent of the element */
  textContent?: string | number;
};

/** `FluentTabPanel` component event */
export type FluentTabPanelElementEvent<E = Event> = TypedEvent<
  FluentTabPanel,
  E
>;

export type FluentTabPanelProps = {
  /** The dir global attribute is an enumerated attribute that indicates the directionality of the element's text. */
  dir?: FluentTabPanel["dir"];

  /** Emitted when the component is ready. */
  onready?: (e: FluentTabPanelElementEvent) => void;
  /** Emitted when the tab panel is hidden and the transition is finished. */
  "ontab-after-hide"?: (e: FluentTabPanelElementEvent) => void;
  /** Emitted when the tab panel is shown and the transition is finished. */
  "ontab-after-show"?: (e: FluentTabPanelElementEvent) => void;
  /** Emitted when the tab panel is hidden. */
  "ontab-hide"?: (e: FluentTabPanelElementEvent) => void;
  /** Emitted when the tab panel is shown. */
  "ontab-show"?: (e: FluentTabPanelElementEvent) => void;
};

export type FluentTabPanelSolidJsProps = {
  /** The dir global attribute is an enumerated attribute that indicates the directionality of the element's text. */
  "prop:dir"?: FluentTabPanel["dir"];
  /** Emitted when the component is ready. */
  "on:ready"?: (e: FluentTabPanelElementEvent) => void;
  /** Emitted when the tab panel is hidden and the transition is finished. */
  "on:tab-after-hide"?: (e: FluentTabPanelElementEvent) => void;
  /** Emitted when the tab panel is shown and the transition is finished. */
  "on:tab-after-show"?: (e: FluentTabPanelElementEvent) => void;
  /** Emitted when the tab panel is hidden. */
  "on:tab-hide"?: (e: FluentTabPanelElementEvent) => void;
  /** Emitted when the tab panel is shown. */
  "on:tab-show"?: (e: FluentTabPanelElementEvent) => void;

  /** Set the innerHTML of the element */
  innerHTML?: string;
  /** Set the textContent of the element */
  textContent?: string | number;
};

/** `FluentTab` component event */
export type FluentTabElementEvent<E = Event> = TypedEvent<FluentTab, E>;

export type FluentTabProps = {
  /** The dir global attribute is an enumerated attribute that indicates the directionality of the element's text. */
  dir?: FluentTab["dir"];
  /** Disables the component on page load. */
  disabled?: FluentTab["disabled"];
  /** Enables a selected tab. */
  selected?: FluentTab["selected"];

  /** Emitted when the component is ready. */
  onready?: (e: FluentTabElementEvent) => void;
};

export type FluentTabSolidJsProps = {
  /** The dir global attribute is an enumerated attribute that indicates the directionality of the element's text. */
  "prop:dir"?: FluentTab["dir"];
  /** Disables the component on page load. */
  "prop:disabled"?: FluentTab["disabled"];
  /** Enables a selected tab. */
  "prop:selected"?: FluentTab["selected"];
  /** Emitted when the component is ready. */
  "on:ready"?: (e: FluentTabElementEvent) => void;

  /** Set the innerHTML of the element */
  innerHTML?: string;
  /** Set the textContent of the element */
  textContent?: string | number;
};

/** `FluentTabs` component event */
export type FluentTabsElementEvent<E = Event> = TypedEvent<FluentTabs, E>;
/** `tabs-change` event type */
export type FluentTabsTabsChangeElementEvent =
  FluentTabsElementEvent<TabsChangeEvent>;

export type FluentTabsProps = {
  /** Tabs supports 'transparent' and 'subtle' appearance.
'subtle': Minimizes emphasis to blend into the background until hovered or focused.
'transparent': No background and border styling The appearance affects each of the contained tabs. */
  appearance?: FluentTabs["appearance"];
  /** Disabled the sliding animation. */
  "disable-animation"?: FluentTabs["disableAnimation"];
  /** Disabled the sliding animation. */
  disableAnimation?: FluentTabs["disableAnimation"];
  /** A set of tabs can be one of several preset sizes. */
  size?: FluentTabs["size"];
  /** Refers to the currently active tab. */
  "active-id"?: FluentTabs["activeId"];
  /** Refers to the currently active tab. */
  activeId?: FluentTabs["activeId"];
  /** The dir global attribute is an enumerated attribute that indicates the directionality of the element's text. */
  dir?: FluentTabs["dir"];
  /** Whether to render the tabs in a column or row fashion. The default value is a `horizontal` layout. */
  layout?: FluentTabs["layout"];
  /** Set this if you do not want to navigate to a new tab with arrow keys, users will need to push "space" or "enter" to navigate. */
  "manual-activation"?: FluentTabs["manualActivation"];
  /** Set this if you do not want to navigate to a new tab with arrow keys, users will need to push "space" or "enter" to navigate. */
  manualActivation?: FluentTabs["manualActivation"];

  /** Emitted when the component is ready. */
  onready?: (e: FluentTabsElementEvent) => void;
  /** Emitted when the active tab changes. */
  "ontabs-change"?: (e: FluentTabsTabsChangeElementEvent) => void;
};

export type FluentTabsSolidJsProps = {
  /** Tabs supports 'transparent' and 'subtle' appearance.
'subtle': Minimizes emphasis to blend into the background until hovered or focused.
'transparent': No background and border styling The appearance affects each of the contained tabs. */
  "prop:appearance"?: FluentTabs["appearance"];
  /** Disabled the sliding animation. */
  "bool:disable-animation"?: FluentTabs["disableAnimation"];
  /** Disabled the sliding animation. */
  "prop:disableAnimation"?: FluentTabs["disableAnimation"];
  /** A set of tabs can be one of several preset sizes. */
  "prop:size"?: FluentTabs["size"];
  /** Refers to the currently active tab. */
  "attr:active-id"?: FluentTabs["activeId"];
  /** Refers to the currently active tab. */
  "prop:activeId"?: FluentTabs["activeId"];
  /** The dir global attribute is an enumerated attribute that indicates the directionality of the element's text. */
  "prop:dir"?: FluentTabs["dir"];
  /** Whether to render the tabs in a column or row fashion. The default value is a `horizontal` layout. */
  "prop:layout"?: FluentTabs["layout"];
  /** Set this if you do not want to navigate to a new tab with arrow keys, users will need to push "space" or "enter" to navigate. */
  "bool:manual-activation"?: FluentTabs["manualActivation"];
  /** Set this if you do not want to navigate to a new tab with arrow keys, users will need to push "space" or "enter" to navigate. */
  "prop:manualActivation"?: FluentTabs["manualActivation"];
  /** Emitted when the component is ready. */
  "on:ready"?: (e: FluentTabsElementEvent) => void;
  /** Emitted when the active tab changes. */
  "on:tabs-change"?: (e: FluentTabsTabsChangeElementEvent) => void;

  /** Set the innerHTML of the element */
  innerHTML?: string;
  /** Set the textContent of the element */
  textContent?: string | number;
};

/** `FluentTag` component event */
export type FluentTagElementEvent<E = Event> = TypedEvent<FluentTag, E>;

export type FluentTagProps = {
  /** A Tag can have filled, outline, or brand experience */
  appearance?: FluentTag["appearance"];
  /** A tag can be disabled */
  disabled?: FluentTag["disabled"];
  /**  */
  "dismiss-label"?: FluentTag["dismissLabel"];
  /**  */
  dismissLabel?: FluentTag["dismissLabel"];
  /** A Tag can be dismissible */
  dismissible?: FluentTag["dismissible"];
  /** A tag can have secondary text */
  "secondary-text"?: FluentTag["secondaryText"];
  /** A tag can have secondary text */
  secondaryText?: FluentTag["secondaryText"];
  /** A Tag can have rounded or circular shape */
  shape?: FluentTag["shape"];
  /** A Tag has three sizes */
  size?: FluentTag["size"];
  /** Auto focuses the component on page load. */
  autofocus?: FluentTag["autofocus"];
  /** The dir global attribute is an enumerated attribute that indicates the directionality of the element's text. */
  dir?: FluentTag["dir"];

  /** custom event that indicates when the dismiss icon has been clicked */
  ondismiss?: (e: FluentTagElementEvent) => void;
  /** Emitted when the component is ready. */
  onready?: (e: FluentTagElementEvent) => void;
};

export type FluentTagSolidJsProps = {
  /** A Tag can have filled, outline, or brand experience */
  "prop:appearance"?: FluentTag["appearance"];
  /** A tag can be disabled */
  "prop:disabled"?: FluentTag["disabled"];
  /**  */
  "attr:dismiss-label"?: FluentTag["dismissLabel"];
  /**  */
  "prop:dismissLabel"?: FluentTag["dismissLabel"];
  /** A Tag can be dismissible */
  "prop:dismissible"?: FluentTag["dismissible"];
  /** A tag can have secondary text */
  "attr:secondary-text"?: FluentTag["secondaryText"];
  /** A tag can have secondary text */
  "prop:secondaryText"?: FluentTag["secondaryText"];
  /** A Tag can have rounded or circular shape */
  "prop:shape"?: FluentTag["shape"];
  /** A Tag has three sizes */
  "prop:size"?: FluentTag["size"];
  /** Auto focuses the component on page load. */
  "prop:autofocus"?: FluentTag["autofocus"];
  /** The dir global attribute is an enumerated attribute that indicates the directionality of the element's text. */
  "prop:dir"?: FluentTag["dir"];
  /** custom event that indicates when the dismiss icon has been clicked */
  "on:dismiss"?: (e: FluentTagElementEvent) => void;
  /** Emitted when the component is ready. */
  "on:ready"?: (e: FluentTagElementEvent) => void;

  /** Set the innerHTML of the element */
  innerHTML?: string;
  /** Set the textContent of the element */
  textContent?: string | number;
};

/** `FluentTeachingPopover` component event */
export type FluentTeachingPopoverElementEvent<E = Event> = TypedEvent<
  FluentTeachingPopover,
  E
>;
/** `popup-request-close` event type */
export type FluentTeachingPopoverPopupRequestCloseElementEvent =
  FluentTeachingPopoverElementEvent<
    CustomEvent<{ source: "document" | "trigger" | "escape" }>
  >;

export type FluentTeachingPopoverProps = {
  /** Appearance of the pop over. */
  appearance?: FluentTeachingPopover["appearance"];
  /** The amount of space between the arrow and the edges of the dialog. */
  "arrow-offset"?: FluentTeachingPopover["arrowOffset"];
  /** The amount of space between the arrow and the edges of the dialog. */
  arrowOffset?: FluentTeachingPopover["arrowOffset"];
  /** Set the popup to use a fixed position strategy. The default strategy works well in most cases, but if overflow is clipped, using a fixed position strategy can often workaround it. */
  "fixed-placement"?: FluentTeachingPopover["fixedPlacement"];
  /** Set the popup to use a fixed position strategy. The default strategy works well in most cases, but if overflow is clipped, using a fixed position strategy can often workaround it. */
  fixedPlacement?: FluentTeachingPopover["fixedPlacement"];
  /** The header text. Displays a string like "Tips" in caption1 strong style. */
  "header-text"?: FluentTeachingPopover["headerText"];
  /** The header text. Displays a string like "Tips" in caption1 strong style. */
  headerText?: FluentTeachingPopover["headerText"];
  /** The heading text. Alternatively, you can use the `heading` slot. */
  heading?: FluentTeachingPopover["heading"];
  /** Hides the arrow. */
  "hide-arrow"?: FluentTeachingPopover["hideArrow"];
  /** Hides the arrow. */
  hideArrow?: FluentTeachingPopover["hideArrow"];
  /** The minimum amount of space allowed between the edge of the dialog and the edge of the viewport. */
  "viewport-threshold"?: FluentTeachingPopover["viewportThreshold"];
  /** The minimum amount of space allowed between the edge of the dialog and the edge of the viewport. */
  viewportThreshold?: FluentTeachingPopover["viewportThreshold"];
  /** The element the popup will be anchored to. If the anchor lives outside of the popup, you can provide its `id` or a reference to it here. If the anchor lives inside the popup, use the `anchor` slot instead. */
  anchor?: FluentTeachingPopover["anchor"];
  /** Attaches an arrow to the popup. The arrow's size and color can be customized using the `--popup-arrow-size` and `--popup-arrow-color` custom properties. For additional customizations, you can also target the arrow using `::part(arrow)` in your stylesheet. */
  arrow?: FluentTeachingPopover["arrow"];
  /** The amount of padding between the arrow and the edges of the popup. If the popup has a border-radius, for example, this will prevent it from overflowing the corners. */
  "arrow-padding"?: FluentTeachingPopover["arrowPadding"];
  /** The amount of padding between the arrow and the edges of the popup. If the popup has a border-radius, for example, this will prevent it from overflowing the corners. */
  arrowPadding?: FluentTeachingPopover["arrowPadding"];
  /** The placement of the arrow. */
  "arrow-placement"?: FluentTeachingPopover["arrowPlacement"];
  /** The placement of the arrow. */
  arrowPlacement?: FluentTeachingPopover["arrowPlacement"];
  /** When set, this will cause the popup to automatically resize itself to prevent it from overflowing. */
  "auto-size"?: FluentTeachingPopover["autoSize"];
  /** When set, this will cause the popup to automatically resize itself to prevent it from overflowing. */
  autoSize?: FluentTeachingPopover["autoSize"];
  /** The amount of padding, in pixels, to exceed before the auto-size behavior will occur. */
  "auto-size-padding"?: FluentTeachingPopover["autoSizePadding"];
  /** The amount of padding, in pixels, to exceed before the auto-size behavior will occur. */
  autoSizePadding?: FluentTeachingPopover["autoSizePadding"];
  /** Sets the role of the overlay content. */
  "content-role"?: FluentTeachingPopover["contentRole"];
  /** Sets the role of the overlay content. */
  contentRole?: FluentTeachingPopover["contentRole"];
  /** The dir global attribute is an enumerated attribute that indicates the directionality of the element's text. */
  dir?: FluentTeachingPopover["dir"];
  /** The distance in pixels from which to offset the panel away from its anchor. */
  distance?: FluentTeachingPopover["distance"];
  /** When set, placement of the popup will flip to the opposite site to keep it in view. You can use `flipFallbackPlacements` to further configure how the fallback placement is determined. */
  flip?: FluentTeachingPopover["flip"];
  /** If the preferred placement doesn't fit, popup will be tested in these fallback placements until one fits. Must be a string of any number of placements separated by a space, e.g. "top bottom left". If no placement fits, the flip fallback strategy will be used instead. */
  "flip-fallback-placements"?: FluentTeachingPopover["flipFallbackPlacements"];
  /** If the preferred placement doesn't fit, popup will be tested in these fallback placements until one fits. Must be a string of any number of placements separated by a space, e.g. "top bottom left". If no placement fits, the flip fallback strategy will be used instead. */
  flipFallbackPlacements?: FluentTeachingPopover["flipFallbackPlacements"];
  /** When neither the preferred placement nor the fallback placements fit, this value will be used to determine whether the popup should be positioned as it was initially preferred or using the best available fit based on available space. */
  "flip-fallback-strategy"?: FluentTeachingPopover["flipFallbackStrategy"];
  /** When neither the preferred placement nor the fallback placements fit, this value will be used to determine whether the popup should be positioned as it was initially preferred or using the best available fit based on available space. */
  flipFallbackStrategy?: FluentTeachingPopover["flipFallbackStrategy"];
  /** The amount of padding, in pixels, to exceed before the flip behavior will occur. */
  "flip-padding"?: FluentTeachingPopover["flipPadding"];
  /** The amount of padding, in pixels, to exceed before the flip behavior will occur. */
  flipPadding?: FluentTeachingPopover["flipPadding"];
  /** The flip boundary describes clipping element(s) that overflow will be checked relative to when flipping. By default, the boundary includes overflow ancestors that will cause the element to be clipped. If needed, you can change the boundary by passing a reference to one or more elements to this property. */
  flipBoundary?: FluentTeachingPopover["flipBoundary"];
  /** Provides keyboard focus trapping within the overlay content. */
  "focus-trap"?: FluentTeachingPopover["focusTrap"];
  /** Provides keyboard focus trapping within the overlay content. */
  focusTrap?: FluentTeachingPopover["focusTrap"];
  /** The `aria-label` of the popup for assistive technologies. */
  label?: FluentTeachingPopover["label"];
  /** Indicates whether or not the component is open. Can be used in lieu of show/hide methods. */
  open?: FluentTeachingPopover["open"];
  /** The preferred placement of the popup. Note that the actual placement will vary as configured to keep the panel inside of the viewport. */
  placement?: FluentTeachingPopover["placement"];
  /** Moves the popup along the axis to keep it in view when clipped. */
  shift?: FluentTeachingPopover["shift"];
  /** The amount of padding, in pixels, to exceed before the shift behavior will occur. */
  "shift-padding"?: FluentTeachingPopover["shiftPadding"];
  /** The amount of padding, in pixels, to exceed before the shift behavior will occur. */
  shiftPadding?: FluentTeachingPopover["shiftPadding"];
  /** The shift boundary describes clipping element(s) that overflow will be checked relative to when shifting. By default, the boundary includes overflow ancestors that will cause the element to be clipped. If needed, you can change the boundary by passing a reference to one or more elements to this property. */
  shiftBoundary?: FluentTeachingPopover["shiftBoundary"];
  /** The distance in pixels from which to offset the panel along its anchor. */
  skidding?: FluentTeachingPopover["skidding"];
  /** Determines how the popup is positioned. The `absolute` strategy works well in most cases, but if overflow is clipped, using a `fixed` position strategy can often workaround it. */
  strategy?: FluentTeachingPopover["strategy"];
  /** Syncs the popup's width or height to that of the anchor element. */
  sync?: FluentTeachingPopover["sync"];
  /** The auto-size boundary describes clipping element(s) that overflow will be checked relative to when resizing. By default, the boundary includes overflow ancestors that will cause the element to be clipped. If needed, you can change the boundary by passing a reference to one or more elements to this property. */
  autoSizeBoundary?: FluentTeachingPopover["autoSizeBoundary"];

  /** Emitted after the pop-over is closed and all transitions are complete. */
  "onpop-over-after-hide"?: (e: FluentTeachingPopoverElementEvent) => void;
  /** Emitted after the pop-over is visible and all transitions are complete. */
  "onpop-over-after-show"?: (e: FluentTeachingPopoverElementEvent) => void;
  /** Emitted when the pop-over closes. */
  "onpop-over-hide"?: (e: FluentTeachingPopoverElementEvent) => void;
  /** Emitted when the pop-over is shown. */
  "onpop-over-show"?: (e: FluentTeachingPopoverElementEvent) => void;
  /** @ignore */
  "onpopup-after-hide"?: (e: FluentTeachingPopoverElementEvent) => void;
  /** @ignore */
  "onpopup-after-show"?: (e: FluentTeachingPopoverElementEvent) => void;
  /** @ignore */
  "onpopup-hide"?: (e: FluentTeachingPopoverElementEvent) => void;
  /** Emitted before the pop-over is closed. This may occur by clicking the document outside of the pop-over, clicking the trigger button, pressing the escape key, or clicking the close button. */
  "onpopup-request-close"?: (
    e: FluentTeachingPopoverPopupRequestCloseElementEvent,
  ) => void;
  /** @ignore */
  "onpopup-show"?: (e: FluentTeachingPopoverElementEvent) => void;
  /** Emitted after the teaching popover is closed and all transitions are complete. */
  "onteaching-popover-after-hide"?: (
    e: FluentTeachingPopoverElementEvent,
  ) => void;
  /** Emitted after the teaching popover is visible and all transitions are complete. */
  "onteaching-popover-after-show"?: (
    e: FluentTeachingPopoverElementEvent,
  ) => void;
  /** Emitted when the teaching popover closes. */
  "onteaching-popover-hide"?: (e: FluentTeachingPopoverElementEvent) => void;
  /** Emitted before the teaching popover is closed. */
  "onteaching-popover-request-close"?: (
    e: FluentTeachingPopoverElementEvent,
  ) => void;
  /** Emitted when the teaching popover is shown. */
  "onteaching-popover-show"?: (e: FluentTeachingPopoverElementEvent) => void;
  /** PopupRepositionEvent. Emitted when the popup is repositioned. This event can fire a lot, so avoid putting expensive operations in your listener or consider debouncing it. */
  "onpopup-reposition"?: (e: FluentTeachingPopoverElementEvent) => void;
  /** Emitted when the component is ready. */
  onready?: (e: FluentTeachingPopoverElementEvent) => void;
};

export type FluentTeachingPopoverSolidJsProps = {
  /** Appearance of the pop over. */
  "prop:appearance"?: FluentTeachingPopover["appearance"];
  /** The amount of space between the arrow and the edges of the dialog. */
  "attr:arrow-offset"?: FluentTeachingPopover["arrowOffset"];
  /** The amount of space between the arrow and the edges of the dialog. */
  "prop:arrowOffset"?: FluentTeachingPopover["arrowOffset"];
  /** Set the popup to use a fixed position strategy. The default strategy works well in most cases, but if overflow is clipped, using a fixed position strategy can often workaround it. */
  "bool:fixed-placement"?: FluentTeachingPopover["fixedPlacement"];
  /** Set the popup to use a fixed position strategy. The default strategy works well in most cases, but if overflow is clipped, using a fixed position strategy can often workaround it. */
  "prop:fixedPlacement"?: FluentTeachingPopover["fixedPlacement"];
  /** The header text. Displays a string like "Tips" in caption1 strong style. */
  "attr:header-text"?: FluentTeachingPopover["headerText"];
  /** The header text. Displays a string like "Tips" in caption1 strong style. */
  "prop:headerText"?: FluentTeachingPopover["headerText"];
  /** The heading text. Alternatively, you can use the `heading` slot. */
  "prop:heading"?: FluentTeachingPopover["heading"];
  /** Hides the arrow. */
  "bool:hide-arrow"?: FluentTeachingPopover["hideArrow"];
  /** Hides the arrow. */
  "prop:hideArrow"?: FluentTeachingPopover["hideArrow"];
  /** The minimum amount of space allowed between the edge of the dialog and the edge of the viewport. */
  "attr:viewport-threshold"?: FluentTeachingPopover["viewportThreshold"];
  /** The minimum amount of space allowed between the edge of the dialog and the edge of the viewport. */
  "prop:viewportThreshold"?: FluentTeachingPopover["viewportThreshold"];
  /** The element the popup will be anchored to. If the anchor lives outside of the popup, you can provide its `id` or a reference to it here. If the anchor lives inside the popup, use the `anchor` slot instead. */
  "prop:anchor"?: FluentTeachingPopover["anchor"];
  /** Attaches an arrow to the popup. The arrow's size and color can be customized using the `--popup-arrow-size` and `--popup-arrow-color` custom properties. For additional customizations, you can also target the arrow using `::part(arrow)` in your stylesheet. */
  "prop:arrow"?: FluentTeachingPopover["arrow"];
  /** The amount of padding between the arrow and the edges of the popup. If the popup has a border-radius, for example, this will prevent it from overflowing the corners. */
  "attr:arrow-padding"?: FluentTeachingPopover["arrowPadding"];
  /** The amount of padding between the arrow and the edges of the popup. If the popup has a border-radius, for example, this will prevent it from overflowing the corners. */
  "prop:arrowPadding"?: FluentTeachingPopover["arrowPadding"];
  /** The placement of the arrow. */
  "attr:arrow-placement"?: FluentTeachingPopover["arrowPlacement"];
  /** The placement of the arrow. */
  "prop:arrowPlacement"?: FluentTeachingPopover["arrowPlacement"];
  /** When set, this will cause the popup to automatically resize itself to prevent it from overflowing. */
  "attr:auto-size"?: FluentTeachingPopover["autoSize"];
  /** When set, this will cause the popup to automatically resize itself to prevent it from overflowing. */
  "prop:autoSize"?: FluentTeachingPopover["autoSize"];
  /** The amount of padding, in pixels, to exceed before the auto-size behavior will occur. */
  "attr:auto-size-padding"?: FluentTeachingPopover["autoSizePadding"];
  /** The amount of padding, in pixels, to exceed before the auto-size behavior will occur. */
  "prop:autoSizePadding"?: FluentTeachingPopover["autoSizePadding"];
  /** Sets the role of the overlay content. */
  "attr:content-role"?: FluentTeachingPopover["contentRole"];
  /** Sets the role of the overlay content. */
  "prop:contentRole"?: FluentTeachingPopover["contentRole"];
  /** The dir global attribute is an enumerated attribute that indicates the directionality of the element's text. */
  "prop:dir"?: FluentTeachingPopover["dir"];
  /** The distance in pixels from which to offset the panel away from its anchor. */
  "prop:distance"?: FluentTeachingPopover["distance"];
  /** When set, placement of the popup will flip to the opposite site to keep it in view. You can use `flipFallbackPlacements` to further configure how the fallback placement is determined. */
  "prop:flip"?: FluentTeachingPopover["flip"];
  /** If the preferred placement doesn't fit, popup will be tested in these fallback placements until one fits. Must be a string of any number of placements separated by a space, e.g. "top bottom left". If no placement fits, the flip fallback strategy will be used instead. */
  "attr:flip-fallback-placements"?: FluentTeachingPopover["flipFallbackPlacements"];
  /** If the preferred placement doesn't fit, popup will be tested in these fallback placements until one fits. Must be a string of any number of placements separated by a space, e.g. "top bottom left". If no placement fits, the flip fallback strategy will be used instead. */
  "prop:flipFallbackPlacements"?: FluentTeachingPopover["flipFallbackPlacements"];
  /** When neither the preferred placement nor the fallback placements fit, this value will be used to determine whether the popup should be positioned as it was initially preferred or using the best available fit based on available space. */
  "attr:flip-fallback-strategy"?: FluentTeachingPopover["flipFallbackStrategy"];
  /** When neither the preferred placement nor the fallback placements fit, this value will be used to determine whether the popup should be positioned as it was initially preferred or using the best available fit based on available space. */
  "prop:flipFallbackStrategy"?: FluentTeachingPopover["flipFallbackStrategy"];
  /** The amount of padding, in pixels, to exceed before the flip behavior will occur. */
  "attr:flip-padding"?: FluentTeachingPopover["flipPadding"];
  /** The amount of padding, in pixels, to exceed before the flip behavior will occur. */
  "prop:flipPadding"?: FluentTeachingPopover["flipPadding"];
  /** The flip boundary describes clipping element(s) that overflow will be checked relative to when flipping. By default, the boundary includes overflow ancestors that will cause the element to be clipped. If needed, you can change the boundary by passing a reference to one or more elements to this property. */
  "prop:flipBoundary"?: FluentTeachingPopover["flipBoundary"];
  /** Provides keyboard focus trapping within the overlay content. */
  "bool:focus-trap"?: FluentTeachingPopover["focusTrap"];
  /** Provides keyboard focus trapping within the overlay content. */
  "prop:focusTrap"?: FluentTeachingPopover["focusTrap"];
  /** The `aria-label` of the popup for assistive technologies. */
  "prop:label"?: FluentTeachingPopover["label"];
  /** Indicates whether or not the component is open. Can be used in lieu of show/hide methods. */
  "prop:open"?: FluentTeachingPopover["open"];
  /** The preferred placement of the popup. Note that the actual placement will vary as configured to keep the panel inside of the viewport. */
  "prop:placement"?: FluentTeachingPopover["placement"];
  /** Moves the popup along the axis to keep it in view when clipped. */
  "prop:shift"?: FluentTeachingPopover["shift"];
  /** The amount of padding, in pixels, to exceed before the shift behavior will occur. */
  "attr:shift-padding"?: FluentTeachingPopover["shiftPadding"];
  /** The amount of padding, in pixels, to exceed before the shift behavior will occur. */
  "prop:shiftPadding"?: FluentTeachingPopover["shiftPadding"];
  /** The shift boundary describes clipping element(s) that overflow will be checked relative to when shifting. By default, the boundary includes overflow ancestors that will cause the element to be clipped. If needed, you can change the boundary by passing a reference to one or more elements to this property. */
  "prop:shiftBoundary"?: FluentTeachingPopover["shiftBoundary"];
  /** The distance in pixels from which to offset the panel along its anchor. */
  "prop:skidding"?: FluentTeachingPopover["skidding"];
  /** Determines how the popup is positioned. The `absolute` strategy works well in most cases, but if overflow is clipped, using a `fixed` position strategy can often workaround it. */
  "prop:strategy"?: FluentTeachingPopover["strategy"];
  /** Syncs the popup's width or height to that of the anchor element. */
  "prop:sync"?: FluentTeachingPopover["sync"];
  /** The auto-size boundary describes clipping element(s) that overflow will be checked relative to when resizing. By default, the boundary includes overflow ancestors that will cause the element to be clipped. If needed, you can change the boundary by passing a reference to one or more elements to this property. */
  "prop:autoSizeBoundary"?: FluentTeachingPopover["autoSizeBoundary"];
  /** Emitted after the pop-over is closed and all transitions are complete. */
  "on:pop-over-after-hide"?: (e: FluentTeachingPopoverElementEvent) => void;
  /** Emitted after the pop-over is visible and all transitions are complete. */
  "on:pop-over-after-show"?: (e: FluentTeachingPopoverElementEvent) => void;
  /** Emitted when the pop-over closes. */
  "on:pop-over-hide"?: (e: FluentTeachingPopoverElementEvent) => void;
  /** Emitted when the pop-over is shown. */
  "on:pop-over-show"?: (e: FluentTeachingPopoverElementEvent) => void;
  /** @ignore */
  "on:popup-after-hide"?: (e: FluentTeachingPopoverElementEvent) => void;
  /** @ignore */
  "on:popup-after-show"?: (e: FluentTeachingPopoverElementEvent) => void;
  /** @ignore */
  "on:popup-hide"?: (e: FluentTeachingPopoverElementEvent) => void;
  /** Emitted before the pop-over is closed. This may occur by clicking the document outside of the pop-over, clicking the trigger button, pressing the escape key, or clicking the close button. */
  "on:popup-request-close"?: (
    e: FluentTeachingPopoverPopupRequestCloseElementEvent,
  ) => void;
  /** @ignore */
  "on:popup-show"?: (e: FluentTeachingPopoverElementEvent) => void;
  /** Emitted after the teaching popover is closed and all transitions are complete. */
  "on:teaching-popover-after-hide"?: (
    e: FluentTeachingPopoverElementEvent,
  ) => void;
  /** Emitted after the teaching popover is visible and all transitions are complete. */
  "on:teaching-popover-after-show"?: (
    e: FluentTeachingPopoverElementEvent,
  ) => void;
  /** Emitted when the teaching popover closes. */
  "on:teaching-popover-hide"?: (e: FluentTeachingPopoverElementEvent) => void;
  /** Emitted before the teaching popover is closed. */
  "on:teaching-popover-request-close"?: (
    e: FluentTeachingPopoverElementEvent,
  ) => void;
  /** Emitted when the teaching popover is shown. */
  "on:teaching-popover-show"?: (e: FluentTeachingPopoverElementEvent) => void;
  /** PopupRepositionEvent. Emitted when the popup is repositioned. This event can fire a lot, so avoid putting expensive operations in your listener or consider debouncing it. */
  "on:popup-reposition"?: (e: FluentTeachingPopoverElementEvent) => void;
  /** Emitted when the component is ready. */
  "on:ready"?: (e: FluentTeachingPopoverElementEvent) => void;

  /** Set the innerHTML of the element */
  innerHTML?: string;
  /** Set the textContent of the element */
  textContent?: string | number;
};

/** `FluentTextArea` component event */
export type FluentTextAreaElementEvent<E = Event> = TypedEvent<
  FluentTextArea,
  E
>;

export type FluentTextAreaProps = {
  /** The `appearance` prop can change how the text area is filled */
  appearance?: FluentTextArea["appearance"];
  /** Controls the size of the text area. */
  size?: FluentTextArea["size"];
  /** Controls whether and how text input is automatically capitalized as it is entered/edited by the user. */
  autocapitalize?: FluentTextArea["autocapitalize"];
  /** This attribute specifies whether the browser can automatically fill in the control's value. */
  autocomplete?: FluentTextArea["autocomplete"];
  /** Focus on the input on page load. */
  autofocus?: FluentTextArea["autofocus"];
  /** The dir global attribute is an enumerated attribute that indicates the directionality of the element's text. */
  dir?: FluentTextArea["dir"];
  /** Disables the input. */
  disabled?: FluentTextArea["disabled"];
  /** Used to customize the label or icon of the Enter key on virtual keyboards. */
  enterkeyhint?: FluentTextArea["enterkeyhint"];
  /** The input's error message. */
  "error-message"?: FluentTextArea["errorMessage"];
  /** The input's error message. */
  errorMessage?: FluentTextArea["errorMessage"];
  /** The input's help text. Alternatively, you can use the help-text slot. */
  "help-text"?: FluentTextArea["helpText"];
  /** The input's help text. Alternatively, you can use the help-text slot. */
  helpText?: FluentTextArea["helpText"];
  /** Hides the input label and help text. */
  "hide-label"?: FluentTextArea["hideLabel"];
  /** Hides the input label and help text. */
  hideLabel?: FluentTextArea["hideLabel"];
  /** Hints at the type of data that might be entered by the user while editing the element or its contents. */
  inputmode?: FluentTextArea["inputmode"];
  /** This will be true when the control is in an invalid state. Validity is determined by the `required` prop. */
  invalid?: FluentTextArea["invalid"];
  /** The input's label. If you need to display HTML, you can use the `label` slot instead. */
  label?: FluentTextArea["label"];
  /** The position of the label */
  "label-position"?: FluentTextArea["labelPosition"];
  /** The position of the label */
  labelPosition?: FluentTextArea["labelPosition"];
  /** The maximum length of input that will be considered valid. */
  maxlength?: FluentTextArea["maxlength"];
  /** The minimum length of input that will be considered valid. */
  minlength?: FluentTextArea["minlength"];
  /** The input's name attribute. */
  name?: FluentTextArea["name"];
  /** The textarea's placeholder text. */
  placeholder?: FluentTextArea["placeholder"];
  /** Makes the input readonly. */
  readonly?: FluentTextArea["readonly"];
  /** Makes the input a required field. */
  required?: FluentTextArea["required"];
  /** Controls how the textarea can be resized. */
  resize?: FluentTextArea["resize"];
  /** The number of rows to display by default. */
  rows?: FluentTextArea["rows"];
  /** The input's value attribute. */
  value?: FluentTextArea["value"];

  /** Emitted when the control loses focus. */
  onblur?: (e: FluentTextAreaElementEvent) => void;
  /** Emitted when an alteration to the control's value is committed by the user. */
  onchange?: (e: FluentTextAreaElementEvent) => void;
  /** Emitted when the control gains focus. */
  onfocus?: (e: FluentTextAreaElementEvent) => void;
  /** Emitted when the control receives input and its value changes. */
  oninput?: (e: FluentTextAreaElementEvent) => void;
  /** Emitted when a key is pressed down while the control is focused. */
  onkeydown?: (e: FluentTextAreaElementEvent) => void;
  /** Emitted when the component is ready. */
  onready?: (e: FluentTextAreaElementEvent) => void;
};

export type FluentTextAreaSolidJsProps = {
  /** The `appearance` prop can change how the text area is filled */
  "prop:appearance"?: FluentTextArea["appearance"];
  /** Controls the size of the text area. */
  "prop:size"?: FluentTextArea["size"];
  /** Controls whether and how text input is automatically capitalized as it is entered/edited by the user. */
  "prop:autocapitalize"?: FluentTextArea["autocapitalize"];
  /** This attribute specifies whether the browser can automatically fill in the control's value. */
  "prop:autocomplete"?: FluentTextArea["autocomplete"];
  /** Focus on the input on page load. */
  "prop:autofocus"?: FluentTextArea["autofocus"];
  /** The dir global attribute is an enumerated attribute that indicates the directionality of the element's text. */
  "prop:dir"?: FluentTextArea["dir"];
  /** Disables the input. */
  "prop:disabled"?: FluentTextArea["disabled"];
  /** Used to customize the label or icon of the Enter key on virtual keyboards. */
  "prop:enterkeyhint"?: FluentTextArea["enterkeyhint"];
  /** The input's error message. */
  "attr:error-message"?: FluentTextArea["errorMessage"];
  /** The input's error message. */
  "prop:errorMessage"?: FluentTextArea["errorMessage"];
  /** The input's help text. Alternatively, you can use the help-text slot. */
  "attr:help-text"?: FluentTextArea["helpText"];
  /** The input's help text. Alternatively, you can use the help-text slot. */
  "prop:helpText"?: FluentTextArea["helpText"];
  /** Hides the input label and help text. */
  "bool:hide-label"?: FluentTextArea["hideLabel"];
  /** Hides the input label and help text. */
  "prop:hideLabel"?: FluentTextArea["hideLabel"];
  /** Hints at the type of data that might be entered by the user while editing the element or its contents. */
  "prop:inputmode"?: FluentTextArea["inputmode"];
  /** This will be true when the control is in an invalid state. Validity is determined by the `required` prop. */
  "prop:invalid"?: FluentTextArea["invalid"];
  /** The input's label. If you need to display HTML, you can use the `label` slot instead. */
  "prop:label"?: FluentTextArea["label"];
  /** The position of the label */
  "attr:label-position"?: FluentTextArea["labelPosition"];
  /** The position of the label */
  "prop:labelPosition"?: FluentTextArea["labelPosition"];
  /** The maximum length of input that will be considered valid. */
  "prop:maxlength"?: FluentTextArea["maxlength"];
  /** The minimum length of input that will be considered valid. */
  "prop:minlength"?: FluentTextArea["minlength"];
  /** The input's name attribute. */
  "prop:name"?: FluentTextArea["name"];
  /** The textarea's placeholder text. */
  "prop:placeholder"?: FluentTextArea["placeholder"];
  /** Makes the input readonly. */
  "prop:readonly"?: FluentTextArea["readonly"];
  /** Makes the input a required field. */
  "prop:required"?: FluentTextArea["required"];
  /** Controls how the textarea can be resized. */
  "prop:resize"?: FluentTextArea["resize"];
  /** The number of rows to display by default. */
  "prop:rows"?: FluentTextArea["rows"];
  /** The input's value attribute. */
  "prop:value"?: FluentTextArea["value"];
  /** Emitted when the control loses focus. */
  "on:blur"?: (e: FluentTextAreaElementEvent) => void;
  /** Emitted when an alteration to the control's value is committed by the user. */
  "on:change"?: (e: FluentTextAreaElementEvent) => void;
  /** Emitted when the control gains focus. */
  "on:focus"?: (e: FluentTextAreaElementEvent) => void;
  /** Emitted when the control receives input and its value changes. */
  "on:input"?: (e: FluentTextAreaElementEvent) => void;
  /** Emitted when a key is pressed down while the control is focused. */
  "on:keydown"?: (e: FluentTextAreaElementEvent) => void;
  /** Emitted when the component is ready. */
  "on:ready"?: (e: FluentTextAreaElementEvent) => void;

  /** Set the innerHTML of the element */
  innerHTML?: string;
  /** Set the textContent of the element */
  textContent?: string | number;
};

/** `FluentToolbar` component event */
export type FluentToolbarElementEvent<E = Event> = TypedEvent<FluentToolbar, E>;

export type FluentToolbarProps = {
  /**  */
  anchor?: FluentToolbar["anchor"];
  /** Creates a floating toolbar */
  floating?: FluentToolbar["floating"];
  /** The toolbar's height (default medium) */
  size?: FluentToolbar["size"];
  /** The dir global attribute is an enumerated attribute that indicates the directionality of the element's text. */
  dir?: FluentToolbar["dir"];
  /** A label to use for the button group's aria-label attribute. */
  label?: FluentToolbar["label"];
  /** When set to 'single', only one button in the group can be selected at a time, multiple buttons can be selected when set to 'multiple' */
  select?: FluentToolbar["select"];
  /** Splits the buttons in the group by removing gap and border radius */
  split?: FluentToolbar["split"];
  /** When set, the button group will behave like a toolbar with a roving tab index, arrow keyboard interaction, and a role of toolbar */
  toolbar?: FluentToolbar["toolbar"];
  /** Vertically stacks the buttons in the group */
  vertical?: FluentToolbar["vertical"];

  /** For select toolbars, emitted when an item is selected. */
  "onitem-selected"?: (e: FluentToolbarElementEvent) => void;
  /** Listens for change events from child buttons when their state changes. */
  onchange?: (e: FluentToolbarElementEvent) => void;
  /** Emitted when the component is ready. */
  onready?: (e: FluentToolbarElementEvent) => void;
};

export type FluentToolbarSolidJsProps = {
  /**  */
  "prop:anchor"?: FluentToolbar["anchor"];
  /** Creates a floating toolbar */
  "prop:floating"?: FluentToolbar["floating"];
  /** The toolbar's height (default medium) */
  "prop:size"?: FluentToolbar["size"];
  /** The dir global attribute is an enumerated attribute that indicates the directionality of the element's text. */
  "prop:dir"?: FluentToolbar["dir"];
  /** A label to use for the button group's aria-label attribute. */
  "prop:label"?: FluentToolbar["label"];
  /** When set to 'single', only one button in the group can be selected at a time, multiple buttons can be selected when set to 'multiple' */
  "prop:select"?: FluentToolbar["select"];
  /** Splits the buttons in the group by removing gap and border radius */
  "prop:split"?: FluentToolbar["split"];
  /** When set, the button group will behave like a toolbar with a roving tab index, arrow keyboard interaction, and a role of toolbar */
  "prop:toolbar"?: FluentToolbar["toolbar"];
  /** Vertically stacks the buttons in the group */
  "prop:vertical"?: FluentToolbar["vertical"];
  /** For select toolbars, emitted when an item is selected. */
  "on:item-selected"?: (e: FluentToolbarElementEvent) => void;
  /** Listens for change events from child buttons when their state changes. */
  "on:change"?: (e: FluentToolbarElementEvent) => void;
  /** Emitted when the component is ready. */
  "on:ready"?: (e: FluentToolbarElementEvent) => void;

  /** Set the innerHTML of the element */
  innerHTML?: string;
  /** Set the textContent of the element */
  textContent?: string | number;
};

/** `FluentTooltip` component event */
export type FluentTooltipElementEvent<E = Event> = TypedEvent<FluentTooltip, E>;

export type FluentTooltipProps = {
  /** The tooltip's visual appearance. */
  appearance?: FluentTooltip["appearance"];
  /** When the anchor element is separate from the popup, provide its ID or a reference to the anchor element. */
  anchor?: FluentTooltip["anchor"];
  /** Attaches an arrow pointing to the tooltip. */
  arrow?: FluentTooltip["arrow"];
  /** The content to display inside the tooltip. You can use `content` slot instead if you need text formatting. */
  content?: FluentTooltip["content"];
  /** The dir global attribute is an enumerated attribute that indicates the directionality of the element's text. */
  dir?: FluentTooltip["dir"];
  /** Disables/enables the tooltip */
  disabled?: FluentTooltip["disabled"];
  /** The distance in pixels from which to offset the tooltip away from its target. */
  distance?: FluentTooltip["distance"];
  /** Enable this option to prevent the tooltip from being clipped when the component is placed inside a container with `overflow: auto|hidden|scroll`. */
  "fixed-placement"?: FluentTooltip["fixedPlacement"];
  /** Enable this option to prevent the tooltip from being clipped when the component is placed inside a container with `overflow: auto|hidden|scroll`. */
  fixedPlacement?: FluentTooltip["fixedPlacement"];
  /** Indicates whether or not the component is open. Can be used in lieu of show/hide methods. */
  open?: FluentTooltip["open"];
  /** The preferred placement of the tooltip. Note that the actual placement may vary as needed to keep the tooltip inside of the viewport. */
  placement?: FluentTooltip["placement"];
  /** The distance in pixels from which to offset the tooltip along its target. */
  skidding?: FluentTooltip["skidding"];
  /** Controls how the tooltip is activated. Possible options include `click`, `hover`, `focus`, and `manual`. Multiple options can be passed by separating them with a space. When manual is used, the tooltip must be activated programmatically. */
  trigger?: FluentTooltip["trigger"];

  /** Emitted when the component has completed its initial render. */
  onready?: (e: FluentTooltipElementEvent) => void;
  /** Emitted after the tooltip has hidden and all animations are complete. */
  "ontooltip-after-hide"?: (e: FluentTooltipElementEvent) => void;
  /** Emitted after the tooltip has shown and all animations are complete. */
  "ontooltip-after-show"?: (e: FluentTooltipElementEvent) => void;
  /** Emitted when the tooltip begins to hide. */
  "ontooltip-hide"?: (e: FluentTooltipElementEvent) => void;
  /** Emitted when the tooltip begins to show. */
  "ontooltip-show"?: (e: FluentTooltipElementEvent) => void;
};

export type FluentTooltipSolidJsProps = {
  /** The tooltip's visual appearance. */
  "prop:appearance"?: FluentTooltip["appearance"];
  /** When the anchor element is separate from the popup, provide its ID or a reference to the anchor element. */
  "prop:anchor"?: FluentTooltip["anchor"];
  /** Attaches an arrow pointing to the tooltip. */
  "prop:arrow"?: FluentTooltip["arrow"];
  /** The content to display inside the tooltip. You can use `content` slot instead if you need text formatting. */
  "prop:content"?: FluentTooltip["content"];
  /** The dir global attribute is an enumerated attribute that indicates the directionality of the element's text. */
  "prop:dir"?: FluentTooltip["dir"];
  /** Disables/enables the tooltip */
  "prop:disabled"?: FluentTooltip["disabled"];
  /** The distance in pixels from which to offset the tooltip away from its target. */
  "prop:distance"?: FluentTooltip["distance"];
  /** Enable this option to prevent the tooltip from being clipped when the component is placed inside a container with `overflow: auto|hidden|scroll`. */
  "bool:fixed-placement"?: FluentTooltip["fixedPlacement"];
  /** Enable this option to prevent the tooltip from being clipped when the component is placed inside a container with `overflow: auto|hidden|scroll`. */
  "prop:fixedPlacement"?: FluentTooltip["fixedPlacement"];
  /** Indicates whether or not the component is open. Can be used in lieu of show/hide methods. */
  "prop:open"?: FluentTooltip["open"];
  /** The preferred placement of the tooltip. Note that the actual placement may vary as needed to keep the tooltip inside of the viewport. */
  "prop:placement"?: FluentTooltip["placement"];
  /** The distance in pixels from which to offset the tooltip along its target. */
  "prop:skidding"?: FluentTooltip["skidding"];
  /** Controls how the tooltip is activated. Possible options include `click`, `hover`, `focus`, and `manual`. Multiple options can be passed by separating them with a space. When manual is used, the tooltip must be activated programmatically. */
  "prop:trigger"?: FluentTooltip["trigger"];
  /** Emitted when the component has completed its initial render. */
  "on:ready"?: (e: FluentTooltipElementEvent) => void;
  /** Emitted after the tooltip has hidden and all animations are complete. */
  "on:tooltip-after-hide"?: (e: FluentTooltipElementEvent) => void;
  /** Emitted after the tooltip has shown and all animations are complete. */
  "on:tooltip-after-show"?: (e: FluentTooltipElementEvent) => void;
  /** Emitted when the tooltip begins to hide. */
  "on:tooltip-hide"?: (e: FluentTooltipElementEvent) => void;
  /** Emitted when the tooltip begins to show. */
  "on:tooltip-show"?: (e: FluentTooltipElementEvent) => void;

  /** Set the innerHTML of the element */
  innerHTML?: string;
  /** Set the textContent of the element */
  textContent?: string | number;
};

/** `FluentTreeItem` component event */
export type FluentTreeItemElementEvent<E = Event> = TypedEvent<
  FluentTreeItem,
  E
>;

export type FluentTreeItemProps = {
  /** Whether the tree item is disabled. */
  disabled?: FluentTreeItem["disabled"];
  /** The layout style of the tree item. */
  layout?: FluentTreeItem["layout"];
  /** Whether the tree item defers loading its children until expansion. */
  lazy?: FluentTreeItem["lazy"];
  /** True while an async lazy load is in progress. */
  loading?: FluentTreeItem["loading"];
  /** Whether the tree item is selected. */
  selected?: FluentTreeItem["selected"];
  /** The tertiary text (ignored in default layout). */
  "tertiary-text"?: FluentTreeItem["tertiaryText"];
  /** The tertiary text (ignored in default layout). */
  tertiaryText?: FluentTreeItem["tertiaryText"];
  /** Whether a persona tree item is unread */
  unread?: FluentTreeItem["unread"];
  /** Stable identifier for this item.
If omitted, a deterministic path-based id is generated (for example: "0/2/1").
The path is derived from the index at each level of slotted siblings. */
  value?: FluentTreeItem["value"];
  /** The dir global attribute is an enumerated attribute that indicates the directionality of the element's text. */
  dir?: FluentTreeItem["dir"];
  /** Indicates whether or not the component is open. Can be used in lieu of show/hide methods. */
  open?: FluentTreeItem["open"];
  /** Internal flag used by the owning tree to suppress 'tree-item-selected-change'
when the tree is programmatically syncing selection state. */
  suppressSelectedEvent?: FluentTreeItem["suppressSelectedEvent"];

  /** Emitted when a lazy tree item needs to load its children. */
  "ontree-item-lazy-load"?: (e: FluentTreeItemElementEvent) => void;
  /** Emitted when the open state changes. */
  "ontree-item-open-change"?: (e: FluentTreeItemElementEvent) => void;
  /** Emitted when the selected state changes. */
  "ontree-item-selected-change"?: (e: FluentTreeItemElementEvent) => void;
  /** Emitted when the component is ready. */
  onready?: (e: FluentTreeItemElementEvent) => void;
};

export type FluentTreeItemSolidJsProps = {
  /** Whether the tree item is disabled. */
  "prop:disabled"?: FluentTreeItem["disabled"];
  /** The layout style of the tree item. */
  "prop:layout"?: FluentTreeItem["layout"];
  /** Whether the tree item defers loading its children until expansion. */
  "prop:lazy"?: FluentTreeItem["lazy"];
  /** True while an async lazy load is in progress. */
  "prop:loading"?: FluentTreeItem["loading"];
  /** Whether the tree item is selected. */
  "prop:selected"?: FluentTreeItem["selected"];
  /** The tertiary text (ignored in default layout). */
  "attr:tertiary-text"?: FluentTreeItem["tertiaryText"];
  /** The tertiary text (ignored in default layout). */
  "prop:tertiaryText"?: FluentTreeItem["tertiaryText"];
  /** Whether a persona tree item is unread */
  "prop:unread"?: FluentTreeItem["unread"];
  /** Stable identifier for this item.
If omitted, a deterministic path-based id is generated (for example: "0/2/1").
The path is derived from the index at each level of slotted siblings. */
  "prop:value"?: FluentTreeItem["value"];
  /** The dir global attribute is an enumerated attribute that indicates the directionality of the element's text. */
  "prop:dir"?: FluentTreeItem["dir"];
  /** Indicates whether or not the component is open. Can be used in lieu of show/hide methods. */
  "prop:open"?: FluentTreeItem["open"];
  /** Internal flag used by the owning tree to suppress 'tree-item-selected-change'
when the tree is programmatically syncing selection state. */
  "prop:suppressSelectedEvent"?: FluentTreeItem["suppressSelectedEvent"];
  /** Emitted when a lazy tree item needs to load its children. */
  "on:tree-item-lazy-load"?: (e: FluentTreeItemElementEvent) => void;
  /** Emitted when the open state changes. */
  "on:tree-item-open-change"?: (e: FluentTreeItemElementEvent) => void;
  /** Emitted when the selected state changes. */
  "on:tree-item-selected-change"?: (e: FluentTreeItemElementEvent) => void;
  /** Emitted when the component is ready. */
  "on:ready"?: (e: FluentTreeItemElementEvent) => void;

  /** Set the innerHTML of the element */
  innerHTML?: string;
  /** Set the textContent of the element */
  textContent?: string | number;
};

/** `FluentTree` component event */
export type FluentTreeElementEvent<E = Event> = TypedEvent<FluentTree, E>;

export type FluentTreeProps = {
  /** The visual appearance of the tree. */
  appearance?: FluentTree["appearance"];
  /** Whether the tree is disabled. */
  disabled?: FluentTree["disabled"];
  /** Which tree items can be selected (`all` items or only `leaf` items). */
  selectable?: FluentTree["selectable"];
  /** The selection mode for tree items. */
  "selection-mode"?: FluentTree["selectionMode"];
  /** The selection mode for tree items. */
  selectionMode?: FluentTree["selectionMode"];
  /** The size of the tree items. */
  size?: FluentTree["size"];
  /** The dir global attribute is an enumerated attribute that indicates the directionality of the element's text. */
  dir?: FluentTree["dir"];
  /** Flag to prevent re-entrant selection updates during sync operations */
  isUpdatingSelection?: FluentTree["isUpdatingSelection"];

  /** Emitted when the component is ready. */
  onready?: (e: FluentTreeElementEvent) => void;
};

export type FluentTreeSolidJsProps = {
  /** The visual appearance of the tree. */
  "prop:appearance"?: FluentTree["appearance"];
  /** Whether the tree is disabled. */
  "prop:disabled"?: FluentTree["disabled"];
  /** Which tree items can be selected (`all` items or only `leaf` items). */
  "prop:selectable"?: FluentTree["selectable"];
  /** The selection mode for tree items. */
  "attr:selection-mode"?: FluentTree["selectionMode"];
  /** The selection mode for tree items. */
  "prop:selectionMode"?: FluentTree["selectionMode"];
  /** The size of the tree items. */
  "prop:size"?: FluentTree["size"];
  /** The dir global attribute is an enumerated attribute that indicates the directionality of the element's text. */
  "prop:dir"?: FluentTree["dir"];
  /** Flag to prevent re-entrant selection updates during sync operations */
  "prop:isUpdatingSelection"?: FluentTree["isUpdatingSelection"];
  /** Emitted when the component is ready. */
  "on:ready"?: (e: FluentTreeElementEvent) => void;

  /** Set the innerHTML of the element */
  innerHTML?: string;
  /** Set the textContent of the element */
  textContent?: string | number;
};

export type CustomElements = {
  /**
   * An accordion item is a single selectable item in an accordion. It is used to create a collapsible section of content.
   *
   * ## Attributes & Properties
   *
   * Component attributes and properties that can be applied to the element or by using JavaScript.
   *
   * - `dir`: The dir global attribute is an enumerated attribute that indicates the directionality of the element's text.
   * - `disabled`: Disables the emitted click event.
   * - `expand-icon-position`/`expandIconPosition`: Determines whether the expand icon position: 'start' or 'end'.
   * - `heading`: The content of the toggle element. Can be used in lieu of the slot if only a string is needed.
   * - `heading-level`/`headingLevel`: The header level value (1-6) for summary, when summary is rendered as a header.
   * - `open`: Indicates whether or not the component is open. Can be used in lieu of show/hide methods.
   *
   * ## Events
   *
   * Events that will be emitted by the component.
   *
   * - `accordion-item-open-change`: Dispatched when the accordion item is expanded or collapsed.
   * - `ready`: Emitted when the component is ready.
   *
   * ## Slots
   *
   * Areas where markup can be added to the component.
   *
   * - `(default)`: The collapsible content of the accordion item.
   * - `collapse-icon`: Custom collapse icon. If no icon is provided, a default icon will be used.
   * - `end`: Content rendered after the content in the toggle element
   * - `expand-icon`: Custom expand icon. If no icon is provided, a default icon will be used.
   * - `heading`: The content of the toggle element.
   * - `start`: Content rendered before the content in the toggle element
   *
   * ## Methods
   *
   * Methods that can be called to access component functionality.
   *
   * - `hide() => void`: Hides/closes the component.
   * - `show() => void`: Shows/opens the component.
   * - `toggle() => void`: Shows or hides the component depending on whether it is currently visible.
   *
   * ## CSS Custom Properties
   *
   * CSS variables available for styling the component.
   *
   * - `--accordion-item-disabled-fg-color`: The foreground color when the accordion item is disabled. (default: `undefined`)
   * - `--accordion-item-fg-color`: The foreground color of the accordion item. (default: `undefined`)
   * - `--accordion-item-focus-border-color`: The border color when the accordion item is focused. (default: `undefined`)
   * - `--accordion-item-icon-down-start-transform`: The transform applied to the expand/collapse icon. (default: `undefined`)
   * - `--accordion-item-border-width`: Sets border width. (default: `undefined`)
   * - `--accordion-item-focus-width`: Sets focus width. (default: `undefined`)
   * - `--accordion-item-font-size`: Sets font size. (default: `undefined`)
   * - `--accordion-item-font-weight`: Sets font weight. (default: `undefined`)
   * - `--accordion-item-line-height`: Sets the line height of accordion-item. (default: `undefined`)
   * - `--accordion-item-padding-y`: Sets vertical padding. (default: `undefined`)
   * - `--accordion-item-padding-x`: Sets horizontal padding. (default: `undefined`)
   * - `--accordion-item-bg-color`: Sets background color. (default: `undefined`)
   * - `--accordion-item-border-color`: Sets border color. (default: `undefined`)
   * - `--accordion-item-disabled-bg-color`: Sets background color of accordion-item when disabled. (default: `undefined`)
   * - `--accordion-item-disabled-border-color`: Sets border color of accordion-item when disabled. (default: `undefined`)
   * - `--accordion-item-hover-bg-color`: Sets background color of accordion-item when hovered. (default: `undefined`)
   * - `--accordion-item-hover-border-color`: Sets border color of accordion-item when hovered. (default: `undefined`)
   * - `--accordion-item-hover-fg-color`: Sets foreground color of accordion-item when hovered. (default: `undefined`)
   * - `--accordion-item-focus-bg-color`: Sets background color of accordion-item when focused. (default: `undefined`)
   * - `--accordion-item-focus-fg-color`: Sets foreground color of accordion-item when focused. (default: `undefined`)
   * - `--accordion-item-active-bg-color`: Sets background color of accordion-item when active. (default: `undefined`)
   * - `--accordion-item-active-border-color`: Sets border color of accordion-item when active. (default: `undefined`)
   * - `--accordion-item-active-fg-color`: Sets foreground color of accordion-item when active. (default: `undefined`)
   * - `--accordion-item-indicator-open-transition`: Transition for the icon when opening an accordion item (default: `undefined`)
   * - `--accordion-item-indicator-close-transition`: Transition for the icon when closing an accordion item (default: `undefined`)
   * - `--accordion-item-open-transition`: Transition for the content when opening an accordion item (default: `undefined`)
   * - `--accordion-item-close-transition`: Transition for the content when closing an accordion item (default: `undefined`)
   * - `--accordion-item-icon-collapsed-transform`: Sets the transform for the orientation of the icon when collapsed. (default: `undefined`)
   * - `--accordion-item-icon-expanded-transform`: Sets the transform for the orientation of the icon when expanded. (default: `undefined`)
   * - `--accordion-item-bottom-border-color`: The bottom border color of the accordion item. (default: `undefined`)
   * - `--accordion-item-animation-duration`: The duration of the accordion item animation. (default: `undefined`)
   * - `--accordion-item-animation-timing-function`: The timing function of the accordion item animation. (default: `undefined`)
   * - `--accordion-item-icon-transition`: The transition for the icon when the state changes. (default: `undefined`)
   * - `--accordion-item-icon-down-end-transform`: The starting transform for the down icon when the icon position is 'end'. (default: `undefined`)
   *
   * ## CSS Parts
   *
   * Custom selectors for styling elements within the component.
   *
   * - `accordion-item-base`: The wrapper element.
   * - `accordion-item-chevron`: The expand/collapse icon.
   * - `accordion-item-end`: The end slot container.
   * - `accordion-item-heading`: The heading element.
   * - `accordion-item-icon`: The wrapper element for the expand/collapse icon.
   * - `accordion-item-start`: The start slot container.
   * - `accordion-item-summary`: The summary element.
   */
  "fui-accordion-item": Partial<
    FluentAccordionItemProps & BaseProps<FluentAccordionItem> & BaseEvents
  >;

  /**
   * An accordion allows users to toggle the display of content by expanding or collapsing sections.
   *
   * ## Attributes & Properties
   *
   * Component attributes and properties that can be applied to the element or by using JavaScript.
   *
   * - `size`: Sets the size of the accordion and accepts predefined size values.
   * It reflects its value to the attribute for styling purposes. The available sizes are:
   * - 'small': Sets the accordion to a small size.
   * - 'medium': Sets the accordion to a medium size. This is the default size.
   * - 'large': Sets the accordion to a large size.
   * - 'extra-large': Sets the accordion to an extra-large size.
   * - `dir`: The dir global attribute is an enumerated attribute that indicates the directionality of the element's text.
   * - `open-single`/`openSingle`: If set, allows only one child accordion-item to be open at a time.
   *
   * ## Events
   *
   * Events that will be emitted by the component.
   *
   * - `ready`: Emitted when the component is ready.
   *
   * ## Slots
   *
   * Areas where markup can be added to the component.
   *
   * - `(default)`: The default slot where accordion items are placed.
   *
   * ## CSS Custom Properties
   *
   * CSS variables available for styling the component.
   *
   * - `--accordion-top-border-color`: Sets the border top color of the accordion. (default: `undefined`)
   */
  "fui-accordion": Partial<
    FluentAccordionProps & BaseProps<FluentAccordion> & BaseEvents
  >;

  /**
   * The AI Chat component is a chat window that allows users to ask questions and receive responses. It can be used with any backend service that can provide responses to user input.
   *
   * ## Attributes & Properties
   *
   * Component attributes and properties that can be applied to the element or by using JavaScript.
   *
   * - `allow-input-over-maxlength`/`allowInputOverMaxlength`: Allows user to type in input when the input length is longer than the maxlength.
   * - `citation-label`/`citationLabel`: The label of the citation button with a number in it used by assistive technologies.
   * - `disable-input`/`disableInput`: Disables the input and submission button so that users are not able to add input to the chat window.
   * - `error-message`/`errorMessage`: The error message of the input.
   * - `heading`: The heading in the response chat.
   * - `hide-response-count-until-remaining`/`hideResponseCountUntilRemaining`: The number of remaining responses in the conversation before the reponse count start showing.
   * - `hide-stop-generation-button`/`hideStopGenerationButton`: Hides empty state.
   * - `inputLabel`: The label used by assistive technologies for the input field.
   * - `label`: The label used by assistive technologies.
   * - `loading`: Enables the loading state of the component.
   * - `loading-label`/`loadingLabel`: The default progress text in loading.
   * - `loading-stop-generation-button-label`/`stopGenerationButtonLabel`: The label of the stop generation button in the loading state.
   * - `max-response-count`/`maxResponseCount`: The maximum number of responses in the conversation.
   * - `maxlength`: The maximum number of characters allowed for the input.
   * - `message-label`/`messageLabel`: The label for the AI Chat messages for assistive technologies before reading the content of the message.
   * - `placeholder`: The placeholder text for the input.
   * - `prompt-guide`/`promptGuide`: Show the prompt guide button. This will also hide the refresh button.
   * - `regenerate-button-label`/`RegenerateButtonLabel`: The label of the regeneration button after the loading state.
   * - `save-transcript`/`saveTranscript`: Save the in sessionStorage and restore it when the component is reloaded.
   * - `send-icon-label`/`sendIconLabel`: The label of the send icon in the input used by assistive technologies.
   * - `suggestions-label`/`suggestionsLabel`: The label for the suggestions for assistive technologies before reading the content of the suggestions.
   * - `dir`: The dir global attribute is an enumerated attribute that indicates the directionality of the element's text.
   * - `inputCount`: The number of user inputs that have occurred in this conversation. (property only) (readonly)
   * - `responseCount`: The number of responses that have occurred in this conversation. (property only) (readonly)
   * - `suggestions`: The placeholder text for the input. (property only)
   * - `transcript`: A record of the conversation. (property only)
   *
   * ## Events
   *
   * Events that will be emitted by the component.
   *
   * - `ai-chat-action`: Emitted when the user clicks on an actionable insight.
   * - `ai-chat-cancel`: Emitted when the user clicks on the stop generation button.
   * - `ai-chat-feedback`: Emitted when the user clicks on feedback options.
   * - `ai-chat-input`: Emitted when the user submits a question or request.
   * - `ai-chat-prompt-guide`: Emitted when the user clicks the prompt guide button.
   * - `ai-chat-regenerate`: Emitted when the user clicks on the regenerate button.
   * - `ready`: Emitted when the component is ready.
   *
   * ## Slots
   *
   * Areas where markup can be added to the component.
   *
   * - `[promptId]-body`: A dynamic slot use to add rich content to a response body in place of a response `value`.
   * - `[promptId]-feedback`: A dynamic slot use to add rich content to a response in place of the default feedback control.
   * - `[promptId]-response-count-message`: A dynamic slot for adding your own content for the response count.
   * - `[promptId]-response-footer`: A dynamic slot for adding additional content at the end of the response.
   * - `ai-message`: A slot use to add rich content to a response in place of the default AI disclaimer.
   * - `input-footer-actions`: The actions button in the input footer.
   * - `loading-content`: Content that is displayed while loading.
   * - `loading-progress-text`: Content of loading progress text.
   *
   * ## Methods
   *
   * Methods that can be called to access component functionality.
   *
   * - `addInput(input: AiChatInput) => void`: Adds a input to display.
   * - `addResponse(response: AiChatResponse) => void`: Adds a response to display for a given user's input.
   * - `addText(text: string) => void`: Adds input text without submitting it and sets the focus on the chat input.
   * - `resetInput() => void`: Resets the input field.
   * - `updateResponse(response: AiChatResponseUpdate) => void`: Updates the information for a specified response
   */
  "fui-ai-chat": Partial<
    FluentAiChatProps & BaseProps<FluentAiChat> & BaseEvents
  >;

  /**
   * A range slider for the alpha (transparency) channel. Can be used standalone or nested inside `fui-color-picker`.
   *
   * ## Attributes & Properties
   *
   * Component attributes and properties that can be applied to the element or by using JavaScript.
   *
   * - `disabled`: undefined
   * - `shape`: undefined
   * - `dir`: The dir global attribute is an enumerated attribute that indicates the directionality of the element's text.
   * - `color`: undefined (property only)
   *
   * ## Events
   *
   * Events that will be emitted by the component.
   *
   * - `change`: Fired on commit. Detail: `{ color, channel: 'alpha' }`
   * - `input`: Fired continuously while dragging. Detail: `{ color, channel: 'alpha' }`
   * - `ready`: Emitted when the component is ready.
   *
   * ## CSS Parts
   *
   * Custom selectors for styling elements within the component.
   *
   * - `slider`: The native range input.
   */
  "fui-alpha-slider": Partial<
    FluentAlphaSliderProps & BaseProps<FluentAlphaSlider> & BaseEvents
  >;

  /**
   * An Avatar is a graphical representation of the user, team, or entity. Avatar component can support images, icons, or letters, as well as various sizes and shapes.
   *
   * ## Attributes & Properties
   *
   * Component attributes and properties that can be applied to the element or by using JavaScript.
   *
   * - `active`: Indicates whether the avatar is in an active state.
   * - `active-appearance`/`activeAppearance`: Indicates the appearance of the active state.
   * - `color`: Defines the color theme of the avatar.
   * - `id-for-color`/`idForColor`: Property to determine the color based on an ID
   * - `name`: The name of the avatar user
   * - `shape`: Specifies the shape of the avatar.
   * - `size`: Controls the size of the avatar.
   * - `dir`: The dir global attribute is an enumerated attribute that indicates the directionality of the element's text.
   * - `image`: The image URL for the user's avatar.
   * - `initials`: The initials of the represented user.
   * - `label`: The alt text for the avatar.
   *
   * ## Events
   *
   * Events that will be emitted by the component.
   *
   * - `ready`: Emitted when the component is ready.
   *
   * ## Slots
   *
   * Areas where markup can be added to the component.
   *
   * - `(default)`: Utilized for specifying the default element, typically an icon.
   * - `image`: Utilized for specifying a custom image to be used as the avatar.
   * - `status-indicator`: Provides an indicator on the avatar, commonly using a badge or an icon element. This component should have a `label` provided for assistive technologies.
   *
   * ## CSS Custom Properties
   *
   * CSS variables available for styling the component.
   *
   * - `--avatar-font-size`: Determines the avatar font size. (default: `undefined`)
   * - `--avatar-active-color`: The color used for the active state indicator. (default: `undefined`)
   * - `--avatar-active-ring-color`: The color of the active ring around the avatar. (default: `undefined`)
   * - `--avatar-indicator-background-color`: The background color of the status indicator. (default: `undefined`)
   * - `--avatar-indicator-border-width`: The border width of the status indicator. (default: `undefined`)
   * - `--avatar-indicator-border-color`: The border color of the status indicator. (default: `undefined`)
   * - `--avatar-indicator-border-radius`: The border radius of the status indicator. (default: `undefined`)
   * - `--avatar-bg-color`: determine the background color. (default: `undefined`)
   * - `--avatar-size`: determine the avatar size. (default: `undefined`)
   * - `--avatar-border-radius`: determine a round or square shape of the avatar. (default: `undefined`)
   * - `--avatar-indicator-bg-color`: determine the background color of the status indicator. (default: `undefined`)
   * - `--avatar-indicator-color`: determine the color of the status indicator. (default: `undefined`)
   * - `--avatar-indicator-size`: determine the size of the status indicator. (default: `undefined`)
   * - `--avatar-indicator-padding`: determine the padding of the status indicator. (default: `undefined`)
   *
   * ## CSS Parts
   *
   * Custom selectors for styling elements within the component.
   *
   * - `avatar-background`: A wrapper around the default slot and image.
   * - `avatar-base`: A wrapper for the entire avatar.
   * - `avatar-image`: The image tag for the avatar.
   * - `avatar-initials`: A wrapper for the user initials.
   * - `avatar-status-container`: A wrapper for the status indicator.
   */
  "fui-avatar": Partial<
    FluentAvatarProps & BaseProps<FluentAvatar> & BaseEvents
  >;

  /**
   * A badge is a small component typically used in user interfaces to convey additional information or status in a compact visual form.
   *
   * ## Attributes & Properties
   *
   * Component attributes and properties that can be applied to the element or by using JavaScript.
   *
   * - `appearance`: Determines the visual appearance of the badge.
   * - `color`: Determines the background color of the badge.
   * - `out-of-office`/`outOfOffice`: Determines presence out-of-office state.
   * - `shape`: Determines the shape of the badge.
   * - `size`: Determines the size of the badge.
   * - `status`: Determines status visual rendering of badge.
   * - `dir`: The dir global attribute is an enumerated attribute that indicates the directionality of the element's text.
   *
   * ## Events
   *
   * Events that will be emitted by the component.
   *
   * - `ready`: Emitted when the component is ready.
   *
   * ## Slots
   *
   * Areas where markup can be added to the component.
   *
   * - `(default)`: The content of the badge.
   *
   * ## CSS Custom Properties
   *
   * CSS variables available for styling the component.
   *
   * - `--badge-bg-color`: determines the background color. (default: `undefined`)
   * - `--badge-border-color`: determines the border color. (default: `undefined`)
   * - `--badge-border-radius`: override css property `--badge-shape` if customs are needed. (default: `undefined`)
   * - `--badge-border-style`: determines border style. (default: `undefined`)
   * - `--badge-border-width`: determines the border. (default: `undefined`)
   * - `--badge-fg-color`: determines the color of the text. (default: `undefined`)
   * - `--badge-padding`: determines the padding. (default: `undefined`)
   * - `--badge-size`: used to size the badge in relation to the font. (default: `undefined`)
   *
   * ## CSS Parts
   *
   * Custom selectors for styling elements within the component.
   *
   * - `badge-icon`: The status icon of the badge.
   * - `badge-base`: The component's base wrapper.
   */
  "fui-badge": Partial<FluentBadgeProps & BaseProps<FluentBadge> & BaseEvents>;

  /**
   * Breadcrumb item is meant to be used with breadcrumb. Please refer to breadcrumb for more guidance.
   *
   * ## Attributes & Properties
   *
   * Component attributes and properties that can be applied to the element or by using JavaScript.
   *
   * - `active`: Defines active state of the breadcrumb.
   * - `size`: The size of the breadcrumb.
   * - `autofocus`: Auto focuses the component on page load.
   * - `current`: Sets `aria-current` on the div.
   * - `dir`: The dir global attribute is an enumerated attribute that indicates the directionality of the element's text.
   * - `href`: When set, the underlying button will be rendered as an `<a>` with this `href`
   * instead of a `<button>`.
   * - `referrerpolicy`/`referrerPolicy`: Defining which referrer is sent when fetching the resource.
   * Only applies to links.
   * - `separator`: When true, will render the separator content.
   * - `target`: Tells the browser where to open the link. Only used when `href` is set.
   *
   * ## Events
   *
   * Events that will be emitted by the component.
   *
   * - `ready`: Emitted when the component is ready.
   *
   * ## Slots
   *
   * Areas where markup can be added to the component.
   *
   * - `(default)`: Breadcrumb item's content.
   * - `end`: A presentational suffix icon or similar element.
   * - `separator`: A separator between breadcrumb items.
   * - `start`: A presentational prefix icon or similar element.
   *
   * ## CSS Custom Properties
   *
   * CSS variables available for styling the component.
   *
   * - `--breadcrumb-item-font-size`: The font size of the breadcrumb item. (default: `undefined`)
   * - `--breadcrumb-item-font-weight`: The font weight of the breadcrumb item. (default: `undefined`)
   * - `--breadcrumb-item-fg-color`: The foreground color of the breadcrumb item. (default: `undefined`)
   * - `--breadcrumb-item-hover-bg-color`: The background color when hovered. (default: `undefined`)
   * - `--breadcrumb-item-hover-fg-color`: The foreground color when hovered. (default: `undefined`)
   * - `--breadcrumb-item-active-bg-color`: The background color when active. (default: `undefined`)
   * - `--breadcrumb-item-active-fg-color`: The foreground color when active. (default: `undefined`)
   * - `--breadcrumb-item-disabled-fg-color`: The foreground color when disabled. (default: `undefined`)
   * - `--breadcrumb-item-control-width`: Determines the width of the control. (default: `undefined`)
   * - `--breadcrumb-item-gap`: Determines margin around start/end slot and separator. (default: `undefined`)
   * - `--breadcrumb-item-padding`: Determines the padding of the breadcrumb item. (default: `undefined`)
   * - `--breadcrumb-item-border-width`: Determines the width of the breadcrumb item border. (default: `undefined`)
   * - `--breadcrumb-item-bg-color`: Set the background color of the breadcrumb item. (default: `undefined`)
   * - `--breadcrumb-item-border-color`: Set the border color of the breadcrumb item. (default: `undefined`)
   * - `--breadcrumb-item-hover-border-color`: Set the border color of the breadcrumb item when hover. (default: `undefined`)
   * - `--breadcrumb-item-active-border-color`: Set the border color of the breadcrumb item when active. (default: `undefined`)
   * - `--breadcrumb-item-focus-bg-color`: Set the background color of the breadcrumb item when focus. (default: `undefined`)
   * - `--breadcrumb-item-focus-border-color`: Set the border color of the breadcrumb item when focus. (default: `undefined`)
   * - `--breadcrumb-item-focus-fg-color`: Set the foreground color of the breadcrumb item when focus. (default: `undefined`)
   * - `--breadcrumb-item-disabled-bg-color`: Set the background color of the breadcrumb item when disabled. (default: `undefined`)
   * - `--breadcrumb-item-disabled-border-color`: Set the border color of the breadcrumb item when disabled. (default: `undefined`)
   *
   * ## CSS Parts
   *
   * Custom selectors for styling elements within the component.
   *
   * - `breadcrumb-item-base`: The component's base wrapper.
   * - `breadcrumb-item-control`: The container for start, default, and end slot.
   * - `breadcrumb-item-separator`: The separator between breadcrumb items.
   * - `content`: The container for the default slot.
   * - `end`: The container for the 'end' slot.
   * - `start`: The container for the 'start' slot.
   */
  "fui-breadcrumb-item": Partial<
    FluentBreadcrumbItemProps & BaseProps<FluentBreadcrumbItem> & BaseEvents
  >;

  /**
   * Breadcrumbs should be used as a navigational aid in your app or site. They indicate the current page’s location within a hierarchy and help the user understand where they are in relation to the rest of that hierarchy.
   *
   * ## Attributes & Properties
   *
   * Component attributes and properties that can be applied to the element or by using JavaScript.
   *
   * - `size`: The size of the breadcrumb.
   * - `dir`: The dir global attribute is an enumerated attribute that indicates the directionality of the element's text.
   * - `label`: The `aria-label` for the entire breadcrumb. Will not be displayed, but is required for accessibility.
   *
   * ## Events
   *
   * Events that will be emitted by the component.
   *
   * - `ready`: Emitted when the component is ready.
   *
   * ## Slots
   *
   * Areas where markup can be added to the component.
   *
   * - `(default)`: Breadcrumb's contents, which should typically be a breadcrumb-item.
   *
   * ## CSS Parts
   *
   * Custom selectors for styling elements within the component.
   *
   * - `breadcrumb-base`: The component's base wrapper.
   * - `breadcrumb-list`: Default slot's wrapper.
   */
  "fui-breadcrumb": Partial<
    FluentBreadcrumbProps & BaseProps<FluentBreadcrumb> & BaseEvents
  >;

  /**
   * Allows multiple button groups to be nested within a parent button group.
   *
   * ## Attributes & Properties
   *
   * Component attributes and properties that can be applied to the element or by using JavaScript.
   *
   * - `dir`: The dir global attribute is an enumerated attribute that indicates the directionality of the element's text.
   * - `fixed-placement`/`fixedPlacement`: Enable this option to prevent the overflow menu from being clipped when the component is placed inside a container with `overflow: auto|hidden|scroll`.
   * - `label`: Label for the icon button in the overflow menu.
   * - `menu-position`/`menuPosition`: Location of overflow menu. Default is end.
   * - `min`: Minimum number of values to always display, even if they overflow the container.
   * - `overflow-direction`/`overflowDirection`: Side to start hiding/adding elements when collapsing/expanding.
   * - `overflowing`: Whether or not there are overflowing elements. Readonly.
   *
   * ## Events
   *
   * Events that will be emitted by the component.
   *
   * - `overflow`: Emitted when an resize causes items to overflow or to no longer overflow.
   * - `ready`: Emitted when the component is ready.
   *
   * ## Slots
   *
   * Areas where markup can be added to the component.
   *
   * - `(default)`: Elements to display in the button group with overflow capability.
   * - `end`: End slot that can be used for static content.
   * - `menu`: Slot that can be used to provide a custom menu for overflowed items.
   * - `start`: Start slot that can be used for static content.
   *
   * ## Methods
   *
   * Methods that can be called to access component functionality.
   *
   * - `isOverflowing() => void`: This method can be used to determine whether content is currently overflowing.
   *
   * ## CSS Custom Properties
   *
   * CSS variables available for styling the component.
   *
   * - `--overflow-item-gap`: Sets the gap between items in the overflow container. (default: `undefined`)
   * - `--overflow-collapsing-container-display`: Sets the display property of the collapsing container. (default: `undefined`)
   *
   * ## CSS Parts
   *
   * Custom selectors for styling elements within the component.
   *
   * - `overflow-base`: The component's base wrapper.
   * - `overflow-content`: The container for the default slot.
   * - `overflow-end`: The end slot.
   * - `overflow-menu`: The menu for overflowed items.
   * - `overflow-menu-item`: The menu item for overflowed items.
   * - `overflow-start`: The start slot.
   * - `overflow-trigger`: The trigger button for the overflow menu.
   */
  "fui-button-group-overflow": Partial<
    FluentButtonGroupOverflowProps &
      BaseProps<FluentButtonGroupOverflow> &
      BaseEvents
  >;

  /**
   * Button groups can be used to group related buttons into sections.
   *
   * ## Attributes & Properties
   *
   * Component attributes and properties that can be applied to the element or by using JavaScript.
   *
   * - `dir`: The dir global attribute is an enumerated attribute that indicates the directionality of the element's text.
   * - `label`: A label to use for the button group's aria-label attribute.
   * - `select`: When set to 'single', only one button in the group can be selected at a time, multiple buttons can be selected when set to 'multiple'
   * - `split`: Splits the buttons in the group by removing gap and border radius
   * - `toolbar`: When set, the button group will behave like a toolbar with a roving tab index, arrow keyboard interaction, and a role of toolbar
   * - `vertical`: Vertically stacks the buttons in the group
   *
   * ## Events
   *
   * Events that will be emitted by the component.
   *
   * - `change`: Listens for change events from child buttons when their state changes.
   * - `ready`: Emitted when the component is ready.
   *
   * ## Slots
   *
   * Areas where markup can be added to the component.
   *
   * - `(default)`: One or more Button or Menu elements to display in the button group.
   *
   * ## CSS Custom Properties
   *
   * CSS variables available for styling the component.
   *
   * - `--button-group-divider-color`: The color of dividers between buttons in the group. (default: `undefined`)
   * - `--button-group-divider-height`: Sets the divider height when the button is in a button group, defaults to 100% for horizontal button groups, 1px for vertical groups. (default: `undefined`)
   * - `--button-group-divider-width`: Sets the divider width when the button is in a button group, defaults to 100% for vertical button groups, 1px for horizontal groups. (default: `undefined`)
   * - `--button-group-gap`: Sets the gap between each button. (default: `undefined`)
   * - `--button-pressed-bg-color`: Sets the pressed background color of each button. (default: `undefined`)
   * - `--button-pressed-border`: Sets the pressed border of each button. (default: `undefined`)
   * - `--button-bg-color`: Sets the background color of the button group when split. (default: `undefined`)
   * - `--button-border-color`: Sets the border color of the button group when split. (default: `undefined`)
   * - `--button-border-radius`: Sets border radius for the button group when split. (default: `undefined`)
   * - `--button-border-size`: Sets the border width of the button group when split. (default: `undefined`)
   * - `--button-border-style`: Sets the border style of the button group when split. (default: `undefined`)
   * - `--button-focus-border-color`: Sets the border color when focused and split. (default: `undefined`)
   * - `--button-hover-border-color`: Sets the border color when hovered and split. (default: `undefined`)
   * - `--button-disabled-border-color`: Sets the border color when disabled and split. (default: `undefined`)
   *
   * ## CSS Parts
   *
   * Custom selectors for styling elements within the component.
   *
   * - `button-group-base`: The component's base wrapper.
   */
  "fui-button-group": Partial<
    FluentButtonGroupProps & BaseProps<FluentButtonGroup> & BaseEvents
  >;

  /**
   * A button triggers an action or event when activated.
   *
   * ## Attributes & Properties
   *
   * Component attributes and properties that can be applied to the element or by using JavaScript.
   *
   * - `appearance`: Appearance of the button
   * - `shape`: Shape of the button
   * - `size`: Size of the button
   * - `allow-wrap`/`allowWrap`: An optional toggle that allows text to wrap. Helper for longer text scenarios.
   * - `autofocus`: Auto focuses the component on page load.
   * - `current`: Sets "aria-current" on the internal button or link.
   * - `dir`: The dir global attribute is an enumerated attribute that indicates the directionality of the element's text.
   * - `disabled`: Disables the component on page load.
   * - `download`: Downloads the linked file as the filename.
   * Only used when `href` is set.
   * - `expanded`: Sets "aria-expanded" on the internal button or link.
   * - `hides`: referencing a dismissible element's ID, this button will hide it when clicked
   * - `href`: When set, the underlying button will be rendered as an `<a>` with this `href`
   * instead of a `<button>`.
   * - `icon-only`/`iconOnly`: Allows component to render using only the icon as visual element.
   * Optional, default is false, associated attribute is 'icon-only'
   * - `name`: An optional name for the button. Ignored when `href` is set.
   * - `pressed`: Sets "aria-pressed" on the internal button or link.
   * - `referrerpolicy`/`referrerPolicy`: Defining which referrer is sent when fetching the resource.
   * Only applies to links.
   * - `shows`: referencing a dismissible element's ID, this button will show it when clicked
   * - `target`: Tells the browser where to open the link. Only used when `href` is set.
   * - `toggle`: Allows a toggling behavior on the component that emits change event if not disabled.
   * Only when is a button.
   * - `toggles`: referencing a dismissible element's ID, this button will show/hide it when clicked
   * - `type`: Allows the component to be treated standalone or part of a form.
   * The type of button. When the type is `submit`, the button will submit the surrounding form. Note that the default
   * value is `button` instead of `submit`, which is opposite of how native `<button>` elements behave.
   * - `value`: An optional value for the button. Ignored when `href` is set.
   *
   * ## Events
   *
   * Events that will be emitted by the component.
   *
   * - `button-compound-change`: Emitted when the compound state of the button changes.
   * - `blur`: Custom event that indicates when focus is lost.
   * - `change`: Custom event that indicates the current toggling state through e.target.pressed.
   * - `focus`: Custom event that indicates when focus is gained.
   * - `ready`: Emitted when the component is ready.
   *
   * ## Slots
   *
   * Areas where markup can be added to the component.
   *
   * - `subtext`: The subtext of the button.
   * - `(default)`: The button's content.
   * - `end`: A presentational suffix icon or similar element.
   * - `start`: A presentational prefix icon or similar element.
   *
   * ## CSS Custom Properties
   *
   * CSS variables available for styling the component.
   *
   * - `--button-subtext-fg-color`: The foreground color of the subtext. (default: `undefined`)
   * - `--button-subtext-font-size`: The font size of the subtext. (default: `undefined`)
   * - `--button-active-bg-color`: Sets the background color of the button when active. (default: `undefined`)
   * - `--button-active-border-color`: Sets the border color of the button when active. (default: `undefined`)
   * - `--button-active-fg-color`: Sets button's text color when active. (default: `undefined`)
   * - `--button-active-shadow`: Sets button's box-shadow when active. (default: `undefined`)
   * - `--button-bg-color`: Sets the background color of the button. (default: `undefined`)
   * - `--button-border-color`: Sets the border color of the button. (default: `undefined`)
   * - `--button-border-radius`: Sets button's border-radius. (default: `undefined`)
   * - `--button-border-size`: Sets the border width of the button. (default: `undefined`)
   * - `--button-border-style`: Sets the border style of the button. (default: `undefined`)
   * - `--button-content-gap`: Determines the spacing between the slots. (default: `undefined`)
   * - `--button-disabled-bg-color`: Sets the background color of the button when disabled. (default: `undefined`)
   * - `--button-disabled-border-color`: Sets the border color of the button when disabled. (default: `undefined`)
   * - `--button-disabled-fg-color`: Sets button's text color when disabled. (default: `undefined`)
   * - `--button-disabled-shadow`: Sets button's box-shadow when disabled. (default: `undefined`)
   * - `--button-fg-color`: Sets button's text color. (default: `undefined`)
   * - `--button-focus-bg-color`: Sets the background color of the button when focused. (default: `undefined`)
   * - `--button-focus-border-color`: Sets the border color of the button when focused. (default: `undefined`)
   * - `--button-focus-fg-color`: Sets button's text color when focused. (default: `undefined`)
   * - `--button-focus-shadow`: Sets button's box-shadow when focused. (default: `undefined`)
   * - `--button-hover-bg-color`: Sets the background color of the button when hovered. (default: `undefined`)
   * - `--button-hover-border-color`: Sets the border color of the button when hovered. (default: `undefined`)
   * - `--button-hover-fg-color`: Sets button's text color when hovered. (default: `undefined`)
   * - `--button-hover-shadow`: Sets button's box-shadow when hovered. (default: `undefined`)
   * - `--button-icon-size`: Sets the height and width of the slotted icon and svg. (default: `undefined`)
   * - `--button-padding-x`: Determines left and right padding. (default: `undefined`)
   * - `--button-padding-y`: Determines top and bottom padding. (default: `undefined`)
   * - `--button-shadow`: Sets button's box-shadow. (default: `undefined`)
   * - `--button-pressed-bg-color`: Sets the background color of the button when toggled. (default: `undefined`)
   * - `--button-pressed-border`: Sets the border of the button when toggled. (default: `undefined`)
   * - `--button-pressed-fg-color`: Sets button's text color when toggled. (default: `undefined`)
   *
   * ## CSS Parts
   *
   * Custom selectors for styling elements within the component.
   *
   * - `subtext`: The subtext of the button.
   * - `button-control`: The component's base wrapper.
   * - `content`: The button's label.
   * - `end`: The container that wraps the suffix.
   * - `start`: The container that wraps the prefix.
   */
  "fui-button": Partial<
    FluentButtonProps & BaseProps<FluentButton> & BaseEvents
  >;

  /**
   *
   * A card is a container that holds information and actions related to a single concept or object, like a document or a contact.
   *
   * ## Attributes & Properties
   *
   * Component attributes and properties that can be applied to the element or by using JavaScript.
   *
   * - `appearance`: The appearance property defines the visual style of the component.
   * - `size`: The size property defines the size of the card.
   * - `dir`: The dir global attribute is an enumerated attribute that indicates the directionality of the element's text.
   * - `heading`: Provides a heading for the card.
   * - `media-position`/`mediaPosition`: A flag used to change visual positioning of any media (default 'top').
   * - `subheading`: Provides a subheading for the card.
   *
   * ## Events
   *
   * Events that will be emitted by the component.
   *
   * - `ready`: Emitted when the component is ready.
   *
   * ## Slots
   *
   * Areas where markup can be added to the component.
   *
   * - `media-start`: Utilized for specifying the media content at the start of the card.
   * - `(default)`: The card's main content.
   * - `footer`: The card's footer.
   * - `heading`: Wraps the heading element.
   * - `media`: A presentational slot for media such as an image or icon.
   * - `subheading`: Wraps the subheading element.
   *
   * ## CSS Custom Properties
   *
   * CSS variables available for styling the component.
   *
   * - `--card-bg-color`: The background color of the card. (default: `undefined`)
   * - `--card-border-radius`: The border radius of the card. (default: `undefined`)
   * - `--card-box-shadow`: The box shadow of the card. (default: `undefined`)
   * - `--card-content-gap`: The gap between content sections in the card. (default: `undefined`)
   * - `--card-heading-size`: The font size of the card heading. (default: `undefined`)
   * - `--card-heading-weight`: The font weight of the card heading. (default: `undefined`)
   * - `--card-padding`: The padding of the card. (default: `undefined`)
   * - `--card-subheading-size`: The font size of the card subheading. (default: `undefined`)
   * - `--card-body-padding-x`: Controls the horizontal padding of the card body. (default: `undefined`)
   * - `--card-body-padding-y`: Controls the vertical padding of the card body. (default: `undefined`)
   * - `--card-border-color`: Sets the border color for the card. (default: `undefined`)
   * - `--card-border-size`: Sets the border width for the card. (default: `undefined`)
   * - `--card-border-style`: Sets the border style for the card. (default: `undefined`)
   * - `--card-fg-color`: Sets the foreground color (text color) for the card. (default: `undefined`)
   * - `--card-footer-padding-x`: Controls the horizontal padding of the card footer. (default: `undefined`)
   * - `--card-footer-padding-y`: Controls the vertical padding of the card footer. (default: `undefined`)
   * - `--card-heading-gap`: Controls the gap between the heading and subheading. (default: `undefined`)
   * - `--card-heading-padding-x`: Controls the horizontal padding of the card heading. (default: `undefined`)
   * - `--card-heading-padding-y`: Controls the vertical padding of the card heading. (default: `undefined`)
   * - `--card-subheading-weight`: Controls the font weight of the subheading. (default: `undefined`)
   *
   * ## CSS Parts
   *
   * Custom selectors for styling elements within the component.
   *
   * - `card-base`: The component's base wrapper.
   * - `card-content`: The card's main content.
   * - `card-footer`: The card's footer.
   * - `card-header`: The card's header.
   * - `card-heading`: The card's heading element.
   * - `card-media`: The card's media.
   * - `card-subheading`: The card's subheading element.
   */
  "fui-card": Partial<FluentCardProps & BaseProps<FluentCard> & BaseEvents>;

  /**
   * A Carousel item component contains the content for a single item within a carousel, including an optional thumbnail for image navigation.
   *
   * ## Attributes & Properties
   *
   * Component attributes and properties that can be applied to the element or by using JavaScript.
   *
   * - `active`: Whether the carousel item is currently active.
   * - `dir`: The dir global attribute is an enumerated attribute that indicates the directionality of the element's text.
   *
   * ## Events
   *
   * Events that will be emitted by the component.
   *
   * - `ready`: Emitted when the component is ready.
   *
   * ## Slots
   *
   * Areas where markup can be added to the component.
   *
   * - `default`: Default slot contains carousel item content.
   * - `thumbnail`: Optional thumbnail for image navigation.
   *
   * ## CSS Custom Properties
   *
   * CSS variables available for styling the component.
   *
   * - `--carousel-item-border-radius`: The border radius of the carousel item. (default: `undefined`)
   * - `--carousel-item-shadow`: The box shadow of the carousel item. * (default: `undefined`)
   *
   * ## CSS Parts
   *
   * Custom selectors for styling elements within the component.
   *
   * - `content`: The wrapper for the default slot content.
   */
  "fui-carousel-item": Partial<
    FluentCarouselItemProps & BaseProps<FluentCarouselItem> & BaseEvents
  >;

  /**
   * A Carousel navigation component contains the controls for navigating through carousel items.
   *
   * ## Attributes & Properties
   *
   * Component attributes and properties that can be applied to the element or by using JavaScript.
   *
   * - `activeIndex`: undefined
   * - `goTo`: undefined
   * - `items`: undefined
   * - `nav-type`/`navType`: The type of navigation for the carousel.
   * - `dir`: The dir global attribute is an enumerated attribute that indicates the directionality of the element's text.
   *
   * ## Events
   *
   * Events that will be emitted by the component.
   *
   * - `ready`: Emitted when the component is ready.
   *
   * ## CSS Custom Properties
   *
   * CSS variables available for styling the component.
   *
   * - `--nav-background-color`: The background color of the navigation container. (default: `undefined`)
   * - `--nav-border-radius`: The border radius of the navigation container. (default: `undefined`)
   * - `--nav-padding`: The padding of the navigation container. (default: `undefined`)
   * - `--nav-item-gap`: The gap between navigation items. (default: `undefined`)
   * - `--pip-color`: The color of inactive pip indicators. (default: `undefined`)
   * - `--pip-active-color`: The color of the active pip indicator. (default: `undefined`)
   * - `--thumbnail-size`: The width and height of inactive thumbnail indicators. (default: `undefined`)
   * - `--thumbnail-active-size`: The width and height of the active thumbnail indicator. (default: `undefined`)
   * - `--thumbnail-border-radius`: The border radius of thumbnail indicators. (default: `undefined`)
   * - `--token-active-background`: The background color of the active letter/number token and large pip. * (default: `undefined`)
   *
   * ## CSS Parts
   *
   * Custom selectors for styling elements within the component.
   *
   * - `nav-container`: The container for the navigation items.
   */
  "fui-carousel-nav": Partial<
    FluentCarouselNavProps & BaseProps<FluentCarouselNav> & BaseEvents
  >;

  /**
   * A Carousel component is a sliding window of elements controlled by previous, next, and direct pagination buttons.
   *
   * ## Attributes & Properties
   *
   * Component attributes and properties that can be applied to the element or by using JavaScript.
   *
   * - `active-slide`/`activeSlide`: The index of the currently active slide (0-based, real slides only — does not include loop clones).
   * - `autoplay`: If set, slides will autoplay with the specified delay in milliseconds, and a play/pause button will be added to navigation controls.
   * - `chevrons`: Chevron placement for carousel navigation:
   * - `grouped`: Both chevrons are grouped together on the left and right edges of the carousel.
   * - `edges`: Chevrons are placed on the far left and right edges of the carousel  (default).
   * - `center`: Both chevrons are centered vertically on the left and right sides of the carousel.
   * - `center-overlay`: Both chevrons are centered vertically and horizontally in an overlay on top of the carousel content.
   * - `description`: Subheading or description for the carousel that appears below the heading-- only displays if heading is set.
   * - `heading`: Descriptive heading for the carousel that appears above the carousel content.
   * - `loop`: Whether the carousel should loop back to the first slide after reaching the last slide.
   * - `nav-overlay`/`navOverlay`: Whether the navigation controls should be overlaid on the carousel content.
   * - `nav-top`/`navTop`: Whether the navigation controls should be on top of the carousel content.
   * - `peek`: Whether the carousel should peek at the next slide.
   * - `dir`: The dir global attribute is an enumerated attribute that indicates the directionality of the element's text.
   *
   * ## Events
   *
   * Events that will be emitted by the component.
   *
   * - `navigation`: when slides change, regardless of source; includes the new activeSlide value
   * - `paused`: when the user pauses the slideshow, if it was being auto played
   * - `played`: when the user plays the slideshow, if autoplay was previously active
   * - `ready`: Emitted when the component is ready.
   *
   * ## Slots
   *
   * Areas where markup can be added to the component.
   *
   * - `default`: Contains the carousel items (`<fui-carousel-item>`), which are the individual slides of the carousel.
   * - `nav`: Contains the carousel navigation element (`fui-carousel-nav`)
   *
   * ## CSS Custom Properties
   *
   * CSS variables available for styling the component.
   *
   * - `--carousel-height`: The height of the carousel. (default: `undefined`)
   * - `--carousel-nav-gap`: The gap between items in the navigation bar. (default: `undefined`)
   * - `--carousel-nav-background`: The background color of the navigation bar in overlay mode. (default: `undefined`)
   * - `--carousel-heading-font-size`: The font size of the carousel heading. (default: `undefined`)
   * - `--carousel-description-font-size`: The font size of the carousel description. (default: `undefined`)
   * - `--chevron-border-radius`: The border radius of the chevron buttons. (default: `undefined`)
   * - `--chevron-padding-x`: The horizontal padding of the chevron buttons. (default: `undefined`)
   * - `--chevron-padding-y`: The vertical padding of the chevron buttons. (default: `undefined`)
   *
   * ## CSS Parts
   *
   * Custom selectors for styling elements within the component.
   *
   * - `chevron-left`: The left chevron navigation button.
   * - `chevron-right`: The right chevron navigation button.
   * - `description`: The carousel description element.
   * - `heading`: The carousel heading element.
   * - `heading-container`: The container for the carousel heading.
   * - `nav`: The navigation container containing chevrons, nav component, and play/pause.
   * - `play-pause`: The play/pause button for autoplay.
   * - `slides-container`: The container for the carousel slides.
   * - `track`: The scrolling track that contains all slides.
   */
  "fui-carousel": Partial<
    FluentCarouselProps & BaseProps<FluentCarousel> & BaseEvents
  >;

  /**
   * Small animated activity indicator used by chain-of-thought and other components.
   *
   * ## Attributes & Properties
   *
   * Component attributes and properties that can be applied to the element or by using JavaScript.
   *
   * - `dir`: The dir global attribute is an enumerated attribute that indicates the directionality of the element's text.
   *
   * ## Events
   *
   * Events that will be emitted by the component.
   *
   * - `ready`: Emitted when the component is ready.
   */
  "fui-chain-of-thought-indicator": Partial<
    FluentChainOfThoughtIndicatorProps &
      BaseProps<FluentChainOfThoughtIndicator> &
      BaseEvents
  >;

  /**
   * A chain of thought item represents a single step in a chain of thought sequence.
   * It displays an activity icon, header text, content description, and optionally interstitial text.
   *
   * ## Attributes & Properties
   *
   * Component attributes and properties that can be applied to the element or by using JavaScript.
   *
   * - `active`: Whether this item is in progress and should display the progress indicator
   * - `content`: The content/step description for this item
   * - `header-text`/`headerText`: The header text for this step
   * - `interstitial-text`/`interstitialText`: Text that will show inside a muted container below the content after a search icon
   * - `dir`: The dir global attribute is an enumerated attribute that indicates the directionality of the element's text.
   *
   * ## Events
   *
   * Events that will be emitted by the component.
   *
   * - `ready`: Emitted when the component is ready.
   *
   * ## Slots
   *
   * Areas where markup can be added to the component.
   *
   * - `content`: To optionally use instead of the content attribute
   * - `header-text`: To optionally use instead of the header-text attribute
   * - `interstitial-text`: To optionally use instead of the interstitial-text attribute
   *
   * ## CSS Parts
   *
   * Custom selectors for styling elements within the component.
   *
   * - `item-content`: The main content/step description
   * - `item-header-icon`: The activity icon
   * - `item-header-text`: The header text
   * - `item-interstitial-container`: The container for interstitial text
   * - `item-interstitial-icon`: The search/magnifying glass icon
   * - `item-interstitial-text`: The interstitial text content
   */
  "fui-chain-of-thought-item": Partial<
    FluentChainOfThoughtItemProps &
      BaseProps<FluentChainOfThoughtItem> &
      BaseEvents
  >;

  /**
   * A chain of thought component that displays a sequence of steps or thoughts.
   * It can be collapsed to show only the current step, or expanded to show all steps.
   *
   * ## Attributes & Properties
   *
   * Component attributes and properties that can be applied to the element or by using JavaScript.
   *
   * - `current-step`/`currentStep`: The description of the current step (shown when collapsed)
   * - `expanded`: Controls whether the chain of thought list is visible
   * - `header-text`/`headerText`: The header text describing the current step or activity
   * - `progress-message`/`progressMessage`: The message to announce to screen readers indicating the current progress
   * - `progress-state`/`progressState`: Determines whether the Chain of Thought is currently in progress or finished
   * - `dir`: The dir global attribute is an enumerated attribute that indicates the directionality of the element's text.
   *
   * ## Events
   *
   * Events that will be emitted by the component.
   *
   * - `expand-change`: Triggered when the expanded value changes
   * - `ready`: Emitted when the component is ready.
   *
   * ## Slots
   *
   * Areas where markup can be added to the component.
   *
   * - `(default)`: Intended for instances of fui-chain-of-thought-item
   * - `current-step`: To optionally use instead of the current-step attribute
   * - `header-text`: To optionally use instead of the header-text attribute
   *
   * ## Methods
   *
   * Methods that can be called to access component functionality.
   *
   * - `collapse() => void`: Collapse the chain of thought
   * - `expand() => void`: Expand the chain of thought
   * - `toggle() => void`: Toggle the expanded state
   *
   * ## CSS Parts
   *
   * Custom selectors for styling elements within the component.
   *
   * - `chain-caret`: The caret icon
   * - `chain-current-step`: The current step description text
   * - `chain-expanded-panel`: The panel containing chain items when expanded
   * - `chain-header`: The header row of the collapsed chain
   * - `chain-header-icon`: The activity icon in the header
   * - `chain-header-text`: The header text
   */
  "fui-chain-of-thought": Partial<
    FluentChainOfThoughtProps & BaseProps<FluentChainOfThought> & BaseEvents
  >;

  /**
   * Checkboxes give people a way to select one or more items from a group, or switch between two mutually exclusive options (checked or unchecked).
   *
   * ## Attributes & Properties
   *
   * Component attributes and properties that can be applied to the element or by using JavaScript.
   *
   * - `shape`: The shape of the checkbox.
   * - `size`: The size of the checkbox.
   * - `autofocus`: Focus on the input on page load.
   * - `checked`: Draws the checkbox in a checked state.
   * - `dir`: The dir global attribute is an enumerated attribute that indicates the directionality of the element's text.
   * - `disabled`: Disables the input.
   * - `error-message`/`errorMessage`: The input's error message.
   * - `help-text`/`helpText`: The input's help text. Alternatively, you can use the help-text slot.
   * - `hide-label`/`hideLabel`: Hides the input label and help text.
   * - `indeterminate`: Draws the checkbox in an indeterminate state.
   * - `invalid`: This will be true when the control is in an invalid state. Validity is determined by the `required` prop.
   * - `label`: The input's label. If you need to display HTML, you can use the `label` slot instead.
   * - `label-position`/`labelPosition`: The position of the label
   * - `name`: The input's name attribute.
   * - `readonly`: Makes the input readonly.
   * - `required`: Makes the input a required field.
   * - `value`: The input's value attribute.
   * - `validationMessage`: Gets the current validation message, if one exists. (property only) (readonly)
   * - `validity`: Gets the validity of the input. (property only) (readonly)
   *
   * ## Events
   *
   * Events that will be emitted by the component.
   *
   * - `blur`: Emitted when the control loses focus.
   * - `change`: Emitted when the control's checked state changes.
   * - `focus`: Emitted when the control gains focus.
   * - `input`: Emitted when the value of the control changes.
   * - `ready`: Emitted when the component is ready.
   *
   * ## Slots
   *
   * Areas where markup can be added to the component.
   *
   * - `(default)`: Used for the label.
   *
   * ## Methods
   *
   * Methods that can be called to access component functionality.
   *
   * - `checkValidity() => boolean | undefined`: Checks for validity but doesn't report a validation message when invalid.
   * - `reportValidity() => boolean | undefined`: Checks for validity and shows the browser's validation message if the control is invalid.
   * - `setCustomValidity(message = '') => void`: Sets a custom validation message.
   *
   * ## CSS Custom Properties
   *
   * CSS variables available for styling the component.
   *
   * - `--checkbox-active-bg-color-checked`: The background color when checked and active. (default: `undefined`)
   * - `--checkbox-active-border-color-checked`: The border color when checked and active. (default: `undefined`)
   * - `--checkbox-active-border-color-unchecked`: The border color when unchecked and active. (default: `undefined`)
   * - `--checkbox-active-fg-color`: The foreground color when active. (default: `undefined`)
   * - `--checkbox-bg-color`: The background color of the checkbox. (default: `undefined`)
   * - `--checkbox-bg-color-checked`: The background color when checked. (default: `undefined`)
   * - `--checkbox-border-color-checked`: The border color when checked. (default: `undefined`)
   * - `--checkbox-border-radius`: The border radius of the checkbox. (default: `undefined`)
   * - `--checkbox-disabled-border-color`: The border color when disabled. (default: `undefined`)
   * - `--checkbox-disabled-fg-color`: The foreground color when disabled. (default: `undefined`)
   * - `--checkbox-fg-color`: The foreground color of the checkbox. (default: `undefined`)
   * - `--checkbox-fg-color-checked`: The foreground color when checked. (default: `undefined`)
   * - `--checkbox-hover-bg-color-checked`: The background color when checked and hovered. (default: `undefined`)
   * - `--checkbox-hover-border-color-checked`: The border color when checked and hovered. (default: `undefined`)
   * - `--checkbox-hover-border-color-unchecked`: The border color when unchecked and hovered. (default: `undefined`)
   * - `--checkbox-hover-fg-color`: The foreground color when hovered. (default: `undefined`)
   * - `--checkbox-icon-size`: The size of the checkbox icon. (default: `undefined`)
   * - `--checkbox-size`: The size of the checkbox control. (default: `undefined`)
   * - `--checkbox-active-bg-color-unchecked`: Background color when unchecked and active. (default: `undefined`)
   * - `--checkbox-active-border-color`: Border color of checkbox when active. (default: `undefined`)
   * - `--checkbox-bg-color-unchecked`: The background color of the checkbox when unchecked. (default: `undefined`)
   * - `--checkbox-disabled-bg-color-checked`: Background color of checkbox when checked and disabled. (default: `undefined`)
   * - `--checkbox-disabled-bg-color-unchecked`: Background color of checkbox when unchecked and disabled. (default: `undefined`)
   * - `--checkbox-hover-bg-color-unchecked`: Background color when unchecked and hovered over. (default: `undefined`)
   * - `--checkbox-hover-border-color`: Border color of checkbox while being hovered over. (default: `undefined`)
   * - `--default-border`: Determines the border of the control. (default: `undefined`)
   * - `--form-control-bg-color`: Determines the background color for the control. (default: `undefined`)
   * - `--form-control-border-radius`: Determines the border radius of the control. (default: `undefined`)
   * - `--form-control-disabled-bg-color`: Determines the disabled input background color. (default: `undefined`)
   * - `--form-control-disabled-border-color`: Determines the disabled input border color. (default: `undefined`)
   * - `--form-control-disabled-fg-color`: Determines the disabled input foreground color. (default: `undefined`)
   * - `--form-control-disabled-opacity`: Determines the disabled input opacity. (default: `undefined`)
   * - `--form-control-fg-color`: Determines the control text color. (default: `undefined`)
   * - `--form-control-focus-border-color`: Determines the focused control border color. (default: `undefined`)
   * - `--form-control-font-size`: Determines the font size. (default: `undefined`)
   * - `--form-control-help-text-fg-color`: Determines the help text color. (default: `undefined`)
   * - `--form-control-help-text-font-size`: Determines the help text font size. (default: `undefined`)
   * - `--form-control-help-text-font-weight`: Determines the help text font weight. (default: `undefined`)
   * - `--form-control-help-text-gap`: Determines the margin after help text. (default: `undefined`)
   * - `--form-control-icon-gap`: Determines the margin between start/end icons and the input. (default: `undefined`)
   * - `--form-control-input-height`: Determines the input height. (default: `undefined`)
   * - `--form-control-invalid-border-color`: Determines the error border color. (default: `undefined`)
   * - `--form-control-invalid-message-fg-color`: Determines the error text color. (default: `undefined`)
   * - `--form-control-invalid-message-font-size`: Determines the error message font size. (default: `undefined`)
   * - `--form-control-label-fg-color`: Determines the label color. (default: `undefined`)
   * - `--form-control-label-font-size`: Determines the label font size. (default: `undefined`)
   * - `--form-control-label-font-weight`: Determines the label font weight. (default: `undefined`)
   * - `--form-control-label-gap`: Determines the margin between label and the control. (default: `undefined`)
   * - `--form-control-label-required-indicator-gap`: Determines the margin between the required indicator and the label. (default: `undefined`)
   * - `--form-control-padding-x`: Determines the inline padding within the input element. (default: `undefined`)
   * - `--form-control-padding-y`: Determines the input block padding within the input element. (default: `undefined`)
   * - `--form-control-placeholder-color`: Determines the placeholder text color. (default: `undefined`)
   * - `--form-control-range-thumb-size`: Determines thumb size when the input type is range. (default: `undefined`)
   * - `--form-control-range-track-margin-top`: Determines the margin-top of the track when the input type is range. (default: `undefined`)
   * - `--form-control-range-track-size`: Determines track size when the input type is range. (default: `undefined`)
   *
   * ## CSS Parts
   *
   * Custom selectors for styling elements within the component.
   *
   * - `checkbox`: HTML label element, whose purpose is to aid with styling.
   * - `checkbox-base`: The checkbox's base wrapper.
   * - `checkbox-control`: Checkbox visual representation as a span.
   * - `checkbox-label`: The checkbox's label.
   * - `checkbox-visual-base`: Part who parent's the rendered checkbox as a span and its label.
   * - `form-control-error-text`: The error message container.
   * - `form-control-error-text-icon`: The error message icon.
   * - `form-control-error-text-message`: The error message text.
   * - `form-control-help-text`: The help text container.
   */
  "fui-checkbox": Partial<
    FluentCheckboxProps & BaseProps<FluentCheckbox> & BaseEvents
  >;

  /**
   * A 2D saturation/value color picking surface. Can be used standalone or nested inside `fui-color-picker`.
   *
   * ## Attributes & Properties
   *
   * Component attributes and properties that can be applied to the element or by using JavaScript.
   *
   * - `disabled`: undefined
   * - `hue`: undefined
   * - `shape`: undefined
   * - `dir`: The dir global attribute is an enumerated attribute that indicates the directionality of the element's text.
   * - `color`: undefined (property only)
   *
   * ## Events
   *
   * Events that will be emitted by the component.
   *
   * - `change`: Fired on pointer release. Detail: `{ color, channel: 'area' }`
   * - `input`: Fired continuously while dragging. Detail: `{ color, channel: 'area' }`
   * - `ready`: Emitted when the component is ready.
   *
   * ## CSS Parts
   *
   * Custom selectors for styling elements within the component.
   *
   * - `color-area`: The saturation/value surface.
   * - `thumb`: The draggable position indicator.
   */
  "fui-color-area": Partial<
    FluentColorAreaProps & BaseProps<FluentColorArea> & BaseEvents
  >;

  /**
   * Coordinates color subcontrols (area/sliders), owns canonical HSV state,
   * and emits picker-level color events.
   *
   * ## Attributes & Properties
   *
   * Component attributes and properties that can be applied to the element or by using JavaScript.
   *
   * - `disabled`: undefined
   * - `shape`: undefined
   * - `dir`: The dir global attribute is an enumerated attribute that indicates the directionality of the element's text.
   * - `color`: undefined (property only)
   * - `defaultColor`: undefined (property only)
   *
   * ## Events
   *
   * Events that will be emitted by the component.
   *
   * - `color-change`: Fired on commit and reset. Detail: `{ color, channel? }`
   * - `color-input`: Fired continuously during interaction. Detail: `{ color, channel? }`
   * - `ready`: Emitted when the component is ready.
   *
   * ## Slots
   *
   * Areas where markup can be added to the component.
   *
   * - `(default)`: One `fui-color-area`, one or more `fui-color-slider`, and optionally one `fui-alpha-slider`.
   * - `help-text`: Supplementary description rendered below the picker.
   * - `label`: Accessible label content for the picker group.
   *
   * ## Methods
   *
   * Methods that can be called to access component functionality.
   *
   * - `reset() => void`: Restore to defaultColor if set, otherwise restore to initial snapshot.
   * Emits `color-change` without channel (programmatic origin).
   *
   * ## CSS Custom Properties
   *
   * CSS variables available for styling the component.
   *
   * - `--color-picker-gap`: Spacing between the area and sliders. (default: `undefined`)
   * - `--color-picker-thumb-size`: Diameter of child thumbs. (default: `undefined`)
   * - `--color-picker-border-radius`: Corner radius when shape is rounded. (default: `undefined`)
   *
   * ## CSS Parts
   *
   * Custom selectors for styling elements within the component.
   *
   * - `color-picker-base`: Host wrapper.
   * - `color-picker-body`: Container around area and sliders.
   * - `color-picker-help-text`: Help-text slot container.
   * - `color-picker-label`: Label slot container.
   */
  "fui-color-picker": Partial<
    FluentColorPickerProps & BaseProps<FluentColorPicker> & BaseEvents
  >;

  /**
   * A single-channel range slider for hue, saturation, or value. Can be used standalone or nested inside `fui-color-picker`.
   *
   * ## Attributes & Properties
   *
   * Component attributes and properties that can be applied to the element or by using JavaScript.
   *
   * - `channel`: undefined
   * - `disabled`: undefined
   * - `shape`: undefined
   * - `dir`: The dir global attribute is an enumerated attribute that indicates the directionality of the element's text.
   * - `color`: undefined (property only)
   *
   * ## Events
   *
   * Events that will be emitted by the component.
   *
   * - `change`: Fired on commit. Detail: `{ color, channel }`
   * - `input`: Fired continuously while dragging. Detail: `{ color, channel }`
   * - `ready`: Emitted when the component is ready.
   *
   * ## CSS Parts
   *
   * Custom selectors for styling elements within the component.
   *
   * - `slider`: The native range input.
   */
  "fui-color-slider": Partial<
    FluentColorSliderProps & BaseProps<FluentColorSlider> & BaseEvents
  >;

  /**
   * Combobox option group is a child component of combobox that groups related options together.
   * It functions like the HTML <optgroup> element.
   *
   * ## Attributes & Properties
   *
   * Component attributes and properties that can be applied to the element or by using JavaScript.
   *
   * - `disabled`: Whether the option group is disabled
   * - `label`: The label for the option group
   * - `dir`: The dir global attribute is an enumerated attribute that indicates the directionality of the element's text.
   *
   * ## Events
   *
   * Events that will be emitted by the component.
   *
   * - `ready`: Emitted when the component is ready.
   *
   * ## Slots
   *
   * Areas where markup can be added to the component.
   *
   * - `(default)`: Default slot for combobox-option children
   *
   * ## CSS Parts
   *
   * Custom selectors for styling elements within the component.
   *
   * - `group`: The option group container
   * - `label`: The group label
   */
  "fui-combobox-option-group": Partial<
    FluentComboboxOptionGroupProps &
      BaseProps<FluentComboboxOptionGroup> &
      BaseEvents
  >;

  /**
   * Combobox option is a child component of combobox that represents a single selectable option.
   * It allows arbitrary HTML/component children for rich option content.
   *
   * ## Attributes & Properties
   *
   * Component attributes and properties that can be applied to the element or by using JavaScript.
   *
   * - `disabled`: Whether the option is disabled
   * - `multiple`: Whether the parent combobox is in multiselect mode (set by parent)
   * - `text`: Optional text label when not using slot content
   * - `value`/`_internalValue`: The value of the option (what gets selected)
   * - `dir`: The dir global attribute is an enumerated attribute that indicates the directionality of the element's text.
   * - `value`: Set the value explicitly (property only)
   *
   * ## Events
   *
   * Events that will be emitted by the component.
   *
   * - `ready`: Emitted when the component is ready.
   *
   * ## Slots
   *
   * Areas where markup can be added to the component.
   *
   * - `(default)`: Default slot for option content (rich HTML/components)
   *
   * ## CSS Custom Properties
   *
   * CSS variables available for styling the component.
   *
   * - `--combobox-option-height`: Height of the option (default: 32px) (default: `undefined`)
   * - `--combobox-option-hover-bg`: Background color on hover (default: `undefined`)
   *
   * ## CSS Parts
   *
   * Custom selectors for styling elements within the component.
   *
   * - `option`: The option container
   */
  "fui-combobox-option": Partial<
    FluentComboboxOptionProps & BaseProps<FluentComboboxOption> & BaseEvents
  >;

  /**
   * A combobox combines a text field with a dropdown list, allowing users to select from a list of options or enter a custom value.
   *
   * ## Attributes & Properties
   *
   * Component attributes and properties that can be applied to the element or by using JavaScript.
   *
   * - `clearable`: Whether the combobox shows a clear button
   * - `freeform`: Allows users to enter their own value rather than selecting from available options
   * - `label`: The combo box's label. If you need to display HTML, you can use the `label` slot instead.
   * - `list-size`/`listSize`: The number of options visible in the list at one time
   * - `multiple`: Indicates that multiple options can be selected in the list
   * - `open`: Whether the dropdown is open
   * - `selectedOptions`: Array of selected option values (only used in multiple mode)
   * - `autocomplete`: undefined (property only)
   * - `type`: undefined (property only)
   *
   * ## Events
   *
   * Events that will be emitted by the component.
   *
   * - `clear`: Dispatched when the clear button is activated
   * - `filter`: Dispatched when the user types to filter the options
   *
   * ## Slots
   *
   * Areas where markup can be added to the component.
   *
   * - `(default)`: Default slot for combobox options
   * - `end`: Content to be placed at the end of the combobox
   * - `help-text`: The combobox's help text. Alternatively, you can use the help-text prop.
   * - `label`: The combobox's label. Alternatively, you can use the label prop.
   * - `start`: Content to be placed at the start of the combobox
   *
   * ## Methods
   *
   * Methods that can be called to access component functionality.
   *
   * - `hide() => void`: Hide the dropdown
   * - `show() => void`: Show the dropdown
   * - `toggle() => void`: Toggle the dropdown visibility
   *
   * ## CSS Custom Properties
   *
   * CSS variables available for styling the component.
   *
   * - `--combobox-listbox-max-height`: Maximum height of the dropdown listbox (default: 300px) (default: `undefined`)
   * - `--combobox-listbox-bg-color`: Background color of the listbox (default: `undefined`)
   * - `--combobox-listbox-border-color`: Border color of the listbox (default: `undefined`)
   * - `--combobox-option-padding`: Padding of each option (default: `undefined`)
   * - `--combobox-option-height`: Height of each option (default: 32px) (default: `undefined`)
   * - `--combobox-option-hover-bg`: Background color of hovered option (default: `undefined`)
   * - `--combobox-option-selected-bg`: Background color of selected option (default: `undefined`)
   * - `--combobox-option-highlighted-bg`: Background color of highlighted option (keyboard navigation) (default: `undefined`)
   * - `--combobox-option-fg-color`: Text color of options (default: `undefined`)
   * - `--combobox-option-selected-fg-color`: Text color of selected options (default: `undefined`)
   *
   * ## CSS Parts
   *
   * Custom selectors for styling elements within the component.
   *
   * - `clear-button`: The clear button
   * - `combobox-chevron`: The dropdown chevron icon
   * - `combobox-listbox`: The listbox container
   * - `dismiss-icon`: The dismiss icon
   * - `end`: Container for end slot.
   * - `input`: The native input element.
   * - `input-base`: The component's base wrapper.
   * - `input-control`: The wrapper for start, input, and end.
   * - `input-label`: The label.
   * - `start`: Container for start slot.
   */
  "fui-combobox": Partial<
    FluentComboboxProps & BaseProps<FluentCombobox> & BaseEvents
  >;

  /**
   *
   *
   * ## Attributes & Properties
   *
   * Component attributes and properties that can be applied to the element or by using JavaScript.
   *
   * - `collapse-all-rows-label`/`collapseAllRowsLabel`: Label for the "collapse all rows" button.
   * - `collapse-row-label`/`collapseRowLabel`: Label for the "collapse row" button.
   * - `expand-all-rows-label`/`expandAllRowsLabel`: Label for the "expand all rows" button.
   * - `expand-on-click`/`expandOnClick`: Enables expanding/collapsing a row when clicking it.
   * - `expand-row-label`/`expandRowLabel`: Label for the "expand row" button.
   * - `fixed-column`/`fixedColumn`: Fixes the first column to the left of the screen when table is scrolled.
   * - `fixed-heading`/`fixedHeading`: Fixes the table headings to the top of the screen when table is scrolled.
   * - `fixed-placement`/`fixedPlacement`: Enable this option to prevent the select options dropdown from being clipped when the component is placed inside a container with `overflow: auto|hidden|scroll`.
   * - `hide-select-all`/`hideSelectAll`: Hide the "select all" checkbox.
   * - `label`: Used to provide screen readers with a label for the data grid.
   * - `lazy`: Enables lazy loading behavior.
   * - `loading`: Puts table in a loading state.
   * - `more-options-label`/`moreOptionsLabel`: Label for the "more options" dropdown.
   * - `no-results-label`/`noResultsLabel`: String displayed when no results are found.
   * - `no-scroll`/`noScroll`: Turns off internal scrollbars. Use this if you want to handle overflow scrolling outside of the table. Make sure to handle both vertical and horizontal scrolling.
   * - `select`: Shows checkbox or radio control on each row and a "select all" checkbox in header if 'multiple' is selected.
   * - `select-all`/`selectAll`: Toggles the "select all" checkbox when `select` is set to "multiple".
   * - `select-all-indeterminate`/`selectAllIndeterminate`: Set the "select all" checkbox to indeterminate state.
   * - `select-all-label`/`selectAllLabel`: Label for the bulk select checkbox.
   * - `select-on-click`/`selectOnClick`: Enables toggling selection when clicking the row.
   * - `select-row-label`/`selectRowLabel`: Label for the row selection checkbox.
   * - `sort-by`/`sortBy`: Field that data is sorted by.
   * - `sort-descending`/`sortDescending`: Indicates if field is sorted descending.
   * - `dir`: The dir global attribute is an enumerated attribute that indicates the directionality of the element's text.
   * - `bulkSelectOptions`: Used to generate custom selections in a multiselect table (property only)
   * - `columns`: The table columns and their configuration. (property only)
   * - `loadChildren`: When lazy loading is on, set this function to return a promise that resolves to an array of child rows for the
   * provided parent row. (property only)
   * - `rows`: The table rows and their configuration. (property only)
   * - `selectedRows`: Gets all rows that are currently selected. (property only) (readonly)
   *
   * ## Events
   *
   * Events that will be emitted by the component.
   *
   * - `after-row-collapse`: Emitted after a row collapses.
   * - `after-row-expand`: Emitted after a row expands and children are loaded.
   * - `bulk-select`: Emitted when a bulk-select option is clicked.
   * - `expand-all-change`: Emitted when a expand all toggle is clicked.
   * - `ready`: Emitted when the component has completed its initial render.
   * - `row-collapse`: Emitted when a row collapses.
   * - `row-expand`: Emitted when a row expands.
   * - `row-invoke`: Emitted when a row is clicked or enter key is pressed on it.
   * - `row-select-change`: Emitted when selectable row is toggled.
   * - `select-all-change`: Emitted when "select all" checkbox is toggled.
   * - `sort`: Emitted when a sortable column header is clicked.
   *
   * ## Slots
   *
   * Areas where markup can be added to the component.
   *
   * - `data-grid-controls`: This will position the command bar and search controls above the data-grid.
   * - `no-records`: This is a placeholder for the content displayed when no items are displayed in the data-grid.
   * - `pagination`: This will position a pagination control below the data-grid.
   *
   * ## CSS Parts
   *
   * Custom selectors for styling elements within the component.
   *
   * - `no-records`: Controls styles for empty records message container.
   * - `table-body`: Allows for custom styles in data grid table body.
   * - `table-head`: Allows for custom styles in data grid table heading.
   */
  "fui-data-grid": Partial<
    FluentDataGridProps & BaseProps<FluentDataGrid> & BaseEvents
  >;

  /**
   * Dialog is a window overlaid on either the primary window or another dialog window. Windows under a modal dialog are inert. That is, users cannot interact with content outside an active dialog window. Inert content outside an active dialog is typically visually obscured or dimmed so it is difficult to discern, and in some implementations, attempts to interact with the inert content cause the dialog to close.
   *
   * ## Attributes & Properties
   *
   * Component attributes and properties that can be applied to the element or by using JavaScript.
   *
   * - `size`: The size of the dialog when the `position` is not center.
   * - `trap-focus`/`trapFocus`: Keeps keyboard focus within the dialog while it is open.
   * - `alert`: Indicates whether the dialog can only be closed programmatically or by clicking the close button.
   * - `close-button-label`/`closeButtonLabel`: The label for the close button.
   * - `dir`: The dir global attribute is an enumerated attribute that indicates the directionality of the element's text.
   * - `heading`: The optional header of the dialog.
   * - `hide-close-button`/`hideCloseButton`: Hides the close button when it is not focused.
   * - `no-header`/`noHeader`: Removes the header. This will also remove the default close button. If using prevent default on dialog-request-close please provide a way for the user to close the dialog.
   * - `open`: Indicates whether or not the component is open. Can be used in lieu of show/hide methods.
   * - `position`: Position of the dialog.
   *
   * ## Events
   *
   * Events that will be emitted by the component.
   *
   * - `dialog-after-hide`: Emitted after the dialog closes and all transitions are complete.
   * - `dialog-after-show`: Emitted after the dialog opens and all transitions are complete.
   * - `dialog-hide`: Emitted when the dialog closes.
   * - `dialog-request-close`: Emitted when the user attempts to close the dialog. If the event is canceled, the dialog will not close.
   * - `dialog-show`: Emitted when the dialog opens.
   * - `ready`: Emitted when the component is ready.
   *
   * ## Slots
   *
   * Areas where markup can be added to the component.
   *
   * - `(default)`: The dialog's body.
   * - `actions`: The dialog's header actions, usually a back button.
   * - `footer`: The dialog's footer, usually one or more buttons representing various options.
   * - `heading`: The dialog's heading.
   *
   * ## Methods
   *
   * Methods that can be called to access component functionality.
   *
   * - `hide() => void`: Hides/closes the component.
   * - `show() => void`: Shows/opens the component.
   * - `toggle() => void`: Shows or hides the component depending on whether it is currently visible.
   *
   * ## CSS Custom Properties
   *
   * CSS variables available for styling the component.
   *
   * - `--dialog-backdrop-color`: The backdrop overlay color. (default: `undefined`)
   * - `--dialog-bg-color`: The background color of the dialog. (default: `undefined`)
   * - `--dialog-border-color`: The border color of the dialog. (default: `undefined`)
   * - `--dialog-border-radius`: The border radius of the dialog. (default: `undefined`)
   * - `--dialog-close-button-active-bg-color`: The close button background color when active. (default: `undefined`)
   * - `--dialog-close-button-active-fg-color`: The close button foreground color when active. (default: `undefined`)
   * - `--dialog-close-button-bg-color`: The close button background color. (default: `undefined`)
   * - `--dialog-close-button-border-color`: The close button border color. (default: `undefined`)
   * - `--dialog-close-button-border-radius`: The close button border radius. (default: `undefined`)
   * - `--dialog-close-button-fg-color`: The close button foreground color. (default: `undefined`)
   * - `--dialog-close-button-focus-bg-color`: The close button background color when focused. (default: `undefined`)
   * - `--dialog-close-button-focus-fg-color`: The close button foreground color when focused. (default: `undefined`)
   * - `--dialog-close-button-hover-bg-color`: The close button background color when hovered. (default: `undefined`)
   * - `--dialog-close-button-hover-fg-color`: The close button foreground color when hovered. (default: `undefined`)
   * - `--dialog-fg-color`: The foreground color of the dialog. (default: `undefined`)
   * - `--dialog-max-width`: The maximum width of the dialog. (default: `undefined`)
   * - `--dialog-padding-x`: The horizontal padding of the dialog. (default: `undefined`)
   * - `--dialog-padding-y`: The vertical padding of the dialog. (default: `undefined`)
   * - `--dialog-shadow`: The box shadow of the dialog. (default: `undefined`)
   * - `--dialog-size`: The current size of the dialog. (default: `undefined`)
   * - `--dialog-size-full`: The size of the dialog when the `size` is full. (default: `undefined`)
   * - `--dialog-size-large`: The size of the dialog when the `size` is large. (default: `undefined`)
   * - `--dialog-size-medium`: The size of the dialog when the `size` is medium. (default: `undefined`)
   * - `--dialog-size-small`: The size of the dialog when the `size` is small. (default: `undefined`)
   * - `--dialog-transition`: The transition applied to the dialog. (default: `undefined`)
   * - `--dialog-border-width`: border width of the dialog element. (default: `undefined`)
   * - `--dialog-close-button-active-border-color`: determines close button active border color. (default: `undefined`)
   * - `--dialog-close-button-border-width`: determines close button border width. (default: `undefined`)
   * - `--dialog-close-button-focus-border-color`: determines close button focus border color. (default: `undefined`)
   * - `--dialog-close-button-hover-border-color`: determines close button hover border color. (default: `undefined`)
   * - `--dialog-close-button-padding`: determines close X button padding. (default: `undefined`)
   * - `--dialog-footer-button-gap`: determines gap between buttons in the footer slot. (default: `undefined`)
   * - `--dialog-header-toolbar-gap`: determines gap between dialog header items. (default: `undefined`)
   * - `--dialog-margin-top`: determines dialog's top margin when it has a header or footer. (default: `undefined`)
   * - `--dialog-max-height`: determines dialog's max height. (default: `undefined`)
   * - `--dialog-toolbar-button-gap`: determines gap between buttons in the actions slot. (default: `undefined`)
   * - `--dialog-position-transition`: determines dialog's transform when position is set. (default: `undefined`)
   *
   * ## CSS Parts
   *
   * Custom selectors for styling elements within the component.
   *
   * - `dialog-actions`: The component's actions slot.
   * - `dialog-base`: The component's dialog element.
   * - `dialog-body`: The component's body slot.
   * - `dialog-close-button`: The component's close X button.
   * - `dialog-close-button-icon`: The close button icon.
   * - `dialog-footer`: The component's footer slot.
   * - `dialog-header`: The component's header slot.
   * - `dialog-header-base`: The component's header base.
   * - `dialog-toolbar`: The component's toolbar which contains action slot and close button.
   * - `dialog-wrapper`: The component's base wrapper.
   */
  "fui-dialog": Partial<
    FluentDialogProps & BaseProps<FluentDialog> & BaseEvents
  >;

  /**
   * Disclosure is used for composing collapsible components.
   *
   * ## Attributes & Properties
   *
   * Component attributes and properties that can be applied to the element or by using JavaScript.
   *
   * - `content-below`/`contentBelow`: Controls the expand direction of the component.
   * - `dir`: The dir global attribute is an enumerated attribute that indicates the directionality of the element's text.
   * - `open`: Indicates whether or not the component is open. Can be used in lieu of show/hide methods.
   *
   * ## Events
   *
   * Events that will be emitted by the component.
   *
   * - `disclosure-after-hide`: Emitted after the disclosure has hidden and all animations are complete.
   * - `disclosure-after-show`: Emitted after the disclosure has shown and all animations are complete.
   * - `disclosure-hide`: Emitted when the disclosure begins to hide.
   * - `disclosure-show`: Emitted when the disclosure begins to show.
   * - `ready`: Emitted when the component is ready.
   *
   * ## Slots
   *
   * Areas where markup can be added to the component.
   *
   * - `(default)`: default - Content to be toggled.
   * - `(default)`: trigger - Slot to provide a trigger to automatically toggle expandable region.
   *
   * ## Methods
   *
   * Methods that can be called to access component functionality.
   *
   * - `hide() => void`: Hides/closes the component.
   * - `show() => void`: Shows/opens the component.
   * - `toggle() => void`: Shows or hides the component depending on whether it is currently visible.
   *
   * ## CSS Custom Properties
   *
   * CSS variables available for styling the component.
   *
   * - `--disclosure-gap`: controls the space between the trigger and the expandable content. (default: `undefined`)
   * - `--disclosure-content-border`: controls the border styles of expanded region. (default: `undefined`)
   * - `--disclosure-content-border-radius`: controls the border styles of expanded region. (default: `undefined`)
   * - `--disclosure-bg-color`: controls the background color of the expanded region. (default: `undefined`)
   * - `--disclosure-fg-color`: controls the text color of the expanded region. (default: `undefined`)
   * - `--disclosure-closed-max-height`: controls the height of the collapsed region when it's closed (default is 0). (default: `undefined`)
   * - `--disclosure-opened-max-height`: controls the height of the collapsed region when it's opened. (default: `undefined`)
   * - `--disclosure-open-transition`: Transition for the content when opening. (default: `undefined`)
   * - `--disclosure-close-transition`: Transition for the content when closing, (default: `undefined`)
   *
   * ## CSS Parts
   *
   * Custom selectors for styling elements within the component.
   *
   * - `disclosure-base`: The component's base wrapper.
   * - `disclosure-content`: Wrapper around the main slotted content.
   */
  "fui-disclosure": Partial<
    FluentDisclosureProps & BaseProps<FluentDisclosure> & BaseEvents
  >;

  /**
   * Divider is a horizontal or vertical rule that separates content.
   *
   * ## Attributes & Properties
   *
   * Component attributes and properties that can be applied to the element or by using JavaScript.
   *
   * - `appearance`: A divider can have one of the preset appearances. When not specified, the divider has its default appearance.
   * - `align-content`/`alignContent`: Determines the alignment of the content within the divider.
   * - `dir`: The dir global attribute is an enumerated attribute that indicates the directionality of the element's text.
   * - `inset`: Adds padding to the beginning and end of the divider.
   * - `orientation`: The divider's orientation.
   * - `presentation`: Renders the divider as a presentational element instead of a content separator when set to true.
   *
   * ## Events
   *
   * Events that will be emitted by the component.
   *
   * - `ready`: Emitted when the component is ready.
   *
   * ## CSS Custom Properties
   *
   * CSS variables available for styling the component.
   *
   * - `--fui-divider-border`: The border style of the divider (overrides --divider-border). (default: `undefined`)
   * - `--divider-border`: The border style of the divider. (default: `undefined`)
   * - `--divider-padding`: The padding of the divider. (default: `undefined`)
   * - `--divider-text-gap`: The gap between the divider line and text content. (default: `undefined`)
   * - `--divider-text-offset`: The offset of the text content from center. (default: `undefined`)
   * - `--divider-inset`: The padding of the divider in the direction of the inset. (default: `undefined`)
   * - `--divider-vertical-min-height`: The minimum height of the divider when it is vertical. (default: `undefined`)
   *
   * ## CSS Parts
   *
   * Custom selectors for styling elements within the component.
   *
   * - `divider-line`: The divider's line.
   * - `divider-text`: The divider's text.
   */
  "fui-divider": Partial<
    FluentDividerProps & BaseProps<FluentDivider> & BaseEvents
  >;

  /**
   * The Drawer gives users a quick entry point to configuration and information. It should be used when retaining context is beneficial to users.
   *
   * ## Attributes & Properties
   *
   * Component attributes and properties that can be applied to the element or by using JavaScript.
   *
   * - `close-button-label`/`closeButtonLabel`: The label for the push pane close button.
   * - `heading`: The heading to display at the top of the pane opposite the close button.
   * - `hide-close-button`/`hideCloseButton`: Hides the close button when it is not focused.
   * - `inline`: Indicates whether or not the component is inline.
   * - `no-header`/`noHeader`: Removes the header. This will also remove the default close button. If using prevent default on drawer-request-close please provide a way for the user to close the drawer.
   * - `position`: Position of the dialog.
   * - `size`: Controls the size of the drawer.
   * - `dir`: The dir global attribute is an enumerated attribute that indicates the directionality of the element's text.
   * - `open`: Indicates whether or not the component is open. Can be used in lieu of show/hide methods.
   *
   * ## Events
   *
   * Events that will be emitted by the component.
   *
   * - `drawer-after-hide`: Emitted after the drawer closes and all transitions are complete.
   * - `drawer-after-show`: Emitted after the drawer opens and all transitions are complete.
   * - `drawer-hide`: Emitted when the drawer closes.
   * - `drawer-request-close`: Emitted when the user attempts to close the dialog. If the event is canceled, the dialog will not close.
   * - `drawer-show`: Emitted when the drawer opens.
   * - `ready`: Emitted when the component is ready.
   *
   * ## Methods
   *
   * Methods that can be called to access component functionality.
   *
   * - `hide() => void`: Hides/closes the component.
   * - `show() => void`: Shows/opens the component.
   * - `toggle() => void`: Shows or hides the component depending on whether it is currently visible.
   *
   * ## CSS Custom Properties
   *
   * CSS variables available for styling the component.
   *
   * - `--drawer-dialog-header-flex-direction`: The flex direction of the dialog header. (default: `undefined`)
   * - `--drawer-padding-x`: The padding on the x-axis of the drawer. (default: `undefined`)
   * - `--drawer-padding-y`: The padding on the y-axis of the drawer. (default: `undefined`)
   * - `--drawer-bg-color`: The background color of the drawer. (default: `undefined`)
   * - `--drawer-fg-color`: The foreground color of the drawer. (default: `undefined`)
   * - `--drawer-body-font-size`: The font size of the drawer body. (default: `undefined`)
   * - `--drawer-body-font-weight`: The font weight of the drawer body. (default: `undefined`)
   * - `--drawer-body-height`: The height of the drawer body. (default: `undefined`)
   * - `--drawer-body-line-height`: The line height of the drawer body. (default: `undefined`)
   * - `--drawer-header-font-size`: The font size of the drawer header. (default: `undefined`)
   * - `--drawer-header-font-weight`: The font weight of the drawer header. (default: `undefined`)
   * - `--drawer-header-line-height`: The line height of the drawer header. (default: `undefined`)
   * - `--drawer-body-spacing-top`: Spacing between drawer header and body. (default: `undefined`)
   * - `--drawer-dialog-toolbar-height`: The height of the dialog toolbar. (default: `undefined`)
   * - `--drawer-push-pane-body-margin-inline`: The margin on the inline axis of the push pane body. (default: `undefined`)
   * - `--drawer-push-pane-closed-button`: The display of the push pane close button. (default: `undefined`)
   * - `--drawer-dialog-backdrop-color`: The backdrop color of the dialog. (default: `undefined`)
   *
   * ## CSS Parts
   *
   * Custom selectors for styling elements within the component.
   *
   * - `drawer-inline`: The push pane element.
   * - `drawer-overlay`: The dialog element.
   */
  "fui-drawer": Partial<
    FluentDrawerProps & BaseProps<FluentDrawer> & BaseEvents
  >;

  /**
   * feedback-buttons is a component that allows users to provide feedback on a page or component.
   *
   * ## Attributes & Properties
   *
   * Component attributes and properties that can be applied to the element or by using JavaScript.
   *
   * - `buttons`: Which buttons to include.
   * - `disabled`: Disables the feedback-buttons.
   * - `dislike-label`/`dislikeLabel`: Label for the "dislike" button for assistive devices. Defaults to text for "Dislike".
   * - `label`: Label for the feedback buttons group for assistive devices.
   * - `like-label`/`likeLabel`: Label for the "like" button for assistive devices. Defaults to text for "Like".
   * - `value`: Current feedback-buttons value.
   * - `dir`: The dir global attribute is an enumerated attribute that indicates the directionality of the element's text.
   *
   * ## Events
   *
   * Events that will be emitted by the component.
   *
   * - `feedback-buttons-change`: Event emitted when `value` is changed.
   * - `ready`: Emitted when the component is ready.
   *
   * ## Slots
   *
   * Areas where markup can be added to the component.
   *
   * - `dislike-icon`: The slot for the icon of the "dislike" feedback item.
   * - `dislike-icon-active`: The slot for the active icon of the "dislike" feedback item.
   * - `dislike-label`: The slot for the optional text label next to the "dislike" icon. (Defaults to a visually hidden element with the contents of the `dislike-label` attribute.)
   * - `like-icon`: The slot for the icon of the "like" feedback item.
   * - `like-icon-active`: The slot for the active icon of the "like" feedback item.
   * - `like-label`: The slot for the optional text label next to the "like" icon. (Defaults to a visually hidden element with the contents of the `like-label` attribute.)
   *
   * ## CSS Custom Properties
   *
   * CSS variables available for styling the component.
   *
   * - `--feedback-buttons-gap`: The gap between the feedback buttons. (default: `undefined`)
   * - `--feedback-buttons-icon-size`: Size of icons. (default: `undefined`)
   *
   * ## CSS Parts
   *
   * Custom selectors for styling elements within the component.
   *
   * - `feedback-buttons-dislike-button`: The "dislike" button element.
   * - `feedback-buttons-dislike-icon`: The default "dislike" icon.
   * - `feedback-buttons-dislike-icon-active`: The default active "dislike" icon.
   * - `feedback-buttons-dislike-label`: The "dislike" visually hidden label element.
   * - `feedback-buttons-like-button`: The "like" button element.
   * - `feedback-buttons-like-icon`: The default "like" icon.
   * - `feedback-buttons-like-icon-active`: The default active "like" icon.
   * - `feedback-buttons-like-label`: The "like" visually hidden label element.
   */
  "fui-feedback-buttons": Partial<
    FluentFeedbackButtonsProps & BaseProps<FluentFeedbackButtons> & BaseEvents
  >;

  /**
   * Fluent icon component.
   *
   * ## Attributes & Properties
   *
   * Component attributes and properties that can be applied to the element or by using JavaScript.
   *
   * - `selected`: Determines if selected icon is displayed - requires slotted `selected` slot or `selectedUrl` to be set
   * - `selected-name`/`selectedName`: The name of the selected icon to draw
   * - `selected-url`/`selectedUrl`: A string that points to a selected icon URL
   * - `dir`: The dir global attribute is an enumerated attribute that indicates the directionality of the element's text.
   * - `label`: Label of the icon for assertive technologies. This is required for accessibility.
   * - `name`: The name of the icon to draw.
   * - `url`: A string that points to an external SVG.
   *
   * ## Events
   *
   * Events that will be emitted by the component.
   *
   * - `icon-error`: Emitted when the icon fails to load.
   * - `icon-load`: Emitted when the icon has loaded.
   * - `ready`: Emitted when the component is ready.
   *
   * ## Slots
   *
   * Areas where markup can be added to the component.
   *
   * - `(default)`: Default slot for inline SVG content.
   * - `selected`: Slot for a selected-state icon element.
   *
   * ## CSS Parts
   *
   * Custom selectors for styling elements within the component.
   *
   * - `icon-base`: The base wrapper of the icon.
   */
  "fui-icon": Partial<FluentIconProps & BaseProps<FluentIcon> & BaseEvents>;

  /**
   * Input allows the user to enter and edit text.
   *
   * ## Attributes & Properties
   *
   * Component attributes and properties that can be applied to the element or by using JavaScript.
   *
   * - `appearance`: Controls the appearance of the input.
   * - `size`: Controls the size of the input.
   * - `autocapitalize`: Controls whether and how text input is automatically capitalized as it is entered/edited by the user.
   * - `autocomplete`: Permission the user agent has to provide automated assistance in filling out form field values and the type of
   * information expected in the field.
   * - `autofocus`: Focus on the input on page load.
   * - `dir`: The dir global attribute is an enumerated attribute that indicates the directionality of the element's text.
   * - `disabled`: Disables the input.
   * - `enterkeyhint`: Used to customize the label or icon of the Enter key on virtual keyboards.
   * - `error-message`/`errorMessage`: The input's error message.
   * - `help-text`/`helpText`: The input's help text. Alternatively, you can use the help-text slot.
   * - `hide-label`/`hideLabel`: Hides the input label and help text.
   * - `inputmode`: Hints at the type of data that might be entered by the user while editing the element or its contents.
   * - `invalid`: This will be true when the control is in an invalid state. Validity is determined by the `required` prop.
   * - `label`: The input's label. If you need to display HTML, you can use the `label` slot instead.
   * - `label-position`/`labelPosition`: The position of the label
   * - `max`: The input's max attribute.
   * - `maxlength`: The input's maxlength attribute.
   * - `min`: The input's min attribute.
   * - `minlength`: The input's minlength attribute.
   * - `name`: The input's name attribute.
   * - `pattern`: A pattern to validate input against.
   * - `placeholder`: The input's placeholder text.
   * - `readonly`: Makes the input readonly.
   * - `required`: Makes the input a required field.
   * - `spellcheck`: Enables spell checking on the input.
   * - `step`: The input's step attribute.
   * - `type`: undefined
   * - `value`: The input's value attribute.
   * - `validationMessage`: Gets the current validation message, if one exists. (property only) (readonly)
   * - `validity`: Gets the validity of the input. (property only) (readonly)
   * - `valueAsDate`: Gets or sets the current value as a `Date` object. Only valid when `type` is `date`. (property only)
   * - `valueAsNumber`: Gets or sets the current value as a number. (property only)
   *
   * ## Events
   *
   * Events that will be emitted by the component.
   *
   * - `change`: Emitted when an alteration to the control's value is committed by the user.
   * - `input`: Emitted when the value is being changed by the user.
   * - `ready`: Emitted when the component is ready.
   *
   * ## Slots
   *
   * Areas where markup can be added to the component.
   *
   * - `(default)`: The options in the datalist.
   * - `end`: A presentational suffix icon or similar element.
   * - `label`: The input's label. Alternatively, you can use the label prop.
   * - `start`: A presentational prefix icon or similar element.
   *
   * ## Methods
   *
   * Methods that can be called to access component functionality.
   *
   * - `checkValidity() => boolean | undefined`: Checks for validity but doesn't report a validation message when invalid.
   * - `reportValidity() => boolean | undefined`: Checks for validity and shows the browser's validation message if the control is invalid.
   * - `setCustomValidity(message = '') => void`: Sets a custom validation message.
   *
   * ## CSS Custom Properties
   *
   * CSS variables available for styling the component.
   *
   * - `--input-focus-border-bottom-width`: The width of the border bottom when the input is focused. (default: `undefined`)
   * - `--input-border-bottom-radius`: The border radius of the bottom corners of the input. (default: `undefined`)
   * - `--input-range-active-bg-color`: The background color of the progress track and thumb when the input is active and the input type is `range`. (default: `undefined`)
   * - `--input-range-active-fg-color`: The foreground color of the progress track and thumb when the input is active and the input type is `range`. (default: `undefined`)
   * - `--input-range-disabled-bg-color`: The background color of the progress track and thumb when the input is disabled and the input type is `range`. (default: `undefined`)
   * - `--input-range-disabled-fg-color`: The foreground color of the progress track and thumb when the input is disabled and the input type is `range`. (default: `undefined`)
   * - `--input-range-hover-bg-color`: The background color of the progress track and thumb when the input is hovered and the input type is `range`. (default: `undefined`)
   * - `--input-range-hover-fg-color`: The foreground color of the progress track and thumb when the input is hovered and the input type is `range`. (default: `undefined`)
   * - `--input-range-progress-color`: The color of the slider's track that represents the selected range. (default: `undefined`)
   * - `--input-range-thumb-color`: The color of the slider's thumb. (default: `undefined`)
   * - `--input-range-track-color`: The color of the slider's track. (default: `undefined`)
   * - `--default-border`: Determines the border of the control. (default: `undefined`)
   * - `--form-control-bg-color`: Determines the background color for the control. (default: `undefined`)
   * - `--form-control-border-radius`: Determines the border radius of the control. (default: `undefined`)
   * - `--form-control-disabled-bg-color`: Determines the disabled input background color. (default: `undefined`)
   * - `--form-control-disabled-border-color`: Determines the disabled input border color. (default: `undefined`)
   * - `--form-control-disabled-fg-color`: Determines the disabled input foreground color. (default: `undefined`)
   * - `--form-control-disabled-opacity`: Determines the disabled input opacity. (default: `undefined`)
   * - `--form-control-fg-color`: Determines the control text color. (default: `undefined`)
   * - `--form-control-focus-border-color`: Determines the focused control border color. (default: `undefined`)
   * - `--form-control-font-size`: Determines the font size. (default: `undefined`)
   * - `--form-control-help-text-fg-color`: Determines the help text color. (default: `undefined`)
   * - `--form-control-help-text-font-size`: Determines the help text font size. (default: `undefined`)
   * - `--form-control-help-text-font-weight`: Determines the help text font weight. (default: `undefined`)
   * - `--form-control-help-text-gap`: Determines the margin after help text. (default: `undefined`)
   * - `--form-control-icon-gap`: Determines the margin between start/end icons and the input. (default: `undefined`)
   * - `--form-control-input-height`: Determines the input height. (default: `undefined`)
   * - `--form-control-invalid-border-color`: Determines the error border color. (default: `undefined`)
   * - `--form-control-invalid-message-fg-color`: Determines the error text color. (default: `undefined`)
   * - `--form-control-invalid-message-font-size`: Determines the error message font size. (default: `undefined`)
   * - `--form-control-label-fg-color`: Determines the label color. (default: `undefined`)
   * - `--form-control-label-font-size`: Determines the label font size. (default: `undefined`)
   * - `--form-control-label-font-weight`: Determines the label font weight. (default: `undefined`)
   * - `--form-control-label-gap`: Determines the margin between label and the control. (default: `undefined`)
   * - `--form-control-label-required-indicator-gap`: Determines the margin between the required indicator and the label. (default: `undefined`)
   * - `--form-control-padding-x`: Determines the inline padding within the input element. (default: `undefined`)
   * - `--form-control-padding-y`: Determines the input block padding within the input element. (default: `undefined`)
   * - `--form-control-placeholder-color`: Determines the placeholder text color. (default: `undefined`)
   * - `--form-control-range-thumb-size`: Determines thumb size when the input type is range. (default: `undefined`)
   * - `--form-control-range-track-margin-top`: Determines the margin-top of the track when the input type is range. (default: `undefined`)
   * - `--form-control-range-track-size`: Determines track size when the input type is range. (default: `undefined`)
   *
   * ## CSS Parts
   *
   * Custom selectors for styling elements within the component.
   *
   * - `end`: Container for end slot.
   * - `form-control-error-text`: The error message container.
   * - `form-control-error-text-icon`: The error message icon.
   * - `form-control-error-text-message`: The error message text.
   * - `form-control-help-text`: The help text container.
   * - `input`: The native input element.
   * - `input-base`: The component's base wrapper.
   * - `input-control`: The wrapper for start, input, and end.
   * - `input-label`: The label.
   * - `start`: Container for start slot.
   */
  "fui-input": Partial<FluentInputProps & BaseProps<FluentInput> & BaseEvents>;

  /**
   * MenuGroup component that allows grouping of menu items with optional selection behavior.
   *
   * ## Attributes & Properties
   *
   * Component attributes and properties that can be applied to the element or by using JavaScript.
   *
   * - `dir`: The dir global attribute is an enumerated attribute that indicates the directionality of the element's text.
   * - `heading`: The heading text for the menu group.
   * - `select`: Determines if the elements inside the group are selectable as "single" (only one selected at a time) or "multiple" (checkbox behavior).
   *
   * ## Events
   *
   * Events that will be emitted by the component.
   *
   * - `menu-group-select`: Emitted when a menu item is selected within the group.
   * - `ready`: Emitted when the component is ready.
   *
   * ## Slots
   *
   * Areas where markup can be added to the component.
   *
   * - `(default)`: Default slot for menu items.
   * - `heading`: Slot for the group heading.
   *
   * ## CSS Custom Properties
   *
   * CSS variables available for styling the component.
   *
   * - `--menu-group-heading-padding-x`: The horizontal padding of the menu group heading. (default: `undefined`)
   * - `--menu-group-heading-padding-y`: The vertical padding of the menu group heading. (default: `undefined`)
   * - `--menu-group-heading-size`: The font size of the menu group heading. (default: `undefined`)
   * - `--menu-group-heading-weight`: The font weight of the menu group heading. (default: `undefined`)
   * - `--menu-group-heading-line-height`: The line height of the menu group heading. (default: `undefined`)
   * - `--menu-group-heading-margin`: The margin of the menu group heading. (default: `undefined`)
   * - `--menu-group-base-padding-x`: The horizontal padding of the menu group base. (default: `undefined`)
   * - `--menu-group-base-padding-y`: The vertical padding of the menu group base. (default: `undefined`)
   *
   * ## CSS Parts
   *
   * Custom selectors for styling elements within the component.
   *
   * - `menu-group-base`: The base wrapper for the menu group.
   * - `menu-group-heading`: The heading element for the menu group.
   */
  "fui-menu-group": Partial<
    FluentMenuGroupProps & BaseProps<FluentMenuGroup> & BaseEvents
  >;

  /**
   * Menu items are used to compose menus and are intended to be used with the menu component.
   *
   * ## Attributes & Properties
   *
   * Component attributes and properties that can be applied to the element or by using JavaScript.
   *
   * - `checked`: Indicates whether the menu item is checked.
   * - `current`: Sets `aria-current` on the internal link.
   * - `dir`: The dir global attribute is an enumerated attribute that indicates the directionality of the element's text.
   * - `disabled`: Disables the emitted click event.
   * - `expanded`: Expands the menu item to reveal a submenu.
   * - `href`: When set, the underlying menu item will be rendered as an `<a>` with this `href` instead of a `<span>`.
   * - `role`: The role of the menu item.
   * - `sub-menu-placement`/`subMenuPlacement`: Controls the placement of the submenu popup.
   * - `target`: Tells the browser where to open the link. Only used when `href` is set.
   * - `hasSubmenu`: Indicates whether the menu item contains a submenu. (property only)
   *
   * ## Events
   *
   * Events that will be emitted by the component.
   *
   * - `expanded-change`: Emitted when the item's expanded state changes.
   * - `menu-item-change`: Emitted when the menu item is change.
   * - `ready`: Emitted when the component is ready.
   *
   * ## Slots
   *
   * Areas where markup can be added to the component.
   *
   * - `(default)`: The menu item's content.
   * - `anchor`: The anchor element when the menu item has a submenu.
   * - `checkbox-indicator`: The checkbox indicator icon.
   * - `end`: A presentational suffix icon or similar element.
   * - `radio-indicator`: The radio indicator icon.
   * - `start`: A presentational prefix icon or similar element.
   * - `trigger`: The trigger element when the menu item has a submenu.
   *
   * ## Methods
   *
   * Methods that can be called to access component functionality.
   *
   * - `click() => void`: Overrides the default click action for the menu item.
   *
   * ## CSS Custom Properties
   *
   * CSS variables available for styling the component.
   *
   * - `--menu-item-active-bg-color`: The background color when active. (default: `undefined`)
   * - `--menu-item-active-fg-color`: The foreground color when active. (default: `undefined`)
   * - `--menu-item-bg-color`: The background color of the menu item. (default: `undefined`)
   * - `--menu-item-border-radius`: The border radius of the menu item. (default: `undefined`)
   * - `--menu-item-disabled-bg-color`: The background color when disabled. (default: `undefined`)
   * - `--menu-item-disabled-fg-color`: The foreground color when disabled. (default: `undefined`)
   * - `--menu-item-fg-color`: The foreground color of the menu item. (default: `undefined`)
   * - `--menu-item-focus-outline-color`: The outline color when focused. (default: `undefined`)
   * - `--menu-item-focus-outline-offset`: The outline offset when focused. (default: `undefined`)
   * - `--menu-item-hover-bg-color`: The background color when hovered. (default: `undefined`)
   * - `--menu-item-hover-fg-color`: The foreground color when hovered. (default: `undefined`)
   * - `--menu-item-padding-x`: The horizontal padding of the menu item. (default: `undefined`)
   * - `--menu-item-padding-y`: The vertical padding of the menu item. (default: `undefined`)
   * - `--menu-item-submenu-item-icon-size`: Determines the size of the submenu icon. (default: `undefined`)
   * - `--menu-item-submenu-item-icon-rotation`: Determines the rotation of the submenu icon on expanded. (default: `undefined`)
   * - `--menu-item-margin-x`: Determines the inline margin of the menu item. (default: `undefined`)
   * - `--menu-item-input-container-width`: Determines the width of the input container. (default: `undefined`)
   * - `--menu-item-radio-bg-color`: Determines the background color of the radio indicator. (default: `undefined`)
   * - `--menu-item-radio-border-color`: Determines the border color of the radio indicator. (default: `undefined`)
   * - `--menu-item-radio-hover-bg-color`: Determines the background color of the radio indicator when hovered. (default: `undefined`)
   * - `--menu-item-radio-hover-border-color`: Determines the border color of the radio indicator when hovered. (default: `undefined`)
   * - `--menu-item-radio-active`: Determines the background color of the radio indicator when active. (default: `undefined`)
   * - `--menu-item-radio-active-border-color`: Determines the border color of the radio indicator when active. (default: `undefined`)
   * - `--menu-item-border-color`: -Determines the border color. (default: `undefined`)
   * - `--menu-item-hover-border-color`: Determines the border color when hovered. (default: `undefined`)
   * - `--menu-item-active-border-color`: Determines the border color when active. (default: `undefined`)
   * - `--menu-item-disabled-border-color`: Determines the border color when disabled. (default: `undefined`)
   * - `--menu-item-checkbox-icon-size`: Determines the size of the checkbox icon. (default: `undefined`)
   * - `--menu-item-input-size`: Determines the size of the input (checkbox or radio). (default: `undefined`)
   * - `--menu-item-input-hover-bg-color`: Determines the background color of the input container when hovered. (default: `undefined`)
   *
   * ## CSS Parts
   *
   * Custom selectors for styling elements within the component.
   *
   * - `menu-item-base`: The control's base.
   * - `menu-item-checkbox`: The control's checkbox.
   * - `menu-item-checkbox-container`: The control's checkbox container.
   * - `menu-item-checkbox-icon`: The control's checkbox icon.
   * - `menu-item-radio`: The control's radio.
   * - `menu-item-radio-container`: The control's radio container.
   * - `menu-item-radio-indicator`: The control's radio indicator.
   * - `menu-item-submenu-item-icon`: The control's submenu icon.
   * - `menu-item-submenu-item-icon-expanded`: The control's submenu icon when expanded.
   */
  "fui-menu-item": Partial<
    FluentMenuItemProps & BaseProps<FluentMenuItem> & BaseEvents
  >;

  /**
   * A menu list displays a list of actions. It is usually rendered inside of the Menu component.
   *
   * ## Attributes & Properties
   *
   * Component attributes and properties that can be applied to the element or by using JavaScript.
   *
   * - `dir`: The dir global attribute is an enumerated attribute that indicates the directionality of the element's text.
   * - `fixed-placement`/`fixedPlacement`: Prevents the menu from being clipped when the component is placed inside a container with `overflow` of 'auto', 'hidden' , or 'scroll'.
   * - `open`: Indicates whether or not the component is open. Can be used in lieu of show/hide methods.
   * - `placement`: The placement of the menu.
   * - `popup`: undefined (property only)
   *
   * ## Events
   *
   * Events that will be emitted by the component.
   *
   * - `menu-after-hide`: Emitted after the menu content closes and transitions are complete.
   * - `menu-after-show`: Emitted after the menu content is shown and transitions are complete.
   * - `menu-hide`: Emitted when the menu content closes.
   * - `menu-request-close`: Emitted when the user attempts to close the menu.
   * - `menu-show`: Emitted when the menu content is shown.
   * - `ready`: Emitted when the component has completed its initial render.
   *
   * ## Slots
   *
   * Areas where markup can be added to the component.
   *
   * - `(default)`: The menu items.
   * - `trigger`: The element which should toggle the menu.
   *
   * ## Methods
   *
   * Methods that can be called to access component functionality.
   *
   * - `getItems() => Array<HTMLElement>`: Gets the menu items.
   * - `hide() => void`: Hides/closes the component.
   * - `show() => void`: Shows/opens the component.
   * - `toggle() => void`: Shows or hides the component depending on whether it is currently visible.
   *
   * ## CSS Custom Properties
   *
   * CSS variables available for styling the component.
   *
   * - `--menu-bg-color`: The background color of the menu. (default: `undefined`)
   * - `--menu-border-radius`: The border radius of the menu. (default: `undefined`)
   * - `--menu-border-style`: The border style of the menu. (default: `undefined`)
   * - `--menu-min-width`: The minimum width of the menu. (default: `undefined`)
   * - `--menu-max-width`: The maximum width of the menu. (default: `undefined`)
   * - `--menu-popup-padding`: The padding inside the menu popup. (default: `undefined`)
   * - `--menu-shadow`: The box shadow of the menu. (default: `undefined`)
   * - `--menu-border-color`: The border color of the menu. (default: `undefined`)
   * - `--menu-border-width`: The border width of the menu. (default: `undefined`)
   * - `--menu-transition`: The transition of the menu. (default: `undefined`)
   * - `--menu-width`: The width of the menu. (default: `undefined`)
   * - `--menu-z-index`: The z-index of the menu. (default: `undefined`)
   *
   * ## CSS Parts
   *
   * Custom selectors for styling elements within the component.
   *
   * - `menu-popup`: The popup's base wrapper.
   * - `menu-popup-base`: The popup's internal container.
   */
  "fui-menu": Partial<FluentMenuProps & BaseProps<FluentMenu> & BaseEvents>;

  /**
   * A message bar displays a brief, important message to the user, with optional actions and dismiss functionality.
   *
   * ## Attributes & Properties
   *
   * Component attributes and properties that can be applied to the element or by using JavaScript.
   *
   * - `intent`: The intent of the message bar.
   * - `layout`: The layout type of the message bar.
   * - `shape`: The shape of the message bar.
   * - `closeLabel`: The label for the close button.
   * - `dir`: The dir global attribute is an enumerated attribute that indicates the directionality of the element's text.
   * - `dismissible`: Shows the close button.
   * - `heading`: The heading of the alert.
   * - `open`: Indicates whether or not the component is open. Can be used in lieu of show/hide methods.
   * - `politeness`: If set, it will add the `aria-live` attribute with the value on the element where `role="alert"` is set.
   *
   * ## Events
   *
   * Events that will be emitted by the component.
   *
   * - `message-bar-after-hide`: Emitted after the alert is closed and the transitions are complete.
   * - `message-bar-after-show`: Emitted after the alert is opened and the transitions are complete.
   * - `message-bar-hide`: Emitted when the alert is closed.
   * - `message-bar-show`: Emitted when the alert is opened.
   * - `alert-after-hide`: Emitted after the alert is closed and the transitions are complete.
   * - `alert-after-show`: Emitted after the alert is opened and the transitions are complete.
   * - `alert-hide`: Emitted when the alert is closed.
   * - `alert-show`: Emitted when the alert is opened.
   * - `ready`: Emitted when the component is ready.
   *
   * ## Slots
   *
   * Areas where markup can be added to the component.
   *
   * - `(default)`: The default slot for the message content.
   * - `action`: Action buttons displayed in the message bar.
   * - `heading`: The heading text of the message bar.
   * - `icon`: The icon displayed at the start of the message bar.
   *
   * ## Methods
   *
   * Methods that can be called to access component functionality.
   *
   * - `hide() => void`: Hides/closes the component.
   * - `show() => void`: Shows/opens the component.
   * - `toggle() => void`: Shows or hides the component depending on whether it is currently visible.
   *
   * ## CSS Custom Properties
   *
   * CSS variables available for styling the component.
   *
   * - `--message-bar-actions-gap`: The gap between the message bar actions. (default: `undefined`)
   * - `--message-bar-bg-color`: The background color of the message bar. (default: `undefined`)
   * - `--message-bar-border`: The border of the message bar. (default: `undefined`)
   * - `--message-bar-button-bg-color`: The background color of the message bar button. (default: `undefined`)
   * - `--message-bar-button-hover-bg-color`: The background color of the message bar button on hover. (default: `undefined`)
   * - `--message-bar-button-active-bg-color`: The background color of the message bar button when active. (default: `undefined`)
   * - `--message-bar-button-border`: The border of the message bar button. (default: `undefined`)
   * - `--message-bar-button-font-size`: The font size of the message bar button. (default: `undefined`)
   * - `--message-bar-button-padding`: The padding of the message bar button. (default: `undefined`)
   * - `--message-bar-fg-color`: The foreground color of the message bar. (default: `undefined`)
   * - `--message-bar-font-size`: The font size of the message bar. (default: `undefined`)
   * - `--message-bar-font-weight`: The font weight of the message bar. (default: `undefined`)
   * - `--message-bar-heading-font-size`: The font size of the message bar heading. (default: `undefined`)
   * - `--message-bar-heading-font-weight`: The font weight of the message bar heading. (default: `undefined`)
   * - `--message-bar-icon-fg-color`: The foreground color of the message bar icon. (default: `undefined`)
   * - `--message-bar-icon-margin`: The margin of the message bar icon. (default: `undefined`)
   * - `--message-bar-icon-size`: The size of the message bar icon. (default: `undefined`)
   * - `--message-bar-message-margin`: The margin of the message bar message. (default: `undefined`)
   * - `--message-bar-padding`: The padding of the message bar. (default: `undefined`)
   * - `--message-bar-transition`: The transition of the message bar. (default: `undefined`)
   * - `--message-bar-min-height`: The minimum height of the message bar. (default: `undefined`)
   * - `--message-bar-border-radius`: The border radius of the message bar. (default: `undefined`)
   * - `--message-bar-translate-y-start`: The start of the y translation of the message bar. (default: `undefined`)
   * - `--message-bar-translate-y-end`: The end of the y translation of the message bar. (default: `undefined`)
   * - `--alert-actions-gap`: The gap between the actions buttons. (default: `undefined`)
   * - `--alert-bg-color`: The background color of the alert container. (default: `undefined`)
   * - `--alert-border`: The border of the alert container. (default: `undefined`)
   * - `--alert-button-bg-color`: The background color of the dismiss button. (default: `undefined`)
   * - `--alert-button-border`: The border of the dismiss button. (default: `undefined`)
   * - `--alert-button-font-size`: The font size of the dismiss button. (default: `undefined`)
   * - `--alert-button-padding`: The padding of the dismiss button. (default: `undefined`)
   * - `--alert-fg-color`: The foreground color of the alert container. (default: `undefined`)
   * - `--alert-font-size`: The font size of the alert. (default: `undefined`)
   * - `--alert-font-weight`: The font weight of the alert. (default: `undefined`)
   * - `--alert-heading-font-size`: The font size of the heading. (default: `undefined`)
   * - `--alert-heading-font-weight`: The font weight of the heading. (default: `undefined`)
   * - `--alert-icon-fg-color`: The foreground color of the icon. (default: `undefined`)
   * - `--alert-icon-margin`: The margin of the icon. (default: `undefined`)
   * - `--alert-icon-size`: The size of the icon. (default: `undefined`)
   * - `--alert-message-margin`: The margin of the alert's message container. (default: `undefined`)
   * - `--alert-padding`: The padding of the alert container. (default: `undefined`)
   * - `--alert-transition`: The transition of the alert. (default: `undefined`)
   *
   * ## CSS Parts
   *
   * Custom selectors for styling elements within the component.
   *
   * - `message-bar-actions`: The actions container.
   * - `message-bar-base`: The base wrapper of the message bar.
   * - `message-bar-content`: The content wrapper.
   * - `message-bar-dismiss-button`: The dismiss button.
   * - `message-bar-icon`: The icon container.
   * - `message-bar-message`: The message text container.
   * - `alert-actions`: The container for the action slot.
   * - `alert-base`: The component's base wrapper.
   * - `alert-content`: The content container of the alert.
   * - `alert-dismiss-button`: The dismiss button.
   * - `alert-icon`: The icon of the alert.
   * - `alert-message`: The base of the message portion of the alert.
   */
  "fui-message-bar": Partial<
    FluentMessageBarProps & BaseProps<FluentMessageBar> & BaseEvents
  >;

  /**
   * Represents a heading within a side navigation.
   *
   * ## Attributes & Properties
   *
   * Component attributes and properties that can be applied to the element or by using JavaScript.
   *
   * - `dir`: The dir global attribute is an enumerated attribute that indicates the directionality of the element's text.
   *
   * ## Events
   *
   * Events that will be emitted by the component.
   *
   * - `ready`: Emitted when the component is ready.
   *
   * ## Slots
   *
   * Areas where markup can be added to the component.
   *
   * - `(default)`: Utilized for specifying the nav heading.
   *
   * ## CSS Custom Properties
   *
   * CSS variables available for styling the component.
   *
   * - `--nav-heading-color`: The color of the nav heading. (default: `undefined`)
   * - `--nav-heading-font-size`: The font size of the nav heading. (default: `undefined`)
   * - `--nav-heading-font-weight`: The font weight of the nav heading. (default: `undefined`)
   * - `--nav-heading-line-height`: The line height of the nav heading. (default: `undefined`)
   *
   * ## CSS Parts
   *
   * Custom selectors for styling elements within the component.
   *
   * - `nav-heading-label`: The label element of the nav heading.
   */
  "fui-nav-heading": Partial<
    FluentNavHeadingProps & BaseProps<FluentNavHeading> & BaseEvents
  >;

  /**
   * A nav item represents a single item in a nav menu.
   *
   * ## Attributes & Properties
   *
   * Component attributes and properties that can be applied to the element or by using JavaScript.
   *
   * - `disabled`: Represents whether the nav item is currently disabled.
   * - `expanded`: Sets the expanded state of the nav item.
   * - `href`: Represents the href of the nav item.
   * - `label`: Represents the label of the nav item.
   * - `selected`: Sets the selected state of the nav item
   * - `split`: Represents whether the nav item is split control.
   * - `target`: Represents the target of the nav item.
   * - `toggle-label`/`toggleLabel`: Label for the expand toggle button
   * - `dir`: The dir global attribute is an enumerated attribute that indicates the directionality of the element's text.
   *
   * ## Events
   *
   * Events that will be emitted by the component.
   *
   * - `nav-item-expand`: Dispatched when the nav item is expanded.
   * - `nav-item-select`: Dispatched when the nav item is selected.
   * - `ready`: Emitted when the component is ready.
   *
   * ## Slots
   *
   * Areas where markup can be added to the component.
   *
   * - `collapse-icon`: Utilized for specifying the collapse icon of the nav item.
   * - `expand-icon`: Utilized for specifying the expand icon of the nav item.
   * - `icon`: Utilized for specifying the icon of the nav item.
   * - `label`: Utilized for specifying the label of the nav item.
   *
   * ## Methods
   *
   * Methods that can be called to access component functionality.
   *
   * - `focus() => void`: Overrides the focus method to focus the control element.
   * - `focusControl() => void`: Focuses the appropriate control element based on the split property.
   *
   * ## CSS Custom Properties
   *
   * CSS variables available for styling the component.
   *
   * - `--nav-item-width`: The width of the nav item. (default: `undefined`)
   * - `--nav-item-height`: The height of the nav item. (default: `undefined`)
   * - `--nav-item-indicator-color`: The color of the active indicator of the nav item. (default: `undefined`)
   * - `--nav-item-indicator-transition`: The transition of the nav item indicator. (default: `undefined`)
   * - `--nav-item-transition`: The transition of the nav item. (default: `undefined`)
   * - `--nav-item-bg-color`: The background color of the nav item. (default: `undefined`)
   * - `--nav-item-fg-color`: The foreground color of the nav item. (default: `undefined`)
   * - `--nav-item-hover-bg-color`: The background color of the nav item when hovered. (default: `undefined`)
   * - `--nav-item-hover-fg-color`: The foreground color of the nav item when hovered. (default: `undefined`)
   * - `--nav-item-active-bg-color`: The background color of the nav item when active. (default: `undefined`)
   * - `--nav-item-active-fg-color`: The foreground color of the nav item when active. (default: `undefined`)
   * - `--nav-item-icon-size`: The size of the icon of the nav item. (default: `undefined`)
   */
  "fui-nav-item": Partial<
    FluentNavItemProps & BaseProps<FluentNavItem> & BaseEvents
  >;

  /**
   * The Overflow component enables users to create overflow experiences with any component. Overflow will detect and hide overflowing elements in DOM and manage the overflow state.
   *
   * ## Attributes & Properties
   *
   * Component attributes and properties that can be applied to the element or by using JavaScript.
   *
   * - `dir`: The dir global attribute is an enumerated attribute that indicates the directionality of the element's text.
   * - `fixed-placement`/`fixedPlacement`: Enable this option to prevent the overflow menu from being clipped when the component is placed inside a container with `overflow: auto|hidden|scroll`.
   * - `label`: Label for the icon button in the overflow menu.
   * - `menu-position`/`menuPosition`: Location of overflow menu. Default is end.
   * - `min`: Minimum number of values to always display, even if they overflow the container.
   * - `overflow-direction`/`overflowDirection`: Side to start hiding/adding elements when collapsing/expanding.
   * - `overflowing`: Whether or not there are overflowing elements. Readonly.
   *
   * ## Events
   *
   * Events that will be emitted by the component.
   *
   * - `overflow`: Emitted when an resize causes items to overflow or to no longer overflow.
   * - `ready`: Emitted when the component is ready.
   *
   * ## Slots
   *
   * Areas where markup can be added to the component.
   *
   * - `(default)`: Default slot that should contain multiple elements. These elements will be hidden or shown during resize.
   * - `end`: End slot that can be used for static content.
   * - `menu`: Slot that can be used to provide a custom menu for overflowed items.
   * - `start`: Start slot that can be used for static content.
   *
   * ## Methods
   *
   * Methods that can be called to access component functionality.
   *
   * - `isOverflowing() => void`: This method can be used to determine whether content is currently overflowing.
   *
   * ## CSS Custom Properties
   *
   * CSS variables available for styling the component.
   *
   * - `--overflow-item-gap`: Sets the gap between items in the overflow container. (default: `undefined`)
   * - `--overflow-collapsing-container-display`: Sets the display property of the collapsing container. (default: `undefined`)
   *
   * ## CSS Parts
   *
   * Custom selectors for styling elements within the component.
   *
   * - `overflow-base`: The component's base wrapper.
   * - `overflow-content`: The container for the default slot.
   * - `overflow-end`: The end slot.
   * - `overflow-menu`: The menu for overflowed items.
   * - `overflow-menu-item`: The menu item for overflowed items.
   * - `overflow-start`: The start slot.
   * - `overflow-trigger`: The trigger button for the overflow menu.
   */
  "fui-overflow": Partial<
    FluentOverflowProps & BaseProps<FluentOverflow> & BaseEvents
  >;

  /**
   * A Persona is a visual representation of a person or status that showcases an Avatar, PresenceBadge, or an Avatar with a PresenceBadge.
   *
   * ## Attributes & Properties
   *
   * Component attributes and properties that can be applied to the element or by using JavaScript.
   *
   * - `out-of-office`/`outOfOffice`: Specifies whether the persona is out of office.
   * - `presence`: Specifies the presence of the persona.
   * - `presence-only`/`presenceOnly`: Specifies whether the persona should only display the presence icon.
   * - `size`: Specifies the size of the persona.
   * - `text-alignment`/`textAlignment`: Specifies the text alignment of the persona.
   * - `text-position`/`textPosition`: Specifies the text position of the persona.
   * - `dir`: The dir global attribute is an enumerated attribute that indicates the directionality of the element's text.
   *
   * ## Events
   *
   * Events that will be emitted by the component.
   *
   * - `ready`: Emitted when the component is ready.
   *
   * ## Slots
   *
   * Areas where markup can be added to the component.
   *
   * - `default`: Utilized for specifying the default element, typically an avatar component.
   * - `primary`: Utilized for specifying the primary text.
   * - `quaternary`: Utilized for specifying the quaternary text.
   * - `secondary`: Utilized for specifying the secondary text.
   * - `tertiary`: Utilized for specifying the tertiary text.
   *
   * ## CSS Custom Properties
   *
   * CSS variables available for styling the component.
   *
   * - `--persona-image-spacing-x`: The horizontal spacing between the persona image and the text. (default: `undefined`)
   * - `--persona-image-spacing-y`: The vertical spacing between the persona image and the text. (default: `undefined`)
   *
   * ## CSS Parts
   *
   * Custom selectors for styling elements within the component.
   *
   * - `persona-base`: The root container of the persona.
   * - `persona-image`: The image/avatar container.
   * - `persona-text`: The text container.
   * - `presence-status-icon`: The presence status icon.
   */
  "fui-persona": Partial<
    FluentPersonaProps & BaseProps<FluentPersona> & BaseEvents
  >;

  /**
   * A popover displays content on top of other content.
   *
   * ## Attributes & Properties
   *
   * Component attributes and properties that can be applied to the element or by using JavaScript.
   *
   * - `appearance`: Appearance of the pop over.
   * - `arrow-offset`/`arrowOffset`: The amount of space between the arrow and the edges of the dialog.
   * - `fixed-placement`/`fixedPlacement`: Set the popup to use a fixed position strategy. The default strategy works well in most cases, but if overflow is clipped, using a fixed position strategy can often workaround it.
   * - `heading`: The heading text. Alternatively, you can use the `heading` slot.
   * - `hide-arrow`/`hideArrow`: Hides the arrow.
   * - `viewport-threshold`/`viewportThreshold`: The minimum amount of space allowed between the edge of the dialog and the edge of the viewport.
   * - `anchor`: The element the popup will be anchored to. If the anchor lives outside of the popup, you can provide its `id` or a reference to it here. If the anchor lives inside the popup, use the `anchor` slot instead.
   * - `arrow`: Attaches an arrow to the popup. The arrow's size and color can be customized using the `--popup-arrow-size` and `--popup-arrow-color` custom properties. For additional customizations, you can also target the arrow using `::part(arrow)` in your stylesheet.
   * - `arrow-padding`/`arrowPadding`: The amount of padding between the arrow and the edges of the popup. If the popup has a border-radius, for example, this will prevent it from overflowing the corners.
   * - `arrow-placement`/`arrowPlacement`: The placement of the arrow.
   * - `auto-size`/`autoSize`: When set, this will cause the popup to automatically resize itself to prevent it from overflowing.
   * - `auto-size-padding`/`autoSizePadding`: The amount of padding, in pixels, to exceed before the auto-size behavior will occur.
   * - `content-role`/`contentRole`: Sets the role of the overlay content.
   * - `dir`: The dir global attribute is an enumerated attribute that indicates the directionality of the element's text.
   * - `distance`: The distance in pixels from which to offset the panel away from its anchor.
   * - `flip`: When set, placement of the popup will flip to the opposite site to keep it in view. You can use `flipFallbackPlacements` to further configure how the fallback placement is determined.
   * - `flip-fallback-placements`/`flipFallbackPlacements`: If the preferred placement doesn't fit, popup will be tested in these fallback placements until one fits. Must be a string of any number of placements separated by a space, e.g. "top bottom left". If no placement fits, the flip fallback strategy will be used instead.
   * - `flip-fallback-strategy`/`flipFallbackStrategy`: When neither the preferred placement nor the fallback placements fit, this value will be used to determine whether the popup should be positioned as it was initially preferred or using the best available fit based on available space.
   * - `flip-padding`/`flipPadding`: The amount of padding, in pixels, to exceed before the flip behavior will occur.
   * - `flipBoundary`: The flip boundary describes clipping element(s) that overflow will be checked relative to when flipping. By default, the boundary includes overflow ancestors that will cause the element to be clipped. If needed, you can change the boundary by passing a reference to one or more elements to this property.
   * - `focus-trap`/`focusTrap`: Provides keyboard focus trapping within the overlay content.
   * - `label`: The `aria-label` of the popup for assistive technologies.
   * - `open`: Indicates whether or not the component is open. Can be used in lieu of show/hide methods.
   * - `placement`: The preferred placement of the popup. Note that the actual placement will vary as configured to keep the panel inside of the viewport.
   * - `shift`: Moves the popup along the axis to keep it in view when clipped.
   * - `shift-padding`/`shiftPadding`: The amount of padding, in pixels, to exceed before the shift behavior will occur.
   * - `shiftBoundary`: The shift boundary describes clipping element(s) that overflow will be checked relative to when shifting. By default, the boundary includes overflow ancestors that will cause the element to be clipped. If needed, you can change the boundary by passing a reference to one or more elements to this property.
   * - `skidding`: The distance in pixels from which to offset the panel along its anchor.
   * - `strategy`: Determines how the popup is positioned. The `absolute` strategy works well in most cases, but if overflow is clipped, using a `fixed` position strategy can often workaround it.
   * - `sync`: Syncs the popup's width or height to that of the anchor element.
   * - `autoSizeBoundary`: The auto-size boundary describes clipping element(s) that overflow will be checked relative to when resizing. By default, the boundary includes overflow ancestors that will cause the element to be clipped. If needed, you can change the boundary by passing a reference to one or more elements to this property. (property only)
   *
   * ## Events
   *
   * Events that will be emitted by the component.
   *
   * - `pop-over-after-hide`: Emitted after the pop-over is closed and all transitions are complete.
   * - `pop-over-after-show`: Emitted after the pop-over is visible and all transitions are complete.
   * - `pop-over-hide`: Emitted when the pop-over closes.
   * - `pop-over-show`: Emitted when the pop-over is shown.
   * - `popup-after-hide`: @ignore
   * - `popup-after-show`: @ignore
   * - `popup-hide`: @ignore
   * - `popup-request-close`: Emitted before the pop-over is closed. This may occur by clicking the document outside of the pop-over, clicking the trigger button, pressing the escape key, or clicking the close button.
   * - `popup-show`: @ignore
   * - `popup-reposition`: PopupRepositionEvent. Emitted when the popup is repositioned. This event can fire a lot, so avoid putting expensive operations in your listener or consider debouncing it.
   * - `ready`: Emitted when the component is ready.
   *
   * ## Slots
   *
   * Areas where markup can be added to the component.
   *
   * - `(default)`: The content of the dialog.
   * - `anchor`: The element the pop-over is anchored to. Clicking this element will trigger it's visibility by default.
   * - `heading`: The pop-over heading text. Alternatively, you can use the `heading` attribute.
   *
   * ## Methods
   *
   * Methods that can be called to access component functionality.
   *
   * - `hide() => void`: Hides/closes the component.
   * - `reposition() => void`: Recalculate and repositions the popup.
   * - `show() => void`: Shows/opens the component.
   * - `toggle() => void`: Shows or hides the component depending on whether it is currently visible.
   *
   * ## CSS Custom Properties
   *
   * CSS variables available for styling the component.
   *
   * - `--pop-over-arrow-size`: Size of the arrow. (default: `undefined`)
   * - `--pop-over-border-radius`: Border radius of dialog. (default: `undefined`)
   * - `--pop-over-box-shadow`: Box shadow of dialog. (default: `undefined`)
   * - `--pop-over-bg-color`: The background color of the pop-over and arrow. (default: `undefined`)
   * - `--pop-over-fg-color`: The foreground color of the dialog. (default: `undefined`)
   * - `--pop-over-padding`: Padding of pop-over. (default: `undefined`)
   * - `--pop-over-max-height`: Maximum height of pop-over. (default: `undefined`)
   * - `--pop-over-hide-transition`: Transition for hiding the pop-over. (default: `undefined`)
   * - `--pop-over-show-transition`: Transition for showing the pop-over. (default: `undefined`)
   * - `--pop-over-width`: Width of pop-over. (default: `undefined`)
   * - `--popup-arrow-color`: The color of the arrow. (default: `undefined`)
   * - `--popup-arrow-size`: The size of the arrow. Note that an arrow won't be shown unless the `arrow` attribute is used. (default: `undefined`)
   * - `--popup-auto-size-available-height`: A read-only custom property that determines the amount of height the popup can be before overflowing. Useful for positioning child elements that need to overflow. This property is only available when using `auto-size`. (default: `undefined`)
   * - `--popup-auto-size-available-width`: A read-only custom property that determines the amount of width the popup can be before overflowing. Useful for positioning child elements that need to overflow. This property is only available when using `auto-size`. (default: `undefined`)
   * - `--popup-drop-shadow`: The shadow of the popup, using CSS filter drop-shadow approach, enabling shadowing on non-rectangular shapes. (default: `undefined`)
   * - `--popup-hide-transition`: animation when the overlay is hidden. (default: `undefined`)
   * - `--popup-show-transition`: animation when the overlay is shown. (default: `undefined`)
   * - `--popup-z-index`: controls the CSS z-index value for the overlay content. (default: `undefined`)
   *
   * ## CSS Parts
   *
   * Custom selectors for styling elements within the component.
   *
   * - `pop-over-arrow`: The arrow's container. Avoid setting `top|bottom|left|right` properties, as these values are assigned dynamically as the popup moves. This is most useful for applying a background color to match the popup, and maybe a border or box shadow.
   * - `pop-over-base`: The component's base container.
   * - `pop-over-body`: Body content of the pop-over.
   * - `pop-over-content`: Container with the main content.
   * - `pop-over-dialog`: The dialog component.
   * - `pop-over-dialog-wrapper`: The dialog's wrapper.
   * - `pop-over-heading`: Container of the heading text.
   * - `pop-over-overlay`: The overlay that covers the screen when the pop-over is open.
   * - `popup-arrow`: The arrow's container. Avoid setting `top|bottom|left|right` properties, as these values are assigned dynamically as the popup moves. This is most useful for applying a background color to match the popup, and maybe a border or box shadow.
   * - `popup-base`: The popup's container. Useful for setting a background color, box shadow, etc.
   */
  "fui-pop-over": Partial<
    FluentPopOverProps & BaseProps<FluentPopOver> & BaseEvents
  >;

  /**
   * Progress bar is used to visualize a known percentage value (determinate) or to represent an unspecified wait time (indeterminate).
   *
   * ## Attributes & Properties
   *
   * Component attributes and properties that can be applied to the element or by using JavaScript.
   *
   * - `color`: Defines the color theme of the progress bar.
   * - `shape`: The shape of the bar and track.
   * - `thickness`: The thickness of the progress bar.
   * - `dir`: The dir global attribute is an enumerated attribute that indicates the directionality of the element's text.
   * - `help-text`/`helpText`: The input's help text. Alternatively, you can use the help-text slot.
   * - `hide-label`/`hideLabel`: Hides the input label and help text.
   * - `indeterminate`: When true, percentage is ignored, the label is hidden, and the progress bar is drawn in an indeterminate state.
   * - `label`: A custom label for the progress bar's aria label.
   * - `max`: The maximum value, which indicates the task is complete..
   * - `meter`: Update the role of the progress bar from 'progressbar' to 'meter' to indicate that it measures a specific value instead of progress towards a specific task.
   * - `value`: The current progress, 0 to `max` or 100 if max is not defined.
   *
   * ## Events
   *
   * Events that will be emitted by the component.
   *
   * - `ready`: Emitted when the component is ready.
   *
   * ## Slots
   *
   * Areas where markup can be added to the component.
   *
   * - `(default)`: A label to show inside the indicator when the `label` attribute is not provided.
   * - `help-text`: The progress bar's help text.
   *
   * ## CSS Custom Properties
   *
   * CSS variables available for styling the component.
   *
   * - `--progress-bar-animation`: The animation for the indeterminate state. (default: `undefined`)
   * - `--progress-bar-border-radius`: The border radius of the progress bar. (default: `undefined`)
   * - `--progress-bar-height`: The height of the progress bar. (default: `undefined`)
   * - `--progress-bar-icon-color`: The color of the validation icon. (default: `undefined`)
   * - `--progress-bar-indicator-color`: The color of the progress indicator. (default: `undefined`)
   * - `--progress-bar-track-color`: The color of the progress track. (default: `undefined`)
   * - `--form-control-invalid-border-color`: Determines the error border color. (default: `undefined`)
   * - `--form-control-invalid-message-fg-color`: Determines the error text color. (default: `undefined`)
   * - `--form-control-invalid-message-font-size`: Determines the error message font size. (default: `undefined`)
   * - `--form-control-label-fg-color`: Determines the label color. (default: `undefined`)
   * - `--form-control-label-font-size`: Determines the label font size. (default: `undefined`)
   * - `--form-control-label-font-weight`: Determines the label font weight. (default: `undefined`)
   * - `--form-control-label-gap`: Determines the margin between label and the control. (default: `undefined`)
   * - `--progress-bar-transition`: The transition for the indicator. (default: `undefined`)
   *
   * ## CSS Parts
   *
   * Custom selectors for styling elements within the component.
   *
   * - `progress-bar-base`: The component's internal wrapper.
   * - `progress-bar-help-text`: The progress bar's help text.
   * - `progress-bar-indicator`: The progress bar indicator.
   * - `progress-bar-label`: The progress bar label.
   * - `progress-bar-track`: The progress bar's track.
   */
  "fui-progress-bar": Partial<
    FluentProgressBarProps & BaseProps<FluentProgressBar> & BaseEvents
  >;

  /**
   * Push pane is an inline drawer. Push Panes add a non-overlaying section to a page and are used when all of the page content needs to remain in view. Generally, push panes are used to provide additional context, for example, when combined with a table, a push-pane can be used to toggle additional information about the currently selected item.
   *
   * ## Attributes & Properties
   *
   * Component attributes and properties that can be applied to the element or by using JavaScript.
   *
   * - `size`: The size of the push pane.
   * - `close-button-label`/`closeButtonLabel`: The label for the close button.
   * - `dir`: The dir global attribute is an enumerated attribute that indicates the directionality of the element's text.
   * - `heading`: The heading to display at the top of the pane opposite the close button.
   * - `hide-close-button`/`hideCloseButton`: Hides the close button when it is not focused.
   * - `no-header`/`noHeader`: Removes the header. This will also remove the default close button. If using prevent default on he-fly-in-request-close please provide a way for the user to close the fly-in-panel.
   * - `open`: Indicates whether or not the component is open. Can be used in lieu of show/hide methods.
   * - `position`: The layout edge from which the pane opens.
   *
   * ## Events
   *
   * Events that will be emitted by the component.
   *
   * - `push-pane-after-hide`: Emitted after the pane closes.
   * - `push-pane-after-show`: Emitted after the pane opens.
   * - `push-pane-hide`: Emitted when the pane closes.
   * - `push-pane-request-close`: Emitted when the pane is requested to close.
   * - `push-pane-show`: Emitted when the pane opens.
   * - `ready`: Emitted when the component is ready.
   *
   * ## Slots
   *
   * Areas where markup can be added to the component.
   *
   * - `(default)`: The default push pane content.
   * - `actions`: The actions to be displayed in the header of the push pane.
   * - `footer`: The push pane's footer content.
   * - `heading`: The push pane's title.
   *
   * ## Methods
   *
   * Methods that can be called to access component functionality.
   *
   * - `hide() => void`: Hides/closes the component.
   * - `show() => void`: Shows/opens the component.
   * - `toggle() => void`: Shows or hides the component depending on whether it is currently visible.
   *
   * ## CSS Custom Properties
   *
   * CSS variables available for styling the component.
   *
   * - `--push-pane-body-margin-bottom`: The bottom margin of the push pane body. (default: `undefined`)
   * - `--push-pane-body-margin-inline`: The inline margin of the push pane body. (default: `undefined`)
   * - `--push-pane-body-margin-top`: The top margin of the push pane body. (default: `undefined`)
   * - `--push-pane-body-padding-x`: The horizontal padding of the push pane body. (default: `undefined`)
   * - `--push-pane-body-padding-y`: The vertical padding of the push pane body. (default: `undefined`)
   * - `--push-pane-close-button-active-bg-color`: The close button background color when active. (default: `undefined`)
   * - `--push-pane-close-button-active-fg-color`: The close button foreground color when active. (default: `undefined`)
   * - `--push-pane-close-button-bg-color`: The close button background color. (default: `undefined`)
   * - `--push-pane-close-button-border-color`: The close button border color. (default: `undefined`)
   * - `--push-pane-close-button-fg-color`: The close button foreground color. (default: `undefined`)
   * - `--push-pane-close-button-focus-bg-color`: The close button background color when focused. (default: `undefined`)
   * - `--push-pane-close-button-focus-fg-color`: The close button foreground color when focused. (default: `undefined`)
   * - `--push-pane-close-button-hover-bg-color`: The close button background color when hovered. (default: `undefined`)
   * - `--push-pane-close-button-hover-fg-color`: The close button foreground color when hovered. (default: `undefined`)
   * - `--push-pane-content-margin-top`: The top margin of the push pane content. (default: `undefined`)
   * - `--push-pane-fg-color`: The foreground color of the push pane. (default: `undefined`)
   * - `--push-pane-footer-button-gap`: The gap between footer buttons. (default: `undefined`)
   * - `--push-pane-size`: The current size of the push pane. (default: `undefined`)
   * - `--push-pane-size-full`: The push pane size when `size` is full. (default: `undefined`)
   * - `--push-pane-size-large`: The push pane size when `size` is large. (default: `undefined`)
   * - `--push-pane-size-medium`: The push pane size when `size` is medium. (default: `undefined`)
   * - `--push-pane-size-small`: The push pane size when `size` is small. (default: `undefined`)
   * - `--push-pane-toolbar-button-gap`: The gap between toolbar buttons. (default: `undefined`)
   * - `--push-pane-transition`: The transition applied to the push pane. (default: `undefined`)
   * - `--push-pane-bg-color`: The background color of the push pane. (default: `undefined`)
   * - `--push-pane-close-button-active-border-color`: sets close button active border color. (default: `undefined`)
   * - `--push-pane-close-button-border-radius`: sets close button border radius. (default: `undefined`)
   * - `--push-pane-close-button-border-width`: sets close button border width. (default: `undefined`)
   * - `--push-pane-close-button-focus-border-color`: sets close button focus border color. (default: `undefined`)
   * - `--push-pane-close-button-hover-border-color`: sets close button hover border color. (default: `undefined`)
   * - `--push-pane-close-button-padding`: sets close button padding. (default: `undefined`)
   * - `--push-pane-divider-color`: sets the color of the divider. (default: `undefined`)
   * - `--push-pane-footer-padding-x`: sets block padding for pane footer. (default: `undefined`)
   * - `--push-pane-footer-padding-y`: sets inline padding for pane footer. (default: `undefined`)
   * - `--push-pane-header-padding-x`: sets block padding for pane header. (default: `undefined`)
   * - `--push-pane-header-padding-y`: sets inline padding for pane header. (default: `undefined`)
   * - `--push-pane-padding-x`: sets block padding for pane component. (default: `undefined`)
   * - `--push-pane-padding-y`: sets inline padding for pane component. (default: `undefined`)
   *
   * ## CSS Parts
   *
   * Custom selectors for styling elements within the component.
   *
   * - `push-pane-actions`: The actions container in the footer.
   * - `push-pane-base`: The base container of the push pane.
   * - `push-pane-close-button`: The close button in header.
   * - `push-pane-container`: The push pane wrapper.
   * - `push-pane-footer`: The footer of the push pane.
   * - `push-pane-header`: The header of the push pane.
   * - `push-pane-heading`: The heading of the push pane.
   * - `push-pane-toolbar`: The toolbar of the push pane.
   */
  "fui-push-pane": Partial<
    FluentPushPaneProps & BaseProps<FluentPushPane> & BaseEvents
  >;

  /**
   * A radio group is a set of radio buttons, which can have no more than one button selected at a time.
   *
   * ## Attributes & Properties
   *
   * Component attributes and properties that can be applied to the element or by using JavaScript.
   *
   * - `autofocus`: Focus on the input on page load.
   * - `dir`: The dir global attribute is an enumerated attribute that indicates the directionality of the element's text.
   * - `disabled`: Disables the input.
   * - `error-message`/`errorMessage`: The input's error message.
   * - `help-text`/`helpText`: The input's help text. Alternatively, you can use the help-text slot.
   * - `hide-label`/`hideLabel`: Hides the input label and help text.
   * - `invalid`: This will be true when the control is in an invalid state. Validity is determined by the `required` prop.
   * - `label`: The input's label. If you need to display HTML, you can use the `label` slot instead.
   * - `label-position`/`labelPosition`: The position of the label
   * - `layout`: How the radio items are laid out in the group.
   * - `name`: The input's name attribute.
   * - `readonly`: Makes the input readonly.
   * - `required`: Makes the input a required field.
   * - `value`: The input's value attribute.
   * - `validationMessage`: Gets the current validation message, if one exists. (property only) (readonly)
   * - `validity`: Gets the validity of the input. (property only) (readonly)
   *
   * ## Events
   *
   * Events that will be emitted by the component.
   *
   * - `blur`: Emitted when the radio group loses focus.
   * - `change`: Emitted when the radio group's selected value changes.
   * - `focus`: Emitted when the radio group gains focus.
   * - `input`: fires when the value of the element has been changed as a direct result of a user action
   * - `ready`: Emitted when the component is ready.
   *
   * ## Slots
   *
   * Areas where markup can be added to the component.
   *
   * - `(default)`: The default slot where radio controls are placed.
   * - `help-text`: Help text that describes how to use the input. Alternatively, you can use the `help-text` attribute.
   * - `label`: The radio group label. Required for proper accessibility. Alternatively, you can use the `label` attribute.
   *
   * ## Methods
   *
   * Methods that can be called to access component functionality.
   *
   * - `checkValidity() => boolean | undefined`: Checks for validity but doesn't report a validation message when invalid.
   * - `reportValidity() => boolean`: Checks for validity and shows the browser's validation message if the control is invalid.
   * - `setCustomValidity(message = '') => void`: Sets a custom validation message.
   *
   * ## CSS Custom Properties
   *
   * CSS variables available for styling the component.
   *
   * - `--radio-group-radio-gap`: The gap between radio buttons in the group. (default: `undefined`)
   * - `--default-border`: Determines the border of the control. (default: `undefined`)
   * - `--form-control-bg-color`: Determines the background color for the control. (default: `undefined`)
   * - `--form-control-border-radius`: Determines the border radius of the control. (default: `undefined`)
   * - `--form-control-disabled-bg-color`: Determines the disabled input background color. (default: `undefined`)
   * - `--form-control-disabled-border-color`: Determines the disabled input border color. (default: `undefined`)
   * - `--form-control-disabled-fg-color`: Determines the disabled input foreground color. (default: `undefined`)
   * - `--form-control-disabled-opacity`: Determines the disabled input opacity. (default: `undefined`)
   * - `--form-control-fg-color`: Determines the control text color. (default: `undefined`)
   * - `--form-control-focus-border-color`: Determines the focused control border color. (default: `undefined`)
   * - `--form-control-font-size`: Determines the font size. (default: `undefined`)
   * - `--form-control-help-text-fg-color`: Determines the help text color. (default: `undefined`)
   * - `--form-control-help-text-font-size`: Determines the help text font size. (default: `undefined`)
   * - `--form-control-help-text-font-weight`: Determines the help text font weight. (default: `undefined`)
   * - `--form-control-help-text-gap`: Determines the margin after help text. (default: `undefined`)
   * - `--form-control-icon-gap`: Determines the margin between start/end icons and the input. (default: `undefined`)
   * - `--form-control-input-height`: Determines the input height. (default: `undefined`)
   * - `--form-control-invalid-border-color`: Determines the error border color. (default: `undefined`)
   * - `--form-control-invalid-message-fg-color`: Determines the error text color. (default: `undefined`)
   * - `--form-control-invalid-message-font-size`: Determines the error message font size. (default: `undefined`)
   * - `--form-control-label-fg-color`: Determines the label color. (default: `undefined`)
   * - `--form-control-label-font-size`: Determines the label font size. (default: `undefined`)
   * - `--form-control-label-font-weight`: Determines the label font weight. (default: `undefined`)
   * - `--form-control-label-gap`: Determines the margin between label and the control. (default: `undefined`)
   * - `--form-control-label-required-indicator-gap`: Determines the margin between the required indicator and the label. (default: `undefined`)
   * - `--form-control-padding-x`: Determines the inline padding within the input element. (default: `undefined`)
   * - `--form-control-padding-y`: Determines the input block padding within the input element. (default: `undefined`)
   * - `--form-control-placeholder-color`: Determines the placeholder text color. (default: `undefined`)
   * - `--form-control-range-thumb-size`: Determines thumb size when the input type is range. (default: `undefined`)
   * - `--form-control-range-track-margin-top`: Determines the margin-top of the track when the input type is range. (default: `undefined`)
   * - `--form-control-range-track-size`: Determines track size when the input type is range. (default: `undefined`)
   *
   * ## CSS Parts
   *
   * Custom selectors for styling elements within the component.
   *
   * - `form-control-error-text`: The control's error text's wrapper.
   * - `form-control-error-text-icon`: The error message icon.
   * - `form-control-error-text-message`: The error message text.
   * - `form-control-help-text`: The help text container.
   * - `radio-group-base`: The component's internal wrapper.
   * - `radio-group-help-text`: The help text's wrapper.
   * - `radio-group-label`: The radio group's label.
   * - `radio-group-radios`: Wrapper around the default slot.
   */
  "fui-radio-group": Partial<
    FluentRadioGroupProps & BaseProps<FluentRadioGroup> & BaseEvents
  >;

  /**
   * Radio is a component that allows users to select a single option from a list of options and is designed to be used in a Radio Group.
   *
   * ## Attributes & Properties
   *
   * Component attributes and properties that can be applied to the element or by using JavaScript.
   *
   * - `autofocus`: Focus on the radio on page load.
   * - `checked`: This toggles the selected status for the radio and is for use when a radio button is used outside of a radio group. When used within a radio group, this value be overridden by the radio group's value.
   * - `dir`: The dir global attribute is an enumerated attribute that indicates the directionality of the element's text.
   * - `disabled`: Disables the radio.
   * - `hide-label`/`hideLabel`: Hides the input label.
   * - `label`: The input's label. Alternatively, you can use the default slot.
   * - `readonly`: Makes the input readonly.
   * - `value`: The radio's value attribute.
   * - `vertical`: The layout direction of the radio.
   *
   * ## Events
   *
   * Events that will be emitted by the component.
   *
   * - `blur`: Emitted when the control loses focus.
   * - `focus`: Emitted when the control gains focus.
   * - `ready`: Emitted when the component has completed its initial render.
   * - `selected`: Emitted when the radio is selected.
   *
   * ## Slots
   *
   * Areas where markup can be added to the component.
   *
   * - `(default)`: The radio's label.
   *
   * ## CSS Custom Properties
   *
   * CSS variables available for styling the component.
   *
   * - `--radio-active-border-color-checked`: The border color when checked and active. (default: `undefined`)
   * - `--radio-active-border-color-unchecked`: The border color when unchecked and active. (default: `undefined`)
   * - `--radio-bg-color`: The background color of the radio indicator. (default: `undefined`)
   * - `--radio-border-color`: The border color of the radio control. (default: `undefined`)
   * - `--radio-checked-border-color`: The border color when checked. (default: `undefined`)
   * - `--radio-control-size`: The size of the radio control. (default: `undefined`)
   * - `--radio-disabled-bg-color`: The background color when disabled. (default: `undefined`)
   * - `--radio-disabled-border-color`: The border color when disabled. (default: `undefined`)
   * - `--radio-hover-bg-color`: The background color when hovered. (default: `undefined`)
   * - `--radio-hover-border-color-checked`: The border color when checked and hovered. (default: `undefined`)
   * - `--radio-hover-border-color-unchecked`: The border color when unchecked and hovered. (default: `undefined`)
   * - `--radio-indicator-size`: The size of the radio indicator dot. (default: `undefined`)
   * - `--radio-label-active-fg-color`: The label foreground color when active. (default: `undefined`)
   * - `--radio-label-checked-fg-color`: The label foreground color when checked. (default: `undefined`)
   * - `--radio-label-checked-hover-fg-color`: The label foreground color when checked and hovered. (default: `undefined`)
   * - `--radio-label-disabled-color`: The label color when disabled. (default: `undefined`)
   * - `--radio-label-unchecked-hover-fg-color`: The label foreground color when unchecked and hovered. (default: `undefined`)
   * - `--radio-active-bg-color`: The background color of the radio control when active. (default: `undefined`)
   *
   * ## CSS Parts
   *
   * Custom selectors for styling elements within the component.
   *
   * - `radio-base`: The component's internal wrapper.
   * - `radio-checked-icon`: The container the wraps the checked icon.
   * - `radio-control`: The radio control.
   * - `radio-label`: The radio label.
   */
  "fui-radio": Partial<FluentRadioProps & BaseProps<FluentRadio> & BaseEvents>;

  /**
   *
   *
   * ## Attributes & Properties
   *
   * Component attributes and properties that can be applied to the element or by using JavaScript.
   *
   * - `css`: CSS styles to scope to this element. Alternatively you can slot `<link>` tags in the `stylesheets` slot.
   * - `dir`: The dir global attribute is an enumerated attribute that indicates the directionality of the element's text.
   *
   * ## Events
   *
   * Events that will be emitted by the component.
   *
   * - `ready`: Emitted when the component has completed its initial render.
   * - `styles-loaded`: Emitted when the styles are loaded.
   *
   * ## Slots
   *
   * Areas where markup can be added to the component.
   *
   * - `(default)`: The default slot.
   * - `stylesheets`: The slot for disabled `<link>` elements with stylesheets to scope to this element. Alternatively you can use the `css` property.
   */
  "fui-scoped-styles": Partial<
    FluentScopedStylesProps & BaseProps<FluentScopedStyles> & BaseEvents
  >;

  /**
   * The SearchBox component allows the users to access information with ease, providing flexibility and the ability to clear and filter the search.
   *
   * ## Attributes & Properties
   *
   * Component attributes and properties that can be applied to the element or by using JavaScript.
   *
   * - `appearance`: Controls the appearance of the input.
   * - `size`: Controls the size of the input.
   * - `autocapitalize`: Controls whether and how text input is automatically capitalized as it is entered/edited by the user.
   * - `autocomplete`: Permission the user agent has to provide automated assistance in filling out form field values and the type of
   * information expected in the field.
   * - `autofocus`: Focus on the input on page load.
   * - `dir`: The dir global attribute is an enumerated attribute that indicates the directionality of the element's text.
   * - `disabled`: Disables the input.
   * - `enterkeyhint`: Used to customize the label or icon of the Enter key on virtual keyboards.
   * - `error-message`/`errorMessage`: The input's error message.
   * - `help-text`/`helpText`: The input's help text. Alternatively, you can use the help-text slot.
   * - `hide-label`/`hideLabel`: Hides the input label and help text.
   * - `inputmode`: Hints at the type of data that might be entered by the user while editing the element or its contents.
   * - `invalid`: This will be true when the control is in an invalid state. Validity is determined by the `required` prop.
   * - `label`: The input's label. If you need to display HTML, you can use the `label` slot instead.
   * - `label-position`/`labelPosition`: The position of the label
   * - `max`: The input's max attribute.
   * - `maxlength`: The input's maxlength attribute.
   * - `min`: The input's min attribute.
   * - `minlength`: The input's minlength attribute.
   * - `name`: The input's name attribute.
   * - `pattern`: A pattern to validate input against.
   * - `placeholder`: The input's placeholder text.
   * - `readonly`: Makes the input readonly.
   * - `required`: Makes the input a required field.
   * - `spellcheck`: Enables spell checking on the input.
   * - `step`: The input's step attribute.
   * - `type`: undefined
   * - `value`: The input's value attribute.
   * - `validationMessage`: Gets the current validation message, if one exists. (property only) (readonly)
   * - `validity`: Gets the validity of the input. (property only) (readonly)
   * - `valueAsDate`: Gets or sets the current value as a `Date` object. Only valid when `type` is `date`. (property only)
   * - `valueAsNumber`: Gets or sets the current value as a number. (property only)
   *
   * ## Events
   *
   * Events that will be emitted by the component.
   *
   * - `clear`: Dispatched when the clear button is clicked
   * - `search`: Dispatched when the enter key is pressed
   * - `change`: Emitted when an alteration to the control's value is committed by the user.
   * - `input`: Emitted when the value is being changed by the user.
   * - `ready`: Emitted when the component is ready.
   *
   * ## Slots
   *
   * Areas where markup can be added to the component.
   *
   * - `end`: Content to be placed at the end of the search box
   * - `start`: Content to be placed at the start of the search box
   * - `(default)`: The options in the datalist.
   * - `label`: The input's label. Alternatively, you can use the label prop.
   *
   * ## Methods
   *
   * Methods that can be called to access component functionality.
   *
   * - `checkValidity() => boolean | undefined`: Checks for validity but doesn't report a validation message when invalid.
   * - `reportValidity() => boolean | undefined`: Checks for validity and shows the browser's validation message if the control is invalid.
   * - `setCustomValidity(message = '') => void`: Sets a custom validation message.
   *
   * ## CSS Custom Properties
   *
   * CSS variables available for styling the component.
   *
   * - `--input-focus-border-bottom-width`: The width of the border bottom when the input is focused. (default: `undefined`)
   * - `--input-border-bottom-radius`: The border radius of the bottom corners of the input. (default: `undefined`)
   * - `--input-range-active-bg-color`: The background color of the progress track and thumb when the input is active and the input type is `range`. (default: `undefined`)
   * - `--input-range-active-fg-color`: The foreground color of the progress track and thumb when the input is active and the input type is `range`. (default: `undefined`)
   * - `--input-range-disabled-bg-color`: The background color of the progress track and thumb when the input is disabled and the input type is `range`. (default: `undefined`)
   * - `--input-range-disabled-fg-color`: The foreground color of the progress track and thumb when the input is disabled and the input type is `range`. (default: `undefined`)
   * - `--input-range-hover-bg-color`: The background color of the progress track and thumb when the input is hovered and the input type is `range`. (default: `undefined`)
   * - `--input-range-hover-fg-color`: The foreground color of the progress track and thumb when the input is hovered and the input type is `range`. (default: `undefined`)
   * - `--input-range-progress-color`: The color of the slider's track that represents the selected range. (default: `undefined`)
   * - `--input-range-thumb-color`: The color of the slider's thumb. (default: `undefined`)
   * - `--input-range-track-color`: The color of the slider's track. (default: `undefined`)
   * - `--default-border`: Determines the border of the control. (default: `undefined`)
   * - `--form-control-bg-color`: Determines the background color for the control. (default: `undefined`)
   * - `--form-control-border-radius`: Determines the border radius of the control. (default: `undefined`)
   * - `--form-control-disabled-bg-color`: Determines the disabled input background color. (default: `undefined`)
   * - `--form-control-disabled-border-color`: Determines the disabled input border color. (default: `undefined`)
   * - `--form-control-disabled-fg-color`: Determines the disabled input foreground color. (default: `undefined`)
   * - `--form-control-disabled-opacity`: Determines the disabled input opacity. (default: `undefined`)
   * - `--form-control-fg-color`: Determines the control text color. (default: `undefined`)
   * - `--form-control-focus-border-color`: Determines the focused control border color. (default: `undefined`)
   * - `--form-control-font-size`: Determines the font size. (default: `undefined`)
   * - `--form-control-help-text-fg-color`: Determines the help text color. (default: `undefined`)
   * - `--form-control-help-text-font-size`: Determines the help text font size. (default: `undefined`)
   * - `--form-control-help-text-font-weight`: Determines the help text font weight. (default: `undefined`)
   * - `--form-control-help-text-gap`: Determines the margin after help text. (default: `undefined`)
   * - `--form-control-icon-gap`: Determines the margin between start/end icons and the input. (default: `undefined`)
   * - `--form-control-input-height`: Determines the input height. (default: `undefined`)
   * - `--form-control-invalid-border-color`: Determines the error border color. (default: `undefined`)
   * - `--form-control-invalid-message-fg-color`: Determines the error text color. (default: `undefined`)
   * - `--form-control-invalid-message-font-size`: Determines the error message font size. (default: `undefined`)
   * - `--form-control-label-fg-color`: Determines the label color. (default: `undefined`)
   * - `--form-control-label-font-size`: Determines the label font size. (default: `undefined`)
   * - `--form-control-label-font-weight`: Determines the label font weight. (default: `undefined`)
   * - `--form-control-label-gap`: Determines the margin between label and the control. (default: `undefined`)
   * - `--form-control-label-required-indicator-gap`: Determines the margin between the required indicator and the label. (default: `undefined`)
   * - `--form-control-padding-x`: Determines the inline padding within the input element. (default: `undefined`)
   * - `--form-control-padding-y`: Determines the input block padding within the input element. (default: `undefined`)
   * - `--form-control-placeholder-color`: Determines the placeholder text color. (default: `undefined`)
   * - `--form-control-range-thumb-size`: Determines thumb size when the input type is range. (default: `undefined`)
   * - `--form-control-range-track-margin-top`: Determines the margin-top of the track when the input type is range. (default: `undefined`)
   * - `--form-control-range-track-size`: Determines track size when the input type is range. (default: `undefined`)
   *
   * ## CSS Parts
   *
   * Custom selectors for styling elements within the component.
   *
   * - `search-box-clear-control`: The clear button
   * - `search-box-dismiss-icon`: The dismiss icon
   * - `search-box-end`: The end slot container
   * - `search-box-icon`: The search icon
   * - `search-box-start`: The start slot container
   * - `end`: Container for end slot.
   * - `form-control-error-text`: The error message container.
   * - `form-control-error-text-icon`: The error message icon.
   * - `form-control-error-text-message`: The error message text.
   * - `form-control-help-text`: The help text container.
   * - `input`: The native input element.
   * - `input-base`: The component's base wrapper.
   * - `input-control`: The wrapper for start, input, and end.
   * - `input-label`: The label.
   * - `start`: Container for start slot.
   */
  "fui-search-box": Partial<
    FluentSearchBoxProps & BaseProps<FluentSearchBox> & BaseEvents
  >;

  /**
   * A select allows one option to be selected from multiple options. The Select component is a wrapper around the native <select> element.
   *
   * ## Attributes & Properties
   *
   * Component attributes and properties that can be applied to the element or by using JavaScript.
   *
   * - `appearance`: Controls the appearance of the select.
   * - `placeholder`: Placeholder text displayed when no option is selected.
   * - `select-size`/`selectSize`: Controls the size of the select. Uses `select-size` attribute to avoid conflict with the native `size` attribute.
   * - `autofocus`: Focus on the input on page load.
   * - `dir`: The dir global attribute is an enumerated attribute that indicates the directionality of the element's text.
   * - `disabled`: Disables the input.
   * - `error-message`/`errorMessage`: The input's error message.
   * - `help-text`/`helpText`: The input's help text. Alternatively, you can use the help-text slot.
   * - `hide-label`/`hideLabel`: Hides the input label and help text.
   * - `invalid`: This will be true when the control is in an invalid state. Validity is determined by the `required` prop.
   * - `label`: The input's label. If you need to display HTML, you can use the `label` slot instead.
   * - `label-position`/`labelPosition`: The position of the label
   * - `multiple`: This Boolean attribute indicates that multiple options can be selected in the list. *
   * - `name`: The input's name attribute.
   * - `readonly`: Makes the input readonly.
   * - `required`: Makes the input a required field.
   * - `size`: This attribute represents the number of rows in the list that should be visible at one time *
   * - `value`: The input's value attribute.
   * - `validationMessage`: Gets the current validation message, if one exists. (property only) (readonly)
   * - `validity`: Gets the validity of the input. (property only) (readonly)
   *
   * ## Events
   *
   * Events that will be emitted by the component.
   *
   * - `change`: Custom event that indicates a new selection has been made through e.target.value.
   * - `input`: Custom event that indicates a new selection has been made through e.target.value.
   * - `ready`: Emitted when the component is ready.
   *
   * ## Slots
   *
   * Areas where markup can be added to the component.
   *
   * - `(default)`: A hidden slot for the options provided to the control.
   * - `end`: A slot for content to be placed at the end of the select.
   * - `label`: A placeholder for the select's label.
   * - `start`: A slot for content to be placed at the start of the select.
   *
   * ## Methods
   *
   * Methods that can be called to access component functionality.
   *
   * - `checkValidity() => boolean | undefined`: Checks for validity but doesn't report a validation message when invalid.
   * - `reportValidity() => boolean | undefined`: Checks for validity and shows the browser's validation message if the control is invalid.
   * - `setCustomValidity(message = '') => void`: Sets a custom validation message.
   *
   * ## CSS Custom Properties
   *
   * CSS variables available for styling the component.
   *
   * - `--select-placeholder-fg-color`: sets the color for placeholder text. (default: `undefined`)
   * - `--select-icon-size`: Determines the chevron size. (default: `undefined`)
   * - `--select-option-bg-color`: Determines the background color of the options. (default: `undefined`)
   * - `--select-option-fg-color`: Determines the foreground color of the options. (default: `undefined`)
   * - `--default-border`: Determines the border of the control. (default: `undefined`)
   * - `--form-control-bg-color`: Determines the background color for the control. (default: `undefined`)
   * - `--form-control-border-radius`: Determines the border radius of the control. (default: `undefined`)
   * - `--form-control-disabled-bg-color`: Determines the disabled input background color. (default: `undefined`)
   * - `--form-control-disabled-border-color`: Determines the disabled input border color. (default: `undefined`)
   * - `--form-control-disabled-fg-color`: Determines the disabled input foreground color. (default: `undefined`)
   * - `--form-control-disabled-opacity`: Determines the disabled input opacity. (default: `undefined`)
   * - `--form-control-fg-color`: Determines the control text color. (default: `undefined`)
   * - `--form-control-focus-border-color`: Determines the focused control border color. (default: `undefined`)
   * - `--form-control-font-size`: Determines the font size. (default: `undefined`)
   * - `--form-control-help-text-fg-color`: Determines the help text color. (default: `undefined`)
   * - `--form-control-help-text-font-size`: Determines the help text font size. (default: `undefined`)
   * - `--form-control-help-text-font-weight`: Determines the help text font weight. (default: `undefined`)
   * - `--form-control-help-text-gap`: Determines the margin after help text. (default: `undefined`)
   * - `--form-control-icon-gap`: Determines the margin between start/end icons and the input. (default: `undefined`)
   * - `--form-control-input-height`: Determines the input height. (default: `undefined`)
   * - `--form-control-invalid-border-color`: Determines the error border color. (default: `undefined`)
   * - `--form-control-invalid-message-fg-color`: Determines the error text color. (default: `undefined`)
   * - `--form-control-invalid-message-font-size`: Determines the error message font size. (default: `undefined`)
   * - `--form-control-label-fg-color`: Determines the label color. (default: `undefined`)
   * - `--form-control-label-font-size`: Determines the label font size. (default: `undefined`)
   * - `--form-control-label-font-weight`: Determines the label font weight. (default: `undefined`)
   * - `--form-control-label-gap`: Determines the margin between label and the control. (default: `undefined`)
   * - `--form-control-label-required-indicator-gap`: Determines the margin between the required indicator and the label. (default: `undefined`)
   * - `--form-control-padding-x`: Determines the inline padding within the input element. (default: `undefined`)
   * - `--form-control-padding-y`: Determines the input block padding within the input element. (default: `undefined`)
   * - `--form-control-placeholder-color`: Determines the placeholder text color. (default: `undefined`)
   * - `--form-control-range-thumb-size`: Determines thumb size when the input type is range. (default: `undefined`)
   * - `--form-control-range-track-margin-top`: Determines the margin-top of the track when the input type is range. (default: `undefined`)
   * - `--form-control-range-track-size`: Determines track size when the input type is range. (default: `undefined`)
   *
   * ## CSS Parts
   *
   * Custom selectors for styling elements within the component.
   *
   * - `end`: Container for the end slot content.
   * - `form-control-error-text`: The error message container.
   * - `form-control-error-text-icon`: The error message icon.
   * - `form-control-error-text-message`: The error message text.
   * - `form-control-help-text`: The help text container.
   * - `select-base`: The component's base wrapper.
   * - `select-control`: The component's select control.
   * - `select-control-wrapper`: The component's select control wrapper.
   * - `select-icon`: The component's select icon.
   * - `select-label`: The component's label.
   * - `start`: Container for the start slot content.
   */
  "fui-select": Partial<
    FluentSelectProps & BaseProps<FluentSelect> & BaseEvents
  >;

  /**
   * A side nav component that displays a list of nav items.
   *
   * ## Attributes & Properties
   *
   * Component attributes and properties that can be applied to the element or by using JavaScript.
   *
   * - `expand-mode`/`expandMode`: Represents the expand mode for the side nav.
   * - `size`: Represents the size of the nav item component.
   * - `dir`: The dir global attribute is an enumerated attribute that indicates the directionality of the element's text.
   * - `selectedItem`: Represents the currently selected nav item. (property only)
   *
   * ## Events
   *
   * Events that will be emitted by the component.
   *
   * - `ready`: Emitted when the component is ready.
   *
   * ## Slots
   *
   * Areas where markup can be added to the component.
   *
   * - `(default)`: Utilized for specifying the side nav items.
   * - `footer`: Utilized for specifying the footer of the side nav.
   * - `heading`: Utilized for specifying the heading of the side nav.
   *
   * ## CSS Custom Properties
   *
   * CSS variables available for styling the component.
   *
   * - `--side-nav-bg-color`: The background color of the side nav component. (default: `undefined`)
   * - `--side-nav-fg-color`: The foreground color of the side nav component. (default: `undefined`)
   * - `--side-nav-padding`: The padding of the side nav component. (default: `undefined`)
   *
   * ## CSS Parts
   *
   * Custom selectors for styling elements within the component.
   *
   * - `side-nav-base`: The root container of the side nav.
   * - `side-nav-content`: The content wrapper.
   * - `side-nav-list-items`: The list items container.
   */
  "fui-side-nav": Partial<
    FluentSideNavProps & BaseProps<FluentSideNav> & BaseEvents
  >;

  /**
   * The Skeleton component is a temporary animation placeholder for when a service call takes time to return data and we don't want to block rendering the rest of the UI.
   *
   * ## Attributes & Properties
   *
   * Component attributes and properties that can be applied to the element or by using JavaScript.
   *
   * - `animation`: The animation type of the skeleton.
   * - `appearance`: The appearance of the skeleton.
   * - `dir`: The dir global attribute is an enumerated attribute that indicates the directionality of the element's text.
   * - `shape`: The shape of the Skeleton.
   *
   * ## Events
   *
   * Events that will be emitted by the component.
   *
   * - `ready`: Emitted when the component is ready.
   *
   * ## CSS Custom Properties
   *
   * CSS variables available for styling the component.
   *
   * - `--skeleton-bg-color`: The background color of the skeleton. (default: `undefined`)
   * - `--skeleton-sheen-color`: The color of the skeleton sheen effect. (default: `undefined`)
   * - `--skeleton-animation`: the animation for the skeleton. (default: `undefined`)
   * - `--skeleton-bg-size`: the background image size for pulse or wave animations. (default: `undefined`)
   * - `--skeleton-border-radius`: the border radius for the skeleton. (default: `undefined`)
   * - `--skeleton-min-height`: minimum height of the skeleton. (default: `undefined`)
   * - `--skeleton-width`: the width of the skeleton. (default: `undefined`)
   *
   * ## CSS Parts
   *
   * Custom selectors for styling elements within the component.
   *
   * - `skeleton-base`: the component's base wrapper
   */
  "fui-skeleton": Partial<
    FluentSkeletonProps & BaseProps<FluentSkeleton> & BaseEvents
  >;

  /**
   * A Slider represents an input that allows user to choose a value from within a specific range.
   *
   * ## Attributes & Properties
   *
   * Component attributes and properties that can be applied to the element or by using JavaScript.
   *
   * - `max`: The input's maximum value.
   * - `min`: The input's minimum value.
   * - `orientation`: Orientation of the slider.
   * - `size`: The size of the slider.
   * - `step`: Stepping interval to specify the level of granularity allowed for value.
   * - `type`: undefined
   * - `autocapitalize`: Controls whether and how text input is automatically capitalized as it is entered/edited by the user.
   * - `autocomplete`: Permission the user agent has to provide automated assistance in filling out form field values and the type of
   * information expected in the field.
   * - `autofocus`: Focus on the input on page load.
   * - `dir`: The dir global attribute is an enumerated attribute that indicates the directionality of the element's text.
   * - `disabled`: Disables the input.
   * - `enterkeyhint`: Used to customize the label or icon of the Enter key on virtual keyboards.
   * - `error-message`/`errorMessage`: The input's error message.
   * - `help-text`/`helpText`: The input's help text. Alternatively, you can use the help-text slot.
   * - `hide-label`/`hideLabel`: Hides the input label and help text.
   * - `inputmode`: Hints at the type of data that might be entered by the user while editing the element or its contents.
   * - `invalid`: This will be true when the control is in an invalid state. Validity is determined by the `required` prop.
   * - `label`: The input's label. If you need to display HTML, you can use the `label` slot instead.
   * - `label-position`/`labelPosition`: The position of the label
   * - `maxlength`: The input's maxlength attribute.
   * - `minlength`: The input's minlength attribute.
   * - `name`: The input's name attribute.
   * - `pattern`: A pattern to validate input against.
   * - `placeholder`: The input's placeholder text.
   * - `readonly`: Makes the input readonly.
   * - `required`: Makes the input a required field.
   * - `spellcheck`: Enables spell checking on the input.
   * - `value`: The input's value attribute.
   * - `validationMessage`: Gets the current validation message, if one exists. (property only) (readonly)
   * - `validity`: Gets the validity of the input. (property only) (readonly)
   * - `valueAsDate`: Gets or sets the current value as a `Date` object. Only valid when `type` is `date`. (property only)
   * - `valueAsNumber`: Gets or sets the current value as a number. (property only)
   *
   * ## Events
   *
   * Events that will be emitted by the component.
   *
   * - `change`: Emitted when an alteration to the control's value is committed by the user.
   * - `input`: Emitted when the value is being changed by the user.
   * - `ready`: Emitted when the component is ready.
   *
   * ## Slots
   *
   * Areas where markup can be added to the component.
   *
   * - `(default)`: The options in the datalist.
   * - `end`: A presentational suffix icon or similar element.
   * - `label`: The input's label. Alternatively, you can use the label prop.
   * - `start`: A presentational prefix icon or similar element.
   *
   * ## Methods
   *
   * Methods that can be called to access component functionality.
   *
   * - `checkValidity() => boolean | undefined`: Checks for validity but doesn't report a validation message when invalid.
   * - `reportValidity() => boolean | undefined`: Checks for validity and shows the browser's validation message if the control is invalid.
   * - `setCustomValidity(message = '') => void`: Sets a custom validation message.
   *
   * ## CSS Custom Properties
   *
   * CSS variables available for styling the component.
   *
   * - `--slider-ticks-thickness`: The thickness of the slider's ticks. (default: `undefined`)
   * - `--slider-thumb-outline`: The outline of the slider's thumb. (default: `undefined`)
   * - `--vertical-slider-height`: Slider height in vertical orientation. (default: `undefined`)
   * - `--input-range-active-bg-color`: The background color of the progress track and thumb when the input is active and the input type is `range`. (default: `undefined`)
   * - `--input-range-active-fg-color`: The foreground color of the progress track and thumb when the input is active and the input type is `range`. (default: `undefined`)
   * - `--input-range-disabled-bg-color`: The background color of the progress track and thumb when the input is disabled and the input type is `range`. (default: `undefined`)
   * - `--input-range-disabled-fg-color`: The foreground color of the progress track and thumb when the input is disabled and the input type is `range`. (default: `undefined`)
   * - `--input-range-hover-bg-color`: The background color of the progress track and thumb when the input is hovered and the input type is `range`. (default: `undefined`)
   * - `--input-range-hover-fg-color`: The foreground color of the progress track and thumb when the input is hovered and the input type is `range`. (default: `undefined`)
   * - `--input-range-progress-color`: The color of the slider's track that represents the selected range. (default: `undefined`)
   * - `--input-range-thumb-color`: The color of the slider's thumb. (default: `undefined`)
   * - `--input-range-track-color`: The color of the slider's track. (default: `undefined`)
   * - `--default-border`: Determines the border of the control. (default: `undefined`)
   * - `--form-control-bg-color`: Determines the background color for the control. (default: `undefined`)
   * - `--form-control-border-radius`: Determines the border radius of the control. (default: `undefined`)
   * - `--form-control-disabled-bg-color`: Determines the disabled input background color. (default: `undefined`)
   * - `--form-control-disabled-border-color`: Determines the disabled input border color. (default: `undefined`)
   * - `--form-control-disabled-fg-color`: Determines the disabled input foreground color. (default: `undefined`)
   * - `--form-control-disabled-opacity`: Determines the disabled input opacity. (default: `undefined`)
   * - `--form-control-fg-color`: Determines the control text color. (default: `undefined`)
   * - `--form-control-focus-border-color`: Determines the focused control border color. (default: `undefined`)
   * - `--form-control-font-size`: Determines the font size. (default: `undefined`)
   * - `--form-control-help-text-fg-color`: Determines the help text color. (default: `undefined`)
   * - `--form-control-help-text-font-size`: Determines the help text font size. (default: `undefined`)
   * - `--form-control-help-text-font-weight`: Determines the help text font weight. (default: `undefined`)
   * - `--form-control-help-text-gap`: Determines the margin after help text. (default: `undefined`)
   * - `--form-control-icon-gap`: Determines the margin between start/end icons and the input. (default: `undefined`)
   * - `--form-control-input-height`: Determines the input height. (default: `undefined`)
   * - `--form-control-invalid-border-color`: Determines the error border color. (default: `undefined`)
   * - `--form-control-invalid-message-fg-color`: Determines the error text color. (default: `undefined`)
   * - `--form-control-invalid-message-font-size`: Determines the error message font size. (default: `undefined`)
   * - `--form-control-label-fg-color`: Determines the label color. (default: `undefined`)
   * - `--form-control-label-font-size`: Determines the label font size. (default: `undefined`)
   * - `--form-control-label-font-weight`: Determines the label font weight. (default: `undefined`)
   * - `--form-control-label-gap`: Determines the margin between label and the control. (default: `undefined`)
   * - `--form-control-label-required-indicator-gap`: Determines the margin between the required indicator and the label. (default: `undefined`)
   * - `--form-control-padding-x`: Determines the inline padding within the input element. (default: `undefined`)
   * - `--form-control-padding-y`: Determines the input block padding within the input element. (default: `undefined`)
   * - `--form-control-placeholder-color`: Determines the placeholder text color. (default: `undefined`)
   * - `--form-control-range-thumb-size`: Determines thumb size when the input type is range. (default: `undefined`)
   * - `--form-control-range-track-margin-top`: Determines the margin-top of the track when the input type is range. (default: `undefined`)
   * - `--form-control-range-track-size`: Determines track size when the input type is range. (default: `undefined`)
   *
   * ## CSS Parts
   *
   * Custom selectors for styling elements within the component.
   *
   * - `slider-input-control-wrapper`: The wrapper of the start slot, form control input, and end slot.
   * - `end`: Container for end slot.
   * - `form-control-error-text`: The error message container.
   * - `form-control-error-text-icon`: The error message icon.
   * - `form-control-error-text-message`: The error message text.
   * - `form-control-help-text`: The help text container.
   * - `input`: The native input element.
   * - `input-base`: The component's base wrapper.
   * - `input-control`: The wrapper for start, input, and end.
   * - `input-label`: The label.
   * - `start`: Container for start slot.
   */
  "fui-slider": Partial<
    FluentSliderProps & BaseProps<FluentSlider> & BaseEvents
  >;

  /**
   * A spinner alerts a user that content is being loaded or processed and they should wait for the activity to complete.
   *
   * ## Attributes & Properties
   *
   * Component attributes and properties that can be applied to the element or by using JavaScript.
   *
   * - `appearance`: Controls the appearance of the spinner.
   * - `size`: Controls the size of the spinner.
   * - `dir`: The dir global attribute is an enumerated attribute that indicates the directionality of the element's text.
   * - `label`: A custom label rendered under the progress ring.
   * - `label-position`/`labelPosition`: The position of the progress label.
   *
   * ## Events
   *
   * Events that will be emitted by the component.
   *
   * - `ready`: Emitted when the component is ready.
   *
   * ## Slots
   *
   * Areas where markup can be added to the component.
   *
   * - `(default)`: A label to show next to the spinner when the `label` attribute is not provided.
   *
   * ## CSS Custom Properties
   *
   * CSS variables available for styling the component.
   *
   * - `--spinner-gap`: The gap between the spinner and its label. (default: `undefined`)
   * - `--spinner-image-animation`: The animation for the spinner image. (default: `undefined`)
   * - `--spinner-indicator-animation`: The animation for the spinner indicator. (default: `undefined`)
   * - `--spinner-indicator-color`: The color of the spinner indicator. (default: `undefined`)
   * - `--spinner-label-color`: The color of the spinner label. (default: `undefined`)
   * - `--spinner-label-font-size`: The font size of the spinner label. (default: `undefined`)
   * - `--spinner-label-font-weight`: The font weight of the spinner label. (default: `undefined`)
   * - `--spinner-ring-size`: The size of the spinner ring. (default: `undefined`)
   * - `--spinner-stroke-dasharray`: The stroke dash array of the spinner. (default: `undefined`)
   * - `--spinner-stroke-dashoffset`: The stroke dash offset of the spinner. (default: `undefined`)
   * - `--spinner-track-color`: The color of the spinner track. (default: `undefined`)
   * - `--spinner-track-width`: The width of the spinner track. (default: `undefined`)
   * - `--spinner-label-line-height`: Line height of the label text. (default: `undefined`)
   *
   * ## CSS Parts
   *
   * Custom selectors for styling elements within the component.
   *
   * - `spinner-base`: The component's base wrapper.
   * - `spinner-container`: The spinner's container.
   * - `spinner-image`: The spinner's SVG element.
   * - `spinner-indicator`: The spinner's indicator.
   * - `spinner-label`: The spinner's label.
   * - `spinner-track`: The spinner's track.
   */
  "fui-spinner": Partial<
    FluentSpinnerProps & BaseProps<FluentSpinner> & BaseEvents
  >;

  /**
   * Switch mimics a physical switch that can be turned on or off.
   *
   * ## Attributes & Properties
   *
   * Component attributes and properties that can be applied to the element or by using JavaScript.
   *
   * - `autofocus`: Focus on the input on page load.
   * - `checked`: Draws the switch in a checked state.
   * - `dir`: The dir global attribute is an enumerated attribute that indicates the directionality of the element's text.
   * - `disabled`: Disables the input.
   * - `error-message`/`errorMessage`: The input's error message.
   * - `help-text`/`helpText`: The input's help text. Alternatively, you can use the help-text slot.
   * - `hide-label`/`hideLabel`: Hides the input label and help text.
   * - `invalid`: This will be true when the control is in an invalid state. Validity is determined by the `required` prop.
   * - `label`: The input's label. If you need to display HTML, you can use the `label` slot instead.
   * - `label-position`/`labelPosition`: The position of the label
   * - `name`: The input's name attribute.
   * - `readonly`: Makes the input readonly.
   * - `required`: Makes the input a required field.
   * - `value`: The input's value attribute.
   * - `validationMessage`: Gets the current validation message, if one exists. (property only) (readonly)
   * - `validity`: Gets the validity of the input. (property only) (readonly)
   *
   * ## Events
   *
   * Events that will be emitted by the component.
   *
   * - `blur`: Emitted when the control loses focus.
   * - `change`: Emitted when the control's checked state changes.
   * - `focus`: Emitted when the control gains focus.
   * - `input`: fires when the value of the element has been changed as a direct result of a user action
   * - `ready`: Emitted when the component has completed its initial render.
   *
   * ## Slots
   *
   * Areas where markup can be added to the component.
   *
   * - `checked-message`: The message to display when the toggle is checked.
   * - `label`: The switch's label.
   * - `unchecked-message`: The message to display when the toggle is unchecked.
   *
   * ## Methods
   *
   * Methods that can be called to access component functionality.
   *
   * - `checkValidity() => boolean | undefined`: Checks for validity but doesn't report a validation message when invalid.
   * - `click() => void`: Simulates a click on the switch.
   * - `reportValidity() => boolean | undefined`: Checks for validity and shows the browser's validation message if the control is invalid.
   * - `setCustomValidity(message = '') => void`: Sets a custom validation message.
   *
   * ## CSS Custom Properties
   *
   * CSS variables available for styling the component.
   *
   * - `--switch-control-active-border-color`: The control border color when active. (default: `undefined`)
   * - `--switch-control-bg-color`: The background color of the switch control. (default: `undefined`)
   * - `--switch-control-border-color`: The border color of the switch control. (default: `undefined`)
   * - `--switch-control-checked-active-bg-color`: The control background color when checked and active. (default: `undefined`)
   * - `--switch-control-checked-bg-color`: The control background color when checked. (default: `undefined`)
   * - `--switch-control-checked-border-color`: The control border color when checked. (default: `undefined`)
   * - `--switch-control-checked-hover-bg-color`: The control background color when checked and hovered. (default: `undefined`)
   * - `--switch-control-checked-hover-border-color`: The control border color when checked and hovered. (default: `undefined`)
   * - `--switch-control-hover-border-color`: The control border color when hovered. (default: `undefined`)
   * - `--switch-control-transition`: The transition applied to the switch control. (default: `undefined`)
   * - `--switch-height`: The height of the switch. (default: `undefined`)
   * - `--switch-thumb-active-bg-color`: The thumb background color when active. (default: `undefined`)
   * - `--switch-thumb-bg-color`: The background color of the switch thumb. (default: `undefined`)
   * - `--switch-thumb-checked-active-bg-color`: The thumb background color when checked and active. (default: `undefined`)
   * - `--switch-thumb-checked-bg-color`: The thumb background color when checked. (default: `undefined`)
   * - `--switch-thumb-checked-hover-bg-color`: The thumb background color when checked and hovered. (default: `undefined`)
   * - `--switch-thumb-hover-bg-color`: The thumb background color when hovered. (default: `undefined`)
   * - `--switch-thumb-size`: The size of the switch thumb. (default: `undefined`)
   * - `--switch-thumb-transition`: The transition applied to the switch thumb. (default: `undefined`)
   * - `--switch-transition-duration`: The duration of switch transitions. (default: `undefined`)
   * - `--switch-transition-function`: The timing function for switch transitions. (default: `undefined`)
   * - `--switch-control-active-bg-color`: The background color of the switch control when active. (default: `undefined`)
   * - `--switch-control-checked-active-border-color`: The border color of the switch control when checked and active. (default: `undefined`)
   * - `--switch-control-hover-bg-color`: The background color of the switch control when hovered. (default: `undefined`)
   * - `--switch-focused-outline`: The outline style of the switch wrapper when the switch is focused. (default: `undefined`)
   * - `--switch-thumb-transform`: The shift of the thumb along the x-axis. (default: `undefined`)
   * - `--switch-width`: The width of the switch. (default: `undefined`)
   * - `--default-border`: Determines the border of the control. (default: `undefined`)
   * - `--form-control-bg-color`: Determines the background color for the control. (default: `undefined`)
   * - `--form-control-border-radius`: Determines the border radius of the control. (default: `undefined`)
   * - `--form-control-disabled-bg-color`: Determines the disabled input background color. (default: `undefined`)
   * - `--form-control-disabled-border-color`: Determines the disabled input border color. (default: `undefined`)
   * - `--form-control-disabled-fg-color`: Determines the disabled input foreground color. (default: `undefined`)
   * - `--form-control-disabled-opacity`: Determines the disabled input opacity. (default: `undefined`)
   * - `--form-control-fg-color`: Determines the control text color. (default: `undefined`)
   * - `--form-control-focus-border-color`: Determines the focused control border color. (default: `undefined`)
   * - `--form-control-font-size`: Determines the font size. (default: `undefined`)
   * - `--form-control-help-text-fg-color`: Determines the help text color. (default: `undefined`)
   * - `--form-control-help-text-font-size`: Determines the help text font size. (default: `undefined`)
   * - `--form-control-help-text-font-weight`: Determines the help text font weight. (default: `undefined`)
   * - `--form-control-help-text-gap`: Determines the margin after help text. (default: `undefined`)
   * - `--form-control-icon-gap`: Determines the margin between start/end icons and the input. (default: `undefined`)
   * - `--form-control-input-height`: Determines the input height. (default: `undefined`)
   * - `--form-control-invalid-border-color`: Determines the error border color. (default: `undefined`)
   * - `--form-control-invalid-message-fg-color`: Determines the error text color. (default: `undefined`)
   * - `--form-control-invalid-message-font-size`: Determines the error message font size. (default: `undefined`)
   * - `--form-control-label-fg-color`: Determines the label color. (default: `undefined`)
   * - `--form-control-label-font-size`: Determines the label font size. (default: `undefined`)
   * - `--form-control-label-font-weight`: Determines the label font weight. (default: `undefined`)
   * - `--form-control-label-gap`: Determines the margin between label and the control. (default: `undefined`)
   * - `--form-control-label-required-indicator-gap`: Determines the margin between the required indicator and the label. (default: `undefined`)
   * - `--form-control-padding-x`: Determines the inline padding within the input element. (default: `undefined`)
   * - `--form-control-padding-y`: Determines the input block padding within the input element. (default: `undefined`)
   * - `--form-control-placeholder-color`: Determines the placeholder text color. (default: `undefined`)
   * - `--form-control-range-thumb-size`: Determines thumb size when the input type is range. (default: `undefined`)
   * - `--form-control-range-track-margin-top`: Determines the margin-top of the track when the input type is range. (default: `undefined`)
   * - `--form-control-range-track-size`: Determines track size when the input type is range. (default: `undefined`)
   *
   * ## CSS Parts
   *
   * Custom selectors for styling elements within the component.
   *
   * - `form-control-error-text`: The error message container.
   * - `form-control-error-text-icon`: The error message icon.
   * - `form-control-error-text-message`: The error message text.
   * - `form-control-help-text`: The help text container.
   * - `switch-base`: The component's internal wrapper.
   * - `switch-checked-message`: The message to display when the toggle is checked.
   * - `switch-control`: The switch control.
   * - `switch-label`: The switch label.
   * - `switch-thumb`: The switch position indicator.
   * - `switch-unchecked-message`: The message to display when the toggle is unchecked.
   */
  "fui-switch": Partial<
    FluentSwitchProps & BaseProps<FluentSwitch> & BaseEvents
  >;

  /**
   * Tab panel is a sub element that is used within Tabs. This sub components represents the content which belongs to a certain Tab.
   *
   * ## Attributes & Properties
   *
   * Component attributes and properties that can be applied to the element or by using JavaScript.
   *
   * - `dir`: The dir global attribute is an enumerated attribute that indicates the directionality of the element's text.
   *
   * ## Events
   *
   * Events that will be emitted by the component.
   *
   * - `ready`: Emitted when the component is ready.
   * - `tab-after-hide`: Emitted when the tab panel is hidden and the transition is finished.
   * - `tab-after-show`: Emitted when the tab panel is shown and the transition is finished.
   * - `tab-hide`: Emitted when the tab panel is hidden.
   * - `tab-show`: Emitted when the tab panel is shown.
   *
   * ## Slots
   *
   * Areas where markup can be added to the component.
   *
   * - `(default)`: The tab panel's content.
   *
   * ## CSS Custom Properties
   *
   * CSS variables available for styling the component.
   *
   * - `--tab-panel-transition`: The transition applied to the tab panel. (default: `undefined`)
   * - `--tab-panel-padding-x`: The component's inline padding. (default: `undefined`)
   * - `--tab-panel-padding-y`: The component's block padding. (default: `undefined`)
   * - `--tab-panel-border-color`: The border color of the tab panel. (default: `undefined`)
   * - `--tab-panel-border-width`: The border width of the tab panel. (default: `undefined`)
   * - `--tab-panel-border-style`: The border style of the tab panel. (default: `undefined`)
   * - `--tab-panel-border-radius`: The border radius of the tab panel. (default: `undefined`)
   * - `--tab-panel-min-height`: The minimum height of the tab panel. (default: `undefined`)
   * - `--tab-panel-box-shadow`: The box shadow of the tab panel. (default: `undefined`)
   * - `--tab-panel-bg-color`: The background color of the tab panel. (default: `undefined`)
   * - `--tab-panel-fg-color`: The foreground color of the tab panel. (default: `undefined`)
   *
   * ## CSS Parts
   *
   * Custom selectors for styling elements within the component.
   *
   * - `tab-panel-base`: The component's internal wrapper.
   */
  "fui-tab-panel": Partial<
    FluentTabPanelProps & BaseProps<FluentTabPanel> & BaseEvents
  >;

  /**
   * Tab is a sub element that is used within Tabs. This sub components represents the clickable options that a end user may choose from.
   *
   * ## Attributes & Properties
   *
   * Component attributes and properties that can be applied to the element or by using JavaScript.
   *
   * - `dir`: The dir global attribute is an enumerated attribute that indicates the directionality of the element's text.
   * - `disabled`: Disables the component on page load.
   * - `selected`: Enables a selected tab.
   *
   * ## Events
   *
   * Events that will be emitted by the component.
   *
   * - `ready`: Emitted when the component is ready.
   *
   * ## Slots
   *
   * Areas where markup can be added to the component.
   *
   * - `(default)`: Tab's content.
   * - `end`: Content to show after the tab's content.
   * - `start`: Content to show before the tab's content.
   *
   * ## CSS Custom Properties
   *
   * CSS variables available for styling the component.
   *
   * - `--tab-hover-indicator-active-bg-color`: The background color of the hover indicator when the tab is active. (default: `undefined`)
   * - `--tab-hover-indicator-bg-color`: The background color of the hover indicator when the tab is hovered. (default: `undefined`)
   * - `--tab-hover-indicator-border-radius`: The border radius of the hover indicator. (default: `undefined`)
   * - `--tab-hover-indicator-thickness`: The thickness of the hover indicator. (default: `undefined`)
   * - `--tab-fg-color`: The foreground color of the tab. (default: `undefined`)
   * - `--tab-active-fg-color`: The foreground color when the tab is active. (default: `undefined`)
   * - `--tab-disabled-fg-color`: The foreground color when the tab is disabled. (default: `undefined`)
   * - `--tab-hover-fg-color`: The foreground color when the tab is hovered. (default: `undefined`)
   * - `--tab-active-bg-color`: The background color of the tab when active. (default: `undefined`)
   * - `--tab-active-border-color`: The border color of the tab when active. (default: `undefined`)
   * - `--tab-active-font-weight`: The font weight of the tab when active. (default: `undefined`)
   * - `--tab-bg-color`: The background color of the tab. (default: `undefined`)
   * - `--tab-border-color`: The border color of the tab. (default: `undefined`)
   * - `--tab-border-radius`: The border radius of the tab. (default: `undefined`)
   * - `--tab-border-width`: The width of the tab's border. (default: `undefined`)
   * - `--tab-border-style`: The style of the tab's border. (default: `undefined`)
   * - `--tab-disabled-bg-color`: The background color of the tab when disabled. (default: `undefined`)
   * - `--tab-disabled-border-color`: The border color of the tab when disabled. (default: `undefined`)
   * - `--tab-disabled-opacity`: The opacity of the tab when disabled. (default: `undefined`)
   * - `--tab-focus-bg-color`: The background color of the tab when focused. (default: `undefined`)
   * - `--tab-focus-border-color`: The border color of the tab when focused. (default: `undefined`)
   * - `--tab-focus-fg-color`: The foreground color of the tab when focused. (default: `undefined`)
   * - `--tab-font-size`: The font size of the tab. (default: `undefined`)
   * - `--tab-font-weight`: The font weight of the tab. (default: `undefined`)
   * - `--tab-gap`: The gap between elements inside the tab. (default: `undefined`)
   * - `--tab-hover-bg-color`: The background color of the tab when hovered. (default: `undefined`)
   * - `--tab-hover-border-color`: The border color of the tab when hovered. (default: `undefined`)
   * - `--tab-icon-gap`: The gap between an icon and text in the tab. (default: `undefined`)
   * - `--tab-icon-size`: The size of icons in the tab. (default: `undefined`)
   * - `--tab-padding-x`: The component's inline padding. (default: `undefined`)
   * - `--tab-padding-y`: The component's block padding. (default: `undefined`)
   * - `--tab-transition`: The transition effect for tab state changes. (default: `undefined`)
   *
   * ## CSS Parts
   *
   * Custom selectors for styling elements within the component.
   *
   * - `tab-base`: The component's internal wrapper.
   */
  "fui-tab": Partial<FluentTabProps & BaseProps<FluentTab> & BaseEvents>;

  /**
   * Tabs provides single selection from tabs. When a tab is selected, the application displays content associated with the selected tab and hides other content.
   *
   * ## Attributes & Properties
   *
   * Component attributes and properties that can be applied to the element or by using JavaScript.
   *
   * - `appearance`: Tabs supports 'transparent' and 'subtle' appearance.
   * 'subtle': Minimizes emphasis to blend into the background until hovered or focused.
   * 'transparent': No background and border styling The appearance affects each of the contained tabs.
   * - `disable-animation`/`disableAnimation`: Disabled the sliding animation.
   * - `size`: A set of tabs can be one of several preset sizes.
   * - `active-id`/`activeId`: Refers to the currently active tab.
   * - `dir`: The dir global attribute is an enumerated attribute that indicates the directionality of the element's text.
   * - `layout`: Whether to render the tabs in a column or row fashion. The default value is a `horizontal` layout.
   * - `manual-activation`/`manualActivation`: Set this if you do not want to navigate to a new tab with arrow keys, users will need to push "space" or "enter" to navigate.
   *
   * ## Events
   *
   * Events that will be emitted by the component.
   *
   * - `ready`: Emitted when the component is ready.
   * - `tabs-change`: Emitted when the active tab changes.
   *
   * ## Slots
   *
   * Areas where markup can be added to the component.
   *
   * - `(default)`: where the tab list is displayed.
   * - `tabpanel`: where the content that belongs to a individual Tab is displayed.
   *
   * ## CSS Custom Properties
   *
   * CSS variables available for styling the component.
   *
   * - `--tabs-active-indicator-active-bg-color`: The active indicator's background when the tab is active. (default: `undefined`)
   * - `--tabs-active-indicator-bg-color`: The active's indicator background. (default: `undefined`)
   * - `--tabs-active-indicator-disabled-bg-color`: The active indicator's background when the tab is disabled. (default: `undefined`)
   * - `--tabs-active-indicator-focus-bg-color`: The active indicator's background when the tab is focused. (default: `undefined`)
   * - `--tabs-active-indicator-hover-bg-color`: The active indicator's background when the tab is hovered. (default: `undefined`)
   * - `--tabs-active-indicator-length`: The active's indicator size depending on the tabs orientation. (default: `undefined`)
   * - `--tabs-active-indicator-thickness`: The height or width of the active indicator depending on the tabs orientation. (default: `undefined`)
   * - `--tabs-active-indicator-transition`: The active indicator's CSS transition. (default: `undefined`)
   * - `--tabs-align`: The alignment of the tabs ('start', 'center', or 'end'). (default: `undefined`)
   * - `--tabs-bg-color`: The background color of the tabs container. (default: `undefined`)
   * - `--tabs-border-color`: The border color of the tabs container. (default: `undefined`)
   * - `--tabs-border-radius`: The border radius of the tabs container. (default: `undefined`)
   * - `--tabs-border-style`: The border style of the tabs container. (default: `undefined`)
   * - `--tabs-border-width`: The border width of the tabs container. (default: `undefined`)
   * - `--tabs-gap`: The gap between each tab. (default: `undefined`)
   * - `--tabs-padding-x`: The horizontal padding of the tabs container. (default: `undefined`)
   * - `--tabs-padding-y`: The vertical padding of the tabs container. (default: `undefined`)
   * - `--tabs-tablist-spacing`: The spacing between the tablist and tab panels. (default: `undefined`)
   * - `--tabs-vertical-min-width`: The minimum width for tabs in vertical layout. (default: `undefined`)
   *
   * ## CSS Parts
   *
   * Custom selectors for styling elements within the component.
   *
   * - `tabs-active-indicator`: The active indicator.
   * - `tabs-tablist`: The tab list container.
   */
  "fui-tabs": Partial<FluentTabsProps & BaseProps<FluentTabs> & BaseEvents>;

  /**
   * A Tag provides a visual representation of an attribute, person, or asset.
   *
   * ## Attributes & Properties
   *
   * Component attributes and properties that can be applied to the element or by using JavaScript.
   *
   * - `appearance`: A Tag can have filled, outline, or brand experience
   * - `disabled`: A tag can be disabled
   * - `dismiss-label`/`dismissLabel`: undefined
   * - `dismissible`: A Tag can be dismissible
   * - `secondary-text`/`secondaryText`: A tag can have secondary text
   * - `shape`: A Tag can have rounded or circular shape
   * - `size`: A Tag has three sizes
   * - `autofocus`: Auto focuses the component on page load.
   * - `dir`: The dir global attribute is an enumerated attribute that indicates the directionality of the element's text.
   *
   * ## Events
   *
   * Events that will be emitted by the component.
   *
   * - `dismiss`: custom event that indicates when the dismiss icon has been clicked
   * - `ready`: Emitted when the component is ready.
   *
   * ## Slots
   *
   * Areas where markup can be added to the component.
   *
   * - `default`: The primary content of the tag.
   * - `dismiss-icon`: Slot for the dismiss icon.
   * - `start`: Visual prefix icon or similar element.
   *
   * ## CSS Custom Properties
   *
   * CSS variables available for styling the component.
   *
   * - `--tag-avatar-size`: determines the size of the avatar if present. (default: `undefined`)
   * - `--tag-avatar-font-size`: determines the font size of the avatar if present. (default: `undefined`)
   * - `--tag-bg-color`: determines the background color. (default: `undefined`)
   * - `--tag-border-color`: determines the border color. (default: `undefined`)
   * - `--tag-border-radius`: determines the border radius. (default: `undefined`)
   * - `--tag-border-style`: determines the border style. (default: `undefined`)
   * - `--tag-border-width`: determines the border width. (default: `undefined`)
   * - `--tag-fg-color`: determines the foreground color. (default: `undefined`)
   * - `--tag-disabled-bg-color`: determines the background color when disabled. (default: `undefined`)
   * - `--tag-disabled-border-color`: determines the border color when disabled. (default: `undefined`)
   * - `--tag-disabled-fg-color`: determines the foreground color when disabled. (default: `undefined`)
   * - `--tag-hover-bg-color`: determines the background color when hovered. (default: `undefined`)
   * - `--tag-hover-border-color`: determines the border color when hovered. (default: `undefined`)
   * - `--tag-hover-fg-color`: determines the foreground color when hovered. (default: `undefined`)
   * - `--tag-focus-bg-color`: determines the background color when focused. (default: `undefined`)
   * - `--tag-focus-border-color`: determines the border color when focused. (default: `undefined`)
   * - `--tag-focus-fg-color`: determines the foreground color when focused. (default: `undefined`)
   * - `--tag-active-bg-color`: determines the background color when active. (default: `undefined`)
   * - `--tag-active-border-color`: determines the border color when active. (default: `undefined`)
   * - `--tag-active-fg-color`: determines the foreground color when active. (default: `undefined`)
   * - `--tag-dismiss-fg-hover-color`: determines the dismiss icon foreground color when hovered. (default: `undefined`)
   * - `--tag-dismiss-fg-active-color`: determines the dismiss icon foreground color when active. (default: `undefined`)
   *
   * ## CSS Parts
   *
   * Custom selectors for styling elements within the component.
   *
   * - `tag-base`: The component's base wrapper.
   * - `tag-dismiss-icon`: The container that wraps the dismiss icon.
   * - `tag-primary`: The container for the primary content.
   * - `tag-secondary`: The container for the secondary content.
   * - `tag-start`: The container that wraps the prefix.
   */
  "fui-tag": Partial<FluentTagProps & BaseProps<FluentTag> & BaseEvents>;

  /**
   * A teaching popover displays educational content on top of other content to guide users through new features.
   * This component wraps the existing pop-over component and provides an extensible UI for onboarding.
   *
   * ## Attributes & Properties
   *
   * Component attributes and properties that can be applied to the element or by using JavaScript.
   *
   * - `appearance`: Appearance of the pop over.
   * - `arrow-offset`/`arrowOffset`: The amount of space between the arrow and the edges of the dialog.
   * - `fixed-placement`/`fixedPlacement`: Set the popup to use a fixed position strategy. The default strategy works well in most cases, but if overflow is clipped, using a fixed position strategy can often workaround it.
   * - `header-text`/`headerText`: The header text. Displays a string like "Tips" in caption1 strong style.
   * - `heading`: The heading text. Alternatively, you can use the `heading` slot.
   * - `hide-arrow`/`hideArrow`: Hides the arrow.
   * - `viewport-threshold`/`viewportThreshold`: The minimum amount of space allowed between the edge of the dialog and the edge of the viewport.
   * - `anchor`: The element the popup will be anchored to. If the anchor lives outside of the popup, you can provide its `id` or a reference to it here. If the anchor lives inside the popup, use the `anchor` slot instead.
   * - `arrow`: Attaches an arrow to the popup. The arrow's size and color can be customized using the `--popup-arrow-size` and `--popup-arrow-color` custom properties. For additional customizations, you can also target the arrow using `::part(arrow)` in your stylesheet.
   * - `arrow-padding`/`arrowPadding`: The amount of padding between the arrow and the edges of the popup. If the popup has a border-radius, for example, this will prevent it from overflowing the corners.
   * - `arrow-placement`/`arrowPlacement`: The placement of the arrow.
   * - `auto-size`/`autoSize`: When set, this will cause the popup to automatically resize itself to prevent it from overflowing.
   * - `auto-size-padding`/`autoSizePadding`: The amount of padding, in pixels, to exceed before the auto-size behavior will occur.
   * - `content-role`/`contentRole`: Sets the role of the overlay content.
   * - `dir`: The dir global attribute is an enumerated attribute that indicates the directionality of the element's text.
   * - `distance`: The distance in pixels from which to offset the panel away from its anchor.
   * - `flip`: When set, placement of the popup will flip to the opposite site to keep it in view. You can use `flipFallbackPlacements` to further configure how the fallback placement is determined.
   * - `flip-fallback-placements`/`flipFallbackPlacements`: If the preferred placement doesn't fit, popup will be tested in these fallback placements until one fits. Must be a string of any number of placements separated by a space, e.g. "top bottom left". If no placement fits, the flip fallback strategy will be used instead.
   * - `flip-fallback-strategy`/`flipFallbackStrategy`: When neither the preferred placement nor the fallback placements fit, this value will be used to determine whether the popup should be positioned as it was initially preferred or using the best available fit based on available space.
   * - `flip-padding`/`flipPadding`: The amount of padding, in pixels, to exceed before the flip behavior will occur.
   * - `flipBoundary`: The flip boundary describes clipping element(s) that overflow will be checked relative to when flipping. By default, the boundary includes overflow ancestors that will cause the element to be clipped. If needed, you can change the boundary by passing a reference to one or more elements to this property.
   * - `focus-trap`/`focusTrap`: Provides keyboard focus trapping within the overlay content.
   * - `label`: The `aria-label` of the popup for assistive technologies.
   * - `open`: Indicates whether or not the component is open. Can be used in lieu of show/hide methods.
   * - `placement`: The preferred placement of the popup. Note that the actual placement will vary as configured to keep the panel inside of the viewport.
   * - `shift`: Moves the popup along the axis to keep it in view when clipped.
   * - `shift-padding`/`shiftPadding`: The amount of padding, in pixels, to exceed before the shift behavior will occur.
   * - `shiftBoundary`: The shift boundary describes clipping element(s) that overflow will be checked relative to when shifting. By default, the boundary includes overflow ancestors that will cause the element to be clipped. If needed, you can change the boundary by passing a reference to one or more elements to this property.
   * - `skidding`: The distance in pixels from which to offset the panel along its anchor.
   * - `strategy`: Determines how the popup is positioned. The `absolute` strategy works well in most cases, but if overflow is clipped, using a `fixed` position strategy can often workaround it.
   * - `sync`: Syncs the popup's width or height to that of the anchor element.
   * - `autoSizeBoundary`: The auto-size boundary describes clipping element(s) that overflow will be checked relative to when resizing. By default, the boundary includes overflow ancestors that will cause the element to be clipped. If needed, you can change the boundary by passing a reference to one or more elements to this property. (property only)
   *
   * ## Events
   *
   * Events that will be emitted by the component.
   *
   * - `pop-over-after-hide`: Emitted after the pop-over is closed and all transitions are complete.
   * - `pop-over-after-show`: Emitted after the pop-over is visible and all transitions are complete.
   * - `pop-over-hide`: Emitted when the pop-over closes.
   * - `pop-over-show`: Emitted when the pop-over is shown.
   * - `popup-after-hide`: @ignore
   * - `popup-after-show`: @ignore
   * - `popup-hide`: @ignore
   * - `popup-request-close`: Emitted before the pop-over is closed. This may occur by clicking the document outside of the pop-over, clicking the trigger button, pressing the escape key, or clicking the close button.
   * - `popup-show`: @ignore
   * - `teaching-popover-after-hide`: Emitted after the teaching popover is closed and all transitions are complete.
   * - `teaching-popover-after-show`: Emitted after the teaching popover is visible and all transitions are complete.
   * - `teaching-popover-hide`: Emitted when the teaching popover closes.
   * - `teaching-popover-request-close`: Emitted before the teaching popover is closed.
   * - `teaching-popover-show`: Emitted when the teaching popover is shown.
   * - `popup-reposition`: PopupRepositionEvent. Emitted when the popup is repositioned. This event can fire a lot, so avoid putting expensive operations in your listener or consider debouncing it.
   * - `ready`: Emitted when the component is ready.
   *
   * ## Slots
   *
   * Areas where markup can be added to the component.
   *
   * - `(default)`: Default content slot, including inline links.
   * - `anchor`: Required. The element the teaching popover is anchored to. Extended from pop-over.
   * - `footer`: Required. Button layout for actions.
   * - `header-icon`: Optional. Icon displayed in the header.
   * - `header-text`: Optional string. Displays "Tips" (or similar) in the caption1 strong style.
   * - `heading`: Required. Appears in subtitle2 style as the title.
   * - `imagery`: Optional. Centered image area (288px max width).
   *
   * ## Methods
   *
   * Methods that can be called to access component functionality.
   *
   * - `hide() => void`: Hides/closes the component.
   * - `reposition() => void`: Recalculate and repositions the popup.
   * - `show() => void`: Shows/opens the component.
   * - `toggle() => void`: Shows or hides the component depending on whether it is currently visible.
   *
   * ## CSS Custom Properties
   *
   * CSS variables available for styling the component.
   *
   * - `--teaching-popover-width`: Width of the teaching popover (default: 320px). (default: `undefined`)
   * - `--teaching-popover-padding`: Padding of the teaching popover (default: 16px). (default: `undefined`)
   * - `--teaching-popover-border-radius`: Border radius of the teaching popover (default: 4px). (default: `undefined`)
   * - `--teaching-popover-imagery-max-width`: Maximum width of the imagery section (default: 288px). (default: `undefined`)
   * - `--teaching-popover-shadow`: Box shadow of the teaching popover (default: var(--shadow-16)). (default: `undefined`)
   * - `--teaching-popover-header-bottom-spacing`: Bottom spacing for the header section (default: 8px). (default: `undefined`)
   * - `--teaching-popover-imagery-bottom-spacing`: Bottom spacing for the imagery section (default: 12px). (default: `undefined`)
   * - `--teaching-popover-heading-bottom-spacing`: Bottom spacing for the heading section (default: 8px). (default: `undefined`)
   * - `--teaching-popover-footer-top-spacing`: Top spacing for the footer section (default: 24px). (default: `undefined`)
   * - `--teaching-popover-arrow-size`: Size of the arrow (inherited from pop-over). (default: `undefined`)
   * - `--teaching-popover-bg-color`: The background color of the pop-over and arrow (inherited from pop-over). (default: `undefined`)
   * - `--teaching-popover-fg-color`: The foreground color of the dialog (inherited from pop-over). (default: `undefined`)
   * - `--teaching-popover-max-height`: Maximum height of pop-over (inherited from pop-over). (default: `undefined`)
   * - `--teaching-popover-hide-transition`: Transition for hiding the pop-over (inherited from pop-over). (default: `undefined`)
   * - `--teaching-popover-show-transition`: Transition for showing the pop-over (inherited from pop-over). (default: `undefined`)
   * - `--pop-over-arrow-size`: Size of the arrow. (default: `undefined`)
   * - `--pop-over-border-radius`: Border radius of dialog. (default: `undefined`)
   * - `--pop-over-box-shadow`: Box shadow of dialog. (default: `undefined`)
   * - `--pop-over-bg-color`: The background color of the pop-over and arrow. (default: `undefined`)
   * - `--pop-over-fg-color`: The foreground color of the dialog. (default: `undefined`)
   * - `--pop-over-padding`: Padding of pop-over. (default: `undefined`)
   * - `--pop-over-max-height`: Maximum height of pop-over. (default: `undefined`)
   * - `--pop-over-hide-transition`: Transition for hiding the pop-over. (default: `undefined`)
   * - `--pop-over-show-transition`: Transition for showing the pop-over. (default: `undefined`)
   * - `--pop-over-width`: Width of pop-over. (default: `undefined`)
   * - `--popup-arrow-color`: The color of the arrow. (default: `undefined`)
   * - `--popup-arrow-size`: The size of the arrow. Note that an arrow won't be shown unless the `arrow` attribute is used. (default: `undefined`)
   * - `--popup-auto-size-available-height`: A read-only custom property that determines the amount of height the popup can be before overflowing. Useful for positioning child elements that need to overflow. This property is only available when using `auto-size`. (default: `undefined`)
   * - `--popup-auto-size-available-width`: A read-only custom property that determines the amount of width the popup can be before overflowing. Useful for positioning child elements that need to overflow. This property is only available when using `auto-size`. (default: `undefined`)
   * - `--popup-drop-shadow`: The shadow of the popup, using CSS filter drop-shadow approach, enabling shadowing on non-rectangular shapes. (default: `undefined`)
   * - `--popup-hide-transition`: animation when the overlay is hidden. (default: `undefined`)
   * - `--popup-show-transition`: animation when the overlay is shown. (default: `undefined`)
   * - `--popup-z-index`: controls the CSS z-index value for the overlay content. (default: `undefined`)
   *
   * ## CSS Parts
   *
   * Custom selectors for styling elements within the component.
   *
   * - `pop-over-arrow`: The arrow's container. Avoid setting `top|bottom|left|right` properties, as these values are assigned dynamically as the popup moves. This is most useful for applying a background color to match the popup, and maybe a border or box shadow.
   * - `pop-over-base`: The component's base container.
   * - `pop-over-body`: Body content of the pop-over.
   * - `pop-over-content`: Container with the main content.
   * - `pop-over-dialog`: The dialog component.
   * - `pop-over-dialog-wrapper`: The dialog's wrapper.
   * - `pop-over-heading`: Container of the heading text.
   * - `pop-over-overlay`: The overlay that covers the screen when the pop-over is open.
   * - `teaching-popover-body-text`: Wraps the body copy.
   * - `teaching-popover-body-wrapper`: Wraps the entire teaching popover content.
   * - `teaching-popover-footer`: Wraps footer layout and buttons.
   * - `teaching-popover-header`: Wraps icon + header text + dismiss button.
   * - `teaching-popover-heading`: Wraps the title text.
   * - `teaching-popover-imagery`: Wraps image or animation content.
   * - `popup-arrow`: The arrow's container. Avoid setting `top|bottom|left|right` properties, as these values are assigned dynamically as the popup moves. This is most useful for applying a background color to match the popup, and maybe a border or box shadow.
   * - `popup-base`: The popup's container. Useful for setting a background color, box shadow, etc.
   */
  "fui-teaching-popover": Partial<
    FluentTeachingPopoverProps & BaseProps<FluentTeachingPopover> & BaseEvents
  >;

  /**
   * Textarea allows the user to enter and edit multiline text.
   *
   * ## Attributes & Properties
   *
   * Component attributes and properties that can be applied to the element or by using JavaScript.
   *
   * - `appearance`: The `appearance` prop can change how the text area is filled
   * - `size`: Controls the size of the text area.
   * - `autocapitalize`: Controls whether and how text input is automatically capitalized as it is entered/edited by the user.
   * - `autocomplete`: This attribute specifies whether the browser can automatically fill in the control's value.
   * - `autofocus`: Focus on the input on page load.
   * - `dir`: The dir global attribute is an enumerated attribute that indicates the directionality of the element's text.
   * - `disabled`: Disables the input.
   * - `enterkeyhint`: Used to customize the label or icon of the Enter key on virtual keyboards.
   * - `error-message`/`errorMessage`: The input's error message.
   * - `help-text`/`helpText`: The input's help text. Alternatively, you can use the help-text slot.
   * - `hide-label`/`hideLabel`: Hides the input label and help text.
   * - `inputmode`: Hints at the type of data that might be entered by the user while editing the element or its contents.
   * - `invalid`: This will be true when the control is in an invalid state. Validity is determined by the `required` prop.
   * - `label`: The input's label. If you need to display HTML, you can use the `label` slot instead.
   * - `label-position`/`labelPosition`: The position of the label
   * - `maxlength`: The maximum length of input that will be considered valid.
   * - `minlength`: The minimum length of input that will be considered valid.
   * - `name`: The input's name attribute.
   * - `placeholder`: The textarea's placeholder text.
   * - `readonly`: Makes the input readonly.
   * - `required`: Makes the input a required field.
   * - `resize`: Controls how the textarea can be resized.
   * - `rows`: The number of rows to display by default.
   * - `value`: The input's value attribute.
   * - `validationMessage`: Gets the current validation message, if one exists. (property only) (readonly)
   * - `validity`: Gets the validity of the input. (property only) (readonly)
   *
   * ## Events
   *
   * Events that will be emitted by the component.
   *
   * - `blur`: Emitted when the control loses focus.
   * - `change`: Emitted when an alteration to the control's value is committed by the user.
   * - `focus`: Emitted when the control gains focus.
   * - `input`: Emitted when the control receives input and its value changes.
   * - `keydown`: Emitted when a key is pressed down while the control is focused.
   * - `ready`: Emitted when the component is ready.
   *
   * ## Methods
   *
   * Methods that can be called to access component functionality.
   *
   * - `checkValidity() => boolean | undefined`: Checks for validity but doesn't report a validation message when invalid.
   * - `reportValidity() => boolean | undefined`: Checks for validity and shows the browser's validation message if the control is invalid.
   * - `setCustomValidity(message = '') => void`: Sets a custom validation message.
   *
   * ## CSS Custom Properties
   *
   * CSS variables available for styling the component.
   *
   * - `--text-area-min-height`: The minimum height of the text area. (default: `undefined`)
   * - `--text-area-max-height`: The maximum height of the text area. (default: `undefined`)
   * - `--textarea-control-input-line-height`: The line-height of the textarea control input. (default: `undefined`)
   * - `--textarea-control-input-min-height`: The min-height of the textarea control input. (default: `undefined`)
   * - `--textarea-control-input-min-width`: The min-width of the textarea control input. (default: `undefined`)
   * - `--default-border`: Determines the border of the control. (default: `undefined`)
   * - `--form-control-bg-color`: Determines the background color for the control. (default: `undefined`)
   * - `--form-control-border-radius`: Determines the border radius of the control. (default: `undefined`)
   * - `--form-control-disabled-bg-color`: Determines the disabled input background color. (default: `undefined`)
   * - `--form-control-disabled-border-color`: Determines the disabled input border color. (default: `undefined`)
   * - `--form-control-disabled-fg-color`: Determines the disabled input foreground color. (default: `undefined`)
   * - `--form-control-disabled-opacity`: Determines the disabled input opacity. (default: `undefined`)
   * - `--form-control-fg-color`: Determines the control text color. (default: `undefined`)
   * - `--form-control-focus-border-color`: Determines the focused control border color. (default: `undefined`)
   * - `--form-control-font-size`: Determines the font size. (default: `undefined`)
   * - `--form-control-help-text-fg-color`: Determines the help text color. (default: `undefined`)
   * - `--form-control-help-text-font-size`: Determines the help text font size. (default: `undefined`)
   * - `--form-control-help-text-font-weight`: Determines the help text font weight. (default: `undefined`)
   * - `--form-control-help-text-gap`: Determines the margin after help text. (default: `undefined`)
   * - `--form-control-icon-gap`: Determines the margin between start/end icons and the input. (default: `undefined`)
   * - `--form-control-input-height`: Determines the input height. (default: `undefined`)
   * - `--form-control-invalid-border-color`: Determines the error border color. (default: `undefined`)
   * - `--form-control-invalid-message-fg-color`: Determines the error text color. (default: `undefined`)
   * - `--form-control-invalid-message-font-size`: Determines the error message font size. (default: `undefined`)
   * - `--form-control-label-fg-color`: Determines the label color. (default: `undefined`)
   * - `--form-control-label-font-size`: Determines the label font size. (default: `undefined`)
   * - `--form-control-label-font-weight`: Determines the label font weight. (default: `undefined`)
   * - `--form-control-label-gap`: Determines the margin between label and the control. (default: `undefined`)
   * - `--form-control-label-required-indicator-gap`: Determines the margin between the required indicator and the label. (default: `undefined`)
   * - `--form-control-padding-x`: Determines the inline padding within the input element. (default: `undefined`)
   * - `--form-control-padding-y`: Determines the input block padding within the input element. (default: `undefined`)
   * - `--form-control-placeholder-color`: Determines the placeholder text color. (default: `undefined`)
   * - `--form-control-range-thumb-size`: Determines thumb size when the input type is range. (default: `undefined`)
   * - `--form-control-range-track-margin-top`: Determines the margin-top of the track when the input type is range. (default: `undefined`)
   * - `--form-control-range-track-size`: Determines track size when the input type is range. (default: `undefined`)
   *
   * ## CSS Parts
   *
   * Custom selectors for styling elements within the component.
   *
   * - `form-control-error-text`: The error message container.
   * - `form-control-error-text-icon`: The error message icon.
   * - `form-control-error-text-message`: The error message text.
   * - `form-control-help-text`: The help text container.
   * - `textarea-base`: The component's base wrapper.
   * - `textarea-control`: The textarea control.
   * - `textarea-control-input`: The textarea input.
   * - `textarea-label`: The textarea label.
   */
  "fui-text-area": Partial<
    FluentTextAreaProps & BaseProps<FluentTextArea> & BaseEvents
  >;

  /**
   * A Toolbar is a container for grouping a set of controls, often action controls (e.g. buttons) or input controls
   *
   * ## Attributes & Properties
   *
   * Component attributes and properties that can be applied to the element or by using JavaScript.
   *
   * - `anchor`: undefined
   * - `floating`: Creates a floating toolbar
   * - `size`: The toolbar's height (default medium)
   * - `dir`: The dir global attribute is an enumerated attribute that indicates the directionality of the element's text.
   * - `label`: A label to use for the button group's aria-label attribute.
   * - `select`: When set to 'single', only one button in the group can be selected at a time, multiple buttons can be selected when set to 'multiple'
   * - `split`: Splits the buttons in the group by removing gap and border radius
   * - `toolbar`: When set, the button group will behave like a toolbar with a roving tab index, arrow keyboard interaction, and a role of toolbar
   * - `vertical`: Vertically stacks the buttons in the group
   *
   * ## Events
   *
   * Events that will be emitted by the component.
   *
   * - `item-selected`: For select toolbars, emitted when an item is selected.
   * - `change`: Listens for change events from child buttons when their state changes.
   * - `ready`: Emitted when the component is ready.
   *
   * ## Slots
   *
   * Areas where markup can be added to the component.
   *
   * - `(default)`: Default slot for toolbar items.
   * - `anchor`: Slot for anchor element for floating toolbar.
   * - `content`: -Slot for content at the end of the toolbar.
   *
   * ## CSS Custom Properties
   *
   * CSS variables available for styling the component.
   *
   * - `--toolbar-bg-color`: background color of the toolbar (default: `undefined`)
   * - `--toolbar-button-pressed-bg-color`: background color of selected toolbar buttons (default: `undefined`)
   * - `--toolbar-button-pressed-fg-color`: foreground color of selected toolbar buttons (default: `undefined`)
   * - `--toolbar-divider-color`: color of toolbar dividers (default: `undefined`)
   * - `--toolbar-divider-height`: height of toolbar dividers (default: `undefined`)
   * - `--toolbar-fg-color`: foreground color of the toolbar (default: `undefined`)
   * - `--toolbar-group-gap`: space between child button groups (default: `undefined`)
   * - `--toolbar-padding-x`: toolbar horizontal padding (default: `undefined`)
   * - `--toolbar-padding-y`: toolbar vertical padding (default: `undefined`)
   * - `--toolbar-transition-in`: for floating toolbars, the enter transition (default: `undefined`)
   * - `--toolbar-transition-out`: for floating toolbars, the exit transition (default: `undefined`)
   * - `--button-group-divider-color`: The color of dividers between buttons in the group. (default: `undefined`)
   * - `--button-group-divider-height`: Sets the divider height when the button is in a button group, defaults to 100% for horizontal button groups, 1px for vertical groups. (default: `undefined`)
   * - `--button-group-divider-width`: Sets the divider width when the button is in a button group, defaults to 100% for vertical button groups, 1px for horizontal groups. (default: `undefined`)
   * - `--button-group-gap`: Sets the gap between each button. (default: `undefined`)
   * - `--button-pressed-bg-color`: Sets the pressed background color of each button. (default: `undefined`)
   * - `--button-pressed-border`: Sets the pressed border of each button. (default: `undefined`)
   * - `--button-bg-color`: Sets the background color of the button group when split. (default: `undefined`)
   * - `--button-border-color`: Sets the border color of the button group when split. (default: `undefined`)
   * - `--button-border-radius`: Sets border radius for the button group when split. (default: `undefined`)
   * - `--button-border-size`: Sets the border width of the button group when split. (default: `undefined`)
   * - `--button-border-style`: Sets the border style of the button group when split. (default: `undefined`)
   * - `--button-focus-border-color`: Sets the border color when focused and split. (default: `undefined`)
   * - `--button-hover-border-color`: Sets the border color when hovered and split. (default: `undefined`)
   * - `--button-disabled-border-color`: Sets the border color when disabled and split. (default: `undefined`)
   *
   * ## CSS Parts
   *
   * Custom selectors for styling elements within the component.
   *
   * - `toolbar-base`: Allows for custom styles on toolbar base
   * - `button-group-base`: The component's base wrapper.
   */
  "fui-toolbar": Partial<
    FluentToolbarProps & BaseProps<FluentToolbar> & BaseEvents
  >;

  /**
   * Tooltips display informative text when users hover over, focus on, or tap an element.
   *
   * ## Attributes & Properties
   *
   * Component attributes and properties that can be applied to the element or by using JavaScript.
   *
   * - `appearance`: The tooltip's visual appearance.
   * - `anchor`: When the anchor element is separate from the popup, provide its ID or a reference to the anchor element.
   * - `arrow`: Attaches an arrow pointing to the tooltip.
   * - `content`: The content to display inside the tooltip. You can use `content` slot instead if you need text formatting.
   * - `dir`: The dir global attribute is an enumerated attribute that indicates the directionality of the element's text.
   * - `disabled`: Disables/enables the tooltip
   * - `distance`: The distance in pixels from which to offset the tooltip away from its target.
   * - `fixed-placement`/`fixedPlacement`: Enable this option to prevent the tooltip from being clipped when the component is placed inside a container with `overflow: auto|hidden|scroll`.
   * - `open`: Indicates whether or not the component is open. Can be used in lieu of show/hide methods.
   * - `placement`: The preferred placement of the tooltip. Note that the actual placement may vary as needed to keep the tooltip inside of the viewport.
   * - `skidding`: The distance in pixels from which to offset the tooltip along its target.
   * - `trigger`: Controls how the tooltip is activated. Possible options include `click`, `hover`, `focus`, and `manual`. Multiple options can be passed by separating them with a space. When manual is used, the tooltip must be activated programmatically.
   *
   * ## Events
   *
   * Events that will be emitted by the component.
   *
   * - `ready`: Emitted when the component has completed its initial render.
   * - `tooltip-after-hide`: Emitted after the tooltip has hidden and all animations are complete.
   * - `tooltip-after-show`: Emitted after the tooltip has shown and all animations are complete.
   * - `tooltip-hide`: Emitted when the tooltip begins to hide.
   * - `tooltip-show`: Emitted when the tooltip begins to show.
   *
   * ## Slots
   *
   * Areas where markup can be added to the component.
   *
   * - `(default)`: The element to anchor the tooltip to.
   * - `content`: The tooltip's content. You can also use the `content` attribute.
   *
   * ## Methods
   *
   * Methods that can be called to access component functionality.
   *
   * - `hide() => void`: Hides/closes the component.
   * - `show() => void`: Shows/opens the component.
   * - `toggle() => void`: Shows or hides the component depending on whether it is currently visible.
   *
   * ## CSS Custom Properties
   *
   * CSS variables available for styling the component.
   *
   * - `--tooltip-arrow-border-color`: The border color of the tooltip arrow. (default: `undefined`)
   * - `--tooltip-arrow-size`: The size of the tooltip arrow. (default: `undefined`)
   * - `--tooltip-bg-color`: The background color of the tooltip. (default: `undefined`)
   * - `--tooltip-border-color`: The border color of the tooltip. (default: `undefined`)
   * - `--tooltip-border-radius`: The border radius of the tooltip. (default: `undefined`)
   * - `--tooltip-drop-shadow`: The drop shadow of the tooltip. (default: `undefined`)
   * - `--tooltip-fg-color`: The foreground color of the tooltip. (default: `undefined`)
   * - `--tooltip-hide-delay`: The delay before the tooltip hides. (default: `undefined`)
   * - `--tooltip-max-width`: The maximum width of the tooltip. (default: `undefined`)
   * - `--tooltip-padding`: The padding of the tooltip. (default: `undefined`)
   * - `--tooltip-padding-x`: The horizontal padding of the tooltip. (default: `undefined`)
   * - `--tooltip-padding-y`: The vertical padding of the tooltip. (default: `undefined`)
   * - `--tooltip-show-delay`: The delay before the tooltip shows. (default: `undefined`)
   * - `--tooltip-transition-in`: The transition for showing the tooltip. (default: `undefined`)
   * - `--tooltip-transition-out`: The transition for hiding the tooltip. (default: `undefined`)
   * - `--tooltip-border-style`: The border style of the tooltip (default: `undefined`)
   * - `--tooltip-border-width`: The border width of the tooltip (default: `undefined`)
   * - `--tooltip-box-shadow`: The box shadow of the tooltip (default: `undefined`)
   * - `--tooltip-show-transition`: The transition effect when opening the tooltip (default: `undefined`)
   *
   * ## CSS Parts
   *
   * Custom selectors for styling elements within the component.
   *
   * - `body`: The tooltip's body.
   * - `popup-arrow`: The popup's `arrow` part. Use this to target the tooltip's arrow.
   * - `popup-base`: The popup's `popup` part. Use this to target the tooltip's popup container.
   * - `tooltip-base`: The component's base wrapper, a `<ch-popup>` element.
   */
  "fui-tooltip": Partial<
    FluentTooltipProps & BaseProps<FluentTooltip> & BaseEvents
  >;

  /**
   * The TreeItem component represents a single item in a tree structure.
   *
   * ## Attributes & Properties
   *
   * Component attributes and properties that can be applied to the element or by using JavaScript.
   *
   * - `disabled`: Whether the tree item is disabled.
   * - `layout`: The layout style of the tree item.
   * - `lazy`: Whether the tree item defers loading its children until expansion.
   * - `loading`: True while an async lazy load is in progress.
   * - `selected`: Whether the tree item is selected.
   * - `tertiary-text`/`tertiaryText`: The tertiary text (ignored in default layout).
   * - `unread`: Whether a persona tree item is unread
   * - `value`: Stable identifier for this item.
   * If omitted, a deterministic path-based id is generated (for example: "0/2/1").
   * The path is derived from the index at each level of slotted siblings.
   * - `dir`: The dir global attribute is an enumerated attribute that indicates the directionality of the element's text.
   * - `open`: Indicates whether or not the component is open. Can be used in lieu of show/hide methods.
   * - `isLeaf`: Whether this is a leaf node (has no children).
   * Used for selectable='leaf' logic. (property only) (readonly)
   * - `suppressSelectedEvent`: Internal flag used by the owning tree to suppress 'tree-item-selected-change'
   * when the tree is programmatically syncing selection state. (property only)
   *
   * ## Events
   *
   * Events that will be emitted by the component.
   *
   * - `tree-item-lazy-load`: Emitted when a lazy tree item needs to load its children.
   * - `tree-item-open-change`: Emitted when the open state changes.
   * - `tree-item-selected-change`: Emitted when the selected state changes.
   * - `ready`: Emitted when the component is ready.
   *
   * ## Slots
   *
   * Areas where markup can be added to the component.
   *
   * - `(default)`: The default slot for text content.
   * - `after`: Optional icons after content.
   * - `before`: Optional icon/avatar before content.
   * - `end`: Optional right-aligned elements (badges, tags).
   * - `subtext`: Optional subtext content (persona layout only).
   * - `tree-item`: Automatically slotted for nested tree items.
   *
   * ## Methods
   *
   * Methods that can be called to access component functionality.
   *
   * - `focus() => void`: Focuses the inner container to present the correct focus visuals and
   * support keyboard interaction.
   * - `hide() => void`: Hides/closes the component.
   * - `show() => void`: Shows/opens the component.
   * - `toggle() => void`: Shows or hides the component depending on whether it is currently visible.
   *
   * ## CSS Custom Properties
   *
   * CSS variables available for styling the component.
   *
   * - `--tree-item-height`: Minimum height of a tree item row. (default: `undefined`)
   * - `--tree-item-padding-inline`: Inline (left/right) padding for a tree item. (default: `undefined`)
   * - `--tree-item-padding-block`: Block (top/bottom) padding for a tree item. (default: `undefined`)
   * - `--tree-item-border-radius`: Border radius of the tree item container. (default: `undefined`)
   * - `--tree-item-content-gap`: Gap between parts of the item (chevron, icon, text, after/end). (default: `undefined`)
   * - `--tree-item-chevron-color`: Color of the chevron icon. (default: `undefined`)
   * - `--tree-item-text-font`: Shorthand font for the primary text (weight, size, family). (default: `undefined`)
   * - `--tree-item-text-color`: Color of the primary text. (default: `undefined`)
   * - `--tree-item-secondary-font`: Shorthand font for secondary text (weight, size, family). (default: `undefined`)
   * - `--tree-item-secondary-color`: Color of the secondary text. (default: `undefined`)
   * - `--tree-item-tertiary-font`: Shorthand font for tertiary text (persona layout) (weight, size, family). (default: `undefined`)
   * - `--tree-item-tertiary-color`: Color of the tertiary text (persona layout). (default: `undefined`)
   * - `--tree-item-level`: The nesting level of the item (automatically set). (default: `undefined`)
   * - `--tree-item-persona-subtext-height`: Height for persona layout with subtext (automatically referenced). (default: `undefined`)
   *
   * ## CSS Parts
   *
   * Custom selectors for styling elements within the component.
   *
   * - `tree-item-after`: The after slot container.
   * - `tree-item-avatar`: The avatar container.
   * - `tree-item-before`: The before slot container.
   * - `tree-item-chevron`: The chevron icon.
   * - `tree-item-container`: The container element.
   * - `tree-item-end`: The end slot container.
   * - `tree-item-secondary-text`: The secondary text container.
   * - `tree-item-select`: The selection control (checkbox/radio).
   * - `tree-item-tertiary-text`: The tertiary text container.
   * - `tree-item-text`: The text content container.
   */
  "fui-tree-item": Partial<
    FluentTreeItemProps & BaseProps<FluentTreeItem> & BaseEvents
  >;

  /**
   * The Tree component displays a hierarchical list structure for organizing and navigating data.
   *
   * ## Attributes & Properties
   *
   * Component attributes and properties that can be applied to the element or by using JavaScript.
   *
   * - `appearance`: The visual appearance of the tree.
   * - `disabled`: Whether the tree is disabled.
   * - `selectable`: Which tree items can be selected (`all` items or only `leaf` items).
   * - `selection-mode`/`selectionMode`: The selection mode for tree items.
   * - `size`: The size of the tree items.
   * - `dir`: The dir global attribute is an enumerated attribute that indicates the directionality of the element's text.
   * - `isUpdatingSelection`: Flag to prevent re-entrant selection updates during sync operations (property only)
   *
   * ## Events
   *
   * Events that will be emitted by the component.
   *
   * - `ready`: Emitted when the component is ready.
   *
   * ## Slots
   *
   * Areas where markup can be added to the component.
   *
   * - `tree-item`: Automatically slotted tree items. Selection: - Set `selection-mode` to "single" or "multiselect" to enable selection - Set `selectable` to "all" (default) or "leaf" to control which items can be selected - In multiselect mode, parent selection propagates to children and vice versa - Use the selection API methods: select(), deselect(), toggle(), clearSelection(), getSelectedValues() Accessibility and keyboard navigation: - This element renders the tree container with role="tree" and manages top-level ARIA set metadata. - Keyboard navigation and item-level ARIA (e.g., aria-expanded, aria-selected) are managed by individual `fui-tree-item` elements. - In single-select mode, uses aria-selected; in multiselect mode, relies on checkbox semantics
   *
   * ## Methods
   *
   * Methods that can be called to access component functionality.
   *
   * - `clearSelection() => void`: Clears all selections.
   * - `deselect(value: string) => void`: Deselects the item with the given value.
   * - `getSelectedValues() => string[]`: Returns the selected values in document order.
   * - `select(value: string) => void`: Selects the item with the given value.
   * - `toggle(value: string) => void`: Toggles the selection state of the item with the given value.
   *
   * ## CSS Custom Properties
   *
   * CSS variables available for styling the component.
   *
   * - `--tree-vertical-spacing`: Vertical spacing between adjacent tree items and nested groups. (default: `undefined`)
   * - `--tree-indentation`: Horizontal indentation applied per nesting level for child items. (default: `undefined`)
   * - `--tree-background-color`: Background color of the tree container. (default: `undefined`)
   *
   * ## CSS Parts
   *
   * Custom selectors for styling elements within the component.
   *
   * - `tree-base`: The root container of the tree.
   */
  "fui-tree": Partial<FluentTreeProps & BaseProps<FluentTree> & BaseEvents>;
};

export type CustomElementsSolidJs = {
  /**
   * An accordion item is a single selectable item in an accordion. It is used to create a collapsible section of content.
   *
   * ## Attributes & Properties
   *
   * Component attributes and properties that can be applied to the element or by using JavaScript.
   *
   * - `dir`: The dir global attribute is an enumerated attribute that indicates the directionality of the element's text.
   * - `disabled`: Disables the emitted click event.
   * - `expand-icon-position`/`expandIconPosition`: Determines whether the expand icon position: 'start' or 'end'.
   * - `heading`: The content of the toggle element. Can be used in lieu of the slot if only a string is needed.
   * - `heading-level`/`headingLevel`: The header level value (1-6) for summary, when summary is rendered as a header.
   * - `open`: Indicates whether or not the component is open. Can be used in lieu of show/hide methods.
   *
   * ## Events
   *
   * Events that will be emitted by the component.
   *
   * - `accordion-item-open-change`: Dispatched when the accordion item is expanded or collapsed.
   * - `ready`: Emitted when the component is ready.
   *
   * ## Slots
   *
   * Areas where markup can be added to the component.
   *
   * - `(default)`: The collapsible content of the accordion item.
   * - `collapse-icon`: Custom collapse icon. If no icon is provided, a default icon will be used.
   * - `end`: Content rendered after the content in the toggle element
   * - `expand-icon`: Custom expand icon. If no icon is provided, a default icon will be used.
   * - `heading`: The content of the toggle element.
   * - `start`: Content rendered before the content in the toggle element
   *
   * ## Methods
   *
   * Methods that can be called to access component functionality.
   *
   * - `hide() => void`: Hides/closes the component.
   * - `show() => void`: Shows/opens the component.
   * - `toggle() => void`: Shows or hides the component depending on whether it is currently visible.
   *
   * ## CSS Custom Properties
   *
   * CSS variables available for styling the component.
   *
   * - `--accordion-item-disabled-fg-color`: The foreground color when the accordion item is disabled. (default: `undefined`)
   * - `--accordion-item-fg-color`: The foreground color of the accordion item. (default: `undefined`)
   * - `--accordion-item-focus-border-color`: The border color when the accordion item is focused. (default: `undefined`)
   * - `--accordion-item-icon-down-start-transform`: The transform applied to the expand/collapse icon. (default: `undefined`)
   * - `--accordion-item-border-width`: Sets border width. (default: `undefined`)
   * - `--accordion-item-focus-width`: Sets focus width. (default: `undefined`)
   * - `--accordion-item-font-size`: Sets font size. (default: `undefined`)
   * - `--accordion-item-font-weight`: Sets font weight. (default: `undefined`)
   * - `--accordion-item-line-height`: Sets the line height of accordion-item. (default: `undefined`)
   * - `--accordion-item-padding-y`: Sets vertical padding. (default: `undefined`)
   * - `--accordion-item-padding-x`: Sets horizontal padding. (default: `undefined`)
   * - `--accordion-item-bg-color`: Sets background color. (default: `undefined`)
   * - `--accordion-item-border-color`: Sets border color. (default: `undefined`)
   * - `--accordion-item-disabled-bg-color`: Sets background color of accordion-item when disabled. (default: `undefined`)
   * - `--accordion-item-disabled-border-color`: Sets border color of accordion-item when disabled. (default: `undefined`)
   * - `--accordion-item-hover-bg-color`: Sets background color of accordion-item when hovered. (default: `undefined`)
   * - `--accordion-item-hover-border-color`: Sets border color of accordion-item when hovered. (default: `undefined`)
   * - `--accordion-item-hover-fg-color`: Sets foreground color of accordion-item when hovered. (default: `undefined`)
   * - `--accordion-item-focus-bg-color`: Sets background color of accordion-item when focused. (default: `undefined`)
   * - `--accordion-item-focus-fg-color`: Sets foreground color of accordion-item when focused. (default: `undefined`)
   * - `--accordion-item-active-bg-color`: Sets background color of accordion-item when active. (default: `undefined`)
   * - `--accordion-item-active-border-color`: Sets border color of accordion-item when active. (default: `undefined`)
   * - `--accordion-item-active-fg-color`: Sets foreground color of accordion-item when active. (default: `undefined`)
   * - `--accordion-item-indicator-open-transition`: Transition for the icon when opening an accordion item (default: `undefined`)
   * - `--accordion-item-indicator-close-transition`: Transition for the icon when closing an accordion item (default: `undefined`)
   * - `--accordion-item-open-transition`: Transition for the content when opening an accordion item (default: `undefined`)
   * - `--accordion-item-close-transition`: Transition for the content when closing an accordion item (default: `undefined`)
   * - `--accordion-item-icon-collapsed-transform`: Sets the transform for the orientation of the icon when collapsed. (default: `undefined`)
   * - `--accordion-item-icon-expanded-transform`: Sets the transform for the orientation of the icon when expanded. (default: `undefined`)
   * - `--accordion-item-bottom-border-color`: The bottom border color of the accordion item. (default: `undefined`)
   * - `--accordion-item-animation-duration`: The duration of the accordion item animation. (default: `undefined`)
   * - `--accordion-item-animation-timing-function`: The timing function of the accordion item animation. (default: `undefined`)
   * - `--accordion-item-icon-transition`: The transition for the icon when the state changes. (default: `undefined`)
   * - `--accordion-item-icon-down-end-transform`: The starting transform for the down icon when the icon position is 'end'. (default: `undefined`)
   *
   * ## CSS Parts
   *
   * Custom selectors for styling elements within the component.
   *
   * - `accordion-item-base`: The wrapper element.
   * - `accordion-item-chevron`: The expand/collapse icon.
   * - `accordion-item-end`: The end slot container.
   * - `accordion-item-heading`: The heading element.
   * - `accordion-item-icon`: The wrapper element for the expand/collapse icon.
   * - `accordion-item-start`: The start slot container.
   * - `accordion-item-summary`: The summary element.
   */
  "fui-accordion-item": Partial<
    FluentAccordionItemProps &
      FluentAccordionItemSolidJsProps &
      BaseProps<FluentAccordionItem> &
      BaseEvents
  >;

  /**
   * An accordion allows users to toggle the display of content by expanding or collapsing sections.
   *
   * ## Attributes & Properties
   *
   * Component attributes and properties that can be applied to the element or by using JavaScript.
   *
   * - `size`: Sets the size of the accordion and accepts predefined size values.
   * It reflects its value to the attribute for styling purposes. The available sizes are:
   * - 'small': Sets the accordion to a small size.
   * - 'medium': Sets the accordion to a medium size. This is the default size.
   * - 'large': Sets the accordion to a large size.
   * - 'extra-large': Sets the accordion to an extra-large size.
   * - `dir`: The dir global attribute is an enumerated attribute that indicates the directionality of the element's text.
   * - `open-single`/`openSingle`: If set, allows only one child accordion-item to be open at a time.
   *
   * ## Events
   *
   * Events that will be emitted by the component.
   *
   * - `ready`: Emitted when the component is ready.
   *
   * ## Slots
   *
   * Areas where markup can be added to the component.
   *
   * - `(default)`: The default slot where accordion items are placed.
   *
   * ## CSS Custom Properties
   *
   * CSS variables available for styling the component.
   *
   * - `--accordion-top-border-color`: Sets the border top color of the accordion. (default: `undefined`)
   */
  "fui-accordion": Partial<
    FluentAccordionProps &
      FluentAccordionSolidJsProps &
      BaseProps<FluentAccordion> &
      BaseEvents
  >;

  /**
   * The AI Chat component is a chat window that allows users to ask questions and receive responses. It can be used with any backend service that can provide responses to user input.
   *
   * ## Attributes & Properties
   *
   * Component attributes and properties that can be applied to the element or by using JavaScript.
   *
   * - `allow-input-over-maxlength`/`allowInputOverMaxlength`: Allows user to type in input when the input length is longer than the maxlength.
   * - `citation-label`/`citationLabel`: The label of the citation button with a number in it used by assistive technologies.
   * - `disable-input`/`disableInput`: Disables the input and submission button so that users are not able to add input to the chat window.
   * - `error-message`/`errorMessage`: The error message of the input.
   * - `heading`: The heading in the response chat.
   * - `hide-response-count-until-remaining`/`hideResponseCountUntilRemaining`: The number of remaining responses in the conversation before the reponse count start showing.
   * - `hide-stop-generation-button`/`hideStopGenerationButton`: Hides empty state.
   * - `inputLabel`: The label used by assistive technologies for the input field.
   * - `label`: The label used by assistive technologies.
   * - `loading`: Enables the loading state of the component.
   * - `loading-label`/`loadingLabel`: The default progress text in loading.
   * - `loading-stop-generation-button-label`/`stopGenerationButtonLabel`: The label of the stop generation button in the loading state.
   * - `max-response-count`/`maxResponseCount`: The maximum number of responses in the conversation.
   * - `maxlength`: The maximum number of characters allowed for the input.
   * - `message-label`/`messageLabel`: The label for the AI Chat messages for assistive technologies before reading the content of the message.
   * - `placeholder`: The placeholder text for the input.
   * - `prompt-guide`/`promptGuide`: Show the prompt guide button. This will also hide the refresh button.
   * - `regenerate-button-label`/`RegenerateButtonLabel`: The label of the regeneration button after the loading state.
   * - `save-transcript`/`saveTranscript`: Save the in sessionStorage and restore it when the component is reloaded.
   * - `send-icon-label`/`sendIconLabel`: The label of the send icon in the input used by assistive technologies.
   * - `suggestions-label`/`suggestionsLabel`: The label for the suggestions for assistive technologies before reading the content of the suggestions.
   * - `dir`: The dir global attribute is an enumerated attribute that indicates the directionality of the element's text.
   * - `inputCount`: The number of user inputs that have occurred in this conversation. (property only) (readonly)
   * - `responseCount`: The number of responses that have occurred in this conversation. (property only) (readonly)
   * - `suggestions`: The placeholder text for the input. (property only)
   * - `transcript`: A record of the conversation. (property only)
   *
   * ## Events
   *
   * Events that will be emitted by the component.
   *
   * - `ai-chat-action`: Emitted when the user clicks on an actionable insight.
   * - `ai-chat-cancel`: Emitted when the user clicks on the stop generation button.
   * - `ai-chat-feedback`: Emitted when the user clicks on feedback options.
   * - `ai-chat-input`: Emitted when the user submits a question or request.
   * - `ai-chat-prompt-guide`: Emitted when the user clicks the prompt guide button.
   * - `ai-chat-regenerate`: Emitted when the user clicks on the regenerate button.
   * - `ready`: Emitted when the component is ready.
   *
   * ## Slots
   *
   * Areas where markup can be added to the component.
   *
   * - `[promptId]-body`: A dynamic slot use to add rich content to a response body in place of a response `value`.
   * - `[promptId]-feedback`: A dynamic slot use to add rich content to a response in place of the default feedback control.
   * - `[promptId]-response-count-message`: A dynamic slot for adding your own content for the response count.
   * - `[promptId]-response-footer`: A dynamic slot for adding additional content at the end of the response.
   * - `ai-message`: A slot use to add rich content to a response in place of the default AI disclaimer.
   * - `input-footer-actions`: The actions button in the input footer.
   * - `loading-content`: Content that is displayed while loading.
   * - `loading-progress-text`: Content of loading progress text.
   *
   * ## Methods
   *
   * Methods that can be called to access component functionality.
   *
   * - `addInput(input: AiChatInput) => void`: Adds a input to display.
   * - `addResponse(response: AiChatResponse) => void`: Adds a response to display for a given user's input.
   * - `addText(text: string) => void`: Adds input text without submitting it and sets the focus on the chat input.
   * - `resetInput() => void`: Resets the input field.
   * - `updateResponse(response: AiChatResponseUpdate) => void`: Updates the information for a specified response
   */
  "fui-ai-chat": Partial<
    FluentAiChatProps &
      FluentAiChatSolidJsProps &
      BaseProps<FluentAiChat> &
      BaseEvents
  >;

  /**
   * A range slider for the alpha (transparency) channel. Can be used standalone or nested inside `fui-color-picker`.
   *
   * ## Attributes & Properties
   *
   * Component attributes and properties that can be applied to the element or by using JavaScript.
   *
   * - `disabled`: undefined
   * - `shape`: undefined
   * - `dir`: The dir global attribute is an enumerated attribute that indicates the directionality of the element's text.
   * - `color`: undefined (property only)
   *
   * ## Events
   *
   * Events that will be emitted by the component.
   *
   * - `change`: Fired on commit. Detail: `{ color, channel: 'alpha' }`
   * - `input`: Fired continuously while dragging. Detail: `{ color, channel: 'alpha' }`
   * - `ready`: Emitted when the component is ready.
   *
   * ## CSS Parts
   *
   * Custom selectors for styling elements within the component.
   *
   * - `slider`: The native range input.
   */
  "fui-alpha-slider": Partial<
    FluentAlphaSliderProps &
      FluentAlphaSliderSolidJsProps &
      BaseProps<FluentAlphaSlider> &
      BaseEvents
  >;

  /**
   * An Avatar is a graphical representation of the user, team, or entity. Avatar component can support images, icons, or letters, as well as various sizes and shapes.
   *
   * ## Attributes & Properties
   *
   * Component attributes and properties that can be applied to the element or by using JavaScript.
   *
   * - `active`: Indicates whether the avatar is in an active state.
   * - `active-appearance`/`activeAppearance`: Indicates the appearance of the active state.
   * - `color`: Defines the color theme of the avatar.
   * - `id-for-color`/`idForColor`: Property to determine the color based on an ID
   * - `name`: The name of the avatar user
   * - `shape`: Specifies the shape of the avatar.
   * - `size`: Controls the size of the avatar.
   * - `dir`: The dir global attribute is an enumerated attribute that indicates the directionality of the element's text.
   * - `image`: The image URL for the user's avatar.
   * - `initials`: The initials of the represented user.
   * - `label`: The alt text for the avatar.
   *
   * ## Events
   *
   * Events that will be emitted by the component.
   *
   * - `ready`: Emitted when the component is ready.
   *
   * ## Slots
   *
   * Areas where markup can be added to the component.
   *
   * - `(default)`: Utilized for specifying the default element, typically an icon.
   * - `image`: Utilized for specifying a custom image to be used as the avatar.
   * - `status-indicator`: Provides an indicator on the avatar, commonly using a badge or an icon element. This component should have a `label` provided for assistive technologies.
   *
   * ## CSS Custom Properties
   *
   * CSS variables available for styling the component.
   *
   * - `--avatar-font-size`: Determines the avatar font size. (default: `undefined`)
   * - `--avatar-active-color`: The color used for the active state indicator. (default: `undefined`)
   * - `--avatar-active-ring-color`: The color of the active ring around the avatar. (default: `undefined`)
   * - `--avatar-indicator-background-color`: The background color of the status indicator. (default: `undefined`)
   * - `--avatar-indicator-border-width`: The border width of the status indicator. (default: `undefined`)
   * - `--avatar-indicator-border-color`: The border color of the status indicator. (default: `undefined`)
   * - `--avatar-indicator-border-radius`: The border radius of the status indicator. (default: `undefined`)
   * - `--avatar-bg-color`: determine the background color. (default: `undefined`)
   * - `--avatar-size`: determine the avatar size. (default: `undefined`)
   * - `--avatar-border-radius`: determine a round or square shape of the avatar. (default: `undefined`)
   * - `--avatar-indicator-bg-color`: determine the background color of the status indicator. (default: `undefined`)
   * - `--avatar-indicator-color`: determine the color of the status indicator. (default: `undefined`)
   * - `--avatar-indicator-size`: determine the size of the status indicator. (default: `undefined`)
   * - `--avatar-indicator-padding`: determine the padding of the status indicator. (default: `undefined`)
   *
   * ## CSS Parts
   *
   * Custom selectors for styling elements within the component.
   *
   * - `avatar-background`: A wrapper around the default slot and image.
   * - `avatar-base`: A wrapper for the entire avatar.
   * - `avatar-image`: The image tag for the avatar.
   * - `avatar-initials`: A wrapper for the user initials.
   * - `avatar-status-container`: A wrapper for the status indicator.
   */
  "fui-avatar": Partial<
    FluentAvatarProps &
      FluentAvatarSolidJsProps &
      BaseProps<FluentAvatar> &
      BaseEvents
  >;

  /**
   * A badge is a small component typically used in user interfaces to convey additional information or status in a compact visual form.
   *
   * ## Attributes & Properties
   *
   * Component attributes and properties that can be applied to the element or by using JavaScript.
   *
   * - `appearance`: Determines the visual appearance of the badge.
   * - `color`: Determines the background color of the badge.
   * - `out-of-office`/`outOfOffice`: Determines presence out-of-office state.
   * - `shape`: Determines the shape of the badge.
   * - `size`: Determines the size of the badge.
   * - `status`: Determines status visual rendering of badge.
   * - `dir`: The dir global attribute is an enumerated attribute that indicates the directionality of the element's text.
   *
   * ## Events
   *
   * Events that will be emitted by the component.
   *
   * - `ready`: Emitted when the component is ready.
   *
   * ## Slots
   *
   * Areas where markup can be added to the component.
   *
   * - `(default)`: The content of the badge.
   *
   * ## CSS Custom Properties
   *
   * CSS variables available for styling the component.
   *
   * - `--badge-bg-color`: determines the background color. (default: `undefined`)
   * - `--badge-border-color`: determines the border color. (default: `undefined`)
   * - `--badge-border-radius`: override css property `--badge-shape` if customs are needed. (default: `undefined`)
   * - `--badge-border-style`: determines border style. (default: `undefined`)
   * - `--badge-border-width`: determines the border. (default: `undefined`)
   * - `--badge-fg-color`: determines the color of the text. (default: `undefined`)
   * - `--badge-padding`: determines the padding. (default: `undefined`)
   * - `--badge-size`: used to size the badge in relation to the font. (default: `undefined`)
   *
   * ## CSS Parts
   *
   * Custom selectors for styling elements within the component.
   *
   * - `badge-icon`: The status icon of the badge.
   * - `badge-base`: The component's base wrapper.
   */
  "fui-badge": Partial<
    FluentBadgeProps &
      FluentBadgeSolidJsProps &
      BaseProps<FluentBadge> &
      BaseEvents
  >;

  /**
   * Breadcrumb item is meant to be used with breadcrumb. Please refer to breadcrumb for more guidance.
   *
   * ## Attributes & Properties
   *
   * Component attributes and properties that can be applied to the element or by using JavaScript.
   *
   * - `active`: Defines active state of the breadcrumb.
   * - `size`: The size of the breadcrumb.
   * - `autofocus`: Auto focuses the component on page load.
   * - `current`: Sets `aria-current` on the div.
   * - `dir`: The dir global attribute is an enumerated attribute that indicates the directionality of the element's text.
   * - `href`: When set, the underlying button will be rendered as an `<a>` with this `href`
   * instead of a `<button>`.
   * - `referrerpolicy`/`referrerPolicy`: Defining which referrer is sent when fetching the resource.
   * Only applies to links.
   * - `separator`: When true, will render the separator content.
   * - `target`: Tells the browser where to open the link. Only used when `href` is set.
   *
   * ## Events
   *
   * Events that will be emitted by the component.
   *
   * - `ready`: Emitted when the component is ready.
   *
   * ## Slots
   *
   * Areas where markup can be added to the component.
   *
   * - `(default)`: Breadcrumb item's content.
   * - `end`: A presentational suffix icon or similar element.
   * - `separator`: A separator between breadcrumb items.
   * - `start`: A presentational prefix icon or similar element.
   *
   * ## CSS Custom Properties
   *
   * CSS variables available for styling the component.
   *
   * - `--breadcrumb-item-font-size`: The font size of the breadcrumb item. (default: `undefined`)
   * - `--breadcrumb-item-font-weight`: The font weight of the breadcrumb item. (default: `undefined`)
   * - `--breadcrumb-item-fg-color`: The foreground color of the breadcrumb item. (default: `undefined`)
   * - `--breadcrumb-item-hover-bg-color`: The background color when hovered. (default: `undefined`)
   * - `--breadcrumb-item-hover-fg-color`: The foreground color when hovered. (default: `undefined`)
   * - `--breadcrumb-item-active-bg-color`: The background color when active. (default: `undefined`)
   * - `--breadcrumb-item-active-fg-color`: The foreground color when active. (default: `undefined`)
   * - `--breadcrumb-item-disabled-fg-color`: The foreground color when disabled. (default: `undefined`)
   * - `--breadcrumb-item-control-width`: Determines the width of the control. (default: `undefined`)
   * - `--breadcrumb-item-gap`: Determines margin around start/end slot and separator. (default: `undefined`)
   * - `--breadcrumb-item-padding`: Determines the padding of the breadcrumb item. (default: `undefined`)
   * - `--breadcrumb-item-border-width`: Determines the width of the breadcrumb item border. (default: `undefined`)
   * - `--breadcrumb-item-bg-color`: Set the background color of the breadcrumb item. (default: `undefined`)
   * - `--breadcrumb-item-border-color`: Set the border color of the breadcrumb item. (default: `undefined`)
   * - `--breadcrumb-item-hover-border-color`: Set the border color of the breadcrumb item when hover. (default: `undefined`)
   * - `--breadcrumb-item-active-border-color`: Set the border color of the breadcrumb item when active. (default: `undefined`)
   * - `--breadcrumb-item-focus-bg-color`: Set the background color of the breadcrumb item when focus. (default: `undefined`)
   * - `--breadcrumb-item-focus-border-color`: Set the border color of the breadcrumb item when focus. (default: `undefined`)
   * - `--breadcrumb-item-focus-fg-color`: Set the foreground color of the breadcrumb item when focus. (default: `undefined`)
   * - `--breadcrumb-item-disabled-bg-color`: Set the background color of the breadcrumb item when disabled. (default: `undefined`)
   * - `--breadcrumb-item-disabled-border-color`: Set the border color of the breadcrumb item when disabled. (default: `undefined`)
   *
   * ## CSS Parts
   *
   * Custom selectors for styling elements within the component.
   *
   * - `breadcrumb-item-base`: The component's base wrapper.
   * - `breadcrumb-item-control`: The container for start, default, and end slot.
   * - `breadcrumb-item-separator`: The separator between breadcrumb items.
   * - `content`: The container for the default slot.
   * - `end`: The container for the 'end' slot.
   * - `start`: The container for the 'start' slot.
   */
  "fui-breadcrumb-item": Partial<
    FluentBreadcrumbItemProps &
      FluentBreadcrumbItemSolidJsProps &
      BaseProps<FluentBreadcrumbItem> &
      BaseEvents
  >;

  /**
   * Breadcrumbs should be used as a navigational aid in your app or site. They indicate the current page’s location within a hierarchy and help the user understand where they are in relation to the rest of that hierarchy.
   *
   * ## Attributes & Properties
   *
   * Component attributes and properties that can be applied to the element or by using JavaScript.
   *
   * - `size`: The size of the breadcrumb.
   * - `dir`: The dir global attribute is an enumerated attribute that indicates the directionality of the element's text.
   * - `label`: The `aria-label` for the entire breadcrumb. Will not be displayed, but is required for accessibility.
   *
   * ## Events
   *
   * Events that will be emitted by the component.
   *
   * - `ready`: Emitted when the component is ready.
   *
   * ## Slots
   *
   * Areas where markup can be added to the component.
   *
   * - `(default)`: Breadcrumb's contents, which should typically be a breadcrumb-item.
   *
   * ## CSS Parts
   *
   * Custom selectors for styling elements within the component.
   *
   * - `breadcrumb-base`: The component's base wrapper.
   * - `breadcrumb-list`: Default slot's wrapper.
   */
  "fui-breadcrumb": Partial<
    FluentBreadcrumbProps &
      FluentBreadcrumbSolidJsProps &
      BaseProps<FluentBreadcrumb> &
      BaseEvents
  >;

  /**
   * Allows multiple button groups to be nested within a parent button group.
   *
   * ## Attributes & Properties
   *
   * Component attributes and properties that can be applied to the element or by using JavaScript.
   *
   * - `dir`: The dir global attribute is an enumerated attribute that indicates the directionality of the element's text.
   * - `fixed-placement`/`fixedPlacement`: Enable this option to prevent the overflow menu from being clipped when the component is placed inside a container with `overflow: auto|hidden|scroll`.
   * - `label`: Label for the icon button in the overflow menu.
   * - `menu-position`/`menuPosition`: Location of overflow menu. Default is end.
   * - `min`: Minimum number of values to always display, even if they overflow the container.
   * - `overflow-direction`/`overflowDirection`: Side to start hiding/adding elements when collapsing/expanding.
   * - `overflowing`: Whether or not there are overflowing elements. Readonly.
   *
   * ## Events
   *
   * Events that will be emitted by the component.
   *
   * - `overflow`: Emitted when an resize causes items to overflow or to no longer overflow.
   * - `ready`: Emitted when the component is ready.
   *
   * ## Slots
   *
   * Areas where markup can be added to the component.
   *
   * - `(default)`: Elements to display in the button group with overflow capability.
   * - `end`: End slot that can be used for static content.
   * - `menu`: Slot that can be used to provide a custom menu for overflowed items.
   * - `start`: Start slot that can be used for static content.
   *
   * ## Methods
   *
   * Methods that can be called to access component functionality.
   *
   * - `isOverflowing() => void`: This method can be used to determine whether content is currently overflowing.
   *
   * ## CSS Custom Properties
   *
   * CSS variables available for styling the component.
   *
   * - `--overflow-item-gap`: Sets the gap between items in the overflow container. (default: `undefined`)
   * - `--overflow-collapsing-container-display`: Sets the display property of the collapsing container. (default: `undefined`)
   *
   * ## CSS Parts
   *
   * Custom selectors for styling elements within the component.
   *
   * - `overflow-base`: The component's base wrapper.
   * - `overflow-content`: The container for the default slot.
   * - `overflow-end`: The end slot.
   * - `overflow-menu`: The menu for overflowed items.
   * - `overflow-menu-item`: The menu item for overflowed items.
   * - `overflow-start`: The start slot.
   * - `overflow-trigger`: The trigger button for the overflow menu.
   */
  "fui-button-group-overflow": Partial<
    FluentButtonGroupOverflowProps &
      FluentButtonGroupOverflowSolidJsProps &
      BaseProps<FluentButtonGroupOverflow> &
      BaseEvents
  >;

  /**
   * Button groups can be used to group related buttons into sections.
   *
   * ## Attributes & Properties
   *
   * Component attributes and properties that can be applied to the element or by using JavaScript.
   *
   * - `dir`: The dir global attribute is an enumerated attribute that indicates the directionality of the element's text.
   * - `label`: A label to use for the button group's aria-label attribute.
   * - `select`: When set to 'single', only one button in the group can be selected at a time, multiple buttons can be selected when set to 'multiple'
   * - `split`: Splits the buttons in the group by removing gap and border radius
   * - `toolbar`: When set, the button group will behave like a toolbar with a roving tab index, arrow keyboard interaction, and a role of toolbar
   * - `vertical`: Vertically stacks the buttons in the group
   *
   * ## Events
   *
   * Events that will be emitted by the component.
   *
   * - `change`: Listens for change events from child buttons when their state changes.
   * - `ready`: Emitted when the component is ready.
   *
   * ## Slots
   *
   * Areas where markup can be added to the component.
   *
   * - `(default)`: One or more Button or Menu elements to display in the button group.
   *
   * ## CSS Custom Properties
   *
   * CSS variables available for styling the component.
   *
   * - `--button-group-divider-color`: The color of dividers between buttons in the group. (default: `undefined`)
   * - `--button-group-divider-height`: Sets the divider height when the button is in a button group, defaults to 100% for horizontal button groups, 1px for vertical groups. (default: `undefined`)
   * - `--button-group-divider-width`: Sets the divider width when the button is in a button group, defaults to 100% for vertical button groups, 1px for horizontal groups. (default: `undefined`)
   * - `--button-group-gap`: Sets the gap between each button. (default: `undefined`)
   * - `--button-pressed-bg-color`: Sets the pressed background color of each button. (default: `undefined`)
   * - `--button-pressed-border`: Sets the pressed border of each button. (default: `undefined`)
   * - `--button-bg-color`: Sets the background color of the button group when split. (default: `undefined`)
   * - `--button-border-color`: Sets the border color of the button group when split. (default: `undefined`)
   * - `--button-border-radius`: Sets border radius for the button group when split. (default: `undefined`)
   * - `--button-border-size`: Sets the border width of the button group when split. (default: `undefined`)
   * - `--button-border-style`: Sets the border style of the button group when split. (default: `undefined`)
   * - `--button-focus-border-color`: Sets the border color when focused and split. (default: `undefined`)
   * - `--button-hover-border-color`: Sets the border color when hovered and split. (default: `undefined`)
   * - `--button-disabled-border-color`: Sets the border color when disabled and split. (default: `undefined`)
   *
   * ## CSS Parts
   *
   * Custom selectors for styling elements within the component.
   *
   * - `button-group-base`: The component's base wrapper.
   */
  "fui-button-group": Partial<
    FluentButtonGroupProps &
      FluentButtonGroupSolidJsProps &
      BaseProps<FluentButtonGroup> &
      BaseEvents
  >;

  /**
   * A button triggers an action or event when activated.
   *
   * ## Attributes & Properties
   *
   * Component attributes and properties that can be applied to the element or by using JavaScript.
   *
   * - `appearance`: Appearance of the button
   * - `shape`: Shape of the button
   * - `size`: Size of the button
   * - `allow-wrap`/`allowWrap`: An optional toggle that allows text to wrap. Helper for longer text scenarios.
   * - `autofocus`: Auto focuses the component on page load.
   * - `current`: Sets "aria-current" on the internal button or link.
   * - `dir`: The dir global attribute is an enumerated attribute that indicates the directionality of the element's text.
   * - `disabled`: Disables the component on page load.
   * - `download`: Downloads the linked file as the filename.
   * Only used when `href` is set.
   * - `expanded`: Sets "aria-expanded" on the internal button or link.
   * - `hides`: referencing a dismissible element's ID, this button will hide it when clicked
   * - `href`: When set, the underlying button will be rendered as an `<a>` with this `href`
   * instead of a `<button>`.
   * - `icon-only`/`iconOnly`: Allows component to render using only the icon as visual element.
   * Optional, default is false, associated attribute is 'icon-only'
   * - `name`: An optional name for the button. Ignored when `href` is set.
   * - `pressed`: Sets "aria-pressed" on the internal button or link.
   * - `referrerpolicy`/`referrerPolicy`: Defining which referrer is sent when fetching the resource.
   * Only applies to links.
   * - `shows`: referencing a dismissible element's ID, this button will show it when clicked
   * - `target`: Tells the browser where to open the link. Only used when `href` is set.
   * - `toggle`: Allows a toggling behavior on the component that emits change event if not disabled.
   * Only when is a button.
   * - `toggles`: referencing a dismissible element's ID, this button will show/hide it when clicked
   * - `type`: Allows the component to be treated standalone or part of a form.
   * The type of button. When the type is `submit`, the button will submit the surrounding form. Note that the default
   * value is `button` instead of `submit`, which is opposite of how native `<button>` elements behave.
   * - `value`: An optional value for the button. Ignored when `href` is set.
   *
   * ## Events
   *
   * Events that will be emitted by the component.
   *
   * - `button-compound-change`: Emitted when the compound state of the button changes.
   * - `blur`: Custom event that indicates when focus is lost.
   * - `change`: Custom event that indicates the current toggling state through e.target.pressed.
   * - `focus`: Custom event that indicates when focus is gained.
   * - `ready`: Emitted when the component is ready.
   *
   * ## Slots
   *
   * Areas where markup can be added to the component.
   *
   * - `subtext`: The subtext of the button.
   * - `(default)`: The button's content.
   * - `end`: A presentational suffix icon or similar element.
   * - `start`: A presentational prefix icon or similar element.
   *
   * ## CSS Custom Properties
   *
   * CSS variables available for styling the component.
   *
   * - `--button-subtext-fg-color`: The foreground color of the subtext. (default: `undefined`)
   * - `--button-subtext-font-size`: The font size of the subtext. (default: `undefined`)
   * - `--button-active-bg-color`: Sets the background color of the button when active. (default: `undefined`)
   * - `--button-active-border-color`: Sets the border color of the button when active. (default: `undefined`)
   * - `--button-active-fg-color`: Sets button's text color when active. (default: `undefined`)
   * - `--button-active-shadow`: Sets button's box-shadow when active. (default: `undefined`)
   * - `--button-bg-color`: Sets the background color of the button. (default: `undefined`)
   * - `--button-border-color`: Sets the border color of the button. (default: `undefined`)
   * - `--button-border-radius`: Sets button's border-radius. (default: `undefined`)
   * - `--button-border-size`: Sets the border width of the button. (default: `undefined`)
   * - `--button-border-style`: Sets the border style of the button. (default: `undefined`)
   * - `--button-content-gap`: Determines the spacing between the slots. (default: `undefined`)
   * - `--button-disabled-bg-color`: Sets the background color of the button when disabled. (default: `undefined`)
   * - `--button-disabled-border-color`: Sets the border color of the button when disabled. (default: `undefined`)
   * - `--button-disabled-fg-color`: Sets button's text color when disabled. (default: `undefined`)
   * - `--button-disabled-shadow`: Sets button's box-shadow when disabled. (default: `undefined`)
   * - `--button-fg-color`: Sets button's text color. (default: `undefined`)
   * - `--button-focus-bg-color`: Sets the background color of the button when focused. (default: `undefined`)
   * - `--button-focus-border-color`: Sets the border color of the button when focused. (default: `undefined`)
   * - `--button-focus-fg-color`: Sets button's text color when focused. (default: `undefined`)
   * - `--button-focus-shadow`: Sets button's box-shadow when focused. (default: `undefined`)
   * - `--button-hover-bg-color`: Sets the background color of the button when hovered. (default: `undefined`)
   * - `--button-hover-border-color`: Sets the border color of the button when hovered. (default: `undefined`)
   * - `--button-hover-fg-color`: Sets button's text color when hovered. (default: `undefined`)
   * - `--button-hover-shadow`: Sets button's box-shadow when hovered. (default: `undefined`)
   * - `--button-icon-size`: Sets the height and width of the slotted icon and svg. (default: `undefined`)
   * - `--button-padding-x`: Determines left and right padding. (default: `undefined`)
   * - `--button-padding-y`: Determines top and bottom padding. (default: `undefined`)
   * - `--button-shadow`: Sets button's box-shadow. (default: `undefined`)
   * - `--button-pressed-bg-color`: Sets the background color of the button when toggled. (default: `undefined`)
   * - `--button-pressed-border`: Sets the border of the button when toggled. (default: `undefined`)
   * - `--button-pressed-fg-color`: Sets button's text color when toggled. (default: `undefined`)
   *
   * ## CSS Parts
   *
   * Custom selectors for styling elements within the component.
   *
   * - `subtext`: The subtext of the button.
   * - `button-control`: The component's base wrapper.
   * - `content`: The button's label.
   * - `end`: The container that wraps the suffix.
   * - `start`: The container that wraps the prefix.
   */
  "fui-button": Partial<
    FluentButtonProps &
      FluentButtonSolidJsProps &
      BaseProps<FluentButton> &
      BaseEvents
  >;

  /**
   *
   * A card is a container that holds information and actions related to a single concept or object, like a document or a contact.
   *
   * ## Attributes & Properties
   *
   * Component attributes and properties that can be applied to the element or by using JavaScript.
   *
   * - `appearance`: The appearance property defines the visual style of the component.
   * - `size`: The size property defines the size of the card.
   * - `dir`: The dir global attribute is an enumerated attribute that indicates the directionality of the element's text.
   * - `heading`: Provides a heading for the card.
   * - `media-position`/`mediaPosition`: A flag used to change visual positioning of any media (default 'top').
   * - `subheading`: Provides a subheading for the card.
   *
   * ## Events
   *
   * Events that will be emitted by the component.
   *
   * - `ready`: Emitted when the component is ready.
   *
   * ## Slots
   *
   * Areas where markup can be added to the component.
   *
   * - `media-start`: Utilized for specifying the media content at the start of the card.
   * - `(default)`: The card's main content.
   * - `footer`: The card's footer.
   * - `heading`: Wraps the heading element.
   * - `media`: A presentational slot for media such as an image or icon.
   * - `subheading`: Wraps the subheading element.
   *
   * ## CSS Custom Properties
   *
   * CSS variables available for styling the component.
   *
   * - `--card-bg-color`: The background color of the card. (default: `undefined`)
   * - `--card-border-radius`: The border radius of the card. (default: `undefined`)
   * - `--card-box-shadow`: The box shadow of the card. (default: `undefined`)
   * - `--card-content-gap`: The gap between content sections in the card. (default: `undefined`)
   * - `--card-heading-size`: The font size of the card heading. (default: `undefined`)
   * - `--card-heading-weight`: The font weight of the card heading. (default: `undefined`)
   * - `--card-padding`: The padding of the card. (default: `undefined`)
   * - `--card-subheading-size`: The font size of the card subheading. (default: `undefined`)
   * - `--card-body-padding-x`: Controls the horizontal padding of the card body. (default: `undefined`)
   * - `--card-body-padding-y`: Controls the vertical padding of the card body. (default: `undefined`)
   * - `--card-border-color`: Sets the border color for the card. (default: `undefined`)
   * - `--card-border-size`: Sets the border width for the card. (default: `undefined`)
   * - `--card-border-style`: Sets the border style for the card. (default: `undefined`)
   * - `--card-fg-color`: Sets the foreground color (text color) for the card. (default: `undefined`)
   * - `--card-footer-padding-x`: Controls the horizontal padding of the card footer. (default: `undefined`)
   * - `--card-footer-padding-y`: Controls the vertical padding of the card footer. (default: `undefined`)
   * - `--card-heading-gap`: Controls the gap between the heading and subheading. (default: `undefined`)
   * - `--card-heading-padding-x`: Controls the horizontal padding of the card heading. (default: `undefined`)
   * - `--card-heading-padding-y`: Controls the vertical padding of the card heading. (default: `undefined`)
   * - `--card-subheading-weight`: Controls the font weight of the subheading. (default: `undefined`)
   *
   * ## CSS Parts
   *
   * Custom selectors for styling elements within the component.
   *
   * - `card-base`: The component's base wrapper.
   * - `card-content`: The card's main content.
   * - `card-footer`: The card's footer.
   * - `card-header`: The card's header.
   * - `card-heading`: The card's heading element.
   * - `card-media`: The card's media.
   * - `card-subheading`: The card's subheading element.
   */
  "fui-card": Partial<
    FluentCardProps &
      FluentCardSolidJsProps &
      BaseProps<FluentCard> &
      BaseEvents
  >;

  /**
   * A Carousel item component contains the content for a single item within a carousel, including an optional thumbnail for image navigation.
   *
   * ## Attributes & Properties
   *
   * Component attributes and properties that can be applied to the element or by using JavaScript.
   *
   * - `active`: Whether the carousel item is currently active.
   * - `dir`: The dir global attribute is an enumerated attribute that indicates the directionality of the element's text.
   *
   * ## Events
   *
   * Events that will be emitted by the component.
   *
   * - `ready`: Emitted when the component is ready.
   *
   * ## Slots
   *
   * Areas where markup can be added to the component.
   *
   * - `default`: Default slot contains carousel item content.
   * - `thumbnail`: Optional thumbnail for image navigation.
   *
   * ## CSS Custom Properties
   *
   * CSS variables available for styling the component.
   *
   * - `--carousel-item-border-radius`: The border radius of the carousel item. (default: `undefined`)
   * - `--carousel-item-shadow`: The box shadow of the carousel item. * (default: `undefined`)
   *
   * ## CSS Parts
   *
   * Custom selectors for styling elements within the component.
   *
   * - `content`: The wrapper for the default slot content.
   */
  "fui-carousel-item": Partial<
    FluentCarouselItemProps &
      FluentCarouselItemSolidJsProps &
      BaseProps<FluentCarouselItem> &
      BaseEvents
  >;

  /**
   * A Carousel navigation component contains the controls for navigating through carousel items.
   *
   * ## Attributes & Properties
   *
   * Component attributes and properties that can be applied to the element or by using JavaScript.
   *
   * - `activeIndex`: undefined
   * - `goTo`: undefined
   * - `items`: undefined
   * - `nav-type`/`navType`: The type of navigation for the carousel.
   * - `dir`: The dir global attribute is an enumerated attribute that indicates the directionality of the element's text.
   *
   * ## Events
   *
   * Events that will be emitted by the component.
   *
   * - `ready`: Emitted when the component is ready.
   *
   * ## CSS Custom Properties
   *
   * CSS variables available for styling the component.
   *
   * - `--nav-background-color`: The background color of the navigation container. (default: `undefined`)
   * - `--nav-border-radius`: The border radius of the navigation container. (default: `undefined`)
   * - `--nav-padding`: The padding of the navigation container. (default: `undefined`)
   * - `--nav-item-gap`: The gap between navigation items. (default: `undefined`)
   * - `--pip-color`: The color of inactive pip indicators. (default: `undefined`)
   * - `--pip-active-color`: The color of the active pip indicator. (default: `undefined`)
   * - `--thumbnail-size`: The width and height of inactive thumbnail indicators. (default: `undefined`)
   * - `--thumbnail-active-size`: The width and height of the active thumbnail indicator. (default: `undefined`)
   * - `--thumbnail-border-radius`: The border radius of thumbnail indicators. (default: `undefined`)
   * - `--token-active-background`: The background color of the active letter/number token and large pip. * (default: `undefined`)
   *
   * ## CSS Parts
   *
   * Custom selectors for styling elements within the component.
   *
   * - `nav-container`: The container for the navigation items.
   */
  "fui-carousel-nav": Partial<
    FluentCarouselNavProps &
      FluentCarouselNavSolidJsProps &
      BaseProps<FluentCarouselNav> &
      BaseEvents
  >;

  /**
   * A Carousel component is a sliding window of elements controlled by previous, next, and direct pagination buttons.
   *
   * ## Attributes & Properties
   *
   * Component attributes and properties that can be applied to the element or by using JavaScript.
   *
   * - `active-slide`/`activeSlide`: The index of the currently active slide (0-based, real slides only — does not include loop clones).
   * - `autoplay`: If set, slides will autoplay with the specified delay in milliseconds, and a play/pause button will be added to navigation controls.
   * - `chevrons`: Chevron placement for carousel navigation:
   * - `grouped`: Both chevrons are grouped together on the left and right edges of the carousel.
   * - `edges`: Chevrons are placed on the far left and right edges of the carousel  (default).
   * - `center`: Both chevrons are centered vertically on the left and right sides of the carousel.
   * - `center-overlay`: Both chevrons are centered vertically and horizontally in an overlay on top of the carousel content.
   * - `description`: Subheading or description for the carousel that appears below the heading-- only displays if heading is set.
   * - `heading`: Descriptive heading for the carousel that appears above the carousel content.
   * - `loop`: Whether the carousel should loop back to the first slide after reaching the last slide.
   * - `nav-overlay`/`navOverlay`: Whether the navigation controls should be overlaid on the carousel content.
   * - `nav-top`/`navTop`: Whether the navigation controls should be on top of the carousel content.
   * - `peek`: Whether the carousel should peek at the next slide.
   * - `dir`: The dir global attribute is an enumerated attribute that indicates the directionality of the element's text.
   *
   * ## Events
   *
   * Events that will be emitted by the component.
   *
   * - `navigation`: when slides change, regardless of source; includes the new activeSlide value
   * - `paused`: when the user pauses the slideshow, if it was being auto played
   * - `played`: when the user plays the slideshow, if autoplay was previously active
   * - `ready`: Emitted when the component is ready.
   *
   * ## Slots
   *
   * Areas where markup can be added to the component.
   *
   * - `default`: Contains the carousel items (`<fui-carousel-item>`), which are the individual slides of the carousel.
   * - `nav`: Contains the carousel navigation element (`fui-carousel-nav`)
   *
   * ## CSS Custom Properties
   *
   * CSS variables available for styling the component.
   *
   * - `--carousel-height`: The height of the carousel. (default: `undefined`)
   * - `--carousel-nav-gap`: The gap between items in the navigation bar. (default: `undefined`)
   * - `--carousel-nav-background`: The background color of the navigation bar in overlay mode. (default: `undefined`)
   * - `--carousel-heading-font-size`: The font size of the carousel heading. (default: `undefined`)
   * - `--carousel-description-font-size`: The font size of the carousel description. (default: `undefined`)
   * - `--chevron-border-radius`: The border radius of the chevron buttons. (default: `undefined`)
   * - `--chevron-padding-x`: The horizontal padding of the chevron buttons. (default: `undefined`)
   * - `--chevron-padding-y`: The vertical padding of the chevron buttons. (default: `undefined`)
   *
   * ## CSS Parts
   *
   * Custom selectors for styling elements within the component.
   *
   * - `chevron-left`: The left chevron navigation button.
   * - `chevron-right`: The right chevron navigation button.
   * - `description`: The carousel description element.
   * - `heading`: The carousel heading element.
   * - `heading-container`: The container for the carousel heading.
   * - `nav`: The navigation container containing chevrons, nav component, and play/pause.
   * - `play-pause`: The play/pause button for autoplay.
   * - `slides-container`: The container for the carousel slides.
   * - `track`: The scrolling track that contains all slides.
   */
  "fui-carousel": Partial<
    FluentCarouselProps &
      FluentCarouselSolidJsProps &
      BaseProps<FluentCarousel> &
      BaseEvents
  >;

  /**
   * Small animated activity indicator used by chain-of-thought and other components.
   *
   * ## Attributes & Properties
   *
   * Component attributes and properties that can be applied to the element or by using JavaScript.
   *
   * - `dir`: The dir global attribute is an enumerated attribute that indicates the directionality of the element's text.
   *
   * ## Events
   *
   * Events that will be emitted by the component.
   *
   * - `ready`: Emitted when the component is ready.
   */
  "fui-chain-of-thought-indicator": Partial<
    FluentChainOfThoughtIndicatorProps &
      FluentChainOfThoughtIndicatorSolidJsProps &
      BaseProps<FluentChainOfThoughtIndicator> &
      BaseEvents
  >;

  /**
   * A chain of thought item represents a single step in a chain of thought sequence.
   * It displays an activity icon, header text, content description, and optionally interstitial text.
   *
   * ## Attributes & Properties
   *
   * Component attributes and properties that can be applied to the element or by using JavaScript.
   *
   * - `active`: Whether this item is in progress and should display the progress indicator
   * - `content`: The content/step description for this item
   * - `header-text`/`headerText`: The header text for this step
   * - `interstitial-text`/`interstitialText`: Text that will show inside a muted container below the content after a search icon
   * - `dir`: The dir global attribute is an enumerated attribute that indicates the directionality of the element's text.
   *
   * ## Events
   *
   * Events that will be emitted by the component.
   *
   * - `ready`: Emitted when the component is ready.
   *
   * ## Slots
   *
   * Areas where markup can be added to the component.
   *
   * - `content`: To optionally use instead of the content attribute
   * - `header-text`: To optionally use instead of the header-text attribute
   * - `interstitial-text`: To optionally use instead of the interstitial-text attribute
   *
   * ## CSS Parts
   *
   * Custom selectors for styling elements within the component.
   *
   * - `item-content`: The main content/step description
   * - `item-header-icon`: The activity icon
   * - `item-header-text`: The header text
   * - `item-interstitial-container`: The container for interstitial text
   * - `item-interstitial-icon`: The search/magnifying glass icon
   * - `item-interstitial-text`: The interstitial text content
   */
  "fui-chain-of-thought-item": Partial<
    FluentChainOfThoughtItemProps &
      FluentChainOfThoughtItemSolidJsProps &
      BaseProps<FluentChainOfThoughtItem> &
      BaseEvents
  >;

  /**
   * A chain of thought component that displays a sequence of steps or thoughts.
   * It can be collapsed to show only the current step, or expanded to show all steps.
   *
   * ## Attributes & Properties
   *
   * Component attributes and properties that can be applied to the element or by using JavaScript.
   *
   * - `current-step`/`currentStep`: The description of the current step (shown when collapsed)
   * - `expanded`: Controls whether the chain of thought list is visible
   * - `header-text`/`headerText`: The header text describing the current step or activity
   * - `progress-message`/`progressMessage`: The message to announce to screen readers indicating the current progress
   * - `progress-state`/`progressState`: Determines whether the Chain of Thought is currently in progress or finished
   * - `dir`: The dir global attribute is an enumerated attribute that indicates the directionality of the element's text.
   *
   * ## Events
   *
   * Events that will be emitted by the component.
   *
   * - `expand-change`: Triggered when the expanded value changes
   * - `ready`: Emitted when the component is ready.
   *
   * ## Slots
   *
   * Areas where markup can be added to the component.
   *
   * - `(default)`: Intended for instances of fui-chain-of-thought-item
   * - `current-step`: To optionally use instead of the current-step attribute
   * - `header-text`: To optionally use instead of the header-text attribute
   *
   * ## Methods
   *
   * Methods that can be called to access component functionality.
   *
   * - `collapse() => void`: Collapse the chain of thought
   * - `expand() => void`: Expand the chain of thought
   * - `toggle() => void`: Toggle the expanded state
   *
   * ## CSS Parts
   *
   * Custom selectors for styling elements within the component.
   *
   * - `chain-caret`: The caret icon
   * - `chain-current-step`: The current step description text
   * - `chain-expanded-panel`: The panel containing chain items when expanded
   * - `chain-header`: The header row of the collapsed chain
   * - `chain-header-icon`: The activity icon in the header
   * - `chain-header-text`: The header text
   */
  "fui-chain-of-thought": Partial<
    FluentChainOfThoughtProps &
      FluentChainOfThoughtSolidJsProps &
      BaseProps<FluentChainOfThought> &
      BaseEvents
  >;

  /**
   * Checkboxes give people a way to select one or more items from a group, or switch between two mutually exclusive options (checked or unchecked).
   *
   * ## Attributes & Properties
   *
   * Component attributes and properties that can be applied to the element or by using JavaScript.
   *
   * - `shape`: The shape of the checkbox.
   * - `size`: The size of the checkbox.
   * - `autofocus`: Focus on the input on page load.
   * - `checked`: Draws the checkbox in a checked state.
   * - `dir`: The dir global attribute is an enumerated attribute that indicates the directionality of the element's text.
   * - `disabled`: Disables the input.
   * - `error-message`/`errorMessage`: The input's error message.
   * - `help-text`/`helpText`: The input's help text. Alternatively, you can use the help-text slot.
   * - `hide-label`/`hideLabel`: Hides the input label and help text.
   * - `indeterminate`: Draws the checkbox in an indeterminate state.
   * - `invalid`: This will be true when the control is in an invalid state. Validity is determined by the `required` prop.
   * - `label`: The input's label. If you need to display HTML, you can use the `label` slot instead.
   * - `label-position`/`labelPosition`: The position of the label
   * - `name`: The input's name attribute.
   * - `readonly`: Makes the input readonly.
   * - `required`: Makes the input a required field.
   * - `value`: The input's value attribute.
   * - `validationMessage`: Gets the current validation message, if one exists. (property only) (readonly)
   * - `validity`: Gets the validity of the input. (property only) (readonly)
   *
   * ## Events
   *
   * Events that will be emitted by the component.
   *
   * - `blur`: Emitted when the control loses focus.
   * - `change`: Emitted when the control's checked state changes.
   * - `focus`: Emitted when the control gains focus.
   * - `input`: Emitted when the value of the control changes.
   * - `ready`: Emitted when the component is ready.
   *
   * ## Slots
   *
   * Areas where markup can be added to the component.
   *
   * - `(default)`: Used for the label.
   *
   * ## Methods
   *
   * Methods that can be called to access component functionality.
   *
   * - `checkValidity() => boolean | undefined`: Checks for validity but doesn't report a validation message when invalid.
   * - `reportValidity() => boolean | undefined`: Checks for validity and shows the browser's validation message if the control is invalid.
   * - `setCustomValidity(message = '') => void`: Sets a custom validation message.
   *
   * ## CSS Custom Properties
   *
   * CSS variables available for styling the component.
   *
   * - `--checkbox-active-bg-color-checked`: The background color when checked and active. (default: `undefined`)
   * - `--checkbox-active-border-color-checked`: The border color when checked and active. (default: `undefined`)
   * - `--checkbox-active-border-color-unchecked`: The border color when unchecked and active. (default: `undefined`)
   * - `--checkbox-active-fg-color`: The foreground color when active. (default: `undefined`)
   * - `--checkbox-bg-color`: The background color of the checkbox. (default: `undefined`)
   * - `--checkbox-bg-color-checked`: The background color when checked. (default: `undefined`)
   * - `--checkbox-border-color-checked`: The border color when checked. (default: `undefined`)
   * - `--checkbox-border-radius`: The border radius of the checkbox. (default: `undefined`)
   * - `--checkbox-disabled-border-color`: The border color when disabled. (default: `undefined`)
   * - `--checkbox-disabled-fg-color`: The foreground color when disabled. (default: `undefined`)
   * - `--checkbox-fg-color`: The foreground color of the checkbox. (default: `undefined`)
   * - `--checkbox-fg-color-checked`: The foreground color when checked. (default: `undefined`)
   * - `--checkbox-hover-bg-color-checked`: The background color when checked and hovered. (default: `undefined`)
   * - `--checkbox-hover-border-color-checked`: The border color when checked and hovered. (default: `undefined`)
   * - `--checkbox-hover-border-color-unchecked`: The border color when unchecked and hovered. (default: `undefined`)
   * - `--checkbox-hover-fg-color`: The foreground color when hovered. (default: `undefined`)
   * - `--checkbox-icon-size`: The size of the checkbox icon. (default: `undefined`)
   * - `--checkbox-size`: The size of the checkbox control. (default: `undefined`)
   * - `--checkbox-active-bg-color-unchecked`: Background color when unchecked and active. (default: `undefined`)
   * - `--checkbox-active-border-color`: Border color of checkbox when active. (default: `undefined`)
   * - `--checkbox-bg-color-unchecked`: The background color of the checkbox when unchecked. (default: `undefined`)
   * - `--checkbox-disabled-bg-color-checked`: Background color of checkbox when checked and disabled. (default: `undefined`)
   * - `--checkbox-disabled-bg-color-unchecked`: Background color of checkbox when unchecked and disabled. (default: `undefined`)
   * - `--checkbox-hover-bg-color-unchecked`: Background color when unchecked and hovered over. (default: `undefined`)
   * - `--checkbox-hover-border-color`: Border color of checkbox while being hovered over. (default: `undefined`)
   * - `--default-border`: Determines the border of the control. (default: `undefined`)
   * - `--form-control-bg-color`: Determines the background color for the control. (default: `undefined`)
   * - `--form-control-border-radius`: Determines the border radius of the control. (default: `undefined`)
   * - `--form-control-disabled-bg-color`: Determines the disabled input background color. (default: `undefined`)
   * - `--form-control-disabled-border-color`: Determines the disabled input border color. (default: `undefined`)
   * - `--form-control-disabled-fg-color`: Determines the disabled input foreground color. (default: `undefined`)
   * - `--form-control-disabled-opacity`: Determines the disabled input opacity. (default: `undefined`)
   * - `--form-control-fg-color`: Determines the control text color. (default: `undefined`)
   * - `--form-control-focus-border-color`: Determines the focused control border color. (default: `undefined`)
   * - `--form-control-font-size`: Determines the font size. (default: `undefined`)
   * - `--form-control-help-text-fg-color`: Determines the help text color. (default: `undefined`)
   * - `--form-control-help-text-font-size`: Determines the help text font size. (default: `undefined`)
   * - `--form-control-help-text-font-weight`: Determines the help text font weight. (default: `undefined`)
   * - `--form-control-help-text-gap`: Determines the margin after help text. (default: `undefined`)
   * - `--form-control-icon-gap`: Determines the margin between start/end icons and the input. (default: `undefined`)
   * - `--form-control-input-height`: Determines the input height. (default: `undefined`)
   * - `--form-control-invalid-border-color`: Determines the error border color. (default: `undefined`)
   * - `--form-control-invalid-message-fg-color`: Determines the error text color. (default: `undefined`)
   * - `--form-control-invalid-message-font-size`: Determines the error message font size. (default: `undefined`)
   * - `--form-control-label-fg-color`: Determines the label color. (default: `undefined`)
   * - `--form-control-label-font-size`: Determines the label font size. (default: `undefined`)
   * - `--form-control-label-font-weight`: Determines the label font weight. (default: `undefined`)
   * - `--form-control-label-gap`: Determines the margin between label and the control. (default: `undefined`)
   * - `--form-control-label-required-indicator-gap`: Determines the margin between the required indicator and the label. (default: `undefined`)
   * - `--form-control-padding-x`: Determines the inline padding within the input element. (default: `undefined`)
   * - `--form-control-padding-y`: Determines the input block padding within the input element. (default: `undefined`)
   * - `--form-control-placeholder-color`: Determines the placeholder text color. (default: `undefined`)
   * - `--form-control-range-thumb-size`: Determines thumb size when the input type is range. (default: `undefined`)
   * - `--form-control-range-track-margin-top`: Determines the margin-top of the track when the input type is range. (default: `undefined`)
   * - `--form-control-range-track-size`: Determines track size when the input type is range. (default: `undefined`)
   *
   * ## CSS Parts
   *
   * Custom selectors for styling elements within the component.
   *
   * - `checkbox`: HTML label element, whose purpose is to aid with styling.
   * - `checkbox-base`: The checkbox's base wrapper.
   * - `checkbox-control`: Checkbox visual representation as a span.
   * - `checkbox-label`: The checkbox's label.
   * - `checkbox-visual-base`: Part who parent's the rendered checkbox as a span and its label.
   * - `form-control-error-text`: The error message container.
   * - `form-control-error-text-icon`: The error message icon.
   * - `form-control-error-text-message`: The error message text.
   * - `form-control-help-text`: The help text container.
   */
  "fui-checkbox": Partial<
    FluentCheckboxProps &
      FluentCheckboxSolidJsProps &
      BaseProps<FluentCheckbox> &
      BaseEvents
  >;

  /**
   * A 2D saturation/value color picking surface. Can be used standalone or nested inside `fui-color-picker`.
   *
   * ## Attributes & Properties
   *
   * Component attributes and properties that can be applied to the element or by using JavaScript.
   *
   * - `disabled`: undefined
   * - `hue`: undefined
   * - `shape`: undefined
   * - `dir`: The dir global attribute is an enumerated attribute that indicates the directionality of the element's text.
   * - `color`: undefined (property only)
   *
   * ## Events
   *
   * Events that will be emitted by the component.
   *
   * - `change`: Fired on pointer release. Detail: `{ color, channel: 'area' }`
   * - `input`: Fired continuously while dragging. Detail: `{ color, channel: 'area' }`
   * - `ready`: Emitted when the component is ready.
   *
   * ## CSS Parts
   *
   * Custom selectors for styling elements within the component.
   *
   * - `color-area`: The saturation/value surface.
   * - `thumb`: The draggable position indicator.
   */
  "fui-color-area": Partial<
    FluentColorAreaProps &
      FluentColorAreaSolidJsProps &
      BaseProps<FluentColorArea> &
      BaseEvents
  >;

  /**
   * Coordinates color subcontrols (area/sliders), owns canonical HSV state,
   * and emits picker-level color events.
   *
   * ## Attributes & Properties
   *
   * Component attributes and properties that can be applied to the element or by using JavaScript.
   *
   * - `disabled`: undefined
   * - `shape`: undefined
   * - `dir`: The dir global attribute is an enumerated attribute that indicates the directionality of the element's text.
   * - `color`: undefined (property only)
   * - `defaultColor`: undefined (property only)
   *
   * ## Events
   *
   * Events that will be emitted by the component.
   *
   * - `color-change`: Fired on commit and reset. Detail: `{ color, channel? }`
   * - `color-input`: Fired continuously during interaction. Detail: `{ color, channel? }`
   * - `ready`: Emitted when the component is ready.
   *
   * ## Slots
   *
   * Areas where markup can be added to the component.
   *
   * - `(default)`: One `fui-color-area`, one or more `fui-color-slider`, and optionally one `fui-alpha-slider`.
   * - `help-text`: Supplementary description rendered below the picker.
   * - `label`: Accessible label content for the picker group.
   *
   * ## Methods
   *
   * Methods that can be called to access component functionality.
   *
   * - `reset() => void`: Restore to defaultColor if set, otherwise restore to initial snapshot.
   * Emits `color-change` without channel (programmatic origin).
   *
   * ## CSS Custom Properties
   *
   * CSS variables available for styling the component.
   *
   * - `--color-picker-gap`: Spacing between the area and sliders. (default: `undefined`)
   * - `--color-picker-thumb-size`: Diameter of child thumbs. (default: `undefined`)
   * - `--color-picker-border-radius`: Corner radius when shape is rounded. (default: `undefined`)
   *
   * ## CSS Parts
   *
   * Custom selectors for styling elements within the component.
   *
   * - `color-picker-base`: Host wrapper.
   * - `color-picker-body`: Container around area and sliders.
   * - `color-picker-help-text`: Help-text slot container.
   * - `color-picker-label`: Label slot container.
   */
  "fui-color-picker": Partial<
    FluentColorPickerProps &
      FluentColorPickerSolidJsProps &
      BaseProps<FluentColorPicker> &
      BaseEvents
  >;

  /**
   * A single-channel range slider for hue, saturation, or value. Can be used standalone or nested inside `fui-color-picker`.
   *
   * ## Attributes & Properties
   *
   * Component attributes and properties that can be applied to the element or by using JavaScript.
   *
   * - `channel`: undefined
   * - `disabled`: undefined
   * - `shape`: undefined
   * - `dir`: The dir global attribute is an enumerated attribute that indicates the directionality of the element's text.
   * - `color`: undefined (property only)
   *
   * ## Events
   *
   * Events that will be emitted by the component.
   *
   * - `change`: Fired on commit. Detail: `{ color, channel }`
   * - `input`: Fired continuously while dragging. Detail: `{ color, channel }`
   * - `ready`: Emitted when the component is ready.
   *
   * ## CSS Parts
   *
   * Custom selectors for styling elements within the component.
   *
   * - `slider`: The native range input.
   */
  "fui-color-slider": Partial<
    FluentColorSliderProps &
      FluentColorSliderSolidJsProps &
      BaseProps<FluentColorSlider> &
      BaseEvents
  >;

  /**
   * Combobox option group is a child component of combobox that groups related options together.
   * It functions like the HTML <optgroup> element.
   *
   * ## Attributes & Properties
   *
   * Component attributes and properties that can be applied to the element or by using JavaScript.
   *
   * - `disabled`: Whether the option group is disabled
   * - `label`: The label for the option group
   * - `dir`: The dir global attribute is an enumerated attribute that indicates the directionality of the element's text.
   *
   * ## Events
   *
   * Events that will be emitted by the component.
   *
   * - `ready`: Emitted when the component is ready.
   *
   * ## Slots
   *
   * Areas where markup can be added to the component.
   *
   * - `(default)`: Default slot for combobox-option children
   *
   * ## CSS Parts
   *
   * Custom selectors for styling elements within the component.
   *
   * - `group`: The option group container
   * - `label`: The group label
   */
  "fui-combobox-option-group": Partial<
    FluentComboboxOptionGroupProps &
      FluentComboboxOptionGroupSolidJsProps &
      BaseProps<FluentComboboxOptionGroup> &
      BaseEvents
  >;

  /**
   * Combobox option is a child component of combobox that represents a single selectable option.
   * It allows arbitrary HTML/component children for rich option content.
   *
   * ## Attributes & Properties
   *
   * Component attributes and properties that can be applied to the element or by using JavaScript.
   *
   * - `disabled`: Whether the option is disabled
   * - `multiple`: Whether the parent combobox is in multiselect mode (set by parent)
   * - `text`: Optional text label when not using slot content
   * - `value`/`_internalValue`: The value of the option (what gets selected)
   * - `dir`: The dir global attribute is an enumerated attribute that indicates the directionality of the element's text.
   * - `value`: Set the value explicitly (property only)
   *
   * ## Events
   *
   * Events that will be emitted by the component.
   *
   * - `ready`: Emitted when the component is ready.
   *
   * ## Slots
   *
   * Areas where markup can be added to the component.
   *
   * - `(default)`: Default slot for option content (rich HTML/components)
   *
   * ## CSS Custom Properties
   *
   * CSS variables available for styling the component.
   *
   * - `--combobox-option-height`: Height of the option (default: 32px) (default: `undefined`)
   * - `--combobox-option-hover-bg`: Background color on hover (default: `undefined`)
   *
   * ## CSS Parts
   *
   * Custom selectors for styling elements within the component.
   *
   * - `option`: The option container
   */
  "fui-combobox-option": Partial<
    FluentComboboxOptionProps &
      FluentComboboxOptionSolidJsProps &
      BaseProps<FluentComboboxOption> &
      BaseEvents
  >;

  /**
   * A combobox combines a text field with a dropdown list, allowing users to select from a list of options or enter a custom value.
   *
   * ## Attributes & Properties
   *
   * Component attributes and properties that can be applied to the element or by using JavaScript.
   *
   * - `clearable`: Whether the combobox shows a clear button
   * - `freeform`: Allows users to enter their own value rather than selecting from available options
   * - `label`: The combo box's label. If you need to display HTML, you can use the `label` slot instead.
   * - `list-size`/`listSize`: The number of options visible in the list at one time
   * - `multiple`: Indicates that multiple options can be selected in the list
   * - `open`: Whether the dropdown is open
   * - `selectedOptions`: Array of selected option values (only used in multiple mode)
   * - `autocomplete`: undefined (property only)
   * - `type`: undefined (property only)
   *
   * ## Events
   *
   * Events that will be emitted by the component.
   *
   * - `clear`: Dispatched when the clear button is activated
   * - `filter`: Dispatched when the user types to filter the options
   *
   * ## Slots
   *
   * Areas where markup can be added to the component.
   *
   * - `(default)`: Default slot for combobox options
   * - `end`: Content to be placed at the end of the combobox
   * - `help-text`: The combobox's help text. Alternatively, you can use the help-text prop.
   * - `label`: The combobox's label. Alternatively, you can use the label prop.
   * - `start`: Content to be placed at the start of the combobox
   *
   * ## Methods
   *
   * Methods that can be called to access component functionality.
   *
   * - `hide() => void`: Hide the dropdown
   * - `show() => void`: Show the dropdown
   * - `toggle() => void`: Toggle the dropdown visibility
   *
   * ## CSS Custom Properties
   *
   * CSS variables available for styling the component.
   *
   * - `--combobox-listbox-max-height`: Maximum height of the dropdown listbox (default: 300px) (default: `undefined`)
   * - `--combobox-listbox-bg-color`: Background color of the listbox (default: `undefined`)
   * - `--combobox-listbox-border-color`: Border color of the listbox (default: `undefined`)
   * - `--combobox-option-padding`: Padding of each option (default: `undefined`)
   * - `--combobox-option-height`: Height of each option (default: 32px) (default: `undefined`)
   * - `--combobox-option-hover-bg`: Background color of hovered option (default: `undefined`)
   * - `--combobox-option-selected-bg`: Background color of selected option (default: `undefined`)
   * - `--combobox-option-highlighted-bg`: Background color of highlighted option (keyboard navigation) (default: `undefined`)
   * - `--combobox-option-fg-color`: Text color of options (default: `undefined`)
   * - `--combobox-option-selected-fg-color`: Text color of selected options (default: `undefined`)
   *
   * ## CSS Parts
   *
   * Custom selectors for styling elements within the component.
   *
   * - `clear-button`: The clear button
   * - `combobox-chevron`: The dropdown chevron icon
   * - `combobox-listbox`: The listbox container
   * - `dismiss-icon`: The dismiss icon
   * - `end`: Container for end slot.
   * - `input`: The native input element.
   * - `input-base`: The component's base wrapper.
   * - `input-control`: The wrapper for start, input, and end.
   * - `input-label`: The label.
   * - `start`: Container for start slot.
   */
  "fui-combobox": Partial<
    FluentComboboxProps &
      FluentComboboxSolidJsProps &
      BaseProps<FluentCombobox> &
      BaseEvents
  >;

  /**
   *
   *
   * ## Attributes & Properties
   *
   * Component attributes and properties that can be applied to the element or by using JavaScript.
   *
   * - `collapse-all-rows-label`/`collapseAllRowsLabel`: Label for the "collapse all rows" button.
   * - `collapse-row-label`/`collapseRowLabel`: Label for the "collapse row" button.
   * - `expand-all-rows-label`/`expandAllRowsLabel`: Label for the "expand all rows" button.
   * - `expand-on-click`/`expandOnClick`: Enables expanding/collapsing a row when clicking it.
   * - `expand-row-label`/`expandRowLabel`: Label for the "expand row" button.
   * - `fixed-column`/`fixedColumn`: Fixes the first column to the left of the screen when table is scrolled.
   * - `fixed-heading`/`fixedHeading`: Fixes the table headings to the top of the screen when table is scrolled.
   * - `fixed-placement`/`fixedPlacement`: Enable this option to prevent the select options dropdown from being clipped when the component is placed inside a container with `overflow: auto|hidden|scroll`.
   * - `hide-select-all`/`hideSelectAll`: Hide the "select all" checkbox.
   * - `label`: Used to provide screen readers with a label for the data grid.
   * - `lazy`: Enables lazy loading behavior.
   * - `loading`: Puts table in a loading state.
   * - `more-options-label`/`moreOptionsLabel`: Label for the "more options" dropdown.
   * - `no-results-label`/`noResultsLabel`: String displayed when no results are found.
   * - `no-scroll`/`noScroll`: Turns off internal scrollbars. Use this if you want to handle overflow scrolling outside of the table. Make sure to handle both vertical and horizontal scrolling.
   * - `select`: Shows checkbox or radio control on each row and a "select all" checkbox in header if 'multiple' is selected.
   * - `select-all`/`selectAll`: Toggles the "select all" checkbox when `select` is set to "multiple".
   * - `select-all-indeterminate`/`selectAllIndeterminate`: Set the "select all" checkbox to indeterminate state.
   * - `select-all-label`/`selectAllLabel`: Label for the bulk select checkbox.
   * - `select-on-click`/`selectOnClick`: Enables toggling selection when clicking the row.
   * - `select-row-label`/`selectRowLabel`: Label for the row selection checkbox.
   * - `sort-by`/`sortBy`: Field that data is sorted by.
   * - `sort-descending`/`sortDescending`: Indicates if field is sorted descending.
   * - `dir`: The dir global attribute is an enumerated attribute that indicates the directionality of the element's text.
   * - `bulkSelectOptions`: Used to generate custom selections in a multiselect table (property only)
   * - `columns`: The table columns and their configuration. (property only)
   * - `loadChildren`: When lazy loading is on, set this function to return a promise that resolves to an array of child rows for the
   * provided parent row. (property only)
   * - `rows`: The table rows and their configuration. (property only)
   * - `selectedRows`: Gets all rows that are currently selected. (property only) (readonly)
   *
   * ## Events
   *
   * Events that will be emitted by the component.
   *
   * - `after-row-collapse`: Emitted after a row collapses.
   * - `after-row-expand`: Emitted after a row expands and children are loaded.
   * - `bulk-select`: Emitted when a bulk-select option is clicked.
   * - `expand-all-change`: Emitted when a expand all toggle is clicked.
   * - `ready`: Emitted when the component has completed its initial render.
   * - `row-collapse`: Emitted when a row collapses.
   * - `row-expand`: Emitted when a row expands.
   * - `row-invoke`: Emitted when a row is clicked or enter key is pressed on it.
   * - `row-select-change`: Emitted when selectable row is toggled.
   * - `select-all-change`: Emitted when "select all" checkbox is toggled.
   * - `sort`: Emitted when a sortable column header is clicked.
   *
   * ## Slots
   *
   * Areas where markup can be added to the component.
   *
   * - `data-grid-controls`: This will position the command bar and search controls above the data-grid.
   * - `no-records`: This is a placeholder for the content displayed when no items are displayed in the data-grid.
   * - `pagination`: This will position a pagination control below the data-grid.
   *
   * ## CSS Parts
   *
   * Custom selectors for styling elements within the component.
   *
   * - `no-records`: Controls styles for empty records message container.
   * - `table-body`: Allows for custom styles in data grid table body.
   * - `table-head`: Allows for custom styles in data grid table heading.
   */
  "fui-data-grid": Partial<
    FluentDataGridProps &
      FluentDataGridSolidJsProps &
      BaseProps<FluentDataGrid> &
      BaseEvents
  >;

  /**
   * Dialog is a window overlaid on either the primary window or another dialog window. Windows under a modal dialog are inert. That is, users cannot interact with content outside an active dialog window. Inert content outside an active dialog is typically visually obscured or dimmed so it is difficult to discern, and in some implementations, attempts to interact with the inert content cause the dialog to close.
   *
   * ## Attributes & Properties
   *
   * Component attributes and properties that can be applied to the element or by using JavaScript.
   *
   * - `size`: The size of the dialog when the `position` is not center.
   * - `trap-focus`/`trapFocus`: Keeps keyboard focus within the dialog while it is open.
   * - `alert`: Indicates whether the dialog can only be closed programmatically or by clicking the close button.
   * - `close-button-label`/`closeButtonLabel`: The label for the close button.
   * - `dir`: The dir global attribute is an enumerated attribute that indicates the directionality of the element's text.
   * - `heading`: The optional header of the dialog.
   * - `hide-close-button`/`hideCloseButton`: Hides the close button when it is not focused.
   * - `no-header`/`noHeader`: Removes the header. This will also remove the default close button. If using prevent default on dialog-request-close please provide a way for the user to close the dialog.
   * - `open`: Indicates whether or not the component is open. Can be used in lieu of show/hide methods.
   * - `position`: Position of the dialog.
   *
   * ## Events
   *
   * Events that will be emitted by the component.
   *
   * - `dialog-after-hide`: Emitted after the dialog closes and all transitions are complete.
   * - `dialog-after-show`: Emitted after the dialog opens and all transitions are complete.
   * - `dialog-hide`: Emitted when the dialog closes.
   * - `dialog-request-close`: Emitted when the user attempts to close the dialog. If the event is canceled, the dialog will not close.
   * - `dialog-show`: Emitted when the dialog opens.
   * - `ready`: Emitted when the component is ready.
   *
   * ## Slots
   *
   * Areas where markup can be added to the component.
   *
   * - `(default)`: The dialog's body.
   * - `actions`: The dialog's header actions, usually a back button.
   * - `footer`: The dialog's footer, usually one or more buttons representing various options.
   * - `heading`: The dialog's heading.
   *
   * ## Methods
   *
   * Methods that can be called to access component functionality.
   *
   * - `hide() => void`: Hides/closes the component.
   * - `show() => void`: Shows/opens the component.
   * - `toggle() => void`: Shows or hides the component depending on whether it is currently visible.
   *
   * ## CSS Custom Properties
   *
   * CSS variables available for styling the component.
   *
   * - `--dialog-backdrop-color`: The backdrop overlay color. (default: `undefined`)
   * - `--dialog-bg-color`: The background color of the dialog. (default: `undefined`)
   * - `--dialog-border-color`: The border color of the dialog. (default: `undefined`)
   * - `--dialog-border-radius`: The border radius of the dialog. (default: `undefined`)
   * - `--dialog-close-button-active-bg-color`: The close button background color when active. (default: `undefined`)
   * - `--dialog-close-button-active-fg-color`: The close button foreground color when active. (default: `undefined`)
   * - `--dialog-close-button-bg-color`: The close button background color. (default: `undefined`)
   * - `--dialog-close-button-border-color`: The close button border color. (default: `undefined`)
   * - `--dialog-close-button-border-radius`: The close button border radius. (default: `undefined`)
   * - `--dialog-close-button-fg-color`: The close button foreground color. (default: `undefined`)
   * - `--dialog-close-button-focus-bg-color`: The close button background color when focused. (default: `undefined`)
   * - `--dialog-close-button-focus-fg-color`: The close button foreground color when focused. (default: `undefined`)
   * - `--dialog-close-button-hover-bg-color`: The close button background color when hovered. (default: `undefined`)
   * - `--dialog-close-button-hover-fg-color`: The close button foreground color when hovered. (default: `undefined`)
   * - `--dialog-fg-color`: The foreground color of the dialog. (default: `undefined`)
   * - `--dialog-max-width`: The maximum width of the dialog. (default: `undefined`)
   * - `--dialog-padding-x`: The horizontal padding of the dialog. (default: `undefined`)
   * - `--dialog-padding-y`: The vertical padding of the dialog. (default: `undefined`)
   * - `--dialog-shadow`: The box shadow of the dialog. (default: `undefined`)
   * - `--dialog-size`: The current size of the dialog. (default: `undefined`)
   * - `--dialog-size-full`: The size of the dialog when the `size` is full. (default: `undefined`)
   * - `--dialog-size-large`: The size of the dialog when the `size` is large. (default: `undefined`)
   * - `--dialog-size-medium`: The size of the dialog when the `size` is medium. (default: `undefined`)
   * - `--dialog-size-small`: The size of the dialog when the `size` is small. (default: `undefined`)
   * - `--dialog-transition`: The transition applied to the dialog. (default: `undefined`)
   * - `--dialog-border-width`: border width of the dialog element. (default: `undefined`)
   * - `--dialog-close-button-active-border-color`: determines close button active border color. (default: `undefined`)
   * - `--dialog-close-button-border-width`: determines close button border width. (default: `undefined`)
   * - `--dialog-close-button-focus-border-color`: determines close button focus border color. (default: `undefined`)
   * - `--dialog-close-button-hover-border-color`: determines close button hover border color. (default: `undefined`)
   * - `--dialog-close-button-padding`: determines close X button padding. (default: `undefined`)
   * - `--dialog-footer-button-gap`: determines gap between buttons in the footer slot. (default: `undefined`)
   * - `--dialog-header-toolbar-gap`: determines gap between dialog header items. (default: `undefined`)
   * - `--dialog-margin-top`: determines dialog's top margin when it has a header or footer. (default: `undefined`)
   * - `--dialog-max-height`: determines dialog's max height. (default: `undefined`)
   * - `--dialog-toolbar-button-gap`: determines gap between buttons in the actions slot. (default: `undefined`)
   * - `--dialog-position-transition`: determines dialog's transform when position is set. (default: `undefined`)
   *
   * ## CSS Parts
   *
   * Custom selectors for styling elements within the component.
   *
   * - `dialog-actions`: The component's actions slot.
   * - `dialog-base`: The component's dialog element.
   * - `dialog-body`: The component's body slot.
   * - `dialog-close-button`: The component's close X button.
   * - `dialog-close-button-icon`: The close button icon.
   * - `dialog-footer`: The component's footer slot.
   * - `dialog-header`: The component's header slot.
   * - `dialog-header-base`: The component's header base.
   * - `dialog-toolbar`: The component's toolbar which contains action slot and close button.
   * - `dialog-wrapper`: The component's base wrapper.
   */
  "fui-dialog": Partial<
    FluentDialogProps &
      FluentDialogSolidJsProps &
      BaseProps<FluentDialog> &
      BaseEvents
  >;

  /**
   * Disclosure is used for composing collapsible components.
   *
   * ## Attributes & Properties
   *
   * Component attributes and properties that can be applied to the element or by using JavaScript.
   *
   * - `content-below`/`contentBelow`: Controls the expand direction of the component.
   * - `dir`: The dir global attribute is an enumerated attribute that indicates the directionality of the element's text.
   * - `open`: Indicates whether or not the component is open. Can be used in lieu of show/hide methods.
   *
   * ## Events
   *
   * Events that will be emitted by the component.
   *
   * - `disclosure-after-hide`: Emitted after the disclosure has hidden and all animations are complete.
   * - `disclosure-after-show`: Emitted after the disclosure has shown and all animations are complete.
   * - `disclosure-hide`: Emitted when the disclosure begins to hide.
   * - `disclosure-show`: Emitted when the disclosure begins to show.
   * - `ready`: Emitted when the component is ready.
   *
   * ## Slots
   *
   * Areas where markup can be added to the component.
   *
   * - `(default)`: default - Content to be toggled.
   * - `(default)`: trigger - Slot to provide a trigger to automatically toggle expandable region.
   *
   * ## Methods
   *
   * Methods that can be called to access component functionality.
   *
   * - `hide() => void`: Hides/closes the component.
   * - `show() => void`: Shows/opens the component.
   * - `toggle() => void`: Shows or hides the component depending on whether it is currently visible.
   *
   * ## CSS Custom Properties
   *
   * CSS variables available for styling the component.
   *
   * - `--disclosure-gap`: controls the space between the trigger and the expandable content. (default: `undefined`)
   * - `--disclosure-content-border`: controls the border styles of expanded region. (default: `undefined`)
   * - `--disclosure-content-border-radius`: controls the border styles of expanded region. (default: `undefined`)
   * - `--disclosure-bg-color`: controls the background color of the expanded region. (default: `undefined`)
   * - `--disclosure-fg-color`: controls the text color of the expanded region. (default: `undefined`)
   * - `--disclosure-closed-max-height`: controls the height of the collapsed region when it's closed (default is 0). (default: `undefined`)
   * - `--disclosure-opened-max-height`: controls the height of the collapsed region when it's opened. (default: `undefined`)
   * - `--disclosure-open-transition`: Transition for the content when opening. (default: `undefined`)
   * - `--disclosure-close-transition`: Transition for the content when closing, (default: `undefined`)
   *
   * ## CSS Parts
   *
   * Custom selectors for styling elements within the component.
   *
   * - `disclosure-base`: The component's base wrapper.
   * - `disclosure-content`: Wrapper around the main slotted content.
   */
  "fui-disclosure": Partial<
    FluentDisclosureProps &
      FluentDisclosureSolidJsProps &
      BaseProps<FluentDisclosure> &
      BaseEvents
  >;

  /**
   * Divider is a horizontal or vertical rule that separates content.
   *
   * ## Attributes & Properties
   *
   * Component attributes and properties that can be applied to the element or by using JavaScript.
   *
   * - `appearance`: A divider can have one of the preset appearances. When not specified, the divider has its default appearance.
   * - `align-content`/`alignContent`: Determines the alignment of the content within the divider.
   * - `dir`: The dir global attribute is an enumerated attribute that indicates the directionality of the element's text.
   * - `inset`: Adds padding to the beginning and end of the divider.
   * - `orientation`: The divider's orientation.
   * - `presentation`: Renders the divider as a presentational element instead of a content separator when set to true.
   *
   * ## Events
   *
   * Events that will be emitted by the component.
   *
   * - `ready`: Emitted when the component is ready.
   *
   * ## CSS Custom Properties
   *
   * CSS variables available for styling the component.
   *
   * - `--fui-divider-border`: The border style of the divider (overrides --divider-border). (default: `undefined`)
   * - `--divider-border`: The border style of the divider. (default: `undefined`)
   * - `--divider-padding`: The padding of the divider. (default: `undefined`)
   * - `--divider-text-gap`: The gap between the divider line and text content. (default: `undefined`)
   * - `--divider-text-offset`: The offset of the text content from center. (default: `undefined`)
   * - `--divider-inset`: The padding of the divider in the direction of the inset. (default: `undefined`)
   * - `--divider-vertical-min-height`: The minimum height of the divider when it is vertical. (default: `undefined`)
   *
   * ## CSS Parts
   *
   * Custom selectors for styling elements within the component.
   *
   * - `divider-line`: The divider's line.
   * - `divider-text`: The divider's text.
   */
  "fui-divider": Partial<
    FluentDividerProps &
      FluentDividerSolidJsProps &
      BaseProps<FluentDivider> &
      BaseEvents
  >;

  /**
   * The Drawer gives users a quick entry point to configuration and information. It should be used when retaining context is beneficial to users.
   *
   * ## Attributes & Properties
   *
   * Component attributes and properties that can be applied to the element or by using JavaScript.
   *
   * - `close-button-label`/`closeButtonLabel`: The label for the push pane close button.
   * - `heading`: The heading to display at the top of the pane opposite the close button.
   * - `hide-close-button`/`hideCloseButton`: Hides the close button when it is not focused.
   * - `inline`: Indicates whether or not the component is inline.
   * - `no-header`/`noHeader`: Removes the header. This will also remove the default close button. If using prevent default on drawer-request-close please provide a way for the user to close the drawer.
   * - `position`: Position of the dialog.
   * - `size`: Controls the size of the drawer.
   * - `dir`: The dir global attribute is an enumerated attribute that indicates the directionality of the element's text.
   * - `open`: Indicates whether or not the component is open. Can be used in lieu of show/hide methods.
   *
   * ## Events
   *
   * Events that will be emitted by the component.
   *
   * - `drawer-after-hide`: Emitted after the drawer closes and all transitions are complete.
   * - `drawer-after-show`: Emitted after the drawer opens and all transitions are complete.
   * - `drawer-hide`: Emitted when the drawer closes.
   * - `drawer-request-close`: Emitted when the user attempts to close the dialog. If the event is canceled, the dialog will not close.
   * - `drawer-show`: Emitted when the drawer opens.
   * - `ready`: Emitted when the component is ready.
   *
   * ## Methods
   *
   * Methods that can be called to access component functionality.
   *
   * - `hide() => void`: Hides/closes the component.
   * - `show() => void`: Shows/opens the component.
   * - `toggle() => void`: Shows or hides the component depending on whether it is currently visible.
   *
   * ## CSS Custom Properties
   *
   * CSS variables available for styling the component.
   *
   * - `--drawer-dialog-header-flex-direction`: The flex direction of the dialog header. (default: `undefined`)
   * - `--drawer-padding-x`: The padding on the x-axis of the drawer. (default: `undefined`)
   * - `--drawer-padding-y`: The padding on the y-axis of the drawer. (default: `undefined`)
   * - `--drawer-bg-color`: The background color of the drawer. (default: `undefined`)
   * - `--drawer-fg-color`: The foreground color of the drawer. (default: `undefined`)
   * - `--drawer-body-font-size`: The font size of the drawer body. (default: `undefined`)
   * - `--drawer-body-font-weight`: The font weight of the drawer body. (default: `undefined`)
   * - `--drawer-body-height`: The height of the drawer body. (default: `undefined`)
   * - `--drawer-body-line-height`: The line height of the drawer body. (default: `undefined`)
   * - `--drawer-header-font-size`: The font size of the drawer header. (default: `undefined`)
   * - `--drawer-header-font-weight`: The font weight of the drawer header. (default: `undefined`)
   * - `--drawer-header-line-height`: The line height of the drawer header. (default: `undefined`)
   * - `--drawer-body-spacing-top`: Spacing between drawer header and body. (default: `undefined`)
   * - `--drawer-dialog-toolbar-height`: The height of the dialog toolbar. (default: `undefined`)
   * - `--drawer-push-pane-body-margin-inline`: The margin on the inline axis of the push pane body. (default: `undefined`)
   * - `--drawer-push-pane-closed-button`: The display of the push pane close button. (default: `undefined`)
   * - `--drawer-dialog-backdrop-color`: The backdrop color of the dialog. (default: `undefined`)
   *
   * ## CSS Parts
   *
   * Custom selectors for styling elements within the component.
   *
   * - `drawer-inline`: The push pane element.
   * - `drawer-overlay`: The dialog element.
   */
  "fui-drawer": Partial<
    FluentDrawerProps &
      FluentDrawerSolidJsProps &
      BaseProps<FluentDrawer> &
      BaseEvents
  >;

  /**
   * feedback-buttons is a component that allows users to provide feedback on a page or component.
   *
   * ## Attributes & Properties
   *
   * Component attributes and properties that can be applied to the element or by using JavaScript.
   *
   * - `buttons`: Which buttons to include.
   * - `disabled`: Disables the feedback-buttons.
   * - `dislike-label`/`dislikeLabel`: Label for the "dislike" button for assistive devices. Defaults to text for "Dislike".
   * - `label`: Label for the feedback buttons group for assistive devices.
   * - `like-label`/`likeLabel`: Label for the "like" button for assistive devices. Defaults to text for "Like".
   * - `value`: Current feedback-buttons value.
   * - `dir`: The dir global attribute is an enumerated attribute that indicates the directionality of the element's text.
   *
   * ## Events
   *
   * Events that will be emitted by the component.
   *
   * - `feedback-buttons-change`: Event emitted when `value` is changed.
   * - `ready`: Emitted when the component is ready.
   *
   * ## Slots
   *
   * Areas where markup can be added to the component.
   *
   * - `dislike-icon`: The slot for the icon of the "dislike" feedback item.
   * - `dislike-icon-active`: The slot for the active icon of the "dislike" feedback item.
   * - `dislike-label`: The slot for the optional text label next to the "dislike" icon. (Defaults to a visually hidden element with the contents of the `dislike-label` attribute.)
   * - `like-icon`: The slot for the icon of the "like" feedback item.
   * - `like-icon-active`: The slot for the active icon of the "like" feedback item.
   * - `like-label`: The slot for the optional text label next to the "like" icon. (Defaults to a visually hidden element with the contents of the `like-label` attribute.)
   *
   * ## CSS Custom Properties
   *
   * CSS variables available for styling the component.
   *
   * - `--feedback-buttons-gap`: The gap between the feedback buttons. (default: `undefined`)
   * - `--feedback-buttons-icon-size`: Size of icons. (default: `undefined`)
   *
   * ## CSS Parts
   *
   * Custom selectors for styling elements within the component.
   *
   * - `feedback-buttons-dislike-button`: The "dislike" button element.
   * - `feedback-buttons-dislike-icon`: The default "dislike" icon.
   * - `feedback-buttons-dislike-icon-active`: The default active "dislike" icon.
   * - `feedback-buttons-dislike-label`: The "dislike" visually hidden label element.
   * - `feedback-buttons-like-button`: The "like" button element.
   * - `feedback-buttons-like-icon`: The default "like" icon.
   * - `feedback-buttons-like-icon-active`: The default active "like" icon.
   * - `feedback-buttons-like-label`: The "like" visually hidden label element.
   */
  "fui-feedback-buttons": Partial<
    FluentFeedbackButtonsProps &
      FluentFeedbackButtonsSolidJsProps &
      BaseProps<FluentFeedbackButtons> &
      BaseEvents
  >;

  /**
   * Fluent icon component.
   *
   * ## Attributes & Properties
   *
   * Component attributes and properties that can be applied to the element or by using JavaScript.
   *
   * - `selected`: Determines if selected icon is displayed - requires slotted `selected` slot or `selectedUrl` to be set
   * - `selected-name`/`selectedName`: The name of the selected icon to draw
   * - `selected-url`/`selectedUrl`: A string that points to a selected icon URL
   * - `dir`: The dir global attribute is an enumerated attribute that indicates the directionality of the element's text.
   * - `label`: Label of the icon for assertive technologies. This is required for accessibility.
   * - `name`: The name of the icon to draw.
   * - `url`: A string that points to an external SVG.
   *
   * ## Events
   *
   * Events that will be emitted by the component.
   *
   * - `icon-error`: Emitted when the icon fails to load.
   * - `icon-load`: Emitted when the icon has loaded.
   * - `ready`: Emitted when the component is ready.
   *
   * ## Slots
   *
   * Areas where markup can be added to the component.
   *
   * - `(default)`: Default slot for inline SVG content.
   * - `selected`: Slot for a selected-state icon element.
   *
   * ## CSS Parts
   *
   * Custom selectors for styling elements within the component.
   *
   * - `icon-base`: The base wrapper of the icon.
   */
  "fui-icon": Partial<
    FluentIconProps &
      FluentIconSolidJsProps &
      BaseProps<FluentIcon> &
      BaseEvents
  >;

  /**
   * Input allows the user to enter and edit text.
   *
   * ## Attributes & Properties
   *
   * Component attributes and properties that can be applied to the element or by using JavaScript.
   *
   * - `appearance`: Controls the appearance of the input.
   * - `size`: Controls the size of the input.
   * - `autocapitalize`: Controls whether and how text input is automatically capitalized as it is entered/edited by the user.
   * - `autocomplete`: Permission the user agent has to provide automated assistance in filling out form field values and the type of
   * information expected in the field.
   * - `autofocus`: Focus on the input on page load.
   * - `dir`: The dir global attribute is an enumerated attribute that indicates the directionality of the element's text.
   * - `disabled`: Disables the input.
   * - `enterkeyhint`: Used to customize the label or icon of the Enter key on virtual keyboards.
   * - `error-message`/`errorMessage`: The input's error message.
   * - `help-text`/`helpText`: The input's help text. Alternatively, you can use the help-text slot.
   * - `hide-label`/`hideLabel`: Hides the input label and help text.
   * - `inputmode`: Hints at the type of data that might be entered by the user while editing the element or its contents.
   * - `invalid`: This will be true when the control is in an invalid state. Validity is determined by the `required` prop.
   * - `label`: The input's label. If you need to display HTML, you can use the `label` slot instead.
   * - `label-position`/`labelPosition`: The position of the label
   * - `max`: The input's max attribute.
   * - `maxlength`: The input's maxlength attribute.
   * - `min`: The input's min attribute.
   * - `minlength`: The input's minlength attribute.
   * - `name`: The input's name attribute.
   * - `pattern`: A pattern to validate input against.
   * - `placeholder`: The input's placeholder text.
   * - `readonly`: Makes the input readonly.
   * - `required`: Makes the input a required field.
   * - `spellcheck`: Enables spell checking on the input.
   * - `step`: The input's step attribute.
   * - `type`: undefined
   * - `value`: The input's value attribute.
   * - `validationMessage`: Gets the current validation message, if one exists. (property only) (readonly)
   * - `validity`: Gets the validity of the input. (property only) (readonly)
   * - `valueAsDate`: Gets or sets the current value as a `Date` object. Only valid when `type` is `date`. (property only)
   * - `valueAsNumber`: Gets or sets the current value as a number. (property only)
   *
   * ## Events
   *
   * Events that will be emitted by the component.
   *
   * - `change`: Emitted when an alteration to the control's value is committed by the user.
   * - `input`: Emitted when the value is being changed by the user.
   * - `ready`: Emitted when the component is ready.
   *
   * ## Slots
   *
   * Areas where markup can be added to the component.
   *
   * - `(default)`: The options in the datalist.
   * - `end`: A presentational suffix icon or similar element.
   * - `label`: The input's label. Alternatively, you can use the label prop.
   * - `start`: A presentational prefix icon or similar element.
   *
   * ## Methods
   *
   * Methods that can be called to access component functionality.
   *
   * - `checkValidity() => boolean | undefined`: Checks for validity but doesn't report a validation message when invalid.
   * - `reportValidity() => boolean | undefined`: Checks for validity and shows the browser's validation message if the control is invalid.
   * - `setCustomValidity(message = '') => void`: Sets a custom validation message.
   *
   * ## CSS Custom Properties
   *
   * CSS variables available for styling the component.
   *
   * - `--input-focus-border-bottom-width`: The width of the border bottom when the input is focused. (default: `undefined`)
   * - `--input-border-bottom-radius`: The border radius of the bottom corners of the input. (default: `undefined`)
   * - `--input-range-active-bg-color`: The background color of the progress track and thumb when the input is active and the input type is `range`. (default: `undefined`)
   * - `--input-range-active-fg-color`: The foreground color of the progress track and thumb when the input is active and the input type is `range`. (default: `undefined`)
   * - `--input-range-disabled-bg-color`: The background color of the progress track and thumb when the input is disabled and the input type is `range`. (default: `undefined`)
   * - `--input-range-disabled-fg-color`: The foreground color of the progress track and thumb when the input is disabled and the input type is `range`. (default: `undefined`)
   * - `--input-range-hover-bg-color`: The background color of the progress track and thumb when the input is hovered and the input type is `range`. (default: `undefined`)
   * - `--input-range-hover-fg-color`: The foreground color of the progress track and thumb when the input is hovered and the input type is `range`. (default: `undefined`)
   * - `--input-range-progress-color`: The color of the slider's track that represents the selected range. (default: `undefined`)
   * - `--input-range-thumb-color`: The color of the slider's thumb. (default: `undefined`)
   * - `--input-range-track-color`: The color of the slider's track. (default: `undefined`)
   * - `--default-border`: Determines the border of the control. (default: `undefined`)
   * - `--form-control-bg-color`: Determines the background color for the control. (default: `undefined`)
   * - `--form-control-border-radius`: Determines the border radius of the control. (default: `undefined`)
   * - `--form-control-disabled-bg-color`: Determines the disabled input background color. (default: `undefined`)
   * - `--form-control-disabled-border-color`: Determines the disabled input border color. (default: `undefined`)
   * - `--form-control-disabled-fg-color`: Determines the disabled input foreground color. (default: `undefined`)
   * - `--form-control-disabled-opacity`: Determines the disabled input opacity. (default: `undefined`)
   * - `--form-control-fg-color`: Determines the control text color. (default: `undefined`)
   * - `--form-control-focus-border-color`: Determines the focused control border color. (default: `undefined`)
   * - `--form-control-font-size`: Determines the font size. (default: `undefined`)
   * - `--form-control-help-text-fg-color`: Determines the help text color. (default: `undefined`)
   * - `--form-control-help-text-font-size`: Determines the help text font size. (default: `undefined`)
   * - `--form-control-help-text-font-weight`: Determines the help text font weight. (default: `undefined`)
   * - `--form-control-help-text-gap`: Determines the margin after help text. (default: `undefined`)
   * - `--form-control-icon-gap`: Determines the margin between start/end icons and the input. (default: `undefined`)
   * - `--form-control-input-height`: Determines the input height. (default: `undefined`)
   * - `--form-control-invalid-border-color`: Determines the error border color. (default: `undefined`)
   * - `--form-control-invalid-message-fg-color`: Determines the error text color. (default: `undefined`)
   * - `--form-control-invalid-message-font-size`: Determines the error message font size. (default: `undefined`)
   * - `--form-control-label-fg-color`: Determines the label color. (default: `undefined`)
   * - `--form-control-label-font-size`: Determines the label font size. (default: `undefined`)
   * - `--form-control-label-font-weight`: Determines the label font weight. (default: `undefined`)
   * - `--form-control-label-gap`: Determines the margin between label and the control. (default: `undefined`)
   * - `--form-control-label-required-indicator-gap`: Determines the margin between the required indicator and the label. (default: `undefined`)
   * - `--form-control-padding-x`: Determines the inline padding within the input element. (default: `undefined`)
   * - `--form-control-padding-y`: Determines the input block padding within the input element. (default: `undefined`)
   * - `--form-control-placeholder-color`: Determines the placeholder text color. (default: `undefined`)
   * - `--form-control-range-thumb-size`: Determines thumb size when the input type is range. (default: `undefined`)
   * - `--form-control-range-track-margin-top`: Determines the margin-top of the track when the input type is range. (default: `undefined`)
   * - `--form-control-range-track-size`: Determines track size when the input type is range. (default: `undefined`)
   *
   * ## CSS Parts
   *
   * Custom selectors for styling elements within the component.
   *
   * - `end`: Container for end slot.
   * - `form-control-error-text`: The error message container.
   * - `form-control-error-text-icon`: The error message icon.
   * - `form-control-error-text-message`: The error message text.
   * - `form-control-help-text`: The help text container.
   * - `input`: The native input element.
   * - `input-base`: The component's base wrapper.
   * - `input-control`: The wrapper for start, input, and end.
   * - `input-label`: The label.
   * - `start`: Container for start slot.
   */
  "fui-input": Partial<
    FluentInputProps &
      FluentInputSolidJsProps &
      BaseProps<FluentInput> &
      BaseEvents
  >;

  /**
   * MenuGroup component that allows grouping of menu items with optional selection behavior.
   *
   * ## Attributes & Properties
   *
   * Component attributes and properties that can be applied to the element or by using JavaScript.
   *
   * - `dir`: The dir global attribute is an enumerated attribute that indicates the directionality of the element's text.
   * - `heading`: The heading text for the menu group.
   * - `select`: Determines if the elements inside the group are selectable as "single" (only one selected at a time) or "multiple" (checkbox behavior).
   *
   * ## Events
   *
   * Events that will be emitted by the component.
   *
   * - `menu-group-select`: Emitted when a menu item is selected within the group.
   * - `ready`: Emitted when the component is ready.
   *
   * ## Slots
   *
   * Areas where markup can be added to the component.
   *
   * - `(default)`: Default slot for menu items.
   * - `heading`: Slot for the group heading.
   *
   * ## CSS Custom Properties
   *
   * CSS variables available for styling the component.
   *
   * - `--menu-group-heading-padding-x`: The horizontal padding of the menu group heading. (default: `undefined`)
   * - `--menu-group-heading-padding-y`: The vertical padding of the menu group heading. (default: `undefined`)
   * - `--menu-group-heading-size`: The font size of the menu group heading. (default: `undefined`)
   * - `--menu-group-heading-weight`: The font weight of the menu group heading. (default: `undefined`)
   * - `--menu-group-heading-line-height`: The line height of the menu group heading. (default: `undefined`)
   * - `--menu-group-heading-margin`: The margin of the menu group heading. (default: `undefined`)
   * - `--menu-group-base-padding-x`: The horizontal padding of the menu group base. (default: `undefined`)
   * - `--menu-group-base-padding-y`: The vertical padding of the menu group base. (default: `undefined`)
   *
   * ## CSS Parts
   *
   * Custom selectors for styling elements within the component.
   *
   * - `menu-group-base`: The base wrapper for the menu group.
   * - `menu-group-heading`: The heading element for the menu group.
   */
  "fui-menu-group": Partial<
    FluentMenuGroupProps &
      FluentMenuGroupSolidJsProps &
      BaseProps<FluentMenuGroup> &
      BaseEvents
  >;

  /**
   * Menu items are used to compose menus and are intended to be used with the menu component.
   *
   * ## Attributes & Properties
   *
   * Component attributes and properties that can be applied to the element or by using JavaScript.
   *
   * - `checked`: Indicates whether the menu item is checked.
   * - `current`: Sets `aria-current` on the internal link.
   * - `dir`: The dir global attribute is an enumerated attribute that indicates the directionality of the element's text.
   * - `disabled`: Disables the emitted click event.
   * - `expanded`: Expands the menu item to reveal a submenu.
   * - `href`: When set, the underlying menu item will be rendered as an `<a>` with this `href` instead of a `<span>`.
   * - `role`: The role of the menu item.
   * - `sub-menu-placement`/`subMenuPlacement`: Controls the placement of the submenu popup.
   * - `target`: Tells the browser where to open the link. Only used when `href` is set.
   * - `hasSubmenu`: Indicates whether the menu item contains a submenu. (property only)
   *
   * ## Events
   *
   * Events that will be emitted by the component.
   *
   * - `expanded-change`: Emitted when the item's expanded state changes.
   * - `menu-item-change`: Emitted when the menu item is change.
   * - `ready`: Emitted when the component is ready.
   *
   * ## Slots
   *
   * Areas where markup can be added to the component.
   *
   * - `(default)`: The menu item's content.
   * - `anchor`: The anchor element when the menu item has a submenu.
   * - `checkbox-indicator`: The checkbox indicator icon.
   * - `end`: A presentational suffix icon or similar element.
   * - `radio-indicator`: The radio indicator icon.
   * - `start`: A presentational prefix icon or similar element.
   * - `trigger`: The trigger element when the menu item has a submenu.
   *
   * ## Methods
   *
   * Methods that can be called to access component functionality.
   *
   * - `click() => void`: Overrides the default click action for the menu item.
   *
   * ## CSS Custom Properties
   *
   * CSS variables available for styling the component.
   *
   * - `--menu-item-active-bg-color`: The background color when active. (default: `undefined`)
   * - `--menu-item-active-fg-color`: The foreground color when active. (default: `undefined`)
   * - `--menu-item-bg-color`: The background color of the menu item. (default: `undefined`)
   * - `--menu-item-border-radius`: The border radius of the menu item. (default: `undefined`)
   * - `--menu-item-disabled-bg-color`: The background color when disabled. (default: `undefined`)
   * - `--menu-item-disabled-fg-color`: The foreground color when disabled. (default: `undefined`)
   * - `--menu-item-fg-color`: The foreground color of the menu item. (default: `undefined`)
   * - `--menu-item-focus-outline-color`: The outline color when focused. (default: `undefined`)
   * - `--menu-item-focus-outline-offset`: The outline offset when focused. (default: `undefined`)
   * - `--menu-item-hover-bg-color`: The background color when hovered. (default: `undefined`)
   * - `--menu-item-hover-fg-color`: The foreground color when hovered. (default: `undefined`)
   * - `--menu-item-padding-x`: The horizontal padding of the menu item. (default: `undefined`)
   * - `--menu-item-padding-y`: The vertical padding of the menu item. (default: `undefined`)
   * - `--menu-item-submenu-item-icon-size`: Determines the size of the submenu icon. (default: `undefined`)
   * - `--menu-item-submenu-item-icon-rotation`: Determines the rotation of the submenu icon on expanded. (default: `undefined`)
   * - `--menu-item-margin-x`: Determines the inline margin of the menu item. (default: `undefined`)
   * - `--menu-item-input-container-width`: Determines the width of the input container. (default: `undefined`)
   * - `--menu-item-radio-bg-color`: Determines the background color of the radio indicator. (default: `undefined`)
   * - `--menu-item-radio-border-color`: Determines the border color of the radio indicator. (default: `undefined`)
   * - `--menu-item-radio-hover-bg-color`: Determines the background color of the radio indicator when hovered. (default: `undefined`)
   * - `--menu-item-radio-hover-border-color`: Determines the border color of the radio indicator when hovered. (default: `undefined`)
   * - `--menu-item-radio-active`: Determines the background color of the radio indicator when active. (default: `undefined`)
   * - `--menu-item-radio-active-border-color`: Determines the border color of the radio indicator when active. (default: `undefined`)
   * - `--menu-item-border-color`: -Determines the border color. (default: `undefined`)
   * - `--menu-item-hover-border-color`: Determines the border color when hovered. (default: `undefined`)
   * - `--menu-item-active-border-color`: Determines the border color when active. (default: `undefined`)
   * - `--menu-item-disabled-border-color`: Determines the border color when disabled. (default: `undefined`)
   * - `--menu-item-checkbox-icon-size`: Determines the size of the checkbox icon. (default: `undefined`)
   * - `--menu-item-input-size`: Determines the size of the input (checkbox or radio). (default: `undefined`)
   * - `--menu-item-input-hover-bg-color`: Determines the background color of the input container when hovered. (default: `undefined`)
   *
   * ## CSS Parts
   *
   * Custom selectors for styling elements within the component.
   *
   * - `menu-item-base`: The control's base.
   * - `menu-item-checkbox`: The control's checkbox.
   * - `menu-item-checkbox-container`: The control's checkbox container.
   * - `menu-item-checkbox-icon`: The control's checkbox icon.
   * - `menu-item-radio`: The control's radio.
   * - `menu-item-radio-container`: The control's radio container.
   * - `menu-item-radio-indicator`: The control's radio indicator.
   * - `menu-item-submenu-item-icon`: The control's submenu icon.
   * - `menu-item-submenu-item-icon-expanded`: The control's submenu icon when expanded.
   */
  "fui-menu-item": Partial<
    FluentMenuItemProps &
      FluentMenuItemSolidJsProps &
      BaseProps<FluentMenuItem> &
      BaseEvents
  >;

  /**
   * A menu list displays a list of actions. It is usually rendered inside of the Menu component.
   *
   * ## Attributes & Properties
   *
   * Component attributes and properties that can be applied to the element or by using JavaScript.
   *
   * - `dir`: The dir global attribute is an enumerated attribute that indicates the directionality of the element's text.
   * - `fixed-placement`/`fixedPlacement`: Prevents the menu from being clipped when the component is placed inside a container with `overflow` of 'auto', 'hidden' , or 'scroll'.
   * - `open`: Indicates whether or not the component is open. Can be used in lieu of show/hide methods.
   * - `placement`: The placement of the menu.
   * - `popup`: undefined (property only)
   *
   * ## Events
   *
   * Events that will be emitted by the component.
   *
   * - `menu-after-hide`: Emitted after the menu content closes and transitions are complete.
   * - `menu-after-show`: Emitted after the menu content is shown and transitions are complete.
   * - `menu-hide`: Emitted when the menu content closes.
   * - `menu-request-close`: Emitted when the user attempts to close the menu.
   * - `menu-show`: Emitted when the menu content is shown.
   * - `ready`: Emitted when the component has completed its initial render.
   *
   * ## Slots
   *
   * Areas where markup can be added to the component.
   *
   * - `(default)`: The menu items.
   * - `trigger`: The element which should toggle the menu.
   *
   * ## Methods
   *
   * Methods that can be called to access component functionality.
   *
   * - `getItems() => Array<HTMLElement>`: Gets the menu items.
   * - `hide() => void`: Hides/closes the component.
   * - `show() => void`: Shows/opens the component.
   * - `toggle() => void`: Shows or hides the component depending on whether it is currently visible.
   *
   * ## CSS Custom Properties
   *
   * CSS variables available for styling the component.
   *
   * - `--menu-bg-color`: The background color of the menu. (default: `undefined`)
   * - `--menu-border-radius`: The border radius of the menu. (default: `undefined`)
   * - `--menu-border-style`: The border style of the menu. (default: `undefined`)
   * - `--menu-min-width`: The minimum width of the menu. (default: `undefined`)
   * - `--menu-max-width`: The maximum width of the menu. (default: `undefined`)
   * - `--menu-popup-padding`: The padding inside the menu popup. (default: `undefined`)
   * - `--menu-shadow`: The box shadow of the menu. (default: `undefined`)
   * - `--menu-border-color`: The border color of the menu. (default: `undefined`)
   * - `--menu-border-width`: The border width of the menu. (default: `undefined`)
   * - `--menu-transition`: The transition of the menu. (default: `undefined`)
   * - `--menu-width`: The width of the menu. (default: `undefined`)
   * - `--menu-z-index`: The z-index of the menu. (default: `undefined`)
   *
   * ## CSS Parts
   *
   * Custom selectors for styling elements within the component.
   *
   * - `menu-popup`: The popup's base wrapper.
   * - `menu-popup-base`: The popup's internal container.
   */
  "fui-menu": Partial<
    FluentMenuProps &
      FluentMenuSolidJsProps &
      BaseProps<FluentMenu> &
      BaseEvents
  >;

  /**
   * A message bar displays a brief, important message to the user, with optional actions and dismiss functionality.
   *
   * ## Attributes & Properties
   *
   * Component attributes and properties that can be applied to the element or by using JavaScript.
   *
   * - `intent`: The intent of the message bar.
   * - `layout`: The layout type of the message bar.
   * - `shape`: The shape of the message bar.
   * - `closeLabel`: The label for the close button.
   * - `dir`: The dir global attribute is an enumerated attribute that indicates the directionality of the element's text.
   * - `dismissible`: Shows the close button.
   * - `heading`: The heading of the alert.
   * - `open`: Indicates whether or not the component is open. Can be used in lieu of show/hide methods.
   * - `politeness`: If set, it will add the `aria-live` attribute with the value on the element where `role="alert"` is set.
   *
   * ## Events
   *
   * Events that will be emitted by the component.
   *
   * - `message-bar-after-hide`: Emitted after the alert is closed and the transitions are complete.
   * - `message-bar-after-show`: Emitted after the alert is opened and the transitions are complete.
   * - `message-bar-hide`: Emitted when the alert is closed.
   * - `message-bar-show`: Emitted when the alert is opened.
   * - `alert-after-hide`: Emitted after the alert is closed and the transitions are complete.
   * - `alert-after-show`: Emitted after the alert is opened and the transitions are complete.
   * - `alert-hide`: Emitted when the alert is closed.
   * - `alert-show`: Emitted when the alert is opened.
   * - `ready`: Emitted when the component is ready.
   *
   * ## Slots
   *
   * Areas where markup can be added to the component.
   *
   * - `(default)`: The default slot for the message content.
   * - `action`: Action buttons displayed in the message bar.
   * - `heading`: The heading text of the message bar.
   * - `icon`: The icon displayed at the start of the message bar.
   *
   * ## Methods
   *
   * Methods that can be called to access component functionality.
   *
   * - `hide() => void`: Hides/closes the component.
   * - `show() => void`: Shows/opens the component.
   * - `toggle() => void`: Shows or hides the component depending on whether it is currently visible.
   *
   * ## CSS Custom Properties
   *
   * CSS variables available for styling the component.
   *
   * - `--message-bar-actions-gap`: The gap between the message bar actions. (default: `undefined`)
   * - `--message-bar-bg-color`: The background color of the message bar. (default: `undefined`)
   * - `--message-bar-border`: The border of the message bar. (default: `undefined`)
   * - `--message-bar-button-bg-color`: The background color of the message bar button. (default: `undefined`)
   * - `--message-bar-button-hover-bg-color`: The background color of the message bar button on hover. (default: `undefined`)
   * - `--message-bar-button-active-bg-color`: The background color of the message bar button when active. (default: `undefined`)
   * - `--message-bar-button-border`: The border of the message bar button. (default: `undefined`)
   * - `--message-bar-button-font-size`: The font size of the message bar button. (default: `undefined`)
   * - `--message-bar-button-padding`: The padding of the message bar button. (default: `undefined`)
   * - `--message-bar-fg-color`: The foreground color of the message bar. (default: `undefined`)
   * - `--message-bar-font-size`: The font size of the message bar. (default: `undefined`)
   * - `--message-bar-font-weight`: The font weight of the message bar. (default: `undefined`)
   * - `--message-bar-heading-font-size`: The font size of the message bar heading. (default: `undefined`)
   * - `--message-bar-heading-font-weight`: The font weight of the message bar heading. (default: `undefined`)
   * - `--message-bar-icon-fg-color`: The foreground color of the message bar icon. (default: `undefined`)
   * - `--message-bar-icon-margin`: The margin of the message bar icon. (default: `undefined`)
   * - `--message-bar-icon-size`: The size of the message bar icon. (default: `undefined`)
   * - `--message-bar-message-margin`: The margin of the message bar message. (default: `undefined`)
   * - `--message-bar-padding`: The padding of the message bar. (default: `undefined`)
   * - `--message-bar-transition`: The transition of the message bar. (default: `undefined`)
   * - `--message-bar-min-height`: The minimum height of the message bar. (default: `undefined`)
   * - `--message-bar-border-radius`: The border radius of the message bar. (default: `undefined`)
   * - `--message-bar-translate-y-start`: The start of the y translation of the message bar. (default: `undefined`)
   * - `--message-bar-translate-y-end`: The end of the y translation of the message bar. (default: `undefined`)
   * - `--alert-actions-gap`: The gap between the actions buttons. (default: `undefined`)
   * - `--alert-bg-color`: The background color of the alert container. (default: `undefined`)
   * - `--alert-border`: The border of the alert container. (default: `undefined`)
   * - `--alert-button-bg-color`: The background color of the dismiss button. (default: `undefined`)
   * - `--alert-button-border`: The border of the dismiss button. (default: `undefined`)
   * - `--alert-button-font-size`: The font size of the dismiss button. (default: `undefined`)
   * - `--alert-button-padding`: The padding of the dismiss button. (default: `undefined`)
   * - `--alert-fg-color`: The foreground color of the alert container. (default: `undefined`)
   * - `--alert-font-size`: The font size of the alert. (default: `undefined`)
   * - `--alert-font-weight`: The font weight of the alert. (default: `undefined`)
   * - `--alert-heading-font-size`: The font size of the heading. (default: `undefined`)
   * - `--alert-heading-font-weight`: The font weight of the heading. (default: `undefined`)
   * - `--alert-icon-fg-color`: The foreground color of the icon. (default: `undefined`)
   * - `--alert-icon-margin`: The margin of the icon. (default: `undefined`)
   * - `--alert-icon-size`: The size of the icon. (default: `undefined`)
   * - `--alert-message-margin`: The margin of the alert's message container. (default: `undefined`)
   * - `--alert-padding`: The padding of the alert container. (default: `undefined`)
   * - `--alert-transition`: The transition of the alert. (default: `undefined`)
   *
   * ## CSS Parts
   *
   * Custom selectors for styling elements within the component.
   *
   * - `message-bar-actions`: The actions container.
   * - `message-bar-base`: The base wrapper of the message bar.
   * - `message-bar-content`: The content wrapper.
   * - `message-bar-dismiss-button`: The dismiss button.
   * - `message-bar-icon`: The icon container.
   * - `message-bar-message`: The message text container.
   * - `alert-actions`: The container for the action slot.
   * - `alert-base`: The component's base wrapper.
   * - `alert-content`: The content container of the alert.
   * - `alert-dismiss-button`: The dismiss button.
   * - `alert-icon`: The icon of the alert.
   * - `alert-message`: The base of the message portion of the alert.
   */
  "fui-message-bar": Partial<
    FluentMessageBarProps &
      FluentMessageBarSolidJsProps &
      BaseProps<FluentMessageBar> &
      BaseEvents
  >;

  /**
   * Represents a heading within a side navigation.
   *
   * ## Attributes & Properties
   *
   * Component attributes and properties that can be applied to the element or by using JavaScript.
   *
   * - `dir`: The dir global attribute is an enumerated attribute that indicates the directionality of the element's text.
   *
   * ## Events
   *
   * Events that will be emitted by the component.
   *
   * - `ready`: Emitted when the component is ready.
   *
   * ## Slots
   *
   * Areas where markup can be added to the component.
   *
   * - `(default)`: Utilized for specifying the nav heading.
   *
   * ## CSS Custom Properties
   *
   * CSS variables available for styling the component.
   *
   * - `--nav-heading-color`: The color of the nav heading. (default: `undefined`)
   * - `--nav-heading-font-size`: The font size of the nav heading. (default: `undefined`)
   * - `--nav-heading-font-weight`: The font weight of the nav heading. (default: `undefined`)
   * - `--nav-heading-line-height`: The line height of the nav heading. (default: `undefined`)
   *
   * ## CSS Parts
   *
   * Custom selectors for styling elements within the component.
   *
   * - `nav-heading-label`: The label element of the nav heading.
   */
  "fui-nav-heading": Partial<
    FluentNavHeadingProps &
      FluentNavHeadingSolidJsProps &
      BaseProps<FluentNavHeading> &
      BaseEvents
  >;

  /**
   * A nav item represents a single item in a nav menu.
   *
   * ## Attributes & Properties
   *
   * Component attributes and properties that can be applied to the element or by using JavaScript.
   *
   * - `disabled`: Represents whether the nav item is currently disabled.
   * - `expanded`: Sets the expanded state of the nav item.
   * - `href`: Represents the href of the nav item.
   * - `label`: Represents the label of the nav item.
   * - `selected`: Sets the selected state of the nav item
   * - `split`: Represents whether the nav item is split control.
   * - `target`: Represents the target of the nav item.
   * - `toggle-label`/`toggleLabel`: Label for the expand toggle button
   * - `dir`: The dir global attribute is an enumerated attribute that indicates the directionality of the element's text.
   *
   * ## Events
   *
   * Events that will be emitted by the component.
   *
   * - `nav-item-expand`: Dispatched when the nav item is expanded.
   * - `nav-item-select`: Dispatched when the nav item is selected.
   * - `ready`: Emitted when the component is ready.
   *
   * ## Slots
   *
   * Areas where markup can be added to the component.
   *
   * - `collapse-icon`: Utilized for specifying the collapse icon of the nav item.
   * - `expand-icon`: Utilized for specifying the expand icon of the nav item.
   * - `icon`: Utilized for specifying the icon of the nav item.
   * - `label`: Utilized for specifying the label of the nav item.
   *
   * ## Methods
   *
   * Methods that can be called to access component functionality.
   *
   * - `focus() => void`: Overrides the focus method to focus the control element.
   * - `focusControl() => void`: Focuses the appropriate control element based on the split property.
   *
   * ## CSS Custom Properties
   *
   * CSS variables available for styling the component.
   *
   * - `--nav-item-width`: The width of the nav item. (default: `undefined`)
   * - `--nav-item-height`: The height of the nav item. (default: `undefined`)
   * - `--nav-item-indicator-color`: The color of the active indicator of the nav item. (default: `undefined`)
   * - `--nav-item-indicator-transition`: The transition of the nav item indicator. (default: `undefined`)
   * - `--nav-item-transition`: The transition of the nav item. (default: `undefined`)
   * - `--nav-item-bg-color`: The background color of the nav item. (default: `undefined`)
   * - `--nav-item-fg-color`: The foreground color of the nav item. (default: `undefined`)
   * - `--nav-item-hover-bg-color`: The background color of the nav item when hovered. (default: `undefined`)
   * - `--nav-item-hover-fg-color`: The foreground color of the nav item when hovered. (default: `undefined`)
   * - `--nav-item-active-bg-color`: The background color of the nav item when active. (default: `undefined`)
   * - `--nav-item-active-fg-color`: The foreground color of the nav item when active. (default: `undefined`)
   * - `--nav-item-icon-size`: The size of the icon of the nav item. (default: `undefined`)
   */
  "fui-nav-item": Partial<
    FluentNavItemProps &
      FluentNavItemSolidJsProps &
      BaseProps<FluentNavItem> &
      BaseEvents
  >;

  /**
   * The Overflow component enables users to create overflow experiences with any component. Overflow will detect and hide overflowing elements in DOM and manage the overflow state.
   *
   * ## Attributes & Properties
   *
   * Component attributes and properties that can be applied to the element or by using JavaScript.
   *
   * - `dir`: The dir global attribute is an enumerated attribute that indicates the directionality of the element's text.
   * - `fixed-placement`/`fixedPlacement`: Enable this option to prevent the overflow menu from being clipped when the component is placed inside a container with `overflow: auto|hidden|scroll`.
   * - `label`: Label for the icon button in the overflow menu.
   * - `menu-position`/`menuPosition`: Location of overflow menu. Default is end.
   * - `min`: Minimum number of values to always display, even if they overflow the container.
   * - `overflow-direction`/`overflowDirection`: Side to start hiding/adding elements when collapsing/expanding.
   * - `overflowing`: Whether or not there are overflowing elements. Readonly.
   *
   * ## Events
   *
   * Events that will be emitted by the component.
   *
   * - `overflow`: Emitted when an resize causes items to overflow or to no longer overflow.
   * - `ready`: Emitted when the component is ready.
   *
   * ## Slots
   *
   * Areas where markup can be added to the component.
   *
   * - `(default)`: Default slot that should contain multiple elements. These elements will be hidden or shown during resize.
   * - `end`: End slot that can be used for static content.
   * - `menu`: Slot that can be used to provide a custom menu for overflowed items.
   * - `start`: Start slot that can be used for static content.
   *
   * ## Methods
   *
   * Methods that can be called to access component functionality.
   *
   * - `isOverflowing() => void`: This method can be used to determine whether content is currently overflowing.
   *
   * ## CSS Custom Properties
   *
   * CSS variables available for styling the component.
   *
   * - `--overflow-item-gap`: Sets the gap between items in the overflow container. (default: `undefined`)
   * - `--overflow-collapsing-container-display`: Sets the display property of the collapsing container. (default: `undefined`)
   *
   * ## CSS Parts
   *
   * Custom selectors for styling elements within the component.
   *
   * - `overflow-base`: The component's base wrapper.
   * - `overflow-content`: The container for the default slot.
   * - `overflow-end`: The end slot.
   * - `overflow-menu`: The menu for overflowed items.
   * - `overflow-menu-item`: The menu item for overflowed items.
   * - `overflow-start`: The start slot.
   * - `overflow-trigger`: The trigger button for the overflow menu.
   */
  "fui-overflow": Partial<
    FluentOverflowProps &
      FluentOverflowSolidJsProps &
      BaseProps<FluentOverflow> &
      BaseEvents
  >;

  /**
   * A Persona is a visual representation of a person or status that showcases an Avatar, PresenceBadge, or an Avatar with a PresenceBadge.
   *
   * ## Attributes & Properties
   *
   * Component attributes and properties that can be applied to the element or by using JavaScript.
   *
   * - `out-of-office`/`outOfOffice`: Specifies whether the persona is out of office.
   * - `presence`: Specifies the presence of the persona.
   * - `presence-only`/`presenceOnly`: Specifies whether the persona should only display the presence icon.
   * - `size`: Specifies the size of the persona.
   * - `text-alignment`/`textAlignment`: Specifies the text alignment of the persona.
   * - `text-position`/`textPosition`: Specifies the text position of the persona.
   * - `dir`: The dir global attribute is an enumerated attribute that indicates the directionality of the element's text.
   *
   * ## Events
   *
   * Events that will be emitted by the component.
   *
   * - `ready`: Emitted when the component is ready.
   *
   * ## Slots
   *
   * Areas where markup can be added to the component.
   *
   * - `default`: Utilized for specifying the default element, typically an avatar component.
   * - `primary`: Utilized for specifying the primary text.
   * - `quaternary`: Utilized for specifying the quaternary text.
   * - `secondary`: Utilized for specifying the secondary text.
   * - `tertiary`: Utilized for specifying the tertiary text.
   *
   * ## CSS Custom Properties
   *
   * CSS variables available for styling the component.
   *
   * - `--persona-image-spacing-x`: The horizontal spacing between the persona image and the text. (default: `undefined`)
   * - `--persona-image-spacing-y`: The vertical spacing between the persona image and the text. (default: `undefined`)
   *
   * ## CSS Parts
   *
   * Custom selectors for styling elements within the component.
   *
   * - `persona-base`: The root container of the persona.
   * - `persona-image`: The image/avatar container.
   * - `persona-text`: The text container.
   * - `presence-status-icon`: The presence status icon.
   */
  "fui-persona": Partial<
    FluentPersonaProps &
      FluentPersonaSolidJsProps &
      BaseProps<FluentPersona> &
      BaseEvents
  >;

  /**
   * A popover displays content on top of other content.
   *
   * ## Attributes & Properties
   *
   * Component attributes and properties that can be applied to the element or by using JavaScript.
   *
   * - `appearance`: Appearance of the pop over.
   * - `arrow-offset`/`arrowOffset`: The amount of space between the arrow and the edges of the dialog.
   * - `fixed-placement`/`fixedPlacement`: Set the popup to use a fixed position strategy. The default strategy works well in most cases, but if overflow is clipped, using a fixed position strategy can often workaround it.
   * - `heading`: The heading text. Alternatively, you can use the `heading` slot.
   * - `hide-arrow`/`hideArrow`: Hides the arrow.
   * - `viewport-threshold`/`viewportThreshold`: The minimum amount of space allowed between the edge of the dialog and the edge of the viewport.
   * - `anchor`: The element the popup will be anchored to. If the anchor lives outside of the popup, you can provide its `id` or a reference to it here. If the anchor lives inside the popup, use the `anchor` slot instead.
   * - `arrow`: Attaches an arrow to the popup. The arrow's size and color can be customized using the `--popup-arrow-size` and `--popup-arrow-color` custom properties. For additional customizations, you can also target the arrow using `::part(arrow)` in your stylesheet.
   * - `arrow-padding`/`arrowPadding`: The amount of padding between the arrow and the edges of the popup. If the popup has a border-radius, for example, this will prevent it from overflowing the corners.
   * - `arrow-placement`/`arrowPlacement`: The placement of the arrow.
   * - `auto-size`/`autoSize`: When set, this will cause the popup to automatically resize itself to prevent it from overflowing.
   * - `auto-size-padding`/`autoSizePadding`: The amount of padding, in pixels, to exceed before the auto-size behavior will occur.
   * - `content-role`/`contentRole`: Sets the role of the overlay content.
   * - `dir`: The dir global attribute is an enumerated attribute that indicates the directionality of the element's text.
   * - `distance`: The distance in pixels from which to offset the panel away from its anchor.
   * - `flip`: When set, placement of the popup will flip to the opposite site to keep it in view. You can use `flipFallbackPlacements` to further configure how the fallback placement is determined.
   * - `flip-fallback-placements`/`flipFallbackPlacements`: If the preferred placement doesn't fit, popup will be tested in these fallback placements until one fits. Must be a string of any number of placements separated by a space, e.g. "top bottom left". If no placement fits, the flip fallback strategy will be used instead.
   * - `flip-fallback-strategy`/`flipFallbackStrategy`: When neither the preferred placement nor the fallback placements fit, this value will be used to determine whether the popup should be positioned as it was initially preferred or using the best available fit based on available space.
   * - `flip-padding`/`flipPadding`: The amount of padding, in pixels, to exceed before the flip behavior will occur.
   * - `flipBoundary`: The flip boundary describes clipping element(s) that overflow will be checked relative to when flipping. By default, the boundary includes overflow ancestors that will cause the element to be clipped. If needed, you can change the boundary by passing a reference to one or more elements to this property.
   * - `focus-trap`/`focusTrap`: Provides keyboard focus trapping within the overlay content.
   * - `label`: The `aria-label` of the popup for assistive technologies.
   * - `open`: Indicates whether or not the component is open. Can be used in lieu of show/hide methods.
   * - `placement`: The preferred placement of the popup. Note that the actual placement will vary as configured to keep the panel inside of the viewport.
   * - `shift`: Moves the popup along the axis to keep it in view when clipped.
   * - `shift-padding`/`shiftPadding`: The amount of padding, in pixels, to exceed before the shift behavior will occur.
   * - `shiftBoundary`: The shift boundary describes clipping element(s) that overflow will be checked relative to when shifting. By default, the boundary includes overflow ancestors that will cause the element to be clipped. If needed, you can change the boundary by passing a reference to one or more elements to this property.
   * - `skidding`: The distance in pixels from which to offset the panel along its anchor.
   * - `strategy`: Determines how the popup is positioned. The `absolute` strategy works well in most cases, but if overflow is clipped, using a `fixed` position strategy can often workaround it.
   * - `sync`: Syncs the popup's width or height to that of the anchor element.
   * - `autoSizeBoundary`: The auto-size boundary describes clipping element(s) that overflow will be checked relative to when resizing. By default, the boundary includes overflow ancestors that will cause the element to be clipped. If needed, you can change the boundary by passing a reference to one or more elements to this property. (property only)
   *
   * ## Events
   *
   * Events that will be emitted by the component.
   *
   * - `pop-over-after-hide`: Emitted after the pop-over is closed and all transitions are complete.
   * - `pop-over-after-show`: Emitted after the pop-over is visible and all transitions are complete.
   * - `pop-over-hide`: Emitted when the pop-over closes.
   * - `pop-over-show`: Emitted when the pop-over is shown.
   * - `popup-after-hide`: @ignore
   * - `popup-after-show`: @ignore
   * - `popup-hide`: @ignore
   * - `popup-request-close`: Emitted before the pop-over is closed. This may occur by clicking the document outside of the pop-over, clicking the trigger button, pressing the escape key, or clicking the close button.
   * - `popup-show`: @ignore
   * - `popup-reposition`: PopupRepositionEvent. Emitted when the popup is repositioned. This event can fire a lot, so avoid putting expensive operations in your listener or consider debouncing it.
   * - `ready`: Emitted when the component is ready.
   *
   * ## Slots
   *
   * Areas where markup can be added to the component.
   *
   * - `(default)`: The content of the dialog.
   * - `anchor`: The element the pop-over is anchored to. Clicking this element will trigger it's visibility by default.
   * - `heading`: The pop-over heading text. Alternatively, you can use the `heading` attribute.
   *
   * ## Methods
   *
   * Methods that can be called to access component functionality.
   *
   * - `hide() => void`: Hides/closes the component.
   * - `reposition() => void`: Recalculate and repositions the popup.
   * - `show() => void`: Shows/opens the component.
   * - `toggle() => void`: Shows or hides the component depending on whether it is currently visible.
   *
   * ## CSS Custom Properties
   *
   * CSS variables available for styling the component.
   *
   * - `--pop-over-arrow-size`: Size of the arrow. (default: `undefined`)
   * - `--pop-over-border-radius`: Border radius of dialog. (default: `undefined`)
   * - `--pop-over-box-shadow`: Box shadow of dialog. (default: `undefined`)
   * - `--pop-over-bg-color`: The background color of the pop-over and arrow. (default: `undefined`)
   * - `--pop-over-fg-color`: The foreground color of the dialog. (default: `undefined`)
   * - `--pop-over-padding`: Padding of pop-over. (default: `undefined`)
   * - `--pop-over-max-height`: Maximum height of pop-over. (default: `undefined`)
   * - `--pop-over-hide-transition`: Transition for hiding the pop-over. (default: `undefined`)
   * - `--pop-over-show-transition`: Transition for showing the pop-over. (default: `undefined`)
   * - `--pop-over-width`: Width of pop-over. (default: `undefined`)
   * - `--popup-arrow-color`: The color of the arrow. (default: `undefined`)
   * - `--popup-arrow-size`: The size of the arrow. Note that an arrow won't be shown unless the `arrow` attribute is used. (default: `undefined`)
   * - `--popup-auto-size-available-height`: A read-only custom property that determines the amount of height the popup can be before overflowing. Useful for positioning child elements that need to overflow. This property is only available when using `auto-size`. (default: `undefined`)
   * - `--popup-auto-size-available-width`: A read-only custom property that determines the amount of width the popup can be before overflowing. Useful for positioning child elements that need to overflow. This property is only available when using `auto-size`. (default: `undefined`)
   * - `--popup-drop-shadow`: The shadow of the popup, using CSS filter drop-shadow approach, enabling shadowing on non-rectangular shapes. (default: `undefined`)
   * - `--popup-hide-transition`: animation when the overlay is hidden. (default: `undefined`)
   * - `--popup-show-transition`: animation when the overlay is shown. (default: `undefined`)
   * - `--popup-z-index`: controls the CSS z-index value for the overlay content. (default: `undefined`)
   *
   * ## CSS Parts
   *
   * Custom selectors for styling elements within the component.
   *
   * - `pop-over-arrow`: The arrow's container. Avoid setting `top|bottom|left|right` properties, as these values are assigned dynamically as the popup moves. This is most useful for applying a background color to match the popup, and maybe a border or box shadow.
   * - `pop-over-base`: The component's base container.
   * - `pop-over-body`: Body content of the pop-over.
   * - `pop-over-content`: Container with the main content.
   * - `pop-over-dialog`: The dialog component.
   * - `pop-over-dialog-wrapper`: The dialog's wrapper.
   * - `pop-over-heading`: Container of the heading text.
   * - `pop-over-overlay`: The overlay that covers the screen when the pop-over is open.
   * - `popup-arrow`: The arrow's container. Avoid setting `top|bottom|left|right` properties, as these values are assigned dynamically as the popup moves. This is most useful for applying a background color to match the popup, and maybe a border or box shadow.
   * - `popup-base`: The popup's container. Useful for setting a background color, box shadow, etc.
   */
  "fui-pop-over": Partial<
    FluentPopOverProps &
      FluentPopOverSolidJsProps &
      BaseProps<FluentPopOver> &
      BaseEvents
  >;

  /**
   * Progress bar is used to visualize a known percentage value (determinate) or to represent an unspecified wait time (indeterminate).
   *
   * ## Attributes & Properties
   *
   * Component attributes and properties that can be applied to the element or by using JavaScript.
   *
   * - `color`: Defines the color theme of the progress bar.
   * - `shape`: The shape of the bar and track.
   * - `thickness`: The thickness of the progress bar.
   * - `dir`: The dir global attribute is an enumerated attribute that indicates the directionality of the element's text.
   * - `help-text`/`helpText`: The input's help text. Alternatively, you can use the help-text slot.
   * - `hide-label`/`hideLabel`: Hides the input label and help text.
   * - `indeterminate`: When true, percentage is ignored, the label is hidden, and the progress bar is drawn in an indeterminate state.
   * - `label`: A custom label for the progress bar's aria label.
   * - `max`: The maximum value, which indicates the task is complete..
   * - `meter`: Update the role of the progress bar from 'progressbar' to 'meter' to indicate that it measures a specific value instead of progress towards a specific task.
   * - `value`: The current progress, 0 to `max` or 100 if max is not defined.
   *
   * ## Events
   *
   * Events that will be emitted by the component.
   *
   * - `ready`: Emitted when the component is ready.
   *
   * ## Slots
   *
   * Areas where markup can be added to the component.
   *
   * - `(default)`: A label to show inside the indicator when the `label` attribute is not provided.
   * - `help-text`: The progress bar's help text.
   *
   * ## CSS Custom Properties
   *
   * CSS variables available for styling the component.
   *
   * - `--progress-bar-animation`: The animation for the indeterminate state. (default: `undefined`)
   * - `--progress-bar-border-radius`: The border radius of the progress bar. (default: `undefined`)
   * - `--progress-bar-height`: The height of the progress bar. (default: `undefined`)
   * - `--progress-bar-icon-color`: The color of the validation icon. (default: `undefined`)
   * - `--progress-bar-indicator-color`: The color of the progress indicator. (default: `undefined`)
   * - `--progress-bar-track-color`: The color of the progress track. (default: `undefined`)
   * - `--form-control-invalid-border-color`: Determines the error border color. (default: `undefined`)
   * - `--form-control-invalid-message-fg-color`: Determines the error text color. (default: `undefined`)
   * - `--form-control-invalid-message-font-size`: Determines the error message font size. (default: `undefined`)
   * - `--form-control-label-fg-color`: Determines the label color. (default: `undefined`)
   * - `--form-control-label-font-size`: Determines the label font size. (default: `undefined`)
   * - `--form-control-label-font-weight`: Determines the label font weight. (default: `undefined`)
   * - `--form-control-label-gap`: Determines the margin between label and the control. (default: `undefined`)
   * - `--progress-bar-transition`: The transition for the indicator. (default: `undefined`)
   *
   * ## CSS Parts
   *
   * Custom selectors for styling elements within the component.
   *
   * - `progress-bar-base`: The component's internal wrapper.
   * - `progress-bar-help-text`: The progress bar's help text.
   * - `progress-bar-indicator`: The progress bar indicator.
   * - `progress-bar-label`: The progress bar label.
   * - `progress-bar-track`: The progress bar's track.
   */
  "fui-progress-bar": Partial<
    FluentProgressBarProps &
      FluentProgressBarSolidJsProps &
      BaseProps<FluentProgressBar> &
      BaseEvents
  >;

  /**
   * Push pane is an inline drawer. Push Panes add a non-overlaying section to a page and are used when all of the page content needs to remain in view. Generally, push panes are used to provide additional context, for example, when combined with a table, a push-pane can be used to toggle additional information about the currently selected item.
   *
   * ## Attributes & Properties
   *
   * Component attributes and properties that can be applied to the element or by using JavaScript.
   *
   * - `size`: The size of the push pane.
   * - `close-button-label`/`closeButtonLabel`: The label for the close button.
   * - `dir`: The dir global attribute is an enumerated attribute that indicates the directionality of the element's text.
   * - `heading`: The heading to display at the top of the pane opposite the close button.
   * - `hide-close-button`/`hideCloseButton`: Hides the close button when it is not focused.
   * - `no-header`/`noHeader`: Removes the header. This will also remove the default close button. If using prevent default on he-fly-in-request-close please provide a way for the user to close the fly-in-panel.
   * - `open`: Indicates whether or not the component is open. Can be used in lieu of show/hide methods.
   * - `position`: The layout edge from which the pane opens.
   *
   * ## Events
   *
   * Events that will be emitted by the component.
   *
   * - `push-pane-after-hide`: Emitted after the pane closes.
   * - `push-pane-after-show`: Emitted after the pane opens.
   * - `push-pane-hide`: Emitted when the pane closes.
   * - `push-pane-request-close`: Emitted when the pane is requested to close.
   * - `push-pane-show`: Emitted when the pane opens.
   * - `ready`: Emitted when the component is ready.
   *
   * ## Slots
   *
   * Areas where markup can be added to the component.
   *
   * - `(default)`: The default push pane content.
   * - `actions`: The actions to be displayed in the header of the push pane.
   * - `footer`: The push pane's footer content.
   * - `heading`: The push pane's title.
   *
   * ## Methods
   *
   * Methods that can be called to access component functionality.
   *
   * - `hide() => void`: Hides/closes the component.
   * - `show() => void`: Shows/opens the component.
   * - `toggle() => void`: Shows or hides the component depending on whether it is currently visible.
   *
   * ## CSS Custom Properties
   *
   * CSS variables available for styling the component.
   *
   * - `--push-pane-body-margin-bottom`: The bottom margin of the push pane body. (default: `undefined`)
   * - `--push-pane-body-margin-inline`: The inline margin of the push pane body. (default: `undefined`)
   * - `--push-pane-body-margin-top`: The top margin of the push pane body. (default: `undefined`)
   * - `--push-pane-body-padding-x`: The horizontal padding of the push pane body. (default: `undefined`)
   * - `--push-pane-body-padding-y`: The vertical padding of the push pane body. (default: `undefined`)
   * - `--push-pane-close-button-active-bg-color`: The close button background color when active. (default: `undefined`)
   * - `--push-pane-close-button-active-fg-color`: The close button foreground color when active. (default: `undefined`)
   * - `--push-pane-close-button-bg-color`: The close button background color. (default: `undefined`)
   * - `--push-pane-close-button-border-color`: The close button border color. (default: `undefined`)
   * - `--push-pane-close-button-fg-color`: The close button foreground color. (default: `undefined`)
   * - `--push-pane-close-button-focus-bg-color`: The close button background color when focused. (default: `undefined`)
   * - `--push-pane-close-button-focus-fg-color`: The close button foreground color when focused. (default: `undefined`)
   * - `--push-pane-close-button-hover-bg-color`: The close button background color when hovered. (default: `undefined`)
   * - `--push-pane-close-button-hover-fg-color`: The close button foreground color when hovered. (default: `undefined`)
   * - `--push-pane-content-margin-top`: The top margin of the push pane content. (default: `undefined`)
   * - `--push-pane-fg-color`: The foreground color of the push pane. (default: `undefined`)
   * - `--push-pane-footer-button-gap`: The gap between footer buttons. (default: `undefined`)
   * - `--push-pane-size`: The current size of the push pane. (default: `undefined`)
   * - `--push-pane-size-full`: The push pane size when `size` is full. (default: `undefined`)
   * - `--push-pane-size-large`: The push pane size when `size` is large. (default: `undefined`)
   * - `--push-pane-size-medium`: The push pane size when `size` is medium. (default: `undefined`)
   * - `--push-pane-size-small`: The push pane size when `size` is small. (default: `undefined`)
   * - `--push-pane-toolbar-button-gap`: The gap between toolbar buttons. (default: `undefined`)
   * - `--push-pane-transition`: The transition applied to the push pane. (default: `undefined`)
   * - `--push-pane-bg-color`: The background color of the push pane. (default: `undefined`)
   * - `--push-pane-close-button-active-border-color`: sets close button active border color. (default: `undefined`)
   * - `--push-pane-close-button-border-radius`: sets close button border radius. (default: `undefined`)
   * - `--push-pane-close-button-border-width`: sets close button border width. (default: `undefined`)
   * - `--push-pane-close-button-focus-border-color`: sets close button focus border color. (default: `undefined`)
   * - `--push-pane-close-button-hover-border-color`: sets close button hover border color. (default: `undefined`)
   * - `--push-pane-close-button-padding`: sets close button padding. (default: `undefined`)
   * - `--push-pane-divider-color`: sets the color of the divider. (default: `undefined`)
   * - `--push-pane-footer-padding-x`: sets block padding for pane footer. (default: `undefined`)
   * - `--push-pane-footer-padding-y`: sets inline padding for pane footer. (default: `undefined`)
   * - `--push-pane-header-padding-x`: sets block padding for pane header. (default: `undefined`)
   * - `--push-pane-header-padding-y`: sets inline padding for pane header. (default: `undefined`)
   * - `--push-pane-padding-x`: sets block padding for pane component. (default: `undefined`)
   * - `--push-pane-padding-y`: sets inline padding for pane component. (default: `undefined`)
   *
   * ## CSS Parts
   *
   * Custom selectors for styling elements within the component.
   *
   * - `push-pane-actions`: The actions container in the footer.
   * - `push-pane-base`: The base container of the push pane.
   * - `push-pane-close-button`: The close button in header.
   * - `push-pane-container`: The push pane wrapper.
   * - `push-pane-footer`: The footer of the push pane.
   * - `push-pane-header`: The header of the push pane.
   * - `push-pane-heading`: The heading of the push pane.
   * - `push-pane-toolbar`: The toolbar of the push pane.
   */
  "fui-push-pane": Partial<
    FluentPushPaneProps &
      FluentPushPaneSolidJsProps &
      BaseProps<FluentPushPane> &
      BaseEvents
  >;

  /**
   * A radio group is a set of radio buttons, which can have no more than one button selected at a time.
   *
   * ## Attributes & Properties
   *
   * Component attributes and properties that can be applied to the element or by using JavaScript.
   *
   * - `autofocus`: Focus on the input on page load.
   * - `dir`: The dir global attribute is an enumerated attribute that indicates the directionality of the element's text.
   * - `disabled`: Disables the input.
   * - `error-message`/`errorMessage`: The input's error message.
   * - `help-text`/`helpText`: The input's help text. Alternatively, you can use the help-text slot.
   * - `hide-label`/`hideLabel`: Hides the input label and help text.
   * - `invalid`: This will be true when the control is in an invalid state. Validity is determined by the `required` prop.
   * - `label`: The input's label. If you need to display HTML, you can use the `label` slot instead.
   * - `label-position`/`labelPosition`: The position of the label
   * - `layout`: How the radio items are laid out in the group.
   * - `name`: The input's name attribute.
   * - `readonly`: Makes the input readonly.
   * - `required`: Makes the input a required field.
   * - `value`: The input's value attribute.
   * - `validationMessage`: Gets the current validation message, if one exists. (property only) (readonly)
   * - `validity`: Gets the validity of the input. (property only) (readonly)
   *
   * ## Events
   *
   * Events that will be emitted by the component.
   *
   * - `blur`: Emitted when the radio group loses focus.
   * - `change`: Emitted when the radio group's selected value changes.
   * - `focus`: Emitted when the radio group gains focus.
   * - `input`: fires when the value of the element has been changed as a direct result of a user action
   * - `ready`: Emitted when the component is ready.
   *
   * ## Slots
   *
   * Areas where markup can be added to the component.
   *
   * - `(default)`: The default slot where radio controls are placed.
   * - `help-text`: Help text that describes how to use the input. Alternatively, you can use the `help-text` attribute.
   * - `label`: The radio group label. Required for proper accessibility. Alternatively, you can use the `label` attribute.
   *
   * ## Methods
   *
   * Methods that can be called to access component functionality.
   *
   * - `checkValidity() => boolean | undefined`: Checks for validity but doesn't report a validation message when invalid.
   * - `reportValidity() => boolean`: Checks for validity and shows the browser's validation message if the control is invalid.
   * - `setCustomValidity(message = '') => void`: Sets a custom validation message.
   *
   * ## CSS Custom Properties
   *
   * CSS variables available for styling the component.
   *
   * - `--radio-group-radio-gap`: The gap between radio buttons in the group. (default: `undefined`)
   * - `--default-border`: Determines the border of the control. (default: `undefined`)
   * - `--form-control-bg-color`: Determines the background color for the control. (default: `undefined`)
   * - `--form-control-border-radius`: Determines the border radius of the control. (default: `undefined`)
   * - `--form-control-disabled-bg-color`: Determines the disabled input background color. (default: `undefined`)
   * - `--form-control-disabled-border-color`: Determines the disabled input border color. (default: `undefined`)
   * - `--form-control-disabled-fg-color`: Determines the disabled input foreground color. (default: `undefined`)
   * - `--form-control-disabled-opacity`: Determines the disabled input opacity. (default: `undefined`)
   * - `--form-control-fg-color`: Determines the control text color. (default: `undefined`)
   * - `--form-control-focus-border-color`: Determines the focused control border color. (default: `undefined`)
   * - `--form-control-font-size`: Determines the font size. (default: `undefined`)
   * - `--form-control-help-text-fg-color`: Determines the help text color. (default: `undefined`)
   * - `--form-control-help-text-font-size`: Determines the help text font size. (default: `undefined`)
   * - `--form-control-help-text-font-weight`: Determines the help text font weight. (default: `undefined`)
   * - `--form-control-help-text-gap`: Determines the margin after help text. (default: `undefined`)
   * - `--form-control-icon-gap`: Determines the margin between start/end icons and the input. (default: `undefined`)
   * - `--form-control-input-height`: Determines the input height. (default: `undefined`)
   * - `--form-control-invalid-border-color`: Determines the error border color. (default: `undefined`)
   * - `--form-control-invalid-message-fg-color`: Determines the error text color. (default: `undefined`)
   * - `--form-control-invalid-message-font-size`: Determines the error message font size. (default: `undefined`)
   * - `--form-control-label-fg-color`: Determines the label color. (default: `undefined`)
   * - `--form-control-label-font-size`: Determines the label font size. (default: `undefined`)
   * - `--form-control-label-font-weight`: Determines the label font weight. (default: `undefined`)
   * - `--form-control-label-gap`: Determines the margin between label and the control. (default: `undefined`)
   * - `--form-control-label-required-indicator-gap`: Determines the margin between the required indicator and the label. (default: `undefined`)
   * - `--form-control-padding-x`: Determines the inline padding within the input element. (default: `undefined`)
   * - `--form-control-padding-y`: Determines the input block padding within the input element. (default: `undefined`)
   * - `--form-control-placeholder-color`: Determines the placeholder text color. (default: `undefined`)
   * - `--form-control-range-thumb-size`: Determines thumb size when the input type is range. (default: `undefined`)
   * - `--form-control-range-track-margin-top`: Determines the margin-top of the track when the input type is range. (default: `undefined`)
   * - `--form-control-range-track-size`: Determines track size when the input type is range. (default: `undefined`)
   *
   * ## CSS Parts
   *
   * Custom selectors for styling elements within the component.
   *
   * - `form-control-error-text`: The control's error text's wrapper.
   * - `form-control-error-text-icon`: The error message icon.
   * - `form-control-error-text-message`: The error message text.
   * - `form-control-help-text`: The help text container.
   * - `radio-group-base`: The component's internal wrapper.
   * - `radio-group-help-text`: The help text's wrapper.
   * - `radio-group-label`: The radio group's label.
   * - `radio-group-radios`: Wrapper around the default slot.
   */
  "fui-radio-group": Partial<
    FluentRadioGroupProps &
      FluentRadioGroupSolidJsProps &
      BaseProps<FluentRadioGroup> &
      BaseEvents
  >;

  /**
   * Radio is a component that allows users to select a single option from a list of options and is designed to be used in a Radio Group.
   *
   * ## Attributes & Properties
   *
   * Component attributes and properties that can be applied to the element or by using JavaScript.
   *
   * - `autofocus`: Focus on the radio on page load.
   * - `checked`: This toggles the selected status for the radio and is for use when a radio button is used outside of a radio group. When used within a radio group, this value be overridden by the radio group's value.
   * - `dir`: The dir global attribute is an enumerated attribute that indicates the directionality of the element's text.
   * - `disabled`: Disables the radio.
   * - `hide-label`/`hideLabel`: Hides the input label.
   * - `label`: The input's label. Alternatively, you can use the default slot.
   * - `readonly`: Makes the input readonly.
   * - `value`: The radio's value attribute.
   * - `vertical`: The layout direction of the radio.
   *
   * ## Events
   *
   * Events that will be emitted by the component.
   *
   * - `blur`: Emitted when the control loses focus.
   * - `focus`: Emitted when the control gains focus.
   * - `ready`: Emitted when the component has completed its initial render.
   * - `selected`: Emitted when the radio is selected.
   *
   * ## Slots
   *
   * Areas where markup can be added to the component.
   *
   * - `(default)`: The radio's label.
   *
   * ## CSS Custom Properties
   *
   * CSS variables available for styling the component.
   *
   * - `--radio-active-border-color-checked`: The border color when checked and active. (default: `undefined`)
   * - `--radio-active-border-color-unchecked`: The border color when unchecked and active. (default: `undefined`)
   * - `--radio-bg-color`: The background color of the radio indicator. (default: `undefined`)
   * - `--radio-border-color`: The border color of the radio control. (default: `undefined`)
   * - `--radio-checked-border-color`: The border color when checked. (default: `undefined`)
   * - `--radio-control-size`: The size of the radio control. (default: `undefined`)
   * - `--radio-disabled-bg-color`: The background color when disabled. (default: `undefined`)
   * - `--radio-disabled-border-color`: The border color when disabled. (default: `undefined`)
   * - `--radio-hover-bg-color`: The background color when hovered. (default: `undefined`)
   * - `--radio-hover-border-color-checked`: The border color when checked and hovered. (default: `undefined`)
   * - `--radio-hover-border-color-unchecked`: The border color when unchecked and hovered. (default: `undefined`)
   * - `--radio-indicator-size`: The size of the radio indicator dot. (default: `undefined`)
   * - `--radio-label-active-fg-color`: The label foreground color when active. (default: `undefined`)
   * - `--radio-label-checked-fg-color`: The label foreground color when checked. (default: `undefined`)
   * - `--radio-label-checked-hover-fg-color`: The label foreground color when checked and hovered. (default: `undefined`)
   * - `--radio-label-disabled-color`: The label color when disabled. (default: `undefined`)
   * - `--radio-label-unchecked-hover-fg-color`: The label foreground color when unchecked and hovered. (default: `undefined`)
   * - `--radio-active-bg-color`: The background color of the radio control when active. (default: `undefined`)
   *
   * ## CSS Parts
   *
   * Custom selectors for styling elements within the component.
   *
   * - `radio-base`: The component's internal wrapper.
   * - `radio-checked-icon`: The container the wraps the checked icon.
   * - `radio-control`: The radio control.
   * - `radio-label`: The radio label.
   */
  "fui-radio": Partial<
    FluentRadioProps &
      FluentRadioSolidJsProps &
      BaseProps<FluentRadio> &
      BaseEvents
  >;

  /**
   *
   *
   * ## Attributes & Properties
   *
   * Component attributes and properties that can be applied to the element or by using JavaScript.
   *
   * - `css`: CSS styles to scope to this element. Alternatively you can slot `<link>` tags in the `stylesheets` slot.
   * - `dir`: The dir global attribute is an enumerated attribute that indicates the directionality of the element's text.
   *
   * ## Events
   *
   * Events that will be emitted by the component.
   *
   * - `ready`: Emitted when the component has completed its initial render.
   * - `styles-loaded`: Emitted when the styles are loaded.
   *
   * ## Slots
   *
   * Areas where markup can be added to the component.
   *
   * - `(default)`: The default slot.
   * - `stylesheets`: The slot for disabled `<link>` elements with stylesheets to scope to this element. Alternatively you can use the `css` property.
   */
  "fui-scoped-styles": Partial<
    FluentScopedStylesProps &
      FluentScopedStylesSolidJsProps &
      BaseProps<FluentScopedStyles> &
      BaseEvents
  >;

  /**
   * The SearchBox component allows the users to access information with ease, providing flexibility and the ability to clear and filter the search.
   *
   * ## Attributes & Properties
   *
   * Component attributes and properties that can be applied to the element or by using JavaScript.
   *
   * - `appearance`: Controls the appearance of the input.
   * - `size`: Controls the size of the input.
   * - `autocapitalize`: Controls whether and how text input is automatically capitalized as it is entered/edited by the user.
   * - `autocomplete`: Permission the user agent has to provide automated assistance in filling out form field values and the type of
   * information expected in the field.
   * - `autofocus`: Focus on the input on page load.
   * - `dir`: The dir global attribute is an enumerated attribute that indicates the directionality of the element's text.
   * - `disabled`: Disables the input.
   * - `enterkeyhint`: Used to customize the label or icon of the Enter key on virtual keyboards.
   * - `error-message`/`errorMessage`: The input's error message.
   * - `help-text`/`helpText`: The input's help text. Alternatively, you can use the help-text slot.
   * - `hide-label`/`hideLabel`: Hides the input label and help text.
   * - `inputmode`: Hints at the type of data that might be entered by the user while editing the element or its contents.
   * - `invalid`: This will be true when the control is in an invalid state. Validity is determined by the `required` prop.
   * - `label`: The input's label. If you need to display HTML, you can use the `label` slot instead.
   * - `label-position`/`labelPosition`: The position of the label
   * - `max`: The input's max attribute.
   * - `maxlength`: The input's maxlength attribute.
   * - `min`: The input's min attribute.
   * - `minlength`: The input's minlength attribute.
   * - `name`: The input's name attribute.
   * - `pattern`: A pattern to validate input against.
   * - `placeholder`: The input's placeholder text.
   * - `readonly`: Makes the input readonly.
   * - `required`: Makes the input a required field.
   * - `spellcheck`: Enables spell checking on the input.
   * - `step`: The input's step attribute.
   * - `type`: undefined
   * - `value`: The input's value attribute.
   * - `validationMessage`: Gets the current validation message, if one exists. (property only) (readonly)
   * - `validity`: Gets the validity of the input. (property only) (readonly)
   * - `valueAsDate`: Gets or sets the current value as a `Date` object. Only valid when `type` is `date`. (property only)
   * - `valueAsNumber`: Gets or sets the current value as a number. (property only)
   *
   * ## Events
   *
   * Events that will be emitted by the component.
   *
   * - `clear`: Dispatched when the clear button is clicked
   * - `search`: Dispatched when the enter key is pressed
   * - `change`: Emitted when an alteration to the control's value is committed by the user.
   * - `input`: Emitted when the value is being changed by the user.
   * - `ready`: Emitted when the component is ready.
   *
   * ## Slots
   *
   * Areas where markup can be added to the component.
   *
   * - `end`: Content to be placed at the end of the search box
   * - `start`: Content to be placed at the start of the search box
   * - `(default)`: The options in the datalist.
   * - `label`: The input's label. Alternatively, you can use the label prop.
   *
   * ## Methods
   *
   * Methods that can be called to access component functionality.
   *
   * - `checkValidity() => boolean | undefined`: Checks for validity but doesn't report a validation message when invalid.
   * - `reportValidity() => boolean | undefined`: Checks for validity and shows the browser's validation message if the control is invalid.
   * - `setCustomValidity(message = '') => void`: Sets a custom validation message.
   *
   * ## CSS Custom Properties
   *
   * CSS variables available for styling the component.
   *
   * - `--input-focus-border-bottom-width`: The width of the border bottom when the input is focused. (default: `undefined`)
   * - `--input-border-bottom-radius`: The border radius of the bottom corners of the input. (default: `undefined`)
   * - `--input-range-active-bg-color`: The background color of the progress track and thumb when the input is active and the input type is `range`. (default: `undefined`)
   * - `--input-range-active-fg-color`: The foreground color of the progress track and thumb when the input is active and the input type is `range`. (default: `undefined`)
   * - `--input-range-disabled-bg-color`: The background color of the progress track and thumb when the input is disabled and the input type is `range`. (default: `undefined`)
   * - `--input-range-disabled-fg-color`: The foreground color of the progress track and thumb when the input is disabled and the input type is `range`. (default: `undefined`)
   * - `--input-range-hover-bg-color`: The background color of the progress track and thumb when the input is hovered and the input type is `range`. (default: `undefined`)
   * - `--input-range-hover-fg-color`: The foreground color of the progress track and thumb when the input is hovered and the input type is `range`. (default: `undefined`)
   * - `--input-range-progress-color`: The color of the slider's track that represents the selected range. (default: `undefined`)
   * - `--input-range-thumb-color`: The color of the slider's thumb. (default: `undefined`)
   * - `--input-range-track-color`: The color of the slider's track. (default: `undefined`)
   * - `--default-border`: Determines the border of the control. (default: `undefined`)
   * - `--form-control-bg-color`: Determines the background color for the control. (default: `undefined`)
   * - `--form-control-border-radius`: Determines the border radius of the control. (default: `undefined`)
   * - `--form-control-disabled-bg-color`: Determines the disabled input background color. (default: `undefined`)
   * - `--form-control-disabled-border-color`: Determines the disabled input border color. (default: `undefined`)
   * - `--form-control-disabled-fg-color`: Determines the disabled input foreground color. (default: `undefined`)
   * - `--form-control-disabled-opacity`: Determines the disabled input opacity. (default: `undefined`)
   * - `--form-control-fg-color`: Determines the control text color. (default: `undefined`)
   * - `--form-control-focus-border-color`: Determines the focused control border color. (default: `undefined`)
   * - `--form-control-font-size`: Determines the font size. (default: `undefined`)
   * - `--form-control-help-text-fg-color`: Determines the help text color. (default: `undefined`)
   * - `--form-control-help-text-font-size`: Determines the help text font size. (default: `undefined`)
   * - `--form-control-help-text-font-weight`: Determines the help text font weight. (default: `undefined`)
   * - `--form-control-help-text-gap`: Determines the margin after help text. (default: `undefined`)
   * - `--form-control-icon-gap`: Determines the margin between start/end icons and the input. (default: `undefined`)
   * - `--form-control-input-height`: Determines the input height. (default: `undefined`)
   * - `--form-control-invalid-border-color`: Determines the error border color. (default: `undefined`)
   * - `--form-control-invalid-message-fg-color`: Determines the error text color. (default: `undefined`)
   * - `--form-control-invalid-message-font-size`: Determines the error message font size. (default: `undefined`)
   * - `--form-control-label-fg-color`: Determines the label color. (default: `undefined`)
   * - `--form-control-label-font-size`: Determines the label font size. (default: `undefined`)
   * - `--form-control-label-font-weight`: Determines the label font weight. (default: `undefined`)
   * - `--form-control-label-gap`: Determines the margin between label and the control. (default: `undefined`)
   * - `--form-control-label-required-indicator-gap`: Determines the margin between the required indicator and the label. (default: `undefined`)
   * - `--form-control-padding-x`: Determines the inline padding within the input element. (default: `undefined`)
   * - `--form-control-padding-y`: Determines the input block padding within the input element. (default: `undefined`)
   * - `--form-control-placeholder-color`: Determines the placeholder text color. (default: `undefined`)
   * - `--form-control-range-thumb-size`: Determines thumb size when the input type is range. (default: `undefined`)
   * - `--form-control-range-track-margin-top`: Determines the margin-top of the track when the input type is range. (default: `undefined`)
   * - `--form-control-range-track-size`: Determines track size when the input type is range. (default: `undefined`)
   *
   * ## CSS Parts
   *
   * Custom selectors for styling elements within the component.
   *
   * - `search-box-clear-control`: The clear button
   * - `search-box-dismiss-icon`: The dismiss icon
   * - `search-box-end`: The end slot container
   * - `search-box-icon`: The search icon
   * - `search-box-start`: The start slot container
   * - `end`: Container for end slot.
   * - `form-control-error-text`: The error message container.
   * - `form-control-error-text-icon`: The error message icon.
   * - `form-control-error-text-message`: The error message text.
   * - `form-control-help-text`: The help text container.
   * - `input`: The native input element.
   * - `input-base`: The component's base wrapper.
   * - `input-control`: The wrapper for start, input, and end.
   * - `input-label`: The label.
   * - `start`: Container for start slot.
   */
  "fui-search-box": Partial<
    FluentSearchBoxProps &
      FluentSearchBoxSolidJsProps &
      BaseProps<FluentSearchBox> &
      BaseEvents
  >;

  /**
   * A select allows one option to be selected from multiple options. The Select component is a wrapper around the native <select> element.
   *
   * ## Attributes & Properties
   *
   * Component attributes and properties that can be applied to the element or by using JavaScript.
   *
   * - `appearance`: Controls the appearance of the select.
   * - `placeholder`: Placeholder text displayed when no option is selected.
   * - `select-size`/`selectSize`: Controls the size of the select. Uses `select-size` attribute to avoid conflict with the native `size` attribute.
   * - `autofocus`: Focus on the input on page load.
   * - `dir`: The dir global attribute is an enumerated attribute that indicates the directionality of the element's text.
   * - `disabled`: Disables the input.
   * - `error-message`/`errorMessage`: The input's error message.
   * - `help-text`/`helpText`: The input's help text. Alternatively, you can use the help-text slot.
   * - `hide-label`/`hideLabel`: Hides the input label and help text.
   * - `invalid`: This will be true when the control is in an invalid state. Validity is determined by the `required` prop.
   * - `label`: The input's label. If you need to display HTML, you can use the `label` slot instead.
   * - `label-position`/`labelPosition`: The position of the label
   * - `multiple`: This Boolean attribute indicates that multiple options can be selected in the list. *
   * - `name`: The input's name attribute.
   * - `readonly`: Makes the input readonly.
   * - `required`: Makes the input a required field.
   * - `size`: This attribute represents the number of rows in the list that should be visible at one time *
   * - `value`: The input's value attribute.
   * - `validationMessage`: Gets the current validation message, if one exists. (property only) (readonly)
   * - `validity`: Gets the validity of the input. (property only) (readonly)
   *
   * ## Events
   *
   * Events that will be emitted by the component.
   *
   * - `change`: Custom event that indicates a new selection has been made through e.target.value.
   * - `input`: Custom event that indicates a new selection has been made through e.target.value.
   * - `ready`: Emitted when the component is ready.
   *
   * ## Slots
   *
   * Areas where markup can be added to the component.
   *
   * - `(default)`: A hidden slot for the options provided to the control.
   * - `end`: A slot for content to be placed at the end of the select.
   * - `label`: A placeholder for the select's label.
   * - `start`: A slot for content to be placed at the start of the select.
   *
   * ## Methods
   *
   * Methods that can be called to access component functionality.
   *
   * - `checkValidity() => boolean | undefined`: Checks for validity but doesn't report a validation message when invalid.
   * - `reportValidity() => boolean | undefined`: Checks for validity and shows the browser's validation message if the control is invalid.
   * - `setCustomValidity(message = '') => void`: Sets a custom validation message.
   *
   * ## CSS Custom Properties
   *
   * CSS variables available for styling the component.
   *
   * - `--select-placeholder-fg-color`: sets the color for placeholder text. (default: `undefined`)
   * - `--select-icon-size`: Determines the chevron size. (default: `undefined`)
   * - `--select-option-bg-color`: Determines the background color of the options. (default: `undefined`)
   * - `--select-option-fg-color`: Determines the foreground color of the options. (default: `undefined`)
   * - `--default-border`: Determines the border of the control. (default: `undefined`)
   * - `--form-control-bg-color`: Determines the background color for the control. (default: `undefined`)
   * - `--form-control-border-radius`: Determines the border radius of the control. (default: `undefined`)
   * - `--form-control-disabled-bg-color`: Determines the disabled input background color. (default: `undefined`)
   * - `--form-control-disabled-border-color`: Determines the disabled input border color. (default: `undefined`)
   * - `--form-control-disabled-fg-color`: Determines the disabled input foreground color. (default: `undefined`)
   * - `--form-control-disabled-opacity`: Determines the disabled input opacity. (default: `undefined`)
   * - `--form-control-fg-color`: Determines the control text color. (default: `undefined`)
   * - `--form-control-focus-border-color`: Determines the focused control border color. (default: `undefined`)
   * - `--form-control-font-size`: Determines the font size. (default: `undefined`)
   * - `--form-control-help-text-fg-color`: Determines the help text color. (default: `undefined`)
   * - `--form-control-help-text-font-size`: Determines the help text font size. (default: `undefined`)
   * - `--form-control-help-text-font-weight`: Determines the help text font weight. (default: `undefined`)
   * - `--form-control-help-text-gap`: Determines the margin after help text. (default: `undefined`)
   * - `--form-control-icon-gap`: Determines the margin between start/end icons and the input. (default: `undefined`)
   * - `--form-control-input-height`: Determines the input height. (default: `undefined`)
   * - `--form-control-invalid-border-color`: Determines the error border color. (default: `undefined`)
   * - `--form-control-invalid-message-fg-color`: Determines the error text color. (default: `undefined`)
   * - `--form-control-invalid-message-font-size`: Determines the error message font size. (default: `undefined`)
   * - `--form-control-label-fg-color`: Determines the label color. (default: `undefined`)
   * - `--form-control-label-font-size`: Determines the label font size. (default: `undefined`)
   * - `--form-control-label-font-weight`: Determines the label font weight. (default: `undefined`)
   * - `--form-control-label-gap`: Determines the margin between label and the control. (default: `undefined`)
   * - `--form-control-label-required-indicator-gap`: Determines the margin between the required indicator and the label. (default: `undefined`)
   * - `--form-control-padding-x`: Determines the inline padding within the input element. (default: `undefined`)
   * - `--form-control-padding-y`: Determines the input block padding within the input element. (default: `undefined`)
   * - `--form-control-placeholder-color`: Determines the placeholder text color. (default: `undefined`)
   * - `--form-control-range-thumb-size`: Determines thumb size when the input type is range. (default: `undefined`)
   * - `--form-control-range-track-margin-top`: Determines the margin-top of the track when the input type is range. (default: `undefined`)
   * - `--form-control-range-track-size`: Determines track size when the input type is range. (default: `undefined`)
   *
   * ## CSS Parts
   *
   * Custom selectors for styling elements within the component.
   *
   * - `end`: Container for the end slot content.
   * - `form-control-error-text`: The error message container.
   * - `form-control-error-text-icon`: The error message icon.
   * - `form-control-error-text-message`: The error message text.
   * - `form-control-help-text`: The help text container.
   * - `select-base`: The component's base wrapper.
   * - `select-control`: The component's select control.
   * - `select-control-wrapper`: The component's select control wrapper.
   * - `select-icon`: The component's select icon.
   * - `select-label`: The component's label.
   * - `start`: Container for the start slot content.
   */
  "fui-select": Partial<
    FluentSelectProps &
      FluentSelectSolidJsProps &
      BaseProps<FluentSelect> &
      BaseEvents
  >;

  /**
   * A side nav component that displays a list of nav items.
   *
   * ## Attributes & Properties
   *
   * Component attributes and properties that can be applied to the element or by using JavaScript.
   *
   * - `expand-mode`/`expandMode`: Represents the expand mode for the side nav.
   * - `size`: Represents the size of the nav item component.
   * - `dir`: The dir global attribute is an enumerated attribute that indicates the directionality of the element's text.
   * - `selectedItem`: Represents the currently selected nav item. (property only)
   *
   * ## Events
   *
   * Events that will be emitted by the component.
   *
   * - `ready`: Emitted when the component is ready.
   *
   * ## Slots
   *
   * Areas where markup can be added to the component.
   *
   * - `(default)`: Utilized for specifying the side nav items.
   * - `footer`: Utilized for specifying the footer of the side nav.
   * - `heading`: Utilized for specifying the heading of the side nav.
   *
   * ## CSS Custom Properties
   *
   * CSS variables available for styling the component.
   *
   * - `--side-nav-bg-color`: The background color of the side nav component. (default: `undefined`)
   * - `--side-nav-fg-color`: The foreground color of the side nav component. (default: `undefined`)
   * - `--side-nav-padding`: The padding of the side nav component. (default: `undefined`)
   *
   * ## CSS Parts
   *
   * Custom selectors for styling elements within the component.
   *
   * - `side-nav-base`: The root container of the side nav.
   * - `side-nav-content`: The content wrapper.
   * - `side-nav-list-items`: The list items container.
   */
  "fui-side-nav": Partial<
    FluentSideNavProps &
      FluentSideNavSolidJsProps &
      BaseProps<FluentSideNav> &
      BaseEvents
  >;

  /**
   * The Skeleton component is a temporary animation placeholder for when a service call takes time to return data and we don't want to block rendering the rest of the UI.
   *
   * ## Attributes & Properties
   *
   * Component attributes and properties that can be applied to the element or by using JavaScript.
   *
   * - `animation`: The animation type of the skeleton.
   * - `appearance`: The appearance of the skeleton.
   * - `dir`: The dir global attribute is an enumerated attribute that indicates the directionality of the element's text.
   * - `shape`: The shape of the Skeleton.
   *
   * ## Events
   *
   * Events that will be emitted by the component.
   *
   * - `ready`: Emitted when the component is ready.
   *
   * ## CSS Custom Properties
   *
   * CSS variables available for styling the component.
   *
   * - `--skeleton-bg-color`: The background color of the skeleton. (default: `undefined`)
   * - `--skeleton-sheen-color`: The color of the skeleton sheen effect. (default: `undefined`)
   * - `--skeleton-animation`: the animation for the skeleton. (default: `undefined`)
   * - `--skeleton-bg-size`: the background image size for pulse or wave animations. (default: `undefined`)
   * - `--skeleton-border-radius`: the border radius for the skeleton. (default: `undefined`)
   * - `--skeleton-min-height`: minimum height of the skeleton. (default: `undefined`)
   * - `--skeleton-width`: the width of the skeleton. (default: `undefined`)
   *
   * ## CSS Parts
   *
   * Custom selectors for styling elements within the component.
   *
   * - `skeleton-base`: the component's base wrapper
   */
  "fui-skeleton": Partial<
    FluentSkeletonProps &
      FluentSkeletonSolidJsProps &
      BaseProps<FluentSkeleton> &
      BaseEvents
  >;

  /**
   * A Slider represents an input that allows user to choose a value from within a specific range.
   *
   * ## Attributes & Properties
   *
   * Component attributes and properties that can be applied to the element or by using JavaScript.
   *
   * - `max`: The input's maximum value.
   * - `min`: The input's minimum value.
   * - `orientation`: Orientation of the slider.
   * - `size`: The size of the slider.
   * - `step`: Stepping interval to specify the level of granularity allowed for value.
   * - `type`: undefined
   * - `autocapitalize`: Controls whether and how text input is automatically capitalized as it is entered/edited by the user.
   * - `autocomplete`: Permission the user agent has to provide automated assistance in filling out form field values and the type of
   * information expected in the field.
   * - `autofocus`: Focus on the input on page load.
   * - `dir`: The dir global attribute is an enumerated attribute that indicates the directionality of the element's text.
   * - `disabled`: Disables the input.
   * - `enterkeyhint`: Used to customize the label or icon of the Enter key on virtual keyboards.
   * - `error-message`/`errorMessage`: The input's error message.
   * - `help-text`/`helpText`: The input's help text. Alternatively, you can use the help-text slot.
   * - `hide-label`/`hideLabel`: Hides the input label and help text.
   * - `inputmode`: Hints at the type of data that might be entered by the user while editing the element or its contents.
   * - `invalid`: This will be true when the control is in an invalid state. Validity is determined by the `required` prop.
   * - `label`: The input's label. If you need to display HTML, you can use the `label` slot instead.
   * - `label-position`/`labelPosition`: The position of the label
   * - `maxlength`: The input's maxlength attribute.
   * - `minlength`: The input's minlength attribute.
   * - `name`: The input's name attribute.
   * - `pattern`: A pattern to validate input against.
   * - `placeholder`: The input's placeholder text.
   * - `readonly`: Makes the input readonly.
   * - `required`: Makes the input a required field.
   * - `spellcheck`: Enables spell checking on the input.
   * - `value`: The input's value attribute.
   * - `validationMessage`: Gets the current validation message, if one exists. (property only) (readonly)
   * - `validity`: Gets the validity of the input. (property only) (readonly)
   * - `valueAsDate`: Gets or sets the current value as a `Date` object. Only valid when `type` is `date`. (property only)
   * - `valueAsNumber`: Gets or sets the current value as a number. (property only)
   *
   * ## Events
   *
   * Events that will be emitted by the component.
   *
   * - `change`: Emitted when an alteration to the control's value is committed by the user.
   * - `input`: Emitted when the value is being changed by the user.
   * - `ready`: Emitted when the component is ready.
   *
   * ## Slots
   *
   * Areas where markup can be added to the component.
   *
   * - `(default)`: The options in the datalist.
   * - `end`: A presentational suffix icon or similar element.
   * - `label`: The input's label. Alternatively, you can use the label prop.
   * - `start`: A presentational prefix icon or similar element.
   *
   * ## Methods
   *
   * Methods that can be called to access component functionality.
   *
   * - `checkValidity() => boolean | undefined`: Checks for validity but doesn't report a validation message when invalid.
   * - `reportValidity() => boolean | undefined`: Checks for validity and shows the browser's validation message if the control is invalid.
   * - `setCustomValidity(message = '') => void`: Sets a custom validation message.
   *
   * ## CSS Custom Properties
   *
   * CSS variables available for styling the component.
   *
   * - `--slider-ticks-thickness`: The thickness of the slider's ticks. (default: `undefined`)
   * - `--slider-thumb-outline`: The outline of the slider's thumb. (default: `undefined`)
   * - `--vertical-slider-height`: Slider height in vertical orientation. (default: `undefined`)
   * - `--input-range-active-bg-color`: The background color of the progress track and thumb when the input is active and the input type is `range`. (default: `undefined`)
   * - `--input-range-active-fg-color`: The foreground color of the progress track and thumb when the input is active and the input type is `range`. (default: `undefined`)
   * - `--input-range-disabled-bg-color`: The background color of the progress track and thumb when the input is disabled and the input type is `range`. (default: `undefined`)
   * - `--input-range-disabled-fg-color`: The foreground color of the progress track and thumb when the input is disabled and the input type is `range`. (default: `undefined`)
   * - `--input-range-hover-bg-color`: The background color of the progress track and thumb when the input is hovered and the input type is `range`. (default: `undefined`)
   * - `--input-range-hover-fg-color`: The foreground color of the progress track and thumb when the input is hovered and the input type is `range`. (default: `undefined`)
   * - `--input-range-progress-color`: The color of the slider's track that represents the selected range. (default: `undefined`)
   * - `--input-range-thumb-color`: The color of the slider's thumb. (default: `undefined`)
   * - `--input-range-track-color`: The color of the slider's track. (default: `undefined`)
   * - `--default-border`: Determines the border of the control. (default: `undefined`)
   * - `--form-control-bg-color`: Determines the background color for the control. (default: `undefined`)
   * - `--form-control-border-radius`: Determines the border radius of the control. (default: `undefined`)
   * - `--form-control-disabled-bg-color`: Determines the disabled input background color. (default: `undefined`)
   * - `--form-control-disabled-border-color`: Determines the disabled input border color. (default: `undefined`)
   * - `--form-control-disabled-fg-color`: Determines the disabled input foreground color. (default: `undefined`)
   * - `--form-control-disabled-opacity`: Determines the disabled input opacity. (default: `undefined`)
   * - `--form-control-fg-color`: Determines the control text color. (default: `undefined`)
   * - `--form-control-focus-border-color`: Determines the focused control border color. (default: `undefined`)
   * - `--form-control-font-size`: Determines the font size. (default: `undefined`)
   * - `--form-control-help-text-fg-color`: Determines the help text color. (default: `undefined`)
   * - `--form-control-help-text-font-size`: Determines the help text font size. (default: `undefined`)
   * - `--form-control-help-text-font-weight`: Determines the help text font weight. (default: `undefined`)
   * - `--form-control-help-text-gap`: Determines the margin after help text. (default: `undefined`)
   * - `--form-control-icon-gap`: Determines the margin between start/end icons and the input. (default: `undefined`)
   * - `--form-control-input-height`: Determines the input height. (default: `undefined`)
   * - `--form-control-invalid-border-color`: Determines the error border color. (default: `undefined`)
   * - `--form-control-invalid-message-fg-color`: Determines the error text color. (default: `undefined`)
   * - `--form-control-invalid-message-font-size`: Determines the error message font size. (default: `undefined`)
   * - `--form-control-label-fg-color`: Determines the label color. (default: `undefined`)
   * - `--form-control-label-font-size`: Determines the label font size. (default: `undefined`)
   * - `--form-control-label-font-weight`: Determines the label font weight. (default: `undefined`)
   * - `--form-control-label-gap`: Determines the margin between label and the control. (default: `undefined`)
   * - `--form-control-label-required-indicator-gap`: Determines the margin between the required indicator and the label. (default: `undefined`)
   * - `--form-control-padding-x`: Determines the inline padding within the input element. (default: `undefined`)
   * - `--form-control-padding-y`: Determines the input block padding within the input element. (default: `undefined`)
   * - `--form-control-placeholder-color`: Determines the placeholder text color. (default: `undefined`)
   * - `--form-control-range-thumb-size`: Determines thumb size when the input type is range. (default: `undefined`)
   * - `--form-control-range-track-margin-top`: Determines the margin-top of the track when the input type is range. (default: `undefined`)
   * - `--form-control-range-track-size`: Determines track size when the input type is range. (default: `undefined`)
   *
   * ## CSS Parts
   *
   * Custom selectors for styling elements within the component.
   *
   * - `slider-input-control-wrapper`: The wrapper of the start slot, form control input, and end slot.
   * - `end`: Container for end slot.
   * - `form-control-error-text`: The error message container.
   * - `form-control-error-text-icon`: The error message icon.
   * - `form-control-error-text-message`: The error message text.
   * - `form-control-help-text`: The help text container.
   * - `input`: The native input element.
   * - `input-base`: The component's base wrapper.
   * - `input-control`: The wrapper for start, input, and end.
   * - `input-label`: The label.
   * - `start`: Container for start slot.
   */
  "fui-slider": Partial<
    FluentSliderProps &
      FluentSliderSolidJsProps &
      BaseProps<FluentSlider> &
      BaseEvents
  >;

  /**
   * A spinner alerts a user that content is being loaded or processed and they should wait for the activity to complete.
   *
   * ## Attributes & Properties
   *
   * Component attributes and properties that can be applied to the element or by using JavaScript.
   *
   * - `appearance`: Controls the appearance of the spinner.
   * - `size`: Controls the size of the spinner.
   * - `dir`: The dir global attribute is an enumerated attribute that indicates the directionality of the element's text.
   * - `label`: A custom label rendered under the progress ring.
   * - `label-position`/`labelPosition`: The position of the progress label.
   *
   * ## Events
   *
   * Events that will be emitted by the component.
   *
   * - `ready`: Emitted when the component is ready.
   *
   * ## Slots
   *
   * Areas where markup can be added to the component.
   *
   * - `(default)`: A label to show next to the spinner when the `label` attribute is not provided.
   *
   * ## CSS Custom Properties
   *
   * CSS variables available for styling the component.
   *
   * - `--spinner-gap`: The gap between the spinner and its label. (default: `undefined`)
   * - `--spinner-image-animation`: The animation for the spinner image. (default: `undefined`)
   * - `--spinner-indicator-animation`: The animation for the spinner indicator. (default: `undefined`)
   * - `--spinner-indicator-color`: The color of the spinner indicator. (default: `undefined`)
   * - `--spinner-label-color`: The color of the spinner label. (default: `undefined`)
   * - `--spinner-label-font-size`: The font size of the spinner label. (default: `undefined`)
   * - `--spinner-label-font-weight`: The font weight of the spinner label. (default: `undefined`)
   * - `--spinner-ring-size`: The size of the spinner ring. (default: `undefined`)
   * - `--spinner-stroke-dasharray`: The stroke dash array of the spinner. (default: `undefined`)
   * - `--spinner-stroke-dashoffset`: The stroke dash offset of the spinner. (default: `undefined`)
   * - `--spinner-track-color`: The color of the spinner track. (default: `undefined`)
   * - `--spinner-track-width`: The width of the spinner track. (default: `undefined`)
   * - `--spinner-label-line-height`: Line height of the label text. (default: `undefined`)
   *
   * ## CSS Parts
   *
   * Custom selectors for styling elements within the component.
   *
   * - `spinner-base`: The component's base wrapper.
   * - `spinner-container`: The spinner's container.
   * - `spinner-image`: The spinner's SVG element.
   * - `spinner-indicator`: The spinner's indicator.
   * - `spinner-label`: The spinner's label.
   * - `spinner-track`: The spinner's track.
   */
  "fui-spinner": Partial<
    FluentSpinnerProps &
      FluentSpinnerSolidJsProps &
      BaseProps<FluentSpinner> &
      BaseEvents
  >;

  /**
   * Switch mimics a physical switch that can be turned on or off.
   *
   * ## Attributes & Properties
   *
   * Component attributes and properties that can be applied to the element or by using JavaScript.
   *
   * - `autofocus`: Focus on the input on page load.
   * - `checked`: Draws the switch in a checked state.
   * - `dir`: The dir global attribute is an enumerated attribute that indicates the directionality of the element's text.
   * - `disabled`: Disables the input.
   * - `error-message`/`errorMessage`: The input's error message.
   * - `help-text`/`helpText`: The input's help text. Alternatively, you can use the help-text slot.
   * - `hide-label`/`hideLabel`: Hides the input label and help text.
   * - `invalid`: This will be true when the control is in an invalid state. Validity is determined by the `required` prop.
   * - `label`: The input's label. If you need to display HTML, you can use the `label` slot instead.
   * - `label-position`/`labelPosition`: The position of the label
   * - `name`: The input's name attribute.
   * - `readonly`: Makes the input readonly.
   * - `required`: Makes the input a required field.
   * - `value`: The input's value attribute.
   * - `validationMessage`: Gets the current validation message, if one exists. (property only) (readonly)
   * - `validity`: Gets the validity of the input. (property only) (readonly)
   *
   * ## Events
   *
   * Events that will be emitted by the component.
   *
   * - `blur`: Emitted when the control loses focus.
   * - `change`: Emitted when the control's checked state changes.
   * - `focus`: Emitted when the control gains focus.
   * - `input`: fires when the value of the element has been changed as a direct result of a user action
   * - `ready`: Emitted when the component has completed its initial render.
   *
   * ## Slots
   *
   * Areas where markup can be added to the component.
   *
   * - `checked-message`: The message to display when the toggle is checked.
   * - `label`: The switch's label.
   * - `unchecked-message`: The message to display when the toggle is unchecked.
   *
   * ## Methods
   *
   * Methods that can be called to access component functionality.
   *
   * - `checkValidity() => boolean | undefined`: Checks for validity but doesn't report a validation message when invalid.
   * - `click() => void`: Simulates a click on the switch.
   * - `reportValidity() => boolean | undefined`: Checks for validity and shows the browser's validation message if the control is invalid.
   * - `setCustomValidity(message = '') => void`: Sets a custom validation message.
   *
   * ## CSS Custom Properties
   *
   * CSS variables available for styling the component.
   *
   * - `--switch-control-active-border-color`: The control border color when active. (default: `undefined`)
   * - `--switch-control-bg-color`: The background color of the switch control. (default: `undefined`)
   * - `--switch-control-border-color`: The border color of the switch control. (default: `undefined`)
   * - `--switch-control-checked-active-bg-color`: The control background color when checked and active. (default: `undefined`)
   * - `--switch-control-checked-bg-color`: The control background color when checked. (default: `undefined`)
   * - `--switch-control-checked-border-color`: The control border color when checked. (default: `undefined`)
   * - `--switch-control-checked-hover-bg-color`: The control background color when checked and hovered. (default: `undefined`)
   * - `--switch-control-checked-hover-border-color`: The control border color when checked and hovered. (default: `undefined`)
   * - `--switch-control-hover-border-color`: The control border color when hovered. (default: `undefined`)
   * - `--switch-control-transition`: The transition applied to the switch control. (default: `undefined`)
   * - `--switch-height`: The height of the switch. (default: `undefined`)
   * - `--switch-thumb-active-bg-color`: The thumb background color when active. (default: `undefined`)
   * - `--switch-thumb-bg-color`: The background color of the switch thumb. (default: `undefined`)
   * - `--switch-thumb-checked-active-bg-color`: The thumb background color when checked and active. (default: `undefined`)
   * - `--switch-thumb-checked-bg-color`: The thumb background color when checked. (default: `undefined`)
   * - `--switch-thumb-checked-hover-bg-color`: The thumb background color when checked and hovered. (default: `undefined`)
   * - `--switch-thumb-hover-bg-color`: The thumb background color when hovered. (default: `undefined`)
   * - `--switch-thumb-size`: The size of the switch thumb. (default: `undefined`)
   * - `--switch-thumb-transition`: The transition applied to the switch thumb. (default: `undefined`)
   * - `--switch-transition-duration`: The duration of switch transitions. (default: `undefined`)
   * - `--switch-transition-function`: The timing function for switch transitions. (default: `undefined`)
   * - `--switch-control-active-bg-color`: The background color of the switch control when active. (default: `undefined`)
   * - `--switch-control-checked-active-border-color`: The border color of the switch control when checked and active. (default: `undefined`)
   * - `--switch-control-hover-bg-color`: The background color of the switch control when hovered. (default: `undefined`)
   * - `--switch-focused-outline`: The outline style of the switch wrapper when the switch is focused. (default: `undefined`)
   * - `--switch-thumb-transform`: The shift of the thumb along the x-axis. (default: `undefined`)
   * - `--switch-width`: The width of the switch. (default: `undefined`)
   * - `--default-border`: Determines the border of the control. (default: `undefined`)
   * - `--form-control-bg-color`: Determines the background color for the control. (default: `undefined`)
   * - `--form-control-border-radius`: Determines the border radius of the control. (default: `undefined`)
   * - `--form-control-disabled-bg-color`: Determines the disabled input background color. (default: `undefined`)
   * - `--form-control-disabled-border-color`: Determines the disabled input border color. (default: `undefined`)
   * - `--form-control-disabled-fg-color`: Determines the disabled input foreground color. (default: `undefined`)
   * - `--form-control-disabled-opacity`: Determines the disabled input opacity. (default: `undefined`)
   * - `--form-control-fg-color`: Determines the control text color. (default: `undefined`)
   * - `--form-control-focus-border-color`: Determines the focused control border color. (default: `undefined`)
   * - `--form-control-font-size`: Determines the font size. (default: `undefined`)
   * - `--form-control-help-text-fg-color`: Determines the help text color. (default: `undefined`)
   * - `--form-control-help-text-font-size`: Determines the help text font size. (default: `undefined`)
   * - `--form-control-help-text-font-weight`: Determines the help text font weight. (default: `undefined`)
   * - `--form-control-help-text-gap`: Determines the margin after help text. (default: `undefined`)
   * - `--form-control-icon-gap`: Determines the margin between start/end icons and the input. (default: `undefined`)
   * - `--form-control-input-height`: Determines the input height. (default: `undefined`)
   * - `--form-control-invalid-border-color`: Determines the error border color. (default: `undefined`)
   * - `--form-control-invalid-message-fg-color`: Determines the error text color. (default: `undefined`)
   * - `--form-control-invalid-message-font-size`: Determines the error message font size. (default: `undefined`)
   * - `--form-control-label-fg-color`: Determines the label color. (default: `undefined`)
   * - `--form-control-label-font-size`: Determines the label font size. (default: `undefined`)
   * - `--form-control-label-font-weight`: Determines the label font weight. (default: `undefined`)
   * - `--form-control-label-gap`: Determines the margin between label and the control. (default: `undefined`)
   * - `--form-control-label-required-indicator-gap`: Determines the margin between the required indicator and the label. (default: `undefined`)
   * - `--form-control-padding-x`: Determines the inline padding within the input element. (default: `undefined`)
   * - `--form-control-padding-y`: Determines the input block padding within the input element. (default: `undefined`)
   * - `--form-control-placeholder-color`: Determines the placeholder text color. (default: `undefined`)
   * - `--form-control-range-thumb-size`: Determines thumb size when the input type is range. (default: `undefined`)
   * - `--form-control-range-track-margin-top`: Determines the margin-top of the track when the input type is range. (default: `undefined`)
   * - `--form-control-range-track-size`: Determines track size when the input type is range. (default: `undefined`)
   *
   * ## CSS Parts
   *
   * Custom selectors for styling elements within the component.
   *
   * - `form-control-error-text`: The error message container.
   * - `form-control-error-text-icon`: The error message icon.
   * - `form-control-error-text-message`: The error message text.
   * - `form-control-help-text`: The help text container.
   * - `switch-base`: The component's internal wrapper.
   * - `switch-checked-message`: The message to display when the toggle is checked.
   * - `switch-control`: The switch control.
   * - `switch-label`: The switch label.
   * - `switch-thumb`: The switch position indicator.
   * - `switch-unchecked-message`: The message to display when the toggle is unchecked.
   */
  "fui-switch": Partial<
    FluentSwitchProps &
      FluentSwitchSolidJsProps &
      BaseProps<FluentSwitch> &
      BaseEvents
  >;

  /**
   * Tab panel is a sub element that is used within Tabs. This sub components represents the content which belongs to a certain Tab.
   *
   * ## Attributes & Properties
   *
   * Component attributes and properties that can be applied to the element or by using JavaScript.
   *
   * - `dir`: The dir global attribute is an enumerated attribute that indicates the directionality of the element's text.
   *
   * ## Events
   *
   * Events that will be emitted by the component.
   *
   * - `ready`: Emitted when the component is ready.
   * - `tab-after-hide`: Emitted when the tab panel is hidden and the transition is finished.
   * - `tab-after-show`: Emitted when the tab panel is shown and the transition is finished.
   * - `tab-hide`: Emitted when the tab panel is hidden.
   * - `tab-show`: Emitted when the tab panel is shown.
   *
   * ## Slots
   *
   * Areas where markup can be added to the component.
   *
   * - `(default)`: The tab panel's content.
   *
   * ## CSS Custom Properties
   *
   * CSS variables available for styling the component.
   *
   * - `--tab-panel-transition`: The transition applied to the tab panel. (default: `undefined`)
   * - `--tab-panel-padding-x`: The component's inline padding. (default: `undefined`)
   * - `--tab-panel-padding-y`: The component's block padding. (default: `undefined`)
   * - `--tab-panel-border-color`: The border color of the tab panel. (default: `undefined`)
   * - `--tab-panel-border-width`: The border width of the tab panel. (default: `undefined`)
   * - `--tab-panel-border-style`: The border style of the tab panel. (default: `undefined`)
   * - `--tab-panel-border-radius`: The border radius of the tab panel. (default: `undefined`)
   * - `--tab-panel-min-height`: The minimum height of the tab panel. (default: `undefined`)
   * - `--tab-panel-box-shadow`: The box shadow of the tab panel. (default: `undefined`)
   * - `--tab-panel-bg-color`: The background color of the tab panel. (default: `undefined`)
   * - `--tab-panel-fg-color`: The foreground color of the tab panel. (default: `undefined`)
   *
   * ## CSS Parts
   *
   * Custom selectors for styling elements within the component.
   *
   * - `tab-panel-base`: The component's internal wrapper.
   */
  "fui-tab-panel": Partial<
    FluentTabPanelProps &
      FluentTabPanelSolidJsProps &
      BaseProps<FluentTabPanel> &
      BaseEvents
  >;

  /**
   * Tab is a sub element that is used within Tabs. This sub components represents the clickable options that a end user may choose from.
   *
   * ## Attributes & Properties
   *
   * Component attributes and properties that can be applied to the element or by using JavaScript.
   *
   * - `dir`: The dir global attribute is an enumerated attribute that indicates the directionality of the element's text.
   * - `disabled`: Disables the component on page load.
   * - `selected`: Enables a selected tab.
   *
   * ## Events
   *
   * Events that will be emitted by the component.
   *
   * - `ready`: Emitted when the component is ready.
   *
   * ## Slots
   *
   * Areas where markup can be added to the component.
   *
   * - `(default)`: Tab's content.
   * - `end`: Content to show after the tab's content.
   * - `start`: Content to show before the tab's content.
   *
   * ## CSS Custom Properties
   *
   * CSS variables available for styling the component.
   *
   * - `--tab-hover-indicator-active-bg-color`: The background color of the hover indicator when the tab is active. (default: `undefined`)
   * - `--tab-hover-indicator-bg-color`: The background color of the hover indicator when the tab is hovered. (default: `undefined`)
   * - `--tab-hover-indicator-border-radius`: The border radius of the hover indicator. (default: `undefined`)
   * - `--tab-hover-indicator-thickness`: The thickness of the hover indicator. (default: `undefined`)
   * - `--tab-fg-color`: The foreground color of the tab. (default: `undefined`)
   * - `--tab-active-fg-color`: The foreground color when the tab is active. (default: `undefined`)
   * - `--tab-disabled-fg-color`: The foreground color when the tab is disabled. (default: `undefined`)
   * - `--tab-hover-fg-color`: The foreground color when the tab is hovered. (default: `undefined`)
   * - `--tab-active-bg-color`: The background color of the tab when active. (default: `undefined`)
   * - `--tab-active-border-color`: The border color of the tab when active. (default: `undefined`)
   * - `--tab-active-font-weight`: The font weight of the tab when active. (default: `undefined`)
   * - `--tab-bg-color`: The background color of the tab. (default: `undefined`)
   * - `--tab-border-color`: The border color of the tab. (default: `undefined`)
   * - `--tab-border-radius`: The border radius of the tab. (default: `undefined`)
   * - `--tab-border-width`: The width of the tab's border. (default: `undefined`)
   * - `--tab-border-style`: The style of the tab's border. (default: `undefined`)
   * - `--tab-disabled-bg-color`: The background color of the tab when disabled. (default: `undefined`)
   * - `--tab-disabled-border-color`: The border color of the tab when disabled. (default: `undefined`)
   * - `--tab-disabled-opacity`: The opacity of the tab when disabled. (default: `undefined`)
   * - `--tab-focus-bg-color`: The background color of the tab when focused. (default: `undefined`)
   * - `--tab-focus-border-color`: The border color of the tab when focused. (default: `undefined`)
   * - `--tab-focus-fg-color`: The foreground color of the tab when focused. (default: `undefined`)
   * - `--tab-font-size`: The font size of the tab. (default: `undefined`)
   * - `--tab-font-weight`: The font weight of the tab. (default: `undefined`)
   * - `--tab-gap`: The gap between elements inside the tab. (default: `undefined`)
   * - `--tab-hover-bg-color`: The background color of the tab when hovered. (default: `undefined`)
   * - `--tab-hover-border-color`: The border color of the tab when hovered. (default: `undefined`)
   * - `--tab-icon-gap`: The gap between an icon and text in the tab. (default: `undefined`)
   * - `--tab-icon-size`: The size of icons in the tab. (default: `undefined`)
   * - `--tab-padding-x`: The component's inline padding. (default: `undefined`)
   * - `--tab-padding-y`: The component's block padding. (default: `undefined`)
   * - `--tab-transition`: The transition effect for tab state changes. (default: `undefined`)
   *
   * ## CSS Parts
   *
   * Custom selectors for styling elements within the component.
   *
   * - `tab-base`: The component's internal wrapper.
   */
  "fui-tab": Partial<
    FluentTabProps & FluentTabSolidJsProps & BaseProps<FluentTab> & BaseEvents
  >;

  /**
   * Tabs provides single selection from tabs. When a tab is selected, the application displays content associated with the selected tab and hides other content.
   *
   * ## Attributes & Properties
   *
   * Component attributes and properties that can be applied to the element or by using JavaScript.
   *
   * - `appearance`: Tabs supports 'transparent' and 'subtle' appearance.
   * 'subtle': Minimizes emphasis to blend into the background until hovered or focused.
   * 'transparent': No background and border styling The appearance affects each of the contained tabs.
   * - `disable-animation`/`disableAnimation`: Disabled the sliding animation.
   * - `size`: A set of tabs can be one of several preset sizes.
   * - `active-id`/`activeId`: Refers to the currently active tab.
   * - `dir`: The dir global attribute is an enumerated attribute that indicates the directionality of the element's text.
   * - `layout`: Whether to render the tabs in a column or row fashion. The default value is a `horizontal` layout.
   * - `manual-activation`/`manualActivation`: Set this if you do not want to navigate to a new tab with arrow keys, users will need to push "space" or "enter" to navigate.
   *
   * ## Events
   *
   * Events that will be emitted by the component.
   *
   * - `ready`: Emitted when the component is ready.
   * - `tabs-change`: Emitted when the active tab changes.
   *
   * ## Slots
   *
   * Areas where markup can be added to the component.
   *
   * - `(default)`: where the tab list is displayed.
   * - `tabpanel`: where the content that belongs to a individual Tab is displayed.
   *
   * ## CSS Custom Properties
   *
   * CSS variables available for styling the component.
   *
   * - `--tabs-active-indicator-active-bg-color`: The active indicator's background when the tab is active. (default: `undefined`)
   * - `--tabs-active-indicator-bg-color`: The active's indicator background. (default: `undefined`)
   * - `--tabs-active-indicator-disabled-bg-color`: The active indicator's background when the tab is disabled. (default: `undefined`)
   * - `--tabs-active-indicator-focus-bg-color`: The active indicator's background when the tab is focused. (default: `undefined`)
   * - `--tabs-active-indicator-hover-bg-color`: The active indicator's background when the tab is hovered. (default: `undefined`)
   * - `--tabs-active-indicator-length`: The active's indicator size depending on the tabs orientation. (default: `undefined`)
   * - `--tabs-active-indicator-thickness`: The height or width of the active indicator depending on the tabs orientation. (default: `undefined`)
   * - `--tabs-active-indicator-transition`: The active indicator's CSS transition. (default: `undefined`)
   * - `--tabs-align`: The alignment of the tabs ('start', 'center', or 'end'). (default: `undefined`)
   * - `--tabs-bg-color`: The background color of the tabs container. (default: `undefined`)
   * - `--tabs-border-color`: The border color of the tabs container. (default: `undefined`)
   * - `--tabs-border-radius`: The border radius of the tabs container. (default: `undefined`)
   * - `--tabs-border-style`: The border style of the tabs container. (default: `undefined`)
   * - `--tabs-border-width`: The border width of the tabs container. (default: `undefined`)
   * - `--tabs-gap`: The gap between each tab. (default: `undefined`)
   * - `--tabs-padding-x`: The horizontal padding of the tabs container. (default: `undefined`)
   * - `--tabs-padding-y`: The vertical padding of the tabs container. (default: `undefined`)
   * - `--tabs-tablist-spacing`: The spacing between the tablist and tab panels. (default: `undefined`)
   * - `--tabs-vertical-min-width`: The minimum width for tabs in vertical layout. (default: `undefined`)
   *
   * ## CSS Parts
   *
   * Custom selectors for styling elements within the component.
   *
   * - `tabs-active-indicator`: The active indicator.
   * - `tabs-tablist`: The tab list container.
   */
  "fui-tabs": Partial<
    FluentTabsProps &
      FluentTabsSolidJsProps &
      BaseProps<FluentTabs> &
      BaseEvents
  >;

  /**
   * A Tag provides a visual representation of an attribute, person, or asset.
   *
   * ## Attributes & Properties
   *
   * Component attributes and properties that can be applied to the element or by using JavaScript.
   *
   * - `appearance`: A Tag can have filled, outline, or brand experience
   * - `disabled`: A tag can be disabled
   * - `dismiss-label`/`dismissLabel`: undefined
   * - `dismissible`: A Tag can be dismissible
   * - `secondary-text`/`secondaryText`: A tag can have secondary text
   * - `shape`: A Tag can have rounded or circular shape
   * - `size`: A Tag has three sizes
   * - `autofocus`: Auto focuses the component on page load.
   * - `dir`: The dir global attribute is an enumerated attribute that indicates the directionality of the element's text.
   *
   * ## Events
   *
   * Events that will be emitted by the component.
   *
   * - `dismiss`: custom event that indicates when the dismiss icon has been clicked
   * - `ready`: Emitted when the component is ready.
   *
   * ## Slots
   *
   * Areas where markup can be added to the component.
   *
   * - `default`: The primary content of the tag.
   * - `dismiss-icon`: Slot for the dismiss icon.
   * - `start`: Visual prefix icon or similar element.
   *
   * ## CSS Custom Properties
   *
   * CSS variables available for styling the component.
   *
   * - `--tag-avatar-size`: determines the size of the avatar if present. (default: `undefined`)
   * - `--tag-avatar-font-size`: determines the font size of the avatar if present. (default: `undefined`)
   * - `--tag-bg-color`: determines the background color. (default: `undefined`)
   * - `--tag-border-color`: determines the border color. (default: `undefined`)
   * - `--tag-border-radius`: determines the border radius. (default: `undefined`)
   * - `--tag-border-style`: determines the border style. (default: `undefined`)
   * - `--tag-border-width`: determines the border width. (default: `undefined`)
   * - `--tag-fg-color`: determines the foreground color. (default: `undefined`)
   * - `--tag-disabled-bg-color`: determines the background color when disabled. (default: `undefined`)
   * - `--tag-disabled-border-color`: determines the border color when disabled. (default: `undefined`)
   * - `--tag-disabled-fg-color`: determines the foreground color when disabled. (default: `undefined`)
   * - `--tag-hover-bg-color`: determines the background color when hovered. (default: `undefined`)
   * - `--tag-hover-border-color`: determines the border color when hovered. (default: `undefined`)
   * - `--tag-hover-fg-color`: determines the foreground color when hovered. (default: `undefined`)
   * - `--tag-focus-bg-color`: determines the background color when focused. (default: `undefined`)
   * - `--tag-focus-border-color`: determines the border color when focused. (default: `undefined`)
   * - `--tag-focus-fg-color`: determines the foreground color when focused. (default: `undefined`)
   * - `--tag-active-bg-color`: determines the background color when active. (default: `undefined`)
   * - `--tag-active-border-color`: determines the border color when active. (default: `undefined`)
   * - `--tag-active-fg-color`: determines the foreground color when active. (default: `undefined`)
   * - `--tag-dismiss-fg-hover-color`: determines the dismiss icon foreground color when hovered. (default: `undefined`)
   * - `--tag-dismiss-fg-active-color`: determines the dismiss icon foreground color when active. (default: `undefined`)
   *
   * ## CSS Parts
   *
   * Custom selectors for styling elements within the component.
   *
   * - `tag-base`: The component's base wrapper.
   * - `tag-dismiss-icon`: The container that wraps the dismiss icon.
   * - `tag-primary`: The container for the primary content.
   * - `tag-secondary`: The container for the secondary content.
   * - `tag-start`: The container that wraps the prefix.
   */
  "fui-tag": Partial<
    FluentTagProps & FluentTagSolidJsProps & BaseProps<FluentTag> & BaseEvents
  >;

  /**
   * A teaching popover displays educational content on top of other content to guide users through new features.
   * This component wraps the existing pop-over component and provides an extensible UI for onboarding.
   *
   * ## Attributes & Properties
   *
   * Component attributes and properties that can be applied to the element or by using JavaScript.
   *
   * - `appearance`: Appearance of the pop over.
   * - `arrow-offset`/`arrowOffset`: The amount of space between the arrow and the edges of the dialog.
   * - `fixed-placement`/`fixedPlacement`: Set the popup to use a fixed position strategy. The default strategy works well in most cases, but if overflow is clipped, using a fixed position strategy can often workaround it.
   * - `header-text`/`headerText`: The header text. Displays a string like "Tips" in caption1 strong style.
   * - `heading`: The heading text. Alternatively, you can use the `heading` slot.
   * - `hide-arrow`/`hideArrow`: Hides the arrow.
   * - `viewport-threshold`/`viewportThreshold`: The minimum amount of space allowed between the edge of the dialog and the edge of the viewport.
   * - `anchor`: The element the popup will be anchored to. If the anchor lives outside of the popup, you can provide its `id` or a reference to it here. If the anchor lives inside the popup, use the `anchor` slot instead.
   * - `arrow`: Attaches an arrow to the popup. The arrow's size and color can be customized using the `--popup-arrow-size` and `--popup-arrow-color` custom properties. For additional customizations, you can also target the arrow using `::part(arrow)` in your stylesheet.
   * - `arrow-padding`/`arrowPadding`: The amount of padding between the arrow and the edges of the popup. If the popup has a border-radius, for example, this will prevent it from overflowing the corners.
   * - `arrow-placement`/`arrowPlacement`: The placement of the arrow.
   * - `auto-size`/`autoSize`: When set, this will cause the popup to automatically resize itself to prevent it from overflowing.
   * - `auto-size-padding`/`autoSizePadding`: The amount of padding, in pixels, to exceed before the auto-size behavior will occur.
   * - `content-role`/`contentRole`: Sets the role of the overlay content.
   * - `dir`: The dir global attribute is an enumerated attribute that indicates the directionality of the element's text.
   * - `distance`: The distance in pixels from which to offset the panel away from its anchor.
   * - `flip`: When set, placement of the popup will flip to the opposite site to keep it in view. You can use `flipFallbackPlacements` to further configure how the fallback placement is determined.
   * - `flip-fallback-placements`/`flipFallbackPlacements`: If the preferred placement doesn't fit, popup will be tested in these fallback placements until one fits. Must be a string of any number of placements separated by a space, e.g. "top bottom left". If no placement fits, the flip fallback strategy will be used instead.
   * - `flip-fallback-strategy`/`flipFallbackStrategy`: When neither the preferred placement nor the fallback placements fit, this value will be used to determine whether the popup should be positioned as it was initially preferred or using the best available fit based on available space.
   * - `flip-padding`/`flipPadding`: The amount of padding, in pixels, to exceed before the flip behavior will occur.
   * - `flipBoundary`: The flip boundary describes clipping element(s) that overflow will be checked relative to when flipping. By default, the boundary includes overflow ancestors that will cause the element to be clipped. If needed, you can change the boundary by passing a reference to one or more elements to this property.
   * - `focus-trap`/`focusTrap`: Provides keyboard focus trapping within the overlay content.
   * - `label`: The `aria-label` of the popup for assistive technologies.
   * - `open`: Indicates whether or not the component is open. Can be used in lieu of show/hide methods.
   * - `placement`: The preferred placement of the popup. Note that the actual placement will vary as configured to keep the panel inside of the viewport.
   * - `shift`: Moves the popup along the axis to keep it in view when clipped.
   * - `shift-padding`/`shiftPadding`: The amount of padding, in pixels, to exceed before the shift behavior will occur.
   * - `shiftBoundary`: The shift boundary describes clipping element(s) that overflow will be checked relative to when shifting. By default, the boundary includes overflow ancestors that will cause the element to be clipped. If needed, you can change the boundary by passing a reference to one or more elements to this property.
   * - `skidding`: The distance in pixels from which to offset the panel along its anchor.
   * - `strategy`: Determines how the popup is positioned. The `absolute` strategy works well in most cases, but if overflow is clipped, using a `fixed` position strategy can often workaround it.
   * - `sync`: Syncs the popup's width or height to that of the anchor element.
   * - `autoSizeBoundary`: The auto-size boundary describes clipping element(s) that overflow will be checked relative to when resizing. By default, the boundary includes overflow ancestors that will cause the element to be clipped. If needed, you can change the boundary by passing a reference to one or more elements to this property. (property only)
   *
   * ## Events
   *
   * Events that will be emitted by the component.
   *
   * - `pop-over-after-hide`: Emitted after the pop-over is closed and all transitions are complete.
   * - `pop-over-after-show`: Emitted after the pop-over is visible and all transitions are complete.
   * - `pop-over-hide`: Emitted when the pop-over closes.
   * - `pop-over-show`: Emitted when the pop-over is shown.
   * - `popup-after-hide`: @ignore
   * - `popup-after-show`: @ignore
   * - `popup-hide`: @ignore
   * - `popup-request-close`: Emitted before the pop-over is closed. This may occur by clicking the document outside of the pop-over, clicking the trigger button, pressing the escape key, or clicking the close button.
   * - `popup-show`: @ignore
   * - `teaching-popover-after-hide`: Emitted after the teaching popover is closed and all transitions are complete.
   * - `teaching-popover-after-show`: Emitted after the teaching popover is visible and all transitions are complete.
   * - `teaching-popover-hide`: Emitted when the teaching popover closes.
   * - `teaching-popover-request-close`: Emitted before the teaching popover is closed.
   * - `teaching-popover-show`: Emitted when the teaching popover is shown.
   * - `popup-reposition`: PopupRepositionEvent. Emitted when the popup is repositioned. This event can fire a lot, so avoid putting expensive operations in your listener or consider debouncing it.
   * - `ready`: Emitted when the component is ready.
   *
   * ## Slots
   *
   * Areas where markup can be added to the component.
   *
   * - `(default)`: Default content slot, including inline links.
   * - `anchor`: Required. The element the teaching popover is anchored to. Extended from pop-over.
   * - `footer`: Required. Button layout for actions.
   * - `header-icon`: Optional. Icon displayed in the header.
   * - `header-text`: Optional string. Displays "Tips" (or similar) in the caption1 strong style.
   * - `heading`: Required. Appears in subtitle2 style as the title.
   * - `imagery`: Optional. Centered image area (288px max width).
   *
   * ## Methods
   *
   * Methods that can be called to access component functionality.
   *
   * - `hide() => void`: Hides/closes the component.
   * - `reposition() => void`: Recalculate and repositions the popup.
   * - `show() => void`: Shows/opens the component.
   * - `toggle() => void`: Shows or hides the component depending on whether it is currently visible.
   *
   * ## CSS Custom Properties
   *
   * CSS variables available for styling the component.
   *
   * - `--teaching-popover-width`: Width of the teaching popover (default: 320px). (default: `undefined`)
   * - `--teaching-popover-padding`: Padding of the teaching popover (default: 16px). (default: `undefined`)
   * - `--teaching-popover-border-radius`: Border radius of the teaching popover (default: 4px). (default: `undefined`)
   * - `--teaching-popover-imagery-max-width`: Maximum width of the imagery section (default: 288px). (default: `undefined`)
   * - `--teaching-popover-shadow`: Box shadow of the teaching popover (default: var(--shadow-16)). (default: `undefined`)
   * - `--teaching-popover-header-bottom-spacing`: Bottom spacing for the header section (default: 8px). (default: `undefined`)
   * - `--teaching-popover-imagery-bottom-spacing`: Bottom spacing for the imagery section (default: 12px). (default: `undefined`)
   * - `--teaching-popover-heading-bottom-spacing`: Bottom spacing for the heading section (default: 8px). (default: `undefined`)
   * - `--teaching-popover-footer-top-spacing`: Top spacing for the footer section (default: 24px). (default: `undefined`)
   * - `--teaching-popover-arrow-size`: Size of the arrow (inherited from pop-over). (default: `undefined`)
   * - `--teaching-popover-bg-color`: The background color of the pop-over and arrow (inherited from pop-over). (default: `undefined`)
   * - `--teaching-popover-fg-color`: The foreground color of the dialog (inherited from pop-over). (default: `undefined`)
   * - `--teaching-popover-max-height`: Maximum height of pop-over (inherited from pop-over). (default: `undefined`)
   * - `--teaching-popover-hide-transition`: Transition for hiding the pop-over (inherited from pop-over). (default: `undefined`)
   * - `--teaching-popover-show-transition`: Transition for showing the pop-over (inherited from pop-over). (default: `undefined`)
   * - `--pop-over-arrow-size`: Size of the arrow. (default: `undefined`)
   * - `--pop-over-border-radius`: Border radius of dialog. (default: `undefined`)
   * - `--pop-over-box-shadow`: Box shadow of dialog. (default: `undefined`)
   * - `--pop-over-bg-color`: The background color of the pop-over and arrow. (default: `undefined`)
   * - `--pop-over-fg-color`: The foreground color of the dialog. (default: `undefined`)
   * - `--pop-over-padding`: Padding of pop-over. (default: `undefined`)
   * - `--pop-over-max-height`: Maximum height of pop-over. (default: `undefined`)
   * - `--pop-over-hide-transition`: Transition for hiding the pop-over. (default: `undefined`)
   * - `--pop-over-show-transition`: Transition for showing the pop-over. (default: `undefined`)
   * - `--pop-over-width`: Width of pop-over. (default: `undefined`)
   * - `--popup-arrow-color`: The color of the arrow. (default: `undefined`)
   * - `--popup-arrow-size`: The size of the arrow. Note that an arrow won't be shown unless the `arrow` attribute is used. (default: `undefined`)
   * - `--popup-auto-size-available-height`: A read-only custom property that determines the amount of height the popup can be before overflowing. Useful for positioning child elements that need to overflow. This property is only available when using `auto-size`. (default: `undefined`)
   * - `--popup-auto-size-available-width`: A read-only custom property that determines the amount of width the popup can be before overflowing. Useful for positioning child elements that need to overflow. This property is only available when using `auto-size`. (default: `undefined`)
   * - `--popup-drop-shadow`: The shadow of the popup, using CSS filter drop-shadow approach, enabling shadowing on non-rectangular shapes. (default: `undefined`)
   * - `--popup-hide-transition`: animation when the overlay is hidden. (default: `undefined`)
   * - `--popup-show-transition`: animation when the overlay is shown. (default: `undefined`)
   * - `--popup-z-index`: controls the CSS z-index value for the overlay content. (default: `undefined`)
   *
   * ## CSS Parts
   *
   * Custom selectors for styling elements within the component.
   *
   * - `pop-over-arrow`: The arrow's container. Avoid setting `top|bottom|left|right` properties, as these values are assigned dynamically as the popup moves. This is most useful for applying a background color to match the popup, and maybe a border or box shadow.
   * - `pop-over-base`: The component's base container.
   * - `pop-over-body`: Body content of the pop-over.
   * - `pop-over-content`: Container with the main content.
   * - `pop-over-dialog`: The dialog component.
   * - `pop-over-dialog-wrapper`: The dialog's wrapper.
   * - `pop-over-heading`: Container of the heading text.
   * - `pop-over-overlay`: The overlay that covers the screen when the pop-over is open.
   * - `teaching-popover-body-text`: Wraps the body copy.
   * - `teaching-popover-body-wrapper`: Wraps the entire teaching popover content.
   * - `teaching-popover-footer`: Wraps footer layout and buttons.
   * - `teaching-popover-header`: Wraps icon + header text + dismiss button.
   * - `teaching-popover-heading`: Wraps the title text.
   * - `teaching-popover-imagery`: Wraps image or animation content.
   * - `popup-arrow`: The arrow's container. Avoid setting `top|bottom|left|right` properties, as these values are assigned dynamically as the popup moves. This is most useful for applying a background color to match the popup, and maybe a border or box shadow.
   * - `popup-base`: The popup's container. Useful for setting a background color, box shadow, etc.
   */
  "fui-teaching-popover": Partial<
    FluentTeachingPopoverProps &
      FluentTeachingPopoverSolidJsProps &
      BaseProps<FluentTeachingPopover> &
      BaseEvents
  >;

  /**
   * Textarea allows the user to enter and edit multiline text.
   *
   * ## Attributes & Properties
   *
   * Component attributes and properties that can be applied to the element or by using JavaScript.
   *
   * - `appearance`: The `appearance` prop can change how the text area is filled
   * - `size`: Controls the size of the text area.
   * - `autocapitalize`: Controls whether and how text input is automatically capitalized as it is entered/edited by the user.
   * - `autocomplete`: This attribute specifies whether the browser can automatically fill in the control's value.
   * - `autofocus`: Focus on the input on page load.
   * - `dir`: The dir global attribute is an enumerated attribute that indicates the directionality of the element's text.
   * - `disabled`: Disables the input.
   * - `enterkeyhint`: Used to customize the label or icon of the Enter key on virtual keyboards.
   * - `error-message`/`errorMessage`: The input's error message.
   * - `help-text`/`helpText`: The input's help text. Alternatively, you can use the help-text slot.
   * - `hide-label`/`hideLabel`: Hides the input label and help text.
   * - `inputmode`: Hints at the type of data that might be entered by the user while editing the element or its contents.
   * - `invalid`: This will be true when the control is in an invalid state. Validity is determined by the `required` prop.
   * - `label`: The input's label. If you need to display HTML, you can use the `label` slot instead.
   * - `label-position`/`labelPosition`: The position of the label
   * - `maxlength`: The maximum length of input that will be considered valid.
   * - `minlength`: The minimum length of input that will be considered valid.
   * - `name`: The input's name attribute.
   * - `placeholder`: The textarea's placeholder text.
   * - `readonly`: Makes the input readonly.
   * - `required`: Makes the input a required field.
   * - `resize`: Controls how the textarea can be resized.
   * - `rows`: The number of rows to display by default.
   * - `value`: The input's value attribute.
   * - `validationMessage`: Gets the current validation message, if one exists. (property only) (readonly)
   * - `validity`: Gets the validity of the input. (property only) (readonly)
   *
   * ## Events
   *
   * Events that will be emitted by the component.
   *
   * - `blur`: Emitted when the control loses focus.
   * - `change`: Emitted when an alteration to the control's value is committed by the user.
   * - `focus`: Emitted when the control gains focus.
   * - `input`: Emitted when the control receives input and its value changes.
   * - `keydown`: Emitted when a key is pressed down while the control is focused.
   * - `ready`: Emitted when the component is ready.
   *
   * ## Methods
   *
   * Methods that can be called to access component functionality.
   *
   * - `checkValidity() => boolean | undefined`: Checks for validity but doesn't report a validation message when invalid.
   * - `reportValidity() => boolean | undefined`: Checks for validity and shows the browser's validation message if the control is invalid.
   * - `setCustomValidity(message = '') => void`: Sets a custom validation message.
   *
   * ## CSS Custom Properties
   *
   * CSS variables available for styling the component.
   *
   * - `--text-area-min-height`: The minimum height of the text area. (default: `undefined`)
   * - `--text-area-max-height`: The maximum height of the text area. (default: `undefined`)
   * - `--textarea-control-input-line-height`: The line-height of the textarea control input. (default: `undefined`)
   * - `--textarea-control-input-min-height`: The min-height of the textarea control input. (default: `undefined`)
   * - `--textarea-control-input-min-width`: The min-width of the textarea control input. (default: `undefined`)
   * - `--default-border`: Determines the border of the control. (default: `undefined`)
   * - `--form-control-bg-color`: Determines the background color for the control. (default: `undefined`)
   * - `--form-control-border-radius`: Determines the border radius of the control. (default: `undefined`)
   * - `--form-control-disabled-bg-color`: Determines the disabled input background color. (default: `undefined`)
   * - `--form-control-disabled-border-color`: Determines the disabled input border color. (default: `undefined`)
   * - `--form-control-disabled-fg-color`: Determines the disabled input foreground color. (default: `undefined`)
   * - `--form-control-disabled-opacity`: Determines the disabled input opacity. (default: `undefined`)
   * - `--form-control-fg-color`: Determines the control text color. (default: `undefined`)
   * - `--form-control-focus-border-color`: Determines the focused control border color. (default: `undefined`)
   * - `--form-control-font-size`: Determines the font size. (default: `undefined`)
   * - `--form-control-help-text-fg-color`: Determines the help text color. (default: `undefined`)
   * - `--form-control-help-text-font-size`: Determines the help text font size. (default: `undefined`)
   * - `--form-control-help-text-font-weight`: Determines the help text font weight. (default: `undefined`)
   * - `--form-control-help-text-gap`: Determines the margin after help text. (default: `undefined`)
   * - `--form-control-icon-gap`: Determines the margin between start/end icons and the input. (default: `undefined`)
   * - `--form-control-input-height`: Determines the input height. (default: `undefined`)
   * - `--form-control-invalid-border-color`: Determines the error border color. (default: `undefined`)
   * - `--form-control-invalid-message-fg-color`: Determines the error text color. (default: `undefined`)
   * - `--form-control-invalid-message-font-size`: Determines the error message font size. (default: `undefined`)
   * - `--form-control-label-fg-color`: Determines the label color. (default: `undefined`)
   * - `--form-control-label-font-size`: Determines the label font size. (default: `undefined`)
   * - `--form-control-label-font-weight`: Determines the label font weight. (default: `undefined`)
   * - `--form-control-label-gap`: Determines the margin between label and the control. (default: `undefined`)
   * - `--form-control-label-required-indicator-gap`: Determines the margin between the required indicator and the label. (default: `undefined`)
   * - `--form-control-padding-x`: Determines the inline padding within the input element. (default: `undefined`)
   * - `--form-control-padding-y`: Determines the input block padding within the input element. (default: `undefined`)
   * - `--form-control-placeholder-color`: Determines the placeholder text color. (default: `undefined`)
   * - `--form-control-range-thumb-size`: Determines thumb size when the input type is range. (default: `undefined`)
   * - `--form-control-range-track-margin-top`: Determines the margin-top of the track when the input type is range. (default: `undefined`)
   * - `--form-control-range-track-size`: Determines track size when the input type is range. (default: `undefined`)
   *
   * ## CSS Parts
   *
   * Custom selectors for styling elements within the component.
   *
   * - `form-control-error-text`: The error message container.
   * - `form-control-error-text-icon`: The error message icon.
   * - `form-control-error-text-message`: The error message text.
   * - `form-control-help-text`: The help text container.
   * - `textarea-base`: The component's base wrapper.
   * - `textarea-control`: The textarea control.
   * - `textarea-control-input`: The textarea input.
   * - `textarea-label`: The textarea label.
   */
  "fui-text-area": Partial<
    FluentTextAreaProps &
      FluentTextAreaSolidJsProps &
      BaseProps<FluentTextArea> &
      BaseEvents
  >;

  /**
   * A Toolbar is a container for grouping a set of controls, often action controls (e.g. buttons) or input controls
   *
   * ## Attributes & Properties
   *
   * Component attributes and properties that can be applied to the element or by using JavaScript.
   *
   * - `anchor`: undefined
   * - `floating`: Creates a floating toolbar
   * - `size`: The toolbar's height (default medium)
   * - `dir`: The dir global attribute is an enumerated attribute that indicates the directionality of the element's text.
   * - `label`: A label to use for the button group's aria-label attribute.
   * - `select`: When set to 'single', only one button in the group can be selected at a time, multiple buttons can be selected when set to 'multiple'
   * - `split`: Splits the buttons in the group by removing gap and border radius
   * - `toolbar`: When set, the button group will behave like a toolbar with a roving tab index, arrow keyboard interaction, and a role of toolbar
   * - `vertical`: Vertically stacks the buttons in the group
   *
   * ## Events
   *
   * Events that will be emitted by the component.
   *
   * - `item-selected`: For select toolbars, emitted when an item is selected.
   * - `change`: Listens for change events from child buttons when their state changes.
   * - `ready`: Emitted when the component is ready.
   *
   * ## Slots
   *
   * Areas where markup can be added to the component.
   *
   * - `(default)`: Default slot for toolbar items.
   * - `anchor`: Slot for anchor element for floating toolbar.
   * - `content`: -Slot for content at the end of the toolbar.
   *
   * ## CSS Custom Properties
   *
   * CSS variables available for styling the component.
   *
   * - `--toolbar-bg-color`: background color of the toolbar (default: `undefined`)
   * - `--toolbar-button-pressed-bg-color`: background color of selected toolbar buttons (default: `undefined`)
   * - `--toolbar-button-pressed-fg-color`: foreground color of selected toolbar buttons (default: `undefined`)
   * - `--toolbar-divider-color`: color of toolbar dividers (default: `undefined`)
   * - `--toolbar-divider-height`: height of toolbar dividers (default: `undefined`)
   * - `--toolbar-fg-color`: foreground color of the toolbar (default: `undefined`)
   * - `--toolbar-group-gap`: space between child button groups (default: `undefined`)
   * - `--toolbar-padding-x`: toolbar horizontal padding (default: `undefined`)
   * - `--toolbar-padding-y`: toolbar vertical padding (default: `undefined`)
   * - `--toolbar-transition-in`: for floating toolbars, the enter transition (default: `undefined`)
   * - `--toolbar-transition-out`: for floating toolbars, the exit transition (default: `undefined`)
   * - `--button-group-divider-color`: The color of dividers between buttons in the group. (default: `undefined`)
   * - `--button-group-divider-height`: Sets the divider height when the button is in a button group, defaults to 100% for horizontal button groups, 1px for vertical groups. (default: `undefined`)
   * - `--button-group-divider-width`: Sets the divider width when the button is in a button group, defaults to 100% for vertical button groups, 1px for horizontal groups. (default: `undefined`)
   * - `--button-group-gap`: Sets the gap between each button. (default: `undefined`)
   * - `--button-pressed-bg-color`: Sets the pressed background color of each button. (default: `undefined`)
   * - `--button-pressed-border`: Sets the pressed border of each button. (default: `undefined`)
   * - `--button-bg-color`: Sets the background color of the button group when split. (default: `undefined`)
   * - `--button-border-color`: Sets the border color of the button group when split. (default: `undefined`)
   * - `--button-border-radius`: Sets border radius for the button group when split. (default: `undefined`)
   * - `--button-border-size`: Sets the border width of the button group when split. (default: `undefined`)
   * - `--button-border-style`: Sets the border style of the button group when split. (default: `undefined`)
   * - `--button-focus-border-color`: Sets the border color when focused and split. (default: `undefined`)
   * - `--button-hover-border-color`: Sets the border color when hovered and split. (default: `undefined`)
   * - `--button-disabled-border-color`: Sets the border color when disabled and split. (default: `undefined`)
   *
   * ## CSS Parts
   *
   * Custom selectors for styling elements within the component.
   *
   * - `toolbar-base`: Allows for custom styles on toolbar base
   * - `button-group-base`: The component's base wrapper.
   */
  "fui-toolbar": Partial<
    FluentToolbarProps &
      FluentToolbarSolidJsProps &
      BaseProps<FluentToolbar> &
      BaseEvents
  >;

  /**
   * Tooltips display informative text when users hover over, focus on, or tap an element.
   *
   * ## Attributes & Properties
   *
   * Component attributes and properties that can be applied to the element or by using JavaScript.
   *
   * - `appearance`: The tooltip's visual appearance.
   * - `anchor`: When the anchor element is separate from the popup, provide its ID or a reference to the anchor element.
   * - `arrow`: Attaches an arrow pointing to the tooltip.
   * - `content`: The content to display inside the tooltip. You can use `content` slot instead if you need text formatting.
   * - `dir`: The dir global attribute is an enumerated attribute that indicates the directionality of the element's text.
   * - `disabled`: Disables/enables the tooltip
   * - `distance`: The distance in pixels from which to offset the tooltip away from its target.
   * - `fixed-placement`/`fixedPlacement`: Enable this option to prevent the tooltip from being clipped when the component is placed inside a container with `overflow: auto|hidden|scroll`.
   * - `open`: Indicates whether or not the component is open. Can be used in lieu of show/hide methods.
   * - `placement`: The preferred placement of the tooltip. Note that the actual placement may vary as needed to keep the tooltip inside of the viewport.
   * - `skidding`: The distance in pixels from which to offset the tooltip along its target.
   * - `trigger`: Controls how the tooltip is activated. Possible options include `click`, `hover`, `focus`, and `manual`. Multiple options can be passed by separating them with a space. When manual is used, the tooltip must be activated programmatically.
   *
   * ## Events
   *
   * Events that will be emitted by the component.
   *
   * - `ready`: Emitted when the component has completed its initial render.
   * - `tooltip-after-hide`: Emitted after the tooltip has hidden and all animations are complete.
   * - `tooltip-after-show`: Emitted after the tooltip has shown and all animations are complete.
   * - `tooltip-hide`: Emitted when the tooltip begins to hide.
   * - `tooltip-show`: Emitted when the tooltip begins to show.
   *
   * ## Slots
   *
   * Areas where markup can be added to the component.
   *
   * - `(default)`: The element to anchor the tooltip to.
   * - `content`: The tooltip's content. You can also use the `content` attribute.
   *
   * ## Methods
   *
   * Methods that can be called to access component functionality.
   *
   * - `hide() => void`: Hides/closes the component.
   * - `show() => void`: Shows/opens the component.
   * - `toggle() => void`: Shows or hides the component depending on whether it is currently visible.
   *
   * ## CSS Custom Properties
   *
   * CSS variables available for styling the component.
   *
   * - `--tooltip-arrow-border-color`: The border color of the tooltip arrow. (default: `undefined`)
   * - `--tooltip-arrow-size`: The size of the tooltip arrow. (default: `undefined`)
   * - `--tooltip-bg-color`: The background color of the tooltip. (default: `undefined`)
   * - `--tooltip-border-color`: The border color of the tooltip. (default: `undefined`)
   * - `--tooltip-border-radius`: The border radius of the tooltip. (default: `undefined`)
   * - `--tooltip-drop-shadow`: The drop shadow of the tooltip. (default: `undefined`)
   * - `--tooltip-fg-color`: The foreground color of the tooltip. (default: `undefined`)
   * - `--tooltip-hide-delay`: The delay before the tooltip hides. (default: `undefined`)
   * - `--tooltip-max-width`: The maximum width of the tooltip. (default: `undefined`)
   * - `--tooltip-padding`: The padding of the tooltip. (default: `undefined`)
   * - `--tooltip-padding-x`: The horizontal padding of the tooltip. (default: `undefined`)
   * - `--tooltip-padding-y`: The vertical padding of the tooltip. (default: `undefined`)
   * - `--tooltip-show-delay`: The delay before the tooltip shows. (default: `undefined`)
   * - `--tooltip-transition-in`: The transition for showing the tooltip. (default: `undefined`)
   * - `--tooltip-transition-out`: The transition for hiding the tooltip. (default: `undefined`)
   * - `--tooltip-border-style`: The border style of the tooltip (default: `undefined`)
   * - `--tooltip-border-width`: The border width of the tooltip (default: `undefined`)
   * - `--tooltip-box-shadow`: The box shadow of the tooltip (default: `undefined`)
   * - `--tooltip-show-transition`: The transition effect when opening the tooltip (default: `undefined`)
   *
   * ## CSS Parts
   *
   * Custom selectors for styling elements within the component.
   *
   * - `body`: The tooltip's body.
   * - `popup-arrow`: The popup's `arrow` part. Use this to target the tooltip's arrow.
   * - `popup-base`: The popup's `popup` part. Use this to target the tooltip's popup container.
   * - `tooltip-base`: The component's base wrapper, a `<ch-popup>` element.
   */
  "fui-tooltip": Partial<
    FluentTooltipProps &
      FluentTooltipSolidJsProps &
      BaseProps<FluentTooltip> &
      BaseEvents
  >;

  /**
   * The TreeItem component represents a single item in a tree structure.
   *
   * ## Attributes & Properties
   *
   * Component attributes and properties that can be applied to the element or by using JavaScript.
   *
   * - `disabled`: Whether the tree item is disabled.
   * - `layout`: The layout style of the tree item.
   * - `lazy`: Whether the tree item defers loading its children until expansion.
   * - `loading`: True while an async lazy load is in progress.
   * - `selected`: Whether the tree item is selected.
   * - `tertiary-text`/`tertiaryText`: The tertiary text (ignored in default layout).
   * - `unread`: Whether a persona tree item is unread
   * - `value`: Stable identifier for this item.
   * If omitted, a deterministic path-based id is generated (for example: "0/2/1").
   * The path is derived from the index at each level of slotted siblings.
   * - `dir`: The dir global attribute is an enumerated attribute that indicates the directionality of the element's text.
   * - `open`: Indicates whether or not the component is open. Can be used in lieu of show/hide methods.
   * - `isLeaf`: Whether this is a leaf node (has no children).
   * Used for selectable='leaf' logic. (property only) (readonly)
   * - `suppressSelectedEvent`: Internal flag used by the owning tree to suppress 'tree-item-selected-change'
   * when the tree is programmatically syncing selection state. (property only)
   *
   * ## Events
   *
   * Events that will be emitted by the component.
   *
   * - `tree-item-lazy-load`: Emitted when a lazy tree item needs to load its children.
   * - `tree-item-open-change`: Emitted when the open state changes.
   * - `tree-item-selected-change`: Emitted when the selected state changes.
   * - `ready`: Emitted when the component is ready.
   *
   * ## Slots
   *
   * Areas where markup can be added to the component.
   *
   * - `(default)`: The default slot for text content.
   * - `after`: Optional icons after content.
   * - `before`: Optional icon/avatar before content.
   * - `end`: Optional right-aligned elements (badges, tags).
   * - `subtext`: Optional subtext content (persona layout only).
   * - `tree-item`: Automatically slotted for nested tree items.
   *
   * ## Methods
   *
   * Methods that can be called to access component functionality.
   *
   * - `focus() => void`: Focuses the inner container to present the correct focus visuals and
   * support keyboard interaction.
   * - `hide() => void`: Hides/closes the component.
   * - `show() => void`: Shows/opens the component.
   * - `toggle() => void`: Shows or hides the component depending on whether it is currently visible.
   *
   * ## CSS Custom Properties
   *
   * CSS variables available for styling the component.
   *
   * - `--tree-item-height`: Minimum height of a tree item row. (default: `undefined`)
   * - `--tree-item-padding-inline`: Inline (left/right) padding for a tree item. (default: `undefined`)
   * - `--tree-item-padding-block`: Block (top/bottom) padding for a tree item. (default: `undefined`)
   * - `--tree-item-border-radius`: Border radius of the tree item container. (default: `undefined`)
   * - `--tree-item-content-gap`: Gap between parts of the item (chevron, icon, text, after/end). (default: `undefined`)
   * - `--tree-item-chevron-color`: Color of the chevron icon. (default: `undefined`)
   * - `--tree-item-text-font`: Shorthand font for the primary text (weight, size, family). (default: `undefined`)
   * - `--tree-item-text-color`: Color of the primary text. (default: `undefined`)
   * - `--tree-item-secondary-font`: Shorthand font for secondary text (weight, size, family). (default: `undefined`)
   * - `--tree-item-secondary-color`: Color of the secondary text. (default: `undefined`)
   * - `--tree-item-tertiary-font`: Shorthand font for tertiary text (persona layout) (weight, size, family). (default: `undefined`)
   * - `--tree-item-tertiary-color`: Color of the tertiary text (persona layout). (default: `undefined`)
   * - `--tree-item-level`: The nesting level of the item (automatically set). (default: `undefined`)
   * - `--tree-item-persona-subtext-height`: Height for persona layout with subtext (automatically referenced). (default: `undefined`)
   *
   * ## CSS Parts
   *
   * Custom selectors for styling elements within the component.
   *
   * - `tree-item-after`: The after slot container.
   * - `tree-item-avatar`: The avatar container.
   * - `tree-item-before`: The before slot container.
   * - `tree-item-chevron`: The chevron icon.
   * - `tree-item-container`: The container element.
   * - `tree-item-end`: The end slot container.
   * - `tree-item-secondary-text`: The secondary text container.
   * - `tree-item-select`: The selection control (checkbox/radio).
   * - `tree-item-tertiary-text`: The tertiary text container.
   * - `tree-item-text`: The text content container.
   */
  "fui-tree-item": Partial<
    FluentTreeItemProps &
      FluentTreeItemSolidJsProps &
      BaseProps<FluentTreeItem> &
      BaseEvents
  >;

  /**
   * The Tree component displays a hierarchical list structure for organizing and navigating data.
   *
   * ## Attributes & Properties
   *
   * Component attributes and properties that can be applied to the element or by using JavaScript.
   *
   * - `appearance`: The visual appearance of the tree.
   * - `disabled`: Whether the tree is disabled.
   * - `selectable`: Which tree items can be selected (`all` items or only `leaf` items).
   * - `selection-mode`/`selectionMode`: The selection mode for tree items.
   * - `size`: The size of the tree items.
   * - `dir`: The dir global attribute is an enumerated attribute that indicates the directionality of the element's text.
   * - `isUpdatingSelection`: Flag to prevent re-entrant selection updates during sync operations (property only)
   *
   * ## Events
   *
   * Events that will be emitted by the component.
   *
   * - `ready`: Emitted when the component is ready.
   *
   * ## Slots
   *
   * Areas where markup can be added to the component.
   *
   * - `tree-item`: Automatically slotted tree items. Selection: - Set `selection-mode` to "single" or "multiselect" to enable selection - Set `selectable` to "all" (default) or "leaf" to control which items can be selected - In multiselect mode, parent selection propagates to children and vice versa - Use the selection API methods: select(), deselect(), toggle(), clearSelection(), getSelectedValues() Accessibility and keyboard navigation: - This element renders the tree container with role="tree" and manages top-level ARIA set metadata. - Keyboard navigation and item-level ARIA (e.g., aria-expanded, aria-selected) are managed by individual `fui-tree-item` elements. - In single-select mode, uses aria-selected; in multiselect mode, relies on checkbox semantics
   *
   * ## Methods
   *
   * Methods that can be called to access component functionality.
   *
   * - `clearSelection() => void`: Clears all selections.
   * - `deselect(value: string) => void`: Deselects the item with the given value.
   * - `getSelectedValues() => string[]`: Returns the selected values in document order.
   * - `select(value: string) => void`: Selects the item with the given value.
   * - `toggle(value: string) => void`: Toggles the selection state of the item with the given value.
   *
   * ## CSS Custom Properties
   *
   * CSS variables available for styling the component.
   *
   * - `--tree-vertical-spacing`: Vertical spacing between adjacent tree items and nested groups. (default: `undefined`)
   * - `--tree-indentation`: Horizontal indentation applied per nesting level for child items. (default: `undefined`)
   * - `--tree-background-color`: Background color of the tree container. (default: `undefined`)
   *
   * ## CSS Parts
   *
   * Custom selectors for styling elements within the component.
   *
   * - `tree-base`: The root container of the tree.
   */
  "fui-tree": Partial<
    FluentTreeProps &
      FluentTreeSolidJsProps &
      BaseProps<FluentTree> &
      BaseEvents
  >;
};

export type CustomCssProperties = {
  /** The foreground color when the accordion item is disabled. */
  "--accordion-item-disabled-fg-color"?: string;
  /** The foreground color of the accordion item. */
  "--accordion-item-fg-color"?: string;
  /** The border color when the accordion item is focused. */
  "--accordion-item-focus-border-color"?: string;
  /** The transform applied to the expand/collapse icon. */
  "--accordion-item-icon-down-start-transform"?: string;
  /** Sets border width. */
  "--accordion-item-border-width"?: string;
  /** Sets focus width. */
  "--accordion-item-focus-width"?: string;
  /** Sets font size. */
  "--accordion-item-font-size"?: string;
  /** Sets font weight. */
  "--accordion-item-font-weight"?: string;
  /** Sets the line height of accordion-item. */
  "--accordion-item-line-height"?: string;
  /** Sets vertical padding. */
  "--accordion-item-padding-y"?: string;
  /** Sets horizontal padding. */
  "--accordion-item-padding-x"?: string;
  /** Sets background color. */
  "--accordion-item-bg-color"?: string;
  /** Sets border color. */
  "--accordion-item-border-color"?: string;
  /** Sets background color of accordion-item when disabled. */
  "--accordion-item-disabled-bg-color"?: string;
  /** Sets border color of accordion-item when disabled. */
  "--accordion-item-disabled-border-color"?: string;
  /** Sets background color of accordion-item when hovered. */
  "--accordion-item-hover-bg-color"?: string;
  /** Sets border color of accordion-item when hovered. */
  "--accordion-item-hover-border-color"?: string;
  /** Sets foreground color of accordion-item when hovered. */
  "--accordion-item-hover-fg-color"?: string;
  /** Sets background color of accordion-item when focused. */
  "--accordion-item-focus-bg-color"?: string;
  /** Sets foreground color of accordion-item when focused. */
  "--accordion-item-focus-fg-color"?: string;
  /** Sets background color of accordion-item when active. */
  "--accordion-item-active-bg-color"?: string;
  /** Sets border color of accordion-item when active. */
  "--accordion-item-active-border-color"?: string;
  /** Sets foreground color of accordion-item when active. */
  "--accordion-item-active-fg-color"?: string;
  /** Transition for the icon when opening an accordion item */
  "--accordion-item-indicator-open-transition"?: string;
  /** Transition for the icon when closing an accordion item */
  "--accordion-item-indicator-close-transition"?: string;
  /** Transition for the content when opening an accordion item */
  "--accordion-item-open-transition"?: string;
  /** Transition for the content when closing an accordion item */
  "--accordion-item-close-transition"?: string;
  /** Sets the transform for the orientation of the icon when collapsed. */
  "--accordion-item-icon-collapsed-transform"?: string;
  /** Sets the transform for the orientation of the icon when expanded. */
  "--accordion-item-icon-expanded-transform"?: string;
  /** The bottom border color of the accordion item. */
  "--accordion-item-bottom-border-color"?: string;
  /** The duration of the accordion item animation. */
  "--accordion-item-animation-duration"?: string;
  /** The timing function of the accordion item animation. */
  "--accordion-item-animation-timing-function"?: string;
  /** The transition for the icon when the state changes. */
  "--accordion-item-icon-transition"?: string;
  /** The starting transform for the down icon when the icon position is 'end'. */
  "--accordion-item-icon-down-end-transform"?: string;
  /** Sets the border top color of the accordion. */
  "--accordion-top-border-color"?: string;
  /** Determines the avatar font size. */
  "--avatar-font-size"?: string;
  /** The color used for the active state indicator. */
  "--avatar-active-color"?: string;
  /** The color of the active ring around the avatar. */
  "--avatar-active-ring-color"?: string;
  /** The background color of the status indicator. */
  "--avatar-indicator-background-color"?: string;
  /** The border width of the status indicator. */
  "--avatar-indicator-border-width"?: string;
  /** The border color of the status indicator. */
  "--avatar-indicator-border-color"?: string;
  /** The border radius of the status indicator. */
  "--avatar-indicator-border-radius"?: string;
  /** determine the background color. */
  "--avatar-bg-color"?: string;
  /** determine the avatar size. */
  "--avatar-size"?: string;
  /** determine a round or square shape of the avatar. */
  "--avatar-border-radius"?: string;
  /** determine the background color of the status indicator. */
  "--avatar-indicator-bg-color"?: string;
  /** determine the color of the status indicator. */
  "--avatar-indicator-color"?: string;
  /** determine the size of the status indicator. */
  "--avatar-indicator-size"?: string;
  /** determine the padding of the status indicator. */
  "--avatar-indicator-padding"?: string;
  /** determines the background color. */
  "--badge-bg-color"?: string;
  /** determines the border color. */
  "--badge-border-color"?: string;
  /** override css property `--badge-shape` if customs are needed. */
  "--badge-border-radius"?: string;
  /** determines border style. */
  "--badge-border-style"?: string;
  /** determines the border. */
  "--badge-border-width"?: string;
  /** determines the color of the text. */
  "--badge-fg-color"?: string;
  /** determines the padding. */
  "--badge-padding"?: string;
  /** used to size the badge in relation to the font. */
  "--badge-size"?: string;
  /** The font size of the breadcrumb item. */
  "--breadcrumb-item-font-size"?: string;
  /** The font weight of the breadcrumb item. */
  "--breadcrumb-item-font-weight"?: string;
  /** The foreground color of the breadcrumb item. */
  "--breadcrumb-item-fg-color"?: string;
  /** The background color when hovered. */
  "--breadcrumb-item-hover-bg-color"?: string;
  /** The foreground color when hovered. */
  "--breadcrumb-item-hover-fg-color"?: string;
  /** The background color when active. */
  "--breadcrumb-item-active-bg-color"?: string;
  /** The foreground color when active. */
  "--breadcrumb-item-active-fg-color"?: string;
  /** The foreground color when disabled. */
  "--breadcrumb-item-disabled-fg-color"?: string;
  /** Determines the width of the control. */
  "--breadcrumb-item-control-width"?: string;
  /** Determines margin around start/end slot and separator. */
  "--breadcrumb-item-gap"?: string;
  /** Determines the padding of the breadcrumb item. */
  "--breadcrumb-item-padding"?: string;
  /** Determines the width of the breadcrumb item border. */
  "--breadcrumb-item-border-width"?: string;
  /** Set the background color of the breadcrumb item. */
  "--breadcrumb-item-bg-color"?: string;
  /** Set the border color of the breadcrumb item. */
  "--breadcrumb-item-border-color"?: string;
  /** Set the border color of the breadcrumb item when hover. */
  "--breadcrumb-item-hover-border-color"?: string;
  /** Set the border color of the breadcrumb item when active. */
  "--breadcrumb-item-active-border-color"?: string;
  /** Set the background color of the breadcrumb item when focus. */
  "--breadcrumb-item-focus-bg-color"?: string;
  /** Set the border color of the breadcrumb item when focus. */
  "--breadcrumb-item-focus-border-color"?: string;
  /** Set the foreground color of the breadcrumb item when focus. */
  "--breadcrumb-item-focus-fg-color"?: string;
  /** Set the background color of the breadcrumb item when disabled. */
  "--breadcrumb-item-disabled-bg-color"?: string;
  /** Set the border color of the breadcrumb item when disabled. */
  "--breadcrumb-item-disabled-border-color"?: string;
  /** Sets the gap between items in the overflow container. */
  "--overflow-item-gap"?: string;
  /** Sets the display property of the collapsing container. */
  "--overflow-collapsing-container-display"?: string;
  /** The color of dividers between buttons in the group. */
  "--button-group-divider-color"?: string;
  /** Sets the divider height when the button is in a button group, defaults to 100% for horizontal button groups, 1px for vertical groups. */
  "--button-group-divider-height"?: string;
  /** Sets the divider width when the button is in a button group, defaults to 100% for vertical button groups, 1px for horizontal groups. */
  "--button-group-divider-width"?: string;
  /** Sets the gap between each button. */
  "--button-group-gap"?: string;
  /** Sets the pressed background color of each button. */
  "--button-pressed-bg-color"?: string;
  /** Sets the pressed border of each button. */
  "--button-pressed-border"?: string;
  /** Sets the background color of the button group when split. */
  "--button-bg-color"?: string;
  /** Sets the border color of the button group when split. */
  "--button-border-color"?: string;
  /** Sets border radius for the button group when split. */
  "--button-border-radius"?: string;
  /** Sets the border width of the button group when split. */
  "--button-border-size"?: string;
  /** Sets the border style of the button group when split. */
  "--button-border-style"?: string;
  /** Sets the border color when focused and split. */
  "--button-focus-border-color"?: string;
  /** Sets the border color when hovered and split. */
  "--button-hover-border-color"?: string;
  /** Sets the border color when disabled and split. */
  "--button-disabled-border-color"?: string;
  /** The foreground color of the subtext. */
  "--button-subtext-fg-color"?: string;
  /** The font size of the subtext. */
  "--button-subtext-font-size"?: string;
  /** Sets the background color of the button when active. */
  "--button-active-bg-color"?: string;
  /** Sets the border color of the button when active. */
  "--button-active-border-color"?: string;
  /** Sets button's text color when active. */
  "--button-active-fg-color"?: string;
  /** Sets button's box-shadow when active. */
  "--button-active-shadow"?: string;
  /** Determines the spacing between the slots. */
  "--button-content-gap"?: string;
  /** Sets the background color of the button when disabled. */
  "--button-disabled-bg-color"?: string;
  /** Sets button's text color when disabled. */
  "--button-disabled-fg-color"?: string;
  /** Sets button's box-shadow when disabled. */
  "--button-disabled-shadow"?: string;
  /** Sets button's text color. */
  "--button-fg-color"?: string;
  /** Sets the background color of the button when focused. */
  "--button-focus-bg-color"?: string;
  /** Sets button's text color when focused. */
  "--button-focus-fg-color"?: string;
  /** Sets button's box-shadow when focused. */
  "--button-focus-shadow"?: string;
  /** Sets the background color of the button when hovered. */
  "--button-hover-bg-color"?: string;
  /** Sets button's text color when hovered. */
  "--button-hover-fg-color"?: string;
  /** Sets button's box-shadow when hovered. */
  "--button-hover-shadow"?: string;
  /** Sets the height and width of the slotted icon and svg. */
  "--button-icon-size"?: string;
  /** Determines left and right padding. */
  "--button-padding-x"?: string;
  /** Determines top and bottom padding. */
  "--button-padding-y"?: string;
  /** Sets button's box-shadow. */
  "--button-shadow"?: string;
  /** Sets button's text color when toggled. */
  "--button-pressed-fg-color"?: string;
  /** The background color of the card. */
  "--card-bg-color"?: string;
  /** The border radius of the card. */
  "--card-border-radius"?: string;
  /** The box shadow of the card. */
  "--card-box-shadow"?: string;
  /** The gap between content sections in the card. */
  "--card-content-gap"?: string;
  /** The font size of the card heading. */
  "--card-heading-size"?: string;
  /** The font weight of the card heading. */
  "--card-heading-weight"?: string;
  /** The padding of the card. */
  "--card-padding"?: string;
  /** The font size of the card subheading. */
  "--card-subheading-size"?: string;
  /** Controls the horizontal padding of the card body. */
  "--card-body-padding-x"?: string;
  /** Controls the vertical padding of the card body. */
  "--card-body-padding-y"?: string;
  /** Sets the border color for the card. */
  "--card-border-color"?: string;
  /** Sets the border width for the card. */
  "--card-border-size"?: string;
  /** Sets the border style for the card. */
  "--card-border-style"?: string;
  /** Sets the foreground color (text color) for the card. */
  "--card-fg-color"?: string;
  /** Controls the horizontal padding of the card footer. */
  "--card-footer-padding-x"?: string;
  /** Controls the vertical padding of the card footer. */
  "--card-footer-padding-y"?: string;
  /** Controls the gap between the heading and subheading. */
  "--card-heading-gap"?: string;
  /** Controls the horizontal padding of the card heading. */
  "--card-heading-padding-x"?: string;
  /** Controls the vertical padding of the card heading. */
  "--card-heading-padding-y"?: string;
  /** Controls the font weight of the subheading. */
  "--card-subheading-weight"?: string;
  /** The border radius of the carousel item. */
  "--carousel-item-border-radius"?: string;
  /** The box shadow of the carousel item. * */
  "--carousel-item-shadow"?: string;
  /** The background color of the navigation container. */
  "--nav-background-color"?: string;
  /** The border radius of the navigation container. */
  "--nav-border-radius"?: string;
  /** The padding of the navigation container. */
  "--nav-padding"?: string;
  /** The gap between navigation items. */
  "--nav-item-gap"?: string;
  /** The color of inactive pip indicators. */
  "--pip-color"?: string;
  /** The color of the active pip indicator. */
  "--pip-active-color"?: string;
  /** The width and height of inactive thumbnail indicators. */
  "--thumbnail-size"?: string;
  /** The width and height of the active thumbnail indicator. */
  "--thumbnail-active-size"?: string;
  /** The border radius of thumbnail indicators. */
  "--thumbnail-border-radius"?: string;
  /** The background color of the active letter/number token and large pip. * */
  "--token-active-background"?: string;
  /** The height of the carousel. */
  "--carousel-height"?: string;
  /** The gap between items in the navigation bar. */
  "--carousel-nav-gap"?: string;
  /** The background color of the navigation bar in overlay mode. */
  "--carousel-nav-background"?: string;
  /** The font size of the carousel heading. */
  "--carousel-heading-font-size"?: string;
  /** The font size of the carousel description. */
  "--carousel-description-font-size"?: string;
  /** The border radius of the chevron buttons. */
  "--chevron-border-radius"?: string;
  /** The horizontal padding of the chevron buttons. */
  "--chevron-padding-x"?: string;
  /** The vertical padding of the chevron buttons. */
  "--chevron-padding-y"?: string;
  /** The background color when checked and active. */
  "--checkbox-active-bg-color-checked"?: string;
  /** The border color when checked and active. */
  "--checkbox-active-border-color-checked"?: string;
  /** The border color when unchecked and active. */
  "--checkbox-active-border-color-unchecked"?: string;
  /** The foreground color when active. */
  "--checkbox-active-fg-color"?: string;
  /** The background color of the checkbox. */
  "--checkbox-bg-color"?: string;
  /** The background color when checked. */
  "--checkbox-bg-color-checked"?: string;
  /** The border color when checked. */
  "--checkbox-border-color-checked"?: string;
  /** The border radius of the checkbox. */
  "--checkbox-border-radius"?: string;
  /** The border color when disabled. */
  "--checkbox-disabled-border-color"?: string;
  /** The foreground color when disabled. */
  "--checkbox-disabled-fg-color"?: string;
  /** The foreground color of the checkbox. */
  "--checkbox-fg-color"?: string;
  /** The foreground color when checked. */
  "--checkbox-fg-color-checked"?: string;
  /** The background color when checked and hovered. */
  "--checkbox-hover-bg-color-checked"?: string;
  /** The border color when checked and hovered. */
  "--checkbox-hover-border-color-checked"?: string;
  /** The border color when unchecked and hovered. */
  "--checkbox-hover-border-color-unchecked"?: string;
  /** The foreground color when hovered. */
  "--checkbox-hover-fg-color"?: string;
  /** The size of the checkbox icon. */
  "--checkbox-icon-size"?: string;
  /** The size of the checkbox control. */
  "--checkbox-size"?: string;
  /** Background color when unchecked and active. */
  "--checkbox-active-bg-color-unchecked"?: string;
  /** Border color of checkbox when active. */
  "--checkbox-active-border-color"?: string;
  /** The background color of the checkbox when unchecked. */
  "--checkbox-bg-color-unchecked"?: string;
  /** Background color of checkbox when checked and disabled. */
  "--checkbox-disabled-bg-color-checked"?: string;
  /** Background color of checkbox when unchecked and disabled. */
  "--checkbox-disabled-bg-color-unchecked"?: string;
  /** Background color when unchecked and hovered over. */
  "--checkbox-hover-bg-color-unchecked"?: string;
  /** Border color of checkbox while being hovered over. */
  "--checkbox-hover-border-color"?: string;
  /** Determines the border of the control. */
  "--default-border"?: string;
  /** Determines the background color for the control. */
  "--form-control-bg-color"?: string;
  /** Determines the border radius of the control. */
  "--form-control-border-radius"?: string;
  /** Determines the disabled input background color. */
  "--form-control-disabled-bg-color"?: string;
  /** Determines the disabled input border color. */
  "--form-control-disabled-border-color"?: string;
  /** Determines the disabled input foreground color. */
  "--form-control-disabled-fg-color"?: string;
  /** Determines the disabled input opacity. */
  "--form-control-disabled-opacity"?: string;
  /** Determines the control text color. */
  "--form-control-fg-color"?: string;
  /** Determines the focused control border color. */
  "--form-control-focus-border-color"?: string;
  /** Determines the font size. */
  "--form-control-font-size"?: string;
  /** Determines the help text color. */
  "--form-control-help-text-fg-color"?: string;
  /** Determines the help text font size. */
  "--form-control-help-text-font-size"?: string;
  /** Determines the help text font weight. */
  "--form-control-help-text-font-weight"?: string;
  /** Determines the margin after help text. */
  "--form-control-help-text-gap"?: string;
  /** Determines the margin between start/end icons and the input. */
  "--form-control-icon-gap"?: string;
  /** Determines the input height. */
  "--form-control-input-height"?: string;
  /** Determines the error border color. */
  "--form-control-invalid-border-color"?: string;
  /** Determines the error text color. */
  "--form-control-invalid-message-fg-color"?: string;
  /** Determines the error message font size. */
  "--form-control-invalid-message-font-size"?: string;
  /** Determines the label color. */
  "--form-control-label-fg-color"?: string;
  /** Determines the label font size. */
  "--form-control-label-font-size"?: string;
  /** Determines the label font weight. */
  "--form-control-label-font-weight"?: string;
  /** Determines the margin between label and the control. */
  "--form-control-label-gap"?: string;
  /** Determines the margin between the required indicator and the label. */
  "--form-control-label-required-indicator-gap"?: string;
  /** Determines the inline padding within the input element. */
  "--form-control-padding-x"?: string;
  /** Determines the input block padding within the input element. */
  "--form-control-padding-y"?: string;
  /** Determines the placeholder text color. */
  "--form-control-placeholder-color"?: string;
  /** Determines thumb size when the input type is range. */
  "--form-control-range-thumb-size"?: string;
  /** Determines the margin-top of the track when the input type is range. */
  "--form-control-range-track-margin-top"?: string;
  /** Determines track size when the input type is range. */
  "--form-control-range-track-size"?: string;
  /** Spacing between the area and sliders. */
  "--color-picker-gap"?: string;
  /** Diameter of child thumbs. */
  "--color-picker-thumb-size"?: string;
  /** Corner radius when shape is rounded. */
  "--color-picker-border-radius"?: string;
  /** Height of the option (default: 32px) */
  "--combobox-option-height"?: string;
  /** Background color on hover */
  "--combobox-option-hover-bg"?: string;
  /** Maximum height of the dropdown listbox (default: 300px) */
  "--combobox-listbox-max-height"?: string;
  /** Background color of the listbox */
  "--combobox-listbox-bg-color"?: string;
  /** Border color of the listbox */
  "--combobox-listbox-border-color"?: string;
  /** Padding of each option */
  "--combobox-option-padding"?: string;
  /** Background color of selected option */
  "--combobox-option-selected-bg"?: string;
  /** Background color of highlighted option (keyboard navigation) */
  "--combobox-option-highlighted-bg"?: string;
  /** Text color of options */
  "--combobox-option-fg-color"?: string;
  /** Text color of selected options */
  "--combobox-option-selected-fg-color"?: string;
  /** The backdrop overlay color. */
  "--dialog-backdrop-color"?: string;
  /** The background color of the dialog. */
  "--dialog-bg-color"?: string;
  /** The border color of the dialog. */
  "--dialog-border-color"?: string;
  /** The border radius of the dialog. */
  "--dialog-border-radius"?: string;
  /** The close button background color when active. */
  "--dialog-close-button-active-bg-color"?: string;
  /** The close button foreground color when active. */
  "--dialog-close-button-active-fg-color"?: string;
  /** The close button background color. */
  "--dialog-close-button-bg-color"?: string;
  /** The close button border color. */
  "--dialog-close-button-border-color"?: string;
  /** The close button border radius. */
  "--dialog-close-button-border-radius"?: string;
  /** The close button foreground color. */
  "--dialog-close-button-fg-color"?: string;
  /** The close button background color when focused. */
  "--dialog-close-button-focus-bg-color"?: string;
  /** The close button foreground color when focused. */
  "--dialog-close-button-focus-fg-color"?: string;
  /** The close button background color when hovered. */
  "--dialog-close-button-hover-bg-color"?: string;
  /** The close button foreground color when hovered. */
  "--dialog-close-button-hover-fg-color"?: string;
  /** The foreground color of the dialog. */
  "--dialog-fg-color"?: string;
  /** The maximum width of the dialog. */
  "--dialog-max-width"?: string;
  /** The horizontal padding of the dialog. */
  "--dialog-padding-x"?: string;
  /** The vertical padding of the dialog. */
  "--dialog-padding-y"?: string;
  /** The box shadow of the dialog. */
  "--dialog-shadow"?: string;
  /** The current size of the dialog. */
  "--dialog-size"?: string;
  /** The size of the dialog when the `size` is full. */
  "--dialog-size-full"?: string;
  /** The size of the dialog when the `size` is large. */
  "--dialog-size-large"?: string;
  /** The size of the dialog when the `size` is medium. */
  "--dialog-size-medium"?: string;
  /** The size of the dialog when the `size` is small. */
  "--dialog-size-small"?: string;
  /** The transition applied to the dialog. */
  "--dialog-transition"?: string;
  /** border width of the dialog element. */
  "--dialog-border-width"?: string;
  /** determines close button active border color. */
  "--dialog-close-button-active-border-color"?: string;
  /** determines close button border width. */
  "--dialog-close-button-border-width"?: string;
  /** determines close button focus border color. */
  "--dialog-close-button-focus-border-color"?: string;
  /** determines close button hover border color. */
  "--dialog-close-button-hover-border-color"?: string;
  /** determines close X button padding. */
  "--dialog-close-button-padding"?: string;
  /** determines gap between buttons in the footer slot. */
  "--dialog-footer-button-gap"?: string;
  /** determines gap between dialog header items. */
  "--dialog-header-toolbar-gap"?: string;
  /** determines dialog's top margin when it has a header or footer. */
  "--dialog-margin-top"?: string;
  /** determines dialog's max height. */
  "--dialog-max-height"?: string;
  /** determines gap between buttons in the actions slot. */
  "--dialog-toolbar-button-gap"?: string;
  /** determines dialog's transform when position is set. */
  "--dialog-position-transition"?: string;
  /** controls the space between the trigger and the expandable content. */
  "--disclosure-gap"?: string;
  /** controls the border styles of expanded region. */
  "--disclosure-content-border"?: string;
  /** controls the border styles of expanded region. */
  "--disclosure-content-border-radius"?: string;
  /** controls the background color of the expanded region. */
  "--disclosure-bg-color"?: string;
  /** controls the text color of the expanded region. */
  "--disclosure-fg-color"?: string;
  /** controls the height of the collapsed region when it's closed (default is 0). */
  "--disclosure-closed-max-height"?: string;
  /** controls the height of the collapsed region when it's opened. */
  "--disclosure-opened-max-height"?: string;
  /** Transition for the content when opening. */
  "--disclosure-open-transition"?: string;
  /** Transition for the content when closing, */
  "--disclosure-close-transition"?: string;
  /** The border style of the divider (overrides --divider-border). */
  "--fui-divider-border"?: string;
  /** The border style of the divider. */
  "--divider-border"?: string;
  /** The padding of the divider. */
  "--divider-padding"?: string;
  /** The gap between the divider line and text content. */
  "--divider-text-gap"?: string;
  /** The offset of the text content from center. */
  "--divider-text-offset"?: string;
  /** The padding of the divider in the direction of the inset. */
  "--divider-inset"?: string;
  /** The minimum height of the divider when it is vertical. */
  "--divider-vertical-min-height"?: string;
  /** The flex direction of the dialog header. */
  "--drawer-dialog-header-flex-direction"?: string;
  /** The padding on the x-axis of the drawer. */
  "--drawer-padding-x"?: string;
  /** The padding on the y-axis of the drawer. */
  "--drawer-padding-y"?: string;
  /** The background color of the drawer. */
  "--drawer-bg-color"?: string;
  /** The foreground color of the drawer. */
  "--drawer-fg-color"?: string;
  /** The font size of the drawer body. */
  "--drawer-body-font-size"?: string;
  /** The font weight of the drawer body. */
  "--drawer-body-font-weight"?: string;
  /** The height of the drawer body. */
  "--drawer-body-height"?: string;
  /** The line height of the drawer body. */
  "--drawer-body-line-height"?: string;
  /** The font size of the drawer header. */
  "--drawer-header-font-size"?: string;
  /** The font weight of the drawer header. */
  "--drawer-header-font-weight"?: string;
  /** The line height of the drawer header. */
  "--drawer-header-line-height"?: string;
  /** Spacing between drawer header and body. */
  "--drawer-body-spacing-top"?: string;
  /** The height of the dialog toolbar. */
  "--drawer-dialog-toolbar-height"?: string;
  /** The margin on the inline axis of the push pane body. */
  "--drawer-push-pane-body-margin-inline"?: string;
  /** The display of the push pane close button. */
  "--drawer-push-pane-closed-button"?: string;
  /** The backdrop color of the dialog. */
  "--drawer-dialog-backdrop-color"?: string;
  /** The gap between the feedback buttons. */
  "--feedback-buttons-gap"?: string;
  /** Size of icons. */
  "--feedback-buttons-icon-size"?: string;
  /** The width of the border bottom when the input is focused. */
  "--input-focus-border-bottom-width"?: string;
  /** The border radius of the bottom corners of the input. */
  "--input-border-bottom-radius"?: string;
  /** The background color of the progress track and thumb when the input is active and the input type is `range`. */
  "--input-range-active-bg-color"?: string;
  /** The foreground color of the progress track and thumb when the input is active and the input type is `range`. */
  "--input-range-active-fg-color"?: string;
  /** The background color of the progress track and thumb when the input is disabled and the input type is `range`. */
  "--input-range-disabled-bg-color"?: string;
  /** The foreground color of the progress track and thumb when the input is disabled and the input type is `range`. */
  "--input-range-disabled-fg-color"?: string;
  /** The background color of the progress track and thumb when the input is hovered and the input type is `range`. */
  "--input-range-hover-bg-color"?: string;
  /** The foreground color of the progress track and thumb when the input is hovered and the input type is `range`. */
  "--input-range-hover-fg-color"?: string;
  /** The color of the slider's track that represents the selected range. */
  "--input-range-progress-color"?: string;
  /** The color of the slider's thumb. */
  "--input-range-thumb-color"?: string;
  /** The color of the slider's track. */
  "--input-range-track-color"?: string;
  /** The horizontal padding of the menu group heading. */
  "--menu-group-heading-padding-x"?: string;
  /** The vertical padding of the menu group heading. */
  "--menu-group-heading-padding-y"?: string;
  /** The font size of the menu group heading. */
  "--menu-group-heading-size"?: string;
  /** The font weight of the menu group heading. */
  "--menu-group-heading-weight"?: string;
  /** The line height of the menu group heading. */
  "--menu-group-heading-line-height"?: string;
  /** The margin of the menu group heading. */
  "--menu-group-heading-margin"?: string;
  /** The horizontal padding of the menu group base. */
  "--menu-group-base-padding-x"?: string;
  /** The vertical padding of the menu group base. */
  "--menu-group-base-padding-y"?: string;
  /** The background color when active. */
  "--menu-item-active-bg-color"?: string;
  /** The foreground color when active. */
  "--menu-item-active-fg-color"?: string;
  /** The background color of the menu item. */
  "--menu-item-bg-color"?: string;
  /** The border radius of the menu item. */
  "--menu-item-border-radius"?: string;
  /** The background color when disabled. */
  "--menu-item-disabled-bg-color"?: string;
  /** The foreground color when disabled. */
  "--menu-item-disabled-fg-color"?: string;
  /** The foreground color of the menu item. */
  "--menu-item-fg-color"?: string;
  /** The outline color when focused. */
  "--menu-item-focus-outline-color"?: string;
  /** The outline offset when focused. */
  "--menu-item-focus-outline-offset"?: string;
  /** The background color when hovered. */
  "--menu-item-hover-bg-color"?: string;
  /** The foreground color when hovered. */
  "--menu-item-hover-fg-color"?: string;
  /** The horizontal padding of the menu item. */
  "--menu-item-padding-x"?: string;
  /** The vertical padding of the menu item. */
  "--menu-item-padding-y"?: string;
  /** Determines the size of the submenu icon. */
  "--menu-item-submenu-item-icon-size"?: string;
  /** Determines the rotation of the submenu icon on expanded. */
  "--menu-item-submenu-item-icon-rotation"?: string;
  /** Determines the inline margin of the menu item. */
  "--menu-item-margin-x"?: string;
  /** Determines the width of the input container. */
  "--menu-item-input-container-width"?: string;
  /** Determines the background color of the radio indicator. */
  "--menu-item-radio-bg-color"?: string;
  /** Determines the border color of the radio indicator. */
  "--menu-item-radio-border-color"?: string;
  /** Determines the background color of the radio indicator when hovered. */
  "--menu-item-radio-hover-bg-color"?: string;
  /** Determines the border color of the radio indicator when hovered. */
  "--menu-item-radio-hover-border-color"?: string;
  /** Determines the background color of the radio indicator when active. */
  "--menu-item-radio-active"?: string;
  /** Determines the border color of the radio indicator when active. */
  "--menu-item-radio-active-border-color"?: string;
  /** -Determines the border color. */
  "--menu-item-border-color"?: string;
  /** Determines the border color when hovered. */
  "--menu-item-hover-border-color"?: string;
  /** Determines the border color when active. */
  "--menu-item-active-border-color"?: string;
  /** Determines the border color when disabled. */
  "--menu-item-disabled-border-color"?: string;
  /** Determines the size of the checkbox icon. */
  "--menu-item-checkbox-icon-size"?: string;
  /** Determines the size of the input (checkbox or radio). */
  "--menu-item-input-size"?: string;
  /** Determines the background color of the input container when hovered. */
  "--menu-item-input-hover-bg-color"?: string;
  /** The background color of the menu. */
  "--menu-bg-color"?: string;
  /** The border radius of the menu. */
  "--menu-border-radius"?: string;
  /** The border style of the menu. */
  "--menu-border-style"?: string;
  /** The minimum width of the menu. */
  "--menu-min-width"?: string;
  /** The maximum width of the menu. */
  "--menu-max-width"?: string;
  /** The padding inside the menu popup. */
  "--menu-popup-padding"?: string;
  /** The box shadow of the menu. */
  "--menu-shadow"?: string;
  /** The border color of the menu. */
  "--menu-border-color"?: string;
  /** The border width of the menu. */
  "--menu-border-width"?: string;
  /** The transition of the menu. */
  "--menu-transition"?: string;
  /** The width of the menu. */
  "--menu-width"?: string;
  /** The z-index of the menu. */
  "--menu-z-index"?: string;
  /** The gap between the message bar actions. */
  "--message-bar-actions-gap"?: string;
  /** The background color of the message bar. */
  "--message-bar-bg-color"?: string;
  /** The border of the message bar. */
  "--message-bar-border"?: string;
  /** The background color of the message bar button. */
  "--message-bar-button-bg-color"?: string;
  /** The background color of the message bar button on hover. */
  "--message-bar-button-hover-bg-color"?: string;
  /** The background color of the message bar button when active. */
  "--message-bar-button-active-bg-color"?: string;
  /** The border of the message bar button. */
  "--message-bar-button-border"?: string;
  /** The font size of the message bar button. */
  "--message-bar-button-font-size"?: string;
  /** The padding of the message bar button. */
  "--message-bar-button-padding"?: string;
  /** The foreground color of the message bar. */
  "--message-bar-fg-color"?: string;
  /** The font size of the message bar. */
  "--message-bar-font-size"?: string;
  /** The font weight of the message bar. */
  "--message-bar-font-weight"?: string;
  /** The font size of the message bar heading. */
  "--message-bar-heading-font-size"?: string;
  /** The font weight of the message bar heading. */
  "--message-bar-heading-font-weight"?: string;
  /** The foreground color of the message bar icon. */
  "--message-bar-icon-fg-color"?: string;
  /** The margin of the message bar icon. */
  "--message-bar-icon-margin"?: string;
  /** The size of the message bar icon. */
  "--message-bar-icon-size"?: string;
  /** The margin of the message bar message. */
  "--message-bar-message-margin"?: string;
  /** The padding of the message bar. */
  "--message-bar-padding"?: string;
  /** The transition of the message bar. */
  "--message-bar-transition"?: string;
  /** The minimum height of the message bar. */
  "--message-bar-min-height"?: string;
  /** The border radius of the message bar. */
  "--message-bar-border-radius"?: string;
  /** The start of the y translation of the message bar. */
  "--message-bar-translate-y-start"?: string;
  /** The end of the y translation of the message bar. */
  "--message-bar-translate-y-end"?: string;
  /** The gap between the actions buttons. */
  "--alert-actions-gap"?: string;
  /** The background color of the alert container. */
  "--alert-bg-color"?: string;
  /** The border of the alert container. */
  "--alert-border"?: string;
  /** The background color of the dismiss button. */
  "--alert-button-bg-color"?: string;
  /** The border of the dismiss button. */
  "--alert-button-border"?: string;
  /** The font size of the dismiss button. */
  "--alert-button-font-size"?: string;
  /** The padding of the dismiss button. */
  "--alert-button-padding"?: string;
  /** The foreground color of the alert container. */
  "--alert-fg-color"?: string;
  /** The font size of the alert. */
  "--alert-font-size"?: string;
  /** The font weight of the alert. */
  "--alert-font-weight"?: string;
  /** The font size of the heading. */
  "--alert-heading-font-size"?: string;
  /** The font weight of the heading. */
  "--alert-heading-font-weight"?: string;
  /** The foreground color of the icon. */
  "--alert-icon-fg-color"?: string;
  /** The margin of the icon. */
  "--alert-icon-margin"?: string;
  /** The size of the icon. */
  "--alert-icon-size"?: string;
  /** The margin of the alert's message container. */
  "--alert-message-margin"?: string;
  /** The padding of the alert container. */
  "--alert-padding"?: string;
  /** The transition of the alert. */
  "--alert-transition"?: string;
  /** The color of the nav heading. */
  "--nav-heading-color"?: string;
  /** The font size of the nav heading. */
  "--nav-heading-font-size"?: string;
  /** The font weight of the nav heading. */
  "--nav-heading-font-weight"?: string;
  /** The line height of the nav heading. */
  "--nav-heading-line-height"?: string;
  /** The width of the nav item. */
  "--nav-item-width"?: string;
  /** The height of the nav item. */
  "--nav-item-height"?: string;
  /** The color of the active indicator of the nav item. */
  "--nav-item-indicator-color"?: string;
  /** The transition of the nav item indicator. */
  "--nav-item-indicator-transition"?: string;
  /** The transition of the nav item. */
  "--nav-item-transition"?: string;
  /** The background color of the nav item. */
  "--nav-item-bg-color"?: string;
  /** The foreground color of the nav item. */
  "--nav-item-fg-color"?: string;
  /** The background color of the nav item when hovered. */
  "--nav-item-hover-bg-color"?: string;
  /** The foreground color of the nav item when hovered. */
  "--nav-item-hover-fg-color"?: string;
  /** The background color of the nav item when active. */
  "--nav-item-active-bg-color"?: string;
  /** The foreground color of the nav item when active. */
  "--nav-item-active-fg-color"?: string;
  /** The size of the icon of the nav item. */
  "--nav-item-icon-size"?: string;
  /** The horizontal spacing between the persona image and the text. */
  "--persona-image-spacing-x"?: string;
  /** The vertical spacing between the persona image and the text. */
  "--persona-image-spacing-y"?: string;
  /** Size of the arrow. */
  "--pop-over-arrow-size"?: string;
  /** Border radius of dialog. */
  "--pop-over-border-radius"?: string;
  /** Box shadow of dialog. */
  "--pop-over-box-shadow"?: string;
  /** The background color of the pop-over and arrow. */
  "--pop-over-bg-color"?: string;
  /** The foreground color of the dialog. */
  "--pop-over-fg-color"?: string;
  /** Padding of pop-over. */
  "--pop-over-padding"?: string;
  /** Maximum height of pop-over. */
  "--pop-over-max-height"?: string;
  /** Transition for hiding the pop-over. */
  "--pop-over-hide-transition"?: string;
  /** Transition for showing the pop-over. */
  "--pop-over-show-transition"?: string;
  /** Width of pop-over. */
  "--pop-over-width"?: string;
  /** The color of the arrow. */
  "--popup-arrow-color"?: string;
  /** The size of the arrow. Note that an arrow won't be shown unless the `arrow` attribute is used. */
  "--popup-arrow-size"?: string;
  /** A read-only custom property that determines the amount of height the popup can be before overflowing. Useful for positioning child elements that need to overflow. This property is only available when using `auto-size`. */
  "--popup-auto-size-available-height"?: string;
  /** A read-only custom property that determines the amount of width the popup can be before overflowing. Useful for positioning child elements that need to overflow. This property is only available when using `auto-size`. */
  "--popup-auto-size-available-width"?: string;
  /** The shadow of the popup, using CSS filter drop-shadow approach, enabling shadowing on non-rectangular shapes. */
  "--popup-drop-shadow"?: string;
  /** animation when the overlay is hidden. */
  "--popup-hide-transition"?: string;
  /** animation when the overlay is shown. */
  "--popup-show-transition"?: string;
  /** controls the CSS z-index value for the overlay content. */
  "--popup-z-index"?: string;
  /** The animation for the indeterminate state. */
  "--progress-bar-animation"?: string;
  /** The border radius of the progress bar. */
  "--progress-bar-border-radius"?: string;
  /** The height of the progress bar. */
  "--progress-bar-height"?: string;
  /** The color of the validation icon. */
  "--progress-bar-icon-color"?: string;
  /** The color of the progress indicator. */
  "--progress-bar-indicator-color"?: string;
  /** The color of the progress track. */
  "--progress-bar-track-color"?: string;
  /** The transition for the indicator. */
  "--progress-bar-transition"?: string;
  /** The bottom margin of the push pane body. */
  "--push-pane-body-margin-bottom"?: string;
  /** The inline margin of the push pane body. */
  "--push-pane-body-margin-inline"?: string;
  /** The top margin of the push pane body. */
  "--push-pane-body-margin-top"?: string;
  /** The horizontal padding of the push pane body. */
  "--push-pane-body-padding-x"?: string;
  /** The vertical padding of the push pane body. */
  "--push-pane-body-padding-y"?: string;
  /** The close button background color when active. */
  "--push-pane-close-button-active-bg-color"?: string;
  /** The close button foreground color when active. */
  "--push-pane-close-button-active-fg-color"?: string;
  /** The close button background color. */
  "--push-pane-close-button-bg-color"?: string;
  /** The close button border color. */
  "--push-pane-close-button-border-color"?: string;
  /** The close button foreground color. */
  "--push-pane-close-button-fg-color"?: string;
  /** The close button background color when focused. */
  "--push-pane-close-button-focus-bg-color"?: string;
  /** The close button foreground color when focused. */
  "--push-pane-close-button-focus-fg-color"?: string;
  /** The close button background color when hovered. */
  "--push-pane-close-button-hover-bg-color"?: string;
  /** The close button foreground color when hovered. */
  "--push-pane-close-button-hover-fg-color"?: string;
  /** The top margin of the push pane content. */
  "--push-pane-content-margin-top"?: string;
  /** The foreground color of the push pane. */
  "--push-pane-fg-color"?: string;
  /** The gap between footer buttons. */
  "--push-pane-footer-button-gap"?: string;
  /** The current size of the push pane. */
  "--push-pane-size"?: string;
  /** The push pane size when `size` is full. */
  "--push-pane-size-full"?: string;
  /** The push pane size when `size` is large. */
  "--push-pane-size-large"?: string;
  /** The push pane size when `size` is medium. */
  "--push-pane-size-medium"?: string;
  /** The push pane size when `size` is small. */
  "--push-pane-size-small"?: string;
  /** The gap between toolbar buttons. */
  "--push-pane-toolbar-button-gap"?: string;
  /** The transition applied to the push pane. */
  "--push-pane-transition"?: string;
  /** The background color of the push pane. */
  "--push-pane-bg-color"?: string;
  /** sets close button active border color. */
  "--push-pane-close-button-active-border-color"?: string;
  /** sets close button border radius. */
  "--push-pane-close-button-border-radius"?: string;
  /** sets close button border width. */
  "--push-pane-close-button-border-width"?: string;
  /** sets close button focus border color. */
  "--push-pane-close-button-focus-border-color"?: string;
  /** sets close button hover border color. */
  "--push-pane-close-button-hover-border-color"?: string;
  /** sets close button padding. */
  "--push-pane-close-button-padding"?: string;
  /** sets the color of the divider. */
  "--push-pane-divider-color"?: string;
  /** sets block padding for pane footer. */
  "--push-pane-footer-padding-x"?: string;
  /** sets inline padding for pane footer. */
  "--push-pane-footer-padding-y"?: string;
  /** sets block padding for pane header. */
  "--push-pane-header-padding-x"?: string;
  /** sets inline padding for pane header. */
  "--push-pane-header-padding-y"?: string;
  /** sets block padding for pane component. */
  "--push-pane-padding-x"?: string;
  /** sets inline padding for pane component. */
  "--push-pane-padding-y"?: string;
  /** The gap between radio buttons in the group. */
  "--radio-group-radio-gap"?: string;
  /** The border color when checked and active. */
  "--radio-active-border-color-checked"?: string;
  /** The border color when unchecked and active. */
  "--radio-active-border-color-unchecked"?: string;
  /** The background color of the radio indicator. */
  "--radio-bg-color"?: string;
  /** The border color of the radio control. */
  "--radio-border-color"?: string;
  /** The border color when checked. */
  "--radio-checked-border-color"?: string;
  /** The size of the radio control. */
  "--radio-control-size"?: string;
  /** The background color when disabled. */
  "--radio-disabled-bg-color"?: string;
  /** The border color when disabled. */
  "--radio-disabled-border-color"?: string;
  /** The background color when hovered. */
  "--radio-hover-bg-color"?: string;
  /** The border color when checked and hovered. */
  "--radio-hover-border-color-checked"?: string;
  /** The border color when unchecked and hovered. */
  "--radio-hover-border-color-unchecked"?: string;
  /** The size of the radio indicator dot. */
  "--radio-indicator-size"?: string;
  /** The label foreground color when active. */
  "--radio-label-active-fg-color"?: string;
  /** The label foreground color when checked. */
  "--radio-label-checked-fg-color"?: string;
  /** The label foreground color when checked and hovered. */
  "--radio-label-checked-hover-fg-color"?: string;
  /** The label color when disabled. */
  "--radio-label-disabled-color"?: string;
  /** The label foreground color when unchecked and hovered. */
  "--radio-label-unchecked-hover-fg-color"?: string;
  /** The background color of the radio control when active. */
  "--radio-active-bg-color"?: string;
  /** sets the color for placeholder text. */
  "--select-placeholder-fg-color"?: string;
  /** Determines the chevron size. */
  "--select-icon-size"?: string;
  /** Determines the background color of the options. */
  "--select-option-bg-color"?: string;
  /** Determines the foreground color of the options. */
  "--select-option-fg-color"?: string;
  /** The background color of the side nav component. */
  "--side-nav-bg-color"?: string;
  /** The foreground color of the side nav component. */
  "--side-nav-fg-color"?: string;
  /** The padding of the side nav component. */
  "--side-nav-padding"?: string;
  /** The background color of the skeleton. */
  "--skeleton-bg-color"?: string;
  /** The color of the skeleton sheen effect. */
  "--skeleton-sheen-color"?: string;
  /** the animation for the skeleton. */
  "--skeleton-animation"?: string;
  /** the background image size for pulse or wave animations. */
  "--skeleton-bg-size"?: string;
  /** the border radius for the skeleton. */
  "--skeleton-border-radius"?: string;
  /** minimum height of the skeleton. */
  "--skeleton-min-height"?: string;
  /** the width of the skeleton. */
  "--skeleton-width"?: string;
  /** The thickness of the slider's ticks. */
  "--slider-ticks-thickness"?: string;
  /** The outline of the slider's thumb. */
  "--slider-thumb-outline"?: string;
  /** Slider height in vertical orientation. */
  "--vertical-slider-height"?: string;
  /** The gap between the spinner and its label. */
  "--spinner-gap"?: string;
  /** The animation for the spinner image. */
  "--spinner-image-animation"?: string;
  /** The animation for the spinner indicator. */
  "--spinner-indicator-animation"?: string;
  /** The color of the spinner indicator. */
  "--spinner-indicator-color"?: string;
  /** The color of the spinner label. */
  "--spinner-label-color"?: string;
  /** The font size of the spinner label. */
  "--spinner-label-font-size"?: string;
  /** The font weight of the spinner label. */
  "--spinner-label-font-weight"?: string;
  /** The size of the spinner ring. */
  "--spinner-ring-size"?: string;
  /** The stroke dash array of the spinner. */
  "--spinner-stroke-dasharray"?: string;
  /** The stroke dash offset of the spinner. */
  "--spinner-stroke-dashoffset"?: string;
  /** The color of the spinner track. */
  "--spinner-track-color"?: string;
  /** The width of the spinner track. */
  "--spinner-track-width"?: string;
  /** Line height of the label text. */
  "--spinner-label-line-height"?: string;
  /** The control border color when active. */
  "--switch-control-active-border-color"?: string;
  /** The background color of the switch control. */
  "--switch-control-bg-color"?: string;
  /** The border color of the switch control. */
  "--switch-control-border-color"?: string;
  /** The control background color when checked and active. */
  "--switch-control-checked-active-bg-color"?: string;
  /** The control background color when checked. */
  "--switch-control-checked-bg-color"?: string;
  /** The control border color when checked. */
  "--switch-control-checked-border-color"?: string;
  /** The control background color when checked and hovered. */
  "--switch-control-checked-hover-bg-color"?: string;
  /** The control border color when checked and hovered. */
  "--switch-control-checked-hover-border-color"?: string;
  /** The control border color when hovered. */
  "--switch-control-hover-border-color"?: string;
  /** The transition applied to the switch control. */
  "--switch-control-transition"?: string;
  /** The height of the switch. */
  "--switch-height"?: string;
  /** The thumb background color when active. */
  "--switch-thumb-active-bg-color"?: string;
  /** The background color of the switch thumb. */
  "--switch-thumb-bg-color"?: string;
  /** The thumb background color when checked and active. */
  "--switch-thumb-checked-active-bg-color"?: string;
  /** The thumb background color when checked. */
  "--switch-thumb-checked-bg-color"?: string;
  /** The thumb background color when checked and hovered. */
  "--switch-thumb-checked-hover-bg-color"?: string;
  /** The thumb background color when hovered. */
  "--switch-thumb-hover-bg-color"?: string;
  /** The size of the switch thumb. */
  "--switch-thumb-size"?: string;
  /** The transition applied to the switch thumb. */
  "--switch-thumb-transition"?: string;
  /** The duration of switch transitions. */
  "--switch-transition-duration"?: string;
  /** The timing function for switch transitions. */
  "--switch-transition-function"?: string;
  /** The background color of the switch control when active. */
  "--switch-control-active-bg-color"?: string;
  /** The border color of the switch control when checked and active. */
  "--switch-control-checked-active-border-color"?: string;
  /** The background color of the switch control when hovered. */
  "--switch-control-hover-bg-color"?: string;
  /** The outline style of the switch wrapper when the switch is focused. */
  "--switch-focused-outline"?: string;
  /** The shift of the thumb along the x-axis. */
  "--switch-thumb-transform"?: string;
  /** The width of the switch. */
  "--switch-width"?: string;
  /** The transition applied to the tab panel. */
  "--tab-panel-transition"?: string;
  /** The component's inline padding. */
  "--tab-panel-padding-x"?: string;
  /** The component's block padding. */
  "--tab-panel-padding-y"?: string;
  /** The border color of the tab panel. */
  "--tab-panel-border-color"?: string;
  /** The border width of the tab panel. */
  "--tab-panel-border-width"?: string;
  /** The border style of the tab panel. */
  "--tab-panel-border-style"?: string;
  /** The border radius of the tab panel. */
  "--tab-panel-border-radius"?: string;
  /** The minimum height of the tab panel. */
  "--tab-panel-min-height"?: string;
  /** The box shadow of the tab panel. */
  "--tab-panel-box-shadow"?: string;
  /** The background color of the tab panel. */
  "--tab-panel-bg-color"?: string;
  /** The foreground color of the tab panel. */
  "--tab-panel-fg-color"?: string;
  /** The background color of the hover indicator when the tab is active. */
  "--tab-hover-indicator-active-bg-color"?: string;
  /** The background color of the hover indicator when the tab is hovered. */
  "--tab-hover-indicator-bg-color"?: string;
  /** The border radius of the hover indicator. */
  "--tab-hover-indicator-border-radius"?: string;
  /** The thickness of the hover indicator. */
  "--tab-hover-indicator-thickness"?: string;
  /** The foreground color of the tab. */
  "--tab-fg-color"?: string;
  /** The foreground color when the tab is active. */
  "--tab-active-fg-color"?: string;
  /** The foreground color when the tab is disabled. */
  "--tab-disabled-fg-color"?: string;
  /** The foreground color when the tab is hovered. */
  "--tab-hover-fg-color"?: string;
  /** The background color of the tab when active. */
  "--tab-active-bg-color"?: string;
  /** The border color of the tab when active. */
  "--tab-active-border-color"?: string;
  /** The font weight of the tab when active. */
  "--tab-active-font-weight"?: string;
  /** The background color of the tab. */
  "--tab-bg-color"?: string;
  /** The border color of the tab. */
  "--tab-border-color"?: string;
  /** The border radius of the tab. */
  "--tab-border-radius"?: string;
  /** The width of the tab's border. */
  "--tab-border-width"?: string;
  /** The style of the tab's border. */
  "--tab-border-style"?: string;
  /** The background color of the tab when disabled. */
  "--tab-disabled-bg-color"?: string;
  /** The border color of the tab when disabled. */
  "--tab-disabled-border-color"?: string;
  /** The opacity of the tab when disabled. */
  "--tab-disabled-opacity"?: string;
  /** The background color of the tab when focused. */
  "--tab-focus-bg-color"?: string;
  /** The border color of the tab when focused. */
  "--tab-focus-border-color"?: string;
  /** The foreground color of the tab when focused. */
  "--tab-focus-fg-color"?: string;
  /** The font size of the tab. */
  "--tab-font-size"?: string;
  /** The font weight of the tab. */
  "--tab-font-weight"?: string;
  /** The gap between elements inside the tab. */
  "--tab-gap"?: string;
  /** The background color of the tab when hovered. */
  "--tab-hover-bg-color"?: string;
  /** The border color of the tab when hovered. */
  "--tab-hover-border-color"?: string;
  /** The gap between an icon and text in the tab. */
  "--tab-icon-gap"?: string;
  /** The size of icons in the tab. */
  "--tab-icon-size"?: string;
  /** The component's inline padding. */
  "--tab-padding-x"?: string;
  /** The component's block padding. */
  "--tab-padding-y"?: string;
  /** The transition effect for tab state changes. */
  "--tab-transition"?: string;
  /** The active indicator's background when the tab is active. */
  "--tabs-active-indicator-active-bg-color"?: string;
  /** The active's indicator background. */
  "--tabs-active-indicator-bg-color"?: string;
  /** The active indicator's background when the tab is disabled. */
  "--tabs-active-indicator-disabled-bg-color"?: string;
  /** The active indicator's background when the tab is focused. */
  "--tabs-active-indicator-focus-bg-color"?: string;
  /** The active indicator's background when the tab is hovered. */
  "--tabs-active-indicator-hover-bg-color"?: string;
  /** The active's indicator size depending on the tabs orientation. */
  "--tabs-active-indicator-length"?: string;
  /** The height or width of the active indicator depending on the tabs orientation. */
  "--tabs-active-indicator-thickness"?: string;
  /** The active indicator's CSS transition. */
  "--tabs-active-indicator-transition"?: string;
  /** The alignment of the tabs ('start', 'center', or 'end'). */
  "--tabs-align"?: string;
  /** The background color of the tabs container. */
  "--tabs-bg-color"?: string;
  /** The border color of the tabs container. */
  "--tabs-border-color"?: string;
  /** The border radius of the tabs container. */
  "--tabs-border-radius"?: string;
  /** The border style of the tabs container. */
  "--tabs-border-style"?: string;
  /** The border width of the tabs container. */
  "--tabs-border-width"?: string;
  /** The gap between each tab. */
  "--tabs-gap"?: string;
  /** The horizontal padding of the tabs container. */
  "--tabs-padding-x"?: string;
  /** The vertical padding of the tabs container. */
  "--tabs-padding-y"?: string;
  /** The spacing between the tablist and tab panels. */
  "--tabs-tablist-spacing"?: string;
  /** The minimum width for tabs in vertical layout. */
  "--tabs-vertical-min-width"?: string;
  /** determines the size of the avatar if present. */
  "--tag-avatar-size"?: string;
  /** determines the font size of the avatar if present. */
  "--tag-avatar-font-size"?: string;
  /** determines the background color. */
  "--tag-bg-color"?: string;
  /** determines the border color. */
  "--tag-border-color"?: string;
  /** determines the border radius. */
  "--tag-border-radius"?: string;
  /** determines the border style. */
  "--tag-border-style"?: string;
  /** determines the border width. */
  "--tag-border-width"?: string;
  /** determines the foreground color. */
  "--tag-fg-color"?: string;
  /** determines the background color when disabled. */
  "--tag-disabled-bg-color"?: string;
  /** determines the border color when disabled. */
  "--tag-disabled-border-color"?: string;
  /** determines the foreground color when disabled. */
  "--tag-disabled-fg-color"?: string;
  /** determines the background color when hovered. */
  "--tag-hover-bg-color"?: string;
  /** determines the border color when hovered. */
  "--tag-hover-border-color"?: string;
  /** determines the foreground color when hovered. */
  "--tag-hover-fg-color"?: string;
  /** determines the background color when focused. */
  "--tag-focus-bg-color"?: string;
  /** determines the border color when focused. */
  "--tag-focus-border-color"?: string;
  /** determines the foreground color when focused. */
  "--tag-focus-fg-color"?: string;
  /** determines the background color when active. */
  "--tag-active-bg-color"?: string;
  /** determines the border color when active. */
  "--tag-active-border-color"?: string;
  /** determines the foreground color when active. */
  "--tag-active-fg-color"?: string;
  /** determines the dismiss icon foreground color when hovered. */
  "--tag-dismiss-fg-hover-color"?: string;
  /** determines the dismiss icon foreground color when active. */
  "--tag-dismiss-fg-active-color"?: string;
  /** Width of the teaching popover (default: 320px). */
  "--teaching-popover-width"?: string;
  /** Padding of the teaching popover (default: 16px). */
  "--teaching-popover-padding"?: string;
  /** Border radius of the teaching popover (default: 4px). */
  "--teaching-popover-border-radius"?: string;
  /** Maximum width of the imagery section (default: 288px). */
  "--teaching-popover-imagery-max-width"?: string;
  /** Box shadow of the teaching popover (default: var(--shadow-16)). */
  "--teaching-popover-shadow"?: string;
  /** Bottom spacing for the header section (default: 8px). */
  "--teaching-popover-header-bottom-spacing"?: string;
  /** Bottom spacing for the imagery section (default: 12px). */
  "--teaching-popover-imagery-bottom-spacing"?: string;
  /** Bottom spacing for the heading section (default: 8px). */
  "--teaching-popover-heading-bottom-spacing"?: string;
  /** Top spacing for the footer section (default: 24px). */
  "--teaching-popover-footer-top-spacing"?: string;
  /** Size of the arrow (inherited from pop-over). */
  "--teaching-popover-arrow-size"?: string;
  /** The background color of the pop-over and arrow (inherited from pop-over). */
  "--teaching-popover-bg-color"?: string;
  /** The foreground color of the dialog (inherited from pop-over). */
  "--teaching-popover-fg-color"?: string;
  /** Maximum height of pop-over (inherited from pop-over). */
  "--teaching-popover-max-height"?: string;
  /** Transition for hiding the pop-over (inherited from pop-over). */
  "--teaching-popover-hide-transition"?: string;
  /** Transition for showing the pop-over (inherited from pop-over). */
  "--teaching-popover-show-transition"?: string;
  /** The minimum height of the text area. */
  "--text-area-min-height"?: string;
  /** The maximum height of the text area. */
  "--text-area-max-height"?: string;
  /** The line-height of the textarea control input. */
  "--textarea-control-input-line-height"?: string;
  /** The min-height of the textarea control input. */
  "--textarea-control-input-min-height"?: string;
  /** The min-width of the textarea control input. */
  "--textarea-control-input-min-width"?: string;
  /** background color of the toolbar */
  "--toolbar-bg-color"?: string;
  /** background color of selected toolbar buttons */
  "--toolbar-button-pressed-bg-color"?: string;
  /** foreground color of selected toolbar buttons */
  "--toolbar-button-pressed-fg-color"?: string;
  /** color of toolbar dividers */
  "--toolbar-divider-color"?: string;
  /** height of toolbar dividers */
  "--toolbar-divider-height"?: string;
  /** foreground color of the toolbar */
  "--toolbar-fg-color"?: string;
  /** space between child button groups */
  "--toolbar-group-gap"?: string;
  /** toolbar horizontal padding */
  "--toolbar-padding-x"?: string;
  /** toolbar vertical padding */
  "--toolbar-padding-y"?: string;
  /** for floating toolbars, the enter transition */
  "--toolbar-transition-in"?: string;
  /** for floating toolbars, the exit transition */
  "--toolbar-transition-out"?: string;
  /** The border color of the tooltip arrow. */
  "--tooltip-arrow-border-color"?: string;
  /** The size of the tooltip arrow. */
  "--tooltip-arrow-size"?: string;
  /** The background color of the tooltip. */
  "--tooltip-bg-color"?: string;
  /** The border color of the tooltip. */
  "--tooltip-border-color"?: string;
  /** The border radius of the tooltip. */
  "--tooltip-border-radius"?: string;
  /** The drop shadow of the tooltip. */
  "--tooltip-drop-shadow"?: string;
  /** The foreground color of the tooltip. */
  "--tooltip-fg-color"?: string;
  /** The delay before the tooltip hides. */
  "--tooltip-hide-delay"?: string;
  /** The maximum width of the tooltip. */
  "--tooltip-max-width"?: string;
  /** The padding of the tooltip. */
  "--tooltip-padding"?: string;
  /** The horizontal padding of the tooltip. */
  "--tooltip-padding-x"?: string;
  /** The vertical padding of the tooltip. */
  "--tooltip-padding-y"?: string;
  /** The delay before the tooltip shows. */
  "--tooltip-show-delay"?: string;
  /** The transition for showing the tooltip. */
  "--tooltip-transition-in"?: string;
  /** The transition for hiding the tooltip. */
  "--tooltip-transition-out"?: string;
  /** The border style of the tooltip */
  "--tooltip-border-style"?: string;
  /** The border width of the tooltip */
  "--tooltip-border-width"?: string;
  /** The box shadow of the tooltip */
  "--tooltip-box-shadow"?: string;
  /** The transition effect when opening the tooltip */
  "--tooltip-show-transition"?: string;
  /** Minimum height of a tree item row. */
  "--tree-item-height"?: string;
  /** Inline (left/right) padding for a tree item. */
  "--tree-item-padding-inline"?: string;
  /** Block (top/bottom) padding for a tree item. */
  "--tree-item-padding-block"?: string;
  /** Border radius of the tree item container. */
  "--tree-item-border-radius"?: string;
  /** Gap between parts of the item (chevron, icon, text, after/end). */
  "--tree-item-content-gap"?: string;
  /** Color of the chevron icon. */
  "--tree-item-chevron-color"?: string;
  /** Shorthand font for the primary text (weight, size, family). */
  "--tree-item-text-font"?: string;
  /** Color of the primary text. */
  "--tree-item-text-color"?: string;
  /** Shorthand font for secondary text (weight, size, family). */
  "--tree-item-secondary-font"?: string;
  /** Color of the secondary text. */
  "--tree-item-secondary-color"?: string;
  /** Shorthand font for tertiary text (persona layout) (weight, size, family). */
  "--tree-item-tertiary-font"?: string;
  /** Color of the tertiary text (persona layout). */
  "--tree-item-tertiary-color"?: string;
  /** The nesting level of the item (automatically set). */
  "--tree-item-level"?: string;
  /** Height for persona layout with subtext (automatically referenced). */
  "--tree-item-persona-subtext-height"?: string;
  /** Vertical spacing between adjacent tree items and nested groups. */
  "--tree-vertical-spacing"?: string;
  /** Horizontal indentation applied per nesting level for child items. */
  "--tree-indentation"?: string;
  /** Background color of the tree container. */
  "--tree-background-color"?: string;
};

declare module "react" {
  namespace JSX {
    interface IntrinsicElements extends CustomElements {}
  }
  export interface CSSProperties extends CustomCssProperties {}
}

declare module "preact" {
  namespace JSX {
    interface IntrinsicElements extends CustomElements {}
  }
  export interface CSSProperties extends CustomCssProperties {}
}

declare module "@builder.io/qwik" {
  namespace JSX {
    interface IntrinsicElements extends CustomElements {}
  }
  export interface CSSProperties extends CustomCssProperties {}
}

declare module "@stencil/core" {
  namespace JSX {
    interface IntrinsicElements extends CustomElements {}
  }
  export interface CSSProperties extends CustomCssProperties {}
}

declare module "hono/jsx" {
  namespace JSX {
    interface IntrinsicElements extends CustomElements {}
  }
  export interface CSSProperties extends CustomCssProperties {}
}

declare module "react-native" {
  namespace JSX {
    interface IntrinsicElements extends CustomElements {}
  }
  export interface CSSProperties extends CustomCssProperties {}
}

declare module "solid-js" {
  namespace JSX {
    interface IntrinsicElements extends CustomElementsSolidJs {}
  }
  export interface CSSProperties extends CustomCssProperties {}
}

declare global {
  namespace JSX {
    interface IntrinsicElements extends CustomElements {}
  }
  export interface CSSProperties extends CustomCssProperties {}
}
