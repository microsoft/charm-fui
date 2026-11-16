---
'@charm-ux/fui': patch
---

Link the combobox input to highlighted options across the shadow boundary using ARIA element references where supported, avoiding duplicate live-region option announcements. Preserve the ID-reference and live-region fallback on older browsers and clear stale active-option references.

Restore live-region announcements in Safari/WebKit in response to VoiceOver missing highlighted names, retaining valid cross-shadow element references where supported. Other supporting browsers retain element-reference-only announcements. Safari/VoiceOver speech requires manual verification.
