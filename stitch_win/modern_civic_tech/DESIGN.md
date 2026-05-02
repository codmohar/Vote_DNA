---
name: Modern Civic Tech
colors:
  surface: '#f8f9ff'
  surface-dim: '#cbdbf5'
  surface-bright: '#f8f9ff'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#eff4ff'
  surface-container: '#e5eeff'
  surface-container-high: '#dce9ff'
  surface-container-highest: '#d3e4fe'
  on-surface: '#0b1c30'
  on-surface-variant: '#45464d'
  inverse-surface: '#213145'
  inverse-on-surface: '#eaf1ff'
  outline: '#76777d'
  outline-variant: '#c6c6cd'
  surface-tint: '#565e74'
  primary: '#000000'
  on-primary: '#ffffff'
  primary-container: '#131b2e'
  on-primary-container: '#7c839b'
  inverse-primary: '#bec6e0'
  secondary: '#00687a'
  on-secondary: '#ffffff'
  secondary-container: '#57dffe'
  on-secondary-container: '#006172'
  tertiary: '#000000'
  on-tertiary: '#ffffff'
  tertiary-container: '#2a1700'
  on-tertiary-container: '#b87500'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#dae2fd'
  primary-fixed-dim: '#bec6e0'
  on-primary-fixed: '#131b2e'
  on-primary-fixed-variant: '#3f465c'
  secondary-fixed: '#acedff'
  secondary-fixed-dim: '#4cd7f6'
  on-secondary-fixed: '#001f26'
  on-secondary-fixed-variant: '#004e5c'
  tertiary-fixed: '#ffddb8'
  tertiary-fixed-dim: '#ffb95f'
  on-tertiary-fixed: '#2a1700'
  on-tertiary-fixed-variant: '#653e00'
  background: '#f8f9ff'
  on-background: '#0b1c30'
  surface-variant: '#d3e4fe'
typography:
  h1:
    fontFamily: Inter
    fontSize: 40px
    fontWeight: '700'
    lineHeight: '1.2'
    letterSpacing: -0.02em
  h2:
    fontFamily: Inter
    fontSize: 32px
    fontWeight: '600'
    lineHeight: '1.2'
  h3:
    fontFamily: Inter
    fontSize: 24px
    fontWeight: '600'
    lineHeight: '1.3'
  body-lg:
    fontFamily: Public Sans
    fontSize: 18px
    fontWeight: '400'
    lineHeight: '1.6'
  body-md:
    fontFamily: Public Sans
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.6'
  label-caps:
    fontFamily: Space Grotesk
    fontSize: 12px
    fontWeight: '600'
    lineHeight: '1.0'
    letterSpacing: 0.1em
  data-mono:
    fontFamily: Space Grotesk
    fontSize: 14px
    fontWeight: '500'
    lineHeight: '1.4'
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  base: 4px
  xs: 8px
  sm: 16px
  md: 24px
  lg: 40px
  xl: 64px
  gutter: 24px
  margin: 32px
---

## Brand & Style

This design system establishes a visual language of "Institutional Innovation." It balances the sobriety of democratic processes with the high-tech precision of genetic sequencing and AI simulations. The brand personality is authoritative, transparent, and intellectually stimulating, designed to make complex civic data feel accessible and interactive.

The aesthetic direction is **Corporate / Modern** at its core to ensure trust, layered with **Glassmorphism** to represent the "digital simulation" and AI-driven aspects of the platform. This combination signals that the platform is both a reliable source of truth and a cutting-edge laboratory for political exploration.

## Colors

The palette is anchored by **Deep Navy**, providing a foundation of stability and institutional weight. The primary interactive energy comes from **Civic Teal**, used for DNA visualizations and primary "action" states, symbolizing the flow of data and technology.

**Warning Amber** and **Critical Red** are reserved strictly for simulation alerts, "fake news" identification, and high-stakes decision points to ensure immediate user recognition of risk. While the primary interface uses a clean, light-gray "Data View" background to maximize legibility, simulation-specific modules switch to a "Simulation Dark" mode to create an immersive, focused environment.

## Typography

The typographic system uses a tiered approach to distinguish between narrative content and technical data. **Inter** is used for headlines to convey modern authority and clarity. **Public Sans** is the primary body face, chosen for its institutional heritage and exceptional legibility in dense dashboards.

For AI-generated insights, simulation metrics, and DNA sequencing data, **Space Grotesk** is introduced as a label and data font. Its technical, geometric construction provides the "futuristic" contrast needed to distinguish simulated data from educational text.

## Layout & Spacing

The design system utilizes a **12-column fluid grid** for dashboard views, allowing content to scale across devices while maintaining a rigid structure that reflects the "order" of civic systems. A strict 8pt spatial rhythm (based on a 4px unit) ensures vertical alignment and visual harmony.

For information-dense simulation screens, a "Compressed Grid" may be used, reducing gutters to 16px to allow more data visualization to sit above the fold. Large margins (32px+) are maintained around the primary viewport to prevent the UI from feeling claustrophobic, preserving the "clean" aesthetic.

## Elevation & Depth

This design system uses **Tonal Layers** combined with **Glassmorphism** to indicate hierarchy. In light mode, surfaces are distinguished by subtle shifts in gray value rather than heavy shadows. In dark mode (Simulation Mode), depth is conveyed through translucent, frosted-glass panels with a 20px backdrop blur.

Interactive elements use a "Deep Glow" instead of standard shadows—a soft, colored drop shadow that matches the accent color of the element (e.g., a teal glow for DNA sequence buttons). This creates a sense that the interface is back-lit, reinforcing the futuristic, AI-powered theme.

## Shapes

The shape language is **Rounded**, utilizing a 0.5rem (8px) base radius for standard components like input fields and small cards. Larger containers, such as simulation dashboards or educational modules, utilize "Large" (16px) or "Extra Large" (24px) corners to feel approachable and modern.

DNA-related icons and interactive "nodes" utilize perfect circles (pill-shaped) to represent biological and technical atoms. Any "Warning" or "Fake News" components should use sharper, more aggressive geometry—such as clipped corners or lower radii—to create a subtle psychological sense of friction or danger.

## Components

### Buttons
Primary actions use a solid **Civic Teal** fill with white text. Secondary actions use the **Deep Navy** ghost style (border only). Simulation-critical buttons utilize a subtle linear gradient (Civic Teal to Electric Blue) to signify their high-impact nature.

### Cards & Modules
Educational cards use a clean white background with a 1px "Neutral" border. Simulation modules utilize the glassmorphism effect: a semi-transparent dark background with a 1px inner border to simulate a digital screen or "HUD."

### Input Fields
Inputs are minimalist, using a subtle bottom-border-only approach or a very light gray fill. When active, the border glows with the primary Teal color, signaling the "active simulation" state.

### DNA & Progress Visuals
Progress bars and DNA strands are rendered with high-contrast gradients. Use segmented lines rather than solid blocks to represent the "genetic" data of an election.

### Iconography
Icons must be "duotone" or "line-art." Use thin, consistent stroke weights. Specific custom icons are required for:
- **DNA Helix:** For candidate profiles and voter segments.
- **Vote/Ballot:** For simulation participation.
- **Alert Triangle:** For fake news and high-stakes simulation events.
- **ID Badge:** For role identification within the civic simulator.