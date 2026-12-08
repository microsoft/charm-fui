---
'@charm-ux/fui': patch
---

Preserve spaces when typing in editable comboboxes and dismiss the popup when focus leaves, even immediately after opening. Keep focus transitions to owned options and controls inside the popup interaction, including shadow DOM.

Restore input and dismissal listeners when the same combobox is disconnected and reattached.

Exclude scrollable popup listboxes from sequential Tab navigation so focus leaves the input for the next control instead of stopping in the popup.
