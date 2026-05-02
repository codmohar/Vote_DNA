/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      "colors": {
              "secondary-fixed-dim": "#4cd7f6",
              "on-surface": "#0b1c30",
              "tertiary-container": "#2a1700",
              "on-tertiary-fixed": "#2a1700",
              "surface-variant": "#d3e4fe",
              "on-secondary": "#ffffff",
              "error-container": "#ffdad6",
              "secondary": "#00687a",
              "primary": "#000000",
              "on-tertiary-container": "#b87500",
              "inverse-primary": "#bec6e0",
              "on-primary-fixed": "#131b2e",
              "on-primary": "#ffffff",
              "inverse-on-surface": "#eaf1ff",
              "secondary-container": "#57dffe",
              "on-primary-container": "#7c839b",
              "on-secondary-fixed-variant": "#004e5c",
              "on-secondary-fixed": "#001f26",
              "on-background": "#0b1c30",
              "outline": "#76777d",
              "on-tertiary-fixed-variant": "#653e00",
              "surface-container-lowest": "#ffffff",
              "on-secondary-container": "#006172",
              "tertiary-fixed-dim": "#ffb95f",
              "primary-container": "#131b2e",
              "on-error-container": "#93000a",
              "surface-container-highest": "#d3e4fe",
              "on-primary-fixed-variant": "#3f465c",
              "error": "#ba1a1a",
              "primary-fixed": "#dae2fd",
              "on-tertiary": "#ffffff",
              "inverse-surface": "#213145",
              "tertiary": "#000000",
              "secondary-fixed": "#acedff",
              "on-error": "#ffffff",
              "background": "#f8f9ff",
              "surface-dim": "#cbdbf5",
              "surface-tint": "#565e74",
              "outline-variant": "#c6c6cd",
              "surface-bright": "#f8f9ff",
              "on-surface-variant": "#45464d",
              "surface": "#f8f9ff",
              "surface-container": "#e5eeff",
              "surface-container-low": "#eff4ff",
              "tertiary-fixed": "#ffddb8",
              "surface-container-high": "#dce9ff",
              "primary-fixed-dim": "#bec6e0"
      },
      "borderRadius": {
              "DEFAULT": "0.25rem",
              "lg": "0.5rem",
              "xl": "0.75rem",
              "full": "9999px"
      },
      "spacing": {
              "lg": "40px",
              "margin": "32px",
              "xl": "64px",
              "xs": "8px",
              "md": "24px",
              "gutter": "24px",
              "base": "4px",
              "sm": "16px"
      },
      "fontFamily": {
              "data-mono": ["Space Grotesk"],
              "h1": ["Inter"],
              "h3": ["Inter"],
              "label-caps": ["Space Grotesk"],
              "h2": ["Inter"],
              "body-lg": ["Public Sans"],
              "body-md": ["Public Sans"]
      },
      "fontSize": {
              "data-mono": ["14px", {"lineHeight": "1.4", "fontWeight": "500"}],
              "h1": ["40px", {"lineHeight": "1.2", "letterSpacing": "-0.02em", "fontWeight": "700"}],
              "h3": ["24px", {"lineHeight": "1.3", "fontWeight": "600"}],
              "label-caps": ["12px", {"lineHeight": "1.0", "letterSpacing": "0.1em", "fontWeight": "600"}],
              "h2": ["32px", {"lineHeight": "1.2", "fontWeight": "600"}],
              "body-lg": ["18px", {"lineHeight": "1.6", "fontWeight": "400"}],
              "body-md": ["16px", {"lineHeight": "1.6", "fontWeight": "400"}]
      }
    },
  },
  plugins: [
    require('@tailwindcss/forms'),
    require('@tailwindcss/container-queries')
  ],
}
