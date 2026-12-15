/** @type {import('tailwindcss').Config} */

// Site colors are CSS variables (see app/globals.css) so the whole site
// follows the visitor's light/dark setting. Each variable holds "R G B"
// channels, which keeps Tailwind opacity modifiers like bg-site-ink/10 working.
const v = (name) => `rgb(var(--c-${name}) / <alpha-value>)`;

module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-inter-tight)", "system-ui", "sans-serif"],
        display: ["var(--font-inter-tight)", "system-ui", "sans-serif"],
      },
      colors: {
        // FreshPrep case study palette (always dark, mirrors the app)
        brand: {
          bg:      '#1C1F28',
          surface: '#2A3240',
          raised:  '#1E3A68',
          accent:  '#3D6A9A',
          muted:   '#CFD9E6',
        },
        // MakePerfect case study palette (always dark, mirrors the app)
        skill: {
          bg:      '#0f0f0f',
          surface: '#1a1a1a',
          raised:  '#222222',
          border:  '#2a2a2a',
          text:    '#f0f0f0',
          muted:   '#aaaaaa',
          dim:     '#888888',
          brand:   '#4f9eff',
          green:   '#4caf50',
          amber:   '#ffb432',
          red:     '#e05555',
          orange:  '#F97316',
        },
        // Site palette: light by default, dark when the visitor prefers it
        site: {
          bg:        v('bg'),        // page base
          surface:   v('surface'),   // cards
          raised:    v('raised'),    // alternate bands
          slot:      v('slot'),      // image wells
          ink:       v('ink'),       // primary text
          lead:      v('lead'),      // intro paragraphs
          secondary: v('secondary'), // body copy
          muted:     v('muted'),     // captions, meta
          border:    v('border'),    // hairlines
          strong:    v('strong'),    // outlined buttons, chips
          accent:    v('accent'),    // links, labels, highlights
          action:    v('action'),    // filled buttons (white text)
          tint:      v('tint'),      // soft accent background
          tintink:   v('tintink'),   // text on tint
          onaction:  v('onaction'),  // text on action
          // Deep (drenched) sections
          deep:       v('deep'),
          ondeep:     v('ondeep'),
          deepsub:    v('deepsub'),
          deepaccent: v('deepaccent'),
          deepline:   v('deepline'),
          deepbtn:    v('deepbtn'),
          ondeepbtn:  v('ondeepbtn'),
          deepbtn2:   v('deepbtn2'),
          ondeepbtn2: v('ondeepbtn2'),
          // Older names, kept so existing pages keep working
          warm:      v('action'),
          emerald:   v('accent'),
          header:    v('bg'),
        },
        // Per-project accents for cards and snapshot pages
        fp: { DEFAULT: v('fp'), tint: v('fp-tint') },
        mp: { DEFAULT: v('mp'), tint: v('mp-tint') },
        bb: { DEFAULT: v('bb'), tint: v('bb-tint') },
      },
      keyframes: {
        "float-y": {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-8px)" },
        },
        "pulse-dot": {
          "0%": { boxShadow: "0 0 0 0 rgb(var(--c-accent) / 0.45)" },
          "70%": { boxShadow: "0 0 0 8px rgb(var(--c-accent) / 0)" },
          "100%": { boxShadow: "0 0 0 0 rgb(var(--c-accent) / 0)" },
        },
      },
      animation: {
        "float-y": "float-y 6s ease-in-out infinite",
        "pulse-dot": "pulse-dot 2.2s ease-out infinite",
      },
    },
  },
  plugins: [],
};
