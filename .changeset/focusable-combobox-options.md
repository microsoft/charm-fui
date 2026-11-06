---
'@charm-ux/fui': patch
---

Make combobox options programmatically focusable by default for Voice Access targeting while preserving author-provided tabindex attributes. Preserve input focus during pointer selection, allow assistive technology activation after owned-option focus, and restore input focus after single selection.

Give grouped option hosts layout boxes so they can receive focus and expose usable bounds, without changing option row or group-label layout.

Attach the focus-preserving mouse handler directly to owned option hosts so accessibility activation can reach options across shadow boundaries.
