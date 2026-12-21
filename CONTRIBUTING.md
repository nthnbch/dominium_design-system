# Contributing

1. **Open an issue first**: the need, the apps concerned (a component enters the system when at least two apps need it), a screenshot.
2. **Edit sources only**: `tokens/dominium.tokens.json`, `css/base.css`, `css/components.css`, `site/*.html`, `site/assets/site.css|*.js`, `brand/icon-core.mjs`, `icons/ui/dominium-icons.svg`. Generated files carry a "GENERATED" banner; never edit them.
3. **Build and check**: `npm run build && npm run check`, then `npm run dev` and review in light, dark, at 360 px and at 200 % text (the preview page does all of these).
4. **Lighthouse**: `npm run lighthouse` must stay at 100 everywhere.
5. **Pull request** with light and dark screenshots and a `CHANGELOG.md` entry. Versioning: see the governance page (`site/gouvernance.html`).

## Definition of done for a component

- Tokens only, no hard-coded value.
- States: rest, hover, focus-visible, pressed, disabled, error, loading where relevant.
- Light and dark; 200 % text; 320 px wide; reduced motion.
- Keyboard and screen reader (VoiceOver, TalkBack) tested; contrast verified.
- Live example, code and accessibility note on `site/composants.html`; visible in the demo app.
- Compose counterpart (or Material 3 component themed by `Theme.kt`).

## Site rules (enforced by `npm run check`)

No inline `style=""`, `<style>` or inline `<script>` (the CSP blocks them), one `<h1>` per page, a description of at least 50 characters, no external URL, every link, anchor, ARIA reference and icon reference must resolve.
