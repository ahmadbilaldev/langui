/** @type {import('tailwindcss').Config} */
// Every colour, face and role size below is a token from src/styles/tokens.css.
module.exports = {
  content: ['./app/**/*.jsx', './src/components/**/*.jsx'],
  corePlugins: { container: false },
  theme: {
    extend: {
      colors: {
        paper: 'var(--color-paper)',
        'paper-2': 'var(--color-paper-2)',
        'paper-3': 'var(--color-paper-3)',
        ink: 'var(--color-ink)',
        'ink-2': 'var(--color-ink-2)',
        muted: 'var(--color-muted)',
        rule: 'var(--color-rule)',
        'rule-2': 'var(--color-rule-2)',
        edge: 'var(--color-edge)',
        accent: 'var(--color-accent)',
        'accent-2': 'var(--color-accent-2)',
        'accent-ink': 'var(--color-accent-ink)',
        link: 'var(--color-link)',
        focus: 'var(--color-focus)',
      },
      fontFamily: {
        display: 'var(--font-display)',
        body: 'var(--font-body)',
        mono: 'var(--font-outlier)',
        wordmark: 'var(--font-wordmark)',
        poppins: 'var(--font-wordmark)',
      },
      fontSize: {
        xs: ['var(--text-xs)', '1.4'],
        sm: ['var(--text-sm)', '1.45'],
        md: ['var(--text-md)', '1.55'],
        lead: ['var(--text-lead)', '1.45'],
        title: ['var(--text-title)', '1.2'],
        section: ['var(--text-section)', '1.05'],
        'display-s': ['var(--text-display-s)', '1.05'],
        display: ['var(--text-display)', '1.02'],
      },
      spacing: {
        gutter: 'var(--gutter)',
        cols: 'var(--gap-columns)',
        'section-s': 'var(--section-gap-s)',
        section: 'var(--section-gap)',
        'section-l': 'var(--section-gap-l)',
        nav: 'var(--nav-h)',
      },
      maxWidth: { container: 'var(--container)' },
      borderRadius: {
        card: 'var(--radius-card)',
        control: 'var(--radius-control)',
      },
      zIndex: {
        nav: 'var(--z-sticky-nav)',
        dropdown: 'var(--z-dropdown)',
      },
    },
  },
}
