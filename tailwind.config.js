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
        // The Brobot app's fonts, loaded by its demos (components/demos/brobotKit.tsx)
        bro: ["var(--font-bro)", "system-ui", "sans-serif"],
        "bro-display": ["var(--font-bro-display)", "var(--font-bro)", "sans-serif"],
      },
      colors: {
        // FreshPrep app palette for the case study demos: the app's own colors, light and dark
        // (values in app/globals.css, copied from the FreshPrep app's src/index.css)
        brand: {
          bg:      v('fpa-bg'),
          surface: v('fpa-surface'),
          raised:  v('fpa-raised'),
          accent:  v('fpa-accent'),
          muted:   v('fpa-muted'),
        },
        // Brobot app palette for the case study demos (brobot: tailwind.config.js and src/index.css, violet). The app is dark-only.
        bro: {
          ink: "#100F16", bar: "#16151D", line: "#25232F", bubble: "#25232F", chip: "#1B1A23", "chip-line": "#3A3747", field: "#2E2C3A",
          muted: "#918DA0", soft: "#A19DB0", text: "#F2F4F5", "on-accent": "#10120E", danger: "#F87171", secondary: "#B5B2BC",
          accent: "#BAA7FF", "accent-tint": "#1B1525", "accent-border": "#3C2E69", "accent-container": "#33255B", "on-accent-container": "#E2DDFE",
          tertiary: "#E2DDFE", "tertiary-tint": "#291F43", "tertiary-border": "#473876",
          flame: "#FFB020", "flame-core": "#FFE08A", "flame-text": "#FFCB66", "flame-bg": "#2A2110", "flame-border": "#5A4214",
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
          // Older names, kept so existing pages keep working
          warm:      v('action'),
          emerald:   v('accent'),
          header:    v('bg'),
        },
        // Per-project accents for cards and snapshot pages
        fp: { DEFAULT: v('fp'), tint: v('fp-tint') },
        mp: { DEFAULT: v('mp'), tint: v('mp-tint') },
        bb: { DEFAULT: v('bb'), tint: v('bb-tint') },
        hb: { DEFAULT: v('hb'), tint: v('hb-tint') },
        nt: { DEFAULT: v('nt'), tint: v('nt-tint') },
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
