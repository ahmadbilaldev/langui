# Design: LangUI

The locked system. Every Hallmark run reads this first and pages share it. Change it on purpose; the file is the rule.

## System
- Genre: modern-minimal
- Shape of the first page: Workbench (the library's own components, live, are the content); category pages are a catalogue grid; collection pages are an app screen
- Theme: brand (the project's own: the blue chat-bubble mascot, the Poppins wordmark, Tailwind slate with blue-600)
- Axes: dark/grotesk-sans/cool · posture: Restrained

## Tokens
`src/styles/tokens.css` is the source of truth. The roles:
```css
:root {
  --color-paper: oklch(12.9% 0.041 264.7);  --color-paper-2: oklch(20.8% 0.04 265.8);  --color-paper-3: oklch(27.9% 0.037 260);
  --color-ink: oklch(96.8% 0.007 247.9);  --color-ink-2: oklch(86.9% 0.02 252.9);  --color-muted: oklch(71.1% 0.035 256.8);
  --color-rule: oklch(27.9% 0.037 260);  --color-rule-2: oklch(37.2% 0.039 257.3);  --color-edge: oklch(55.4% 0.041 257.4);
  --color-accent: oklch(54.6% 0.215 262.9);  --color-accent-2: oklch(48.8% 0.217 264.4);  --color-accent-ink: oklch(98.4% 0.003 247.9);
  --color-link: oklch(71.4% 0.143 254.6);  --color-focus: oklch(71.4% 0.143 254.6);
  --font-display: var(--font-rethink), ui-sans-serif, system-ui, sans-serif;  --font-body: var(--font-rethink), ui-sans-serif, system-ui, sans-serif;
  --font-outlier: var(--font-jetbrains), ui-monospace, monospace;  --font-wordmark: var(--font-poppins), ui-sans-serif, sans-serif;
  --radius-card: 12px;  --radius-control: 8px;  --rule-hair: 1px;  --shadow-card: none;
}
```
Paper is slate-950, the surfaces slate-900 and slate-800, the accent blue-600; the faces are Rethink Sans (display and body, 400, 500 and 700), JetBrains Mono (code only) and Poppins (the wordmark only). The code theme's colours are the `--code-*` tokens. The spacing scale, the type scale, the easings and the durations are the scaffold's and live in `tokens.css`. `src/styles/tailwind/site.config.js` exposes every token as a utility (`bg-paper`, `text-ink`, `py-section`).

## Controls
- Primary: blue-600 fill, accent-ink text · 8px radius · 52px (one per page)
- Secondary: outlined on the edge colour · same radius · 52px in a page, 44px in the nav
- App controls (the preview tools): segmented controls at 32px in a 38px track and a 38px outlined button, each with a 44px hit target

## Motion
- Character: still. Colour and border changes at 120 to 220ms on controls, nothing on load, no reveal; under reduced motion everything ends at once.

## Pages
- The product is shown live: library components run in frames (`.frame`, `.thumb`) from the files in `public/components`, never as a hand-built copy.
- One hero posture per page kind: Stage on the home page, Banner on category pages; collection pages have no hero.

## House rules
Four reflex gates are waived on the record in `site.css`, as choices rather than exceptions:
- 39b: the preview tools are app controls at 32 to 38px with a 44px hit target, on the home page too.
- 44c: category pages take the Banner posture, a short head with the grid starting above the fold.
- 59: one 64px seam, between a category page's head and the grid it titles.
- 78: on a category page the only h2s are tile titles, set as item titles.

## Exports
`tokens.css` in this project, with the Tailwind v3 theme extension in `src/styles/tailwind/site.config.js`. DTCG or shadcn blocks are added here on request.
