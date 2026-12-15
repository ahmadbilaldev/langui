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

## Library components

The components in `public/components/components-*` are the product: Tailwind markup people copy into their own projects. They follow the rules below, and `public/components/components-buttons/1.html`, `components-badges/2.html`, `components-alerts/1.html`, `components-prompt-inputs/2.html` and `components-prompt-messages/1.html` are the reference builds.

**What never changes:** stock Tailwind utilities only (no custom classes, tokens, CSS or config), so a snippet works when pasted. Slate and blue-600 are the palette; green, amber and red appear only as status. Every component works in light and dark from one file (`N.html` and `N-dark.html` are identical). Each component keeps its purpose, its title and its sample text.

**Surfaces**
- Panel (card, container, composer, alert): `rounded-xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900`. Flat: no shadow, except `shadow-lg` on something that floats (an alert, a menu).
- Well (hover, selected row, quiet fill): `bg-slate-100 dark:bg-slate-800`. Alternate row: `bg-slate-50 dark:bg-slate-950/40`.
- Rules: `border-slate-200 dark:border-slate-800`, or `divide-y divide-slate-200 dark:divide-slate-800`.
- Text: `text-slate-900 dark:text-slate-100`; secondary `text-slate-600 dark:text-slate-400`; placeholder `placeholder:text-slate-500 dark:placeholder:text-slate-400`; accent text `text-blue-600 dark:text-blue-400`.
- Status: icon or text `text-green-600 dark:text-green-400` (amber, red alike); soft fill `bg-green-500/10 text-green-700 dark:text-green-400`.

**Shape and type**
- Radius: `rounded-lg` controls, `rounded-xl` panels, `rounded-2xl` composers and message bubbles, `rounded-full` chips, badges and avatars. Never bare `rounded`.
- Heights: buttons and inputs `h-10` (or `h-9`), small `h-8`; icon buttons `h-9 w-9` (or `h-8 w-8`). Nothing interactive under 32px.
- Type: `text-sm` for UI, `text-base leading-7` for message prose from `sm:` up; `font-medium` for buttons and labels, `font-semibold` for titles. Sentence case, no uppercase, no tracking, nothing under 12px.

**Controls** (every button has `type`, a hover, an active and a focus-visible state)
- Focus ring, on every button and link: `focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 dark:focus-visible:outline-blue-500`.
- Shared button base: `inline-flex items-center justify-center gap-x-2 rounded-lg text-sm font-medium transition-colors motion-reduce:transition-none disabled:cursor-not-allowed disabled:opacity-50` plus the focus ring.
- Primary: base + `bg-blue-600 text-white hover:bg-blue-700 active:bg-blue-800`. One primary per component.
- Bordered (the outlined one, used for most second actions): base + `border border-slate-300 bg-white text-slate-900 hover:bg-slate-100 active:bg-slate-200 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:bg-slate-800 dark:active:bg-slate-700`.
- Icon button: `inline-flex h-9 w-9 items-center justify-center rounded-lg text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900 active:bg-slate-200 motion-reduce:transition-none disabled:cursor-not-allowed disabled:opacity-50 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-slate-100 dark:active:bg-slate-700` plus the focus ring, with `<span class="sr-only">` naming it.
- Field (input, select): `h-10 w-full rounded-lg border border-slate-500 bg-white px-3 text-sm text-slate-900 placeholder:text-slate-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 disabled:cursor-not-allowed disabled:opacity-50 dark:bg-slate-900 dark:text-slate-100 dark:placeholder:text-slate-400 dark:focus-visible:ring-blue-500`. The edge is slate-500 in both modes so it reads at 3:1. Every field has a `<label for>` (sr-only is fine).
- Composer (a textarea with its tools in one box): wrapper `rounded-2xl border border-slate-500 bg-white focus-within:ring-2 focus-within:ring-blue-600 dark:bg-slate-900 dark:focus-within:ring-blue-500`; the textarea inside is borderless and transparent with `focus:outline-none`; tools sit left, the send action right.
- Secondary (the filled one): base + `bg-slate-200 text-slate-900 hover:bg-slate-300 active:bg-slate-400 dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-slate-700 dark:active:bg-slate-600`. Slate-200, not slate-100, so it shows on a slate-100 page as well as a white one.
- Chip: `inline-flex h-8 items-center gap-x-1.5 rounded-full border border-slate-300 bg-white px-3 text-sm text-slate-700 transition-colors hover:bg-slate-100 active:bg-slate-200 motion-reduce:transition-none disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 dark:active:bg-slate-700` plus the focus ring.
- Badge: `inline-flex items-center gap-x-1.5 rounded-full px-2.5 py-1 text-xs font-medium` with a soft fill; neutral is `bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300`.
- Switch: a hidden `peer sr-only` checkbox with a track (`bg-slate-500` when off, `peer-checked:bg-blue-600`) that carries the focus ring as `peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-blue-600`, moves its knob with `after:transition-transform` and stops it with `motion-reduce:after:transition-none`.

- Segmented control (two or three exclusive choices): a bordered `bg-slate-100 dark:bg-slate-800` track of `type="button"` buttons that carry `aria-pressed`; the pressed look comes from `aria-pressed:` variants, so every button has the same classes.
- Selects: the field edge and `focus-within:ring-2` sit on a wrapper and the `<select>` inside is borderless, so the native arrow keeps clear of the border.

**Agent parts** (thinking, tool calls, sources, model pickers, attachments, streaming)
- Disclosure (a thinking line, an expandable tool call): a `<details class="group">` whose `<summary>` is a row, `flex cursor-pointer list-none items-center gap-x-2 rounded-lg px-2 py-1.5 text-sm text-slate-600 transition-colors hover:bg-slate-200 hover:text-slate-900 active:bg-slate-300 motion-reduce:transition-none dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-slate-100 dark:active:bg-slate-700 [&::-webkit-details-marker]:hidden` plus the focus ring, with a chevron that turns by `transition-transform group-open:rotate-90 motion-reduce:transition-none`.
- Thinking text: `ml-4 border-l border-slate-300 pl-4 text-sm leading-6 text-slate-600 dark:border-slate-800 dark:text-slate-400`. It is quieter than the answer and never a panel.
- Tool calls are a list (`<ul role="list" aria-label="Tool calls">`) of rows. Tool-call row: `flex min-h-11 items-center gap-x-3 rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm dark:border-slate-800 dark:bg-slate-900`: a status icon (`h-4 w-4`: a spinner with `animate-spin motion-reduce:animate-none` in blue while running, circle-check in green when done, alert-circle in red when failed), the tool name in `font-medium`, its argument in `truncate font-mono text-xs text-slate-600 dark:text-slate-400`, and the duration or result count at the right in `text-xs tabular-nums text-slate-500 dark:text-slate-400`.
- Code or tool output: `overflow-x-auto rounded-lg bg-slate-100 p-3 font-mono text-xs leading-5 text-slate-800 dark:bg-slate-950 dark:text-slate-200`. Mono is for code, commands, file names and output only.
- Source chip: the chip recipe as an `<a href="#">`, led by its number in `flex h-5 min-w-5 items-center justify-center rounded-full bg-slate-200 px-1 text-xs font-medium tabular-nums text-slate-700 dark:bg-slate-700 dark:text-slate-200`. An inline citation marker is that same number pill as a link inside the sentence; it is the one control allowed under 32px.
- Source card: a panel as an `<a href="#">` with the title in `text-sm font-medium`, the site in `text-xs` secondary text and at most two lines of excerpt (`line-clamp-2`).
- Menu (a model picker's list): `w-72 rounded-xl border border-slate-200 bg-white p-1 shadow-lg dark:border-slate-800 dark:bg-slate-900` with `role="listbox"`; each option is a `<button type="button" role="option">` row, `flex w-full items-start gap-x-3 rounded-lg px-3 py-2 text-left` with the name in `text-sm font-medium`, one line of description in `text-xs` secondary text and a check icon on the selected one (`aria-selected="true"`). The trigger carries `aria-haspopup="listbox"` and `aria-expanded`.
- Attachment: `flex items-center gap-x-3 rounded-xl border border-slate-200 bg-white p-2 pr-3 dark:border-slate-800 dark:bg-slate-900`: a file icon in a `h-9 w-9 rounded-lg` well, the file name in `truncate text-sm font-medium`, type and size in `text-xs` secondary text, and an `h-8 w-8` icon button to remove it. An upload in progress adds `role="progressbar"` with `aria-valuenow`: a `h-1 rounded-full bg-slate-200 dark:bg-slate-700` track and a `bg-blue-600` fill.
- Streaming: the growing text ends in a caret, `inline-block h-4 w-0.5 translate-y-0.5 animate-pulse bg-slate-900 motion-reduce:animate-none dark:bg-slate-100` with `aria-hidden="true"`; its container carries `aria-live="polite"` and `aria-busy="true"`; the stop action is a bordered button with the stop icon. A reply that has not started is three skeleton lines, `h-3 animate-pulse rounded-full bg-slate-200 motion-reduce:animate-none dark:bg-slate-800`, with an sr-only status.
- In a conversation, the avatar names the speaker: `role="img"` with `aria-label="Assistant"` or the person's name. Labels never rely on a fixed `id`, because these parts repeat; use `aria-label`. Sources are numbered in the order the answer first cites them.
- Sample content for these parts: the question is "What are three great applications of quantum computing?" and the answer is the library's existing one. Models are Fast, Balanced and Reasoning. Sources and links use `example.com`, `example.org` and `docs.example.com` as text only (`href="#"`). Files are `quarterly-report.pdf`, `notes.md` and `diagram.png`.

**Icons, avatars, sample content**
- Icons are the Tabler outline paths already in each file, at `stroke-width="1.75"`, `h-5 w-5` (or `h-4 w-4` inside chips and small buttons), always `aria-hidden="true"`. Never an emoji, never a path drawn from memory.
- Avatars are never images. A person is initials: `flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-slate-200 text-xs font-medium text-slate-700 dark:bg-slate-700 dark:text-slate-200`. The assistant is the sparkles icon in `bg-blue-600 text-white`.
- The sample person is John Doe, `john@example.com`, initials JD (the owner's choice; the name stays). No remote URLs of any kind: links are `href="#"`.

**Markup that survives the JSX tab**
- Void elements are self-closed (`<input />`, `<path />`, `<br />`). No `style`, `tabindex`, `autocomplete`, `checked`, `selected`, `maxlength` or `readonly` attributes. Ids are unique in a file and every `for` has its `id`.
- Only utilities that mean the same in Tailwind 3 and 4: explicit steps (`rounded-lg`, `shadow-lg`, `ring-2`), `shrink-0` and `grow`, slash opacity (`bg-blue-600/10`).
- Motion is `transition-colors` or `transition-transform` with `motion-reduce:transition-none`; any `animate-*` carries `motion-reduce:animate-none`.

## Exports
`tokens.css` in this project, with the Tailwind v3 theme extension in `src/styles/tailwind/site.config.js`. DTCG or shadcn blocks are added here on request.
