---
name: Industrial Integrity System
colors:
  surface: '#f9f9ff'
  surface-dim: '#d0daf0'
  surface-bright: '#f9f9ff'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f0f3ff'
  surface-container: '#e7eeff'
  surface-container-high: '#dee8fe'
  surface-container-highest: '#d9e3f9'
  on-surface: '#121c2b'
  on-surface-variant: '#43474d'
  inverse-surface: '#273141'
  inverse-on-surface: '#ebf1ff'
  outline: '#74777e'
  outline-variant: '#c4c6ce'
  surface-tint: '#49607e'
  primary: '#000f22'
  on-primary: '#ffffff'
  primary-container: '#0a2540'
  on-primary-container: '#768dad'
  inverse-primary: '#b0c8eb'
  secondary: '#004ccc'
  on-secondary: '#ffffff'
  secondary-container: '#0762ff'
  on-secondary-container: '#f3f3ff'
  tertiary: '#735c00'
  on-tertiary: '#ffffff'
  tertiary-container: '#cfa700'
  on-tertiary-container: '#4e3e00'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#d2e4ff'
  primary-fixed-dim: '#b0c8eb'
  on-primary-fixed: '#001c37'
  on-primary-fixed-variant: '#314865'
  secondary-fixed: '#dbe1ff'
  secondary-fixed-dim: '#b4c5ff'
  on-secondary-fixed: '#00174b'
  on-secondary-fixed-variant: '#003ea8'
  tertiary-fixed: '#ffe086'
  tertiary-fixed-dim: '#efc100'
  on-tertiary-fixed: '#231a00'
  on-tertiary-fixed-variant: '#574500'
  background: '#f9f9ff'
  on-background: '#121c2b'
  surface-variant: '#d9e3f9'
  surface-subtle: '#F6F9FC'
  industrial-dark: '#2E343E'
  status-success: '#059669'
  status-warning: '#D97706'
typography:
  display-lg:
    fontFamily: Inter
    fontSize: 48px
    fontWeight: '700'
    lineHeight: 56px
    letterSpacing: -0.02em
  display-lg-mobile:
    fontFamily: Inter
    fontSize: 36px
    fontWeight: '700'
    lineHeight: 44px
    letterSpacing: -0.02em
  headline-md:
    fontFamily: Inter
    fontSize: 30px
    fontWeight: '600'
    lineHeight: 38px
    letterSpacing: -0.01em
  headline-sm:
    fontFamily: Inter
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
  body-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  label-md:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '600'
    lineHeight: 20px
  caption:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '500'
    lineHeight: 16px
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  base: 8px
  container-max: 1280px
  gutter: 24px
  margin-mobile: 16px
  stack-sm: 4px
  stack-md: 12px
  stack-lg: 24px
---

## Brand & Style

The design system is engineered for the high-stakes B2B infrastructure sector, specifically targeting the data center and power supply market in Vietnam. The brand personality is **Professional, Reliable, and Technical**, bridging the gap between heavy industrial hardware and sophisticated digital management.

The aesthetic follows a **Corporate / Modern** direction with a focus on "Precision Engineering." It utilizes high-density information layouts, structural clarity, and a modular architecture to evoke a sense of international standards and operational stability. The UI avoids decorative flourishes in favor of a "form follows function" philosophy, ensuring that technical specifications and reliability metrics remain the primary focus for engineers and procurement officers.

## Colors

The color strategy is anchored in "Deep Tech Blue," a color that signals authority and corporate longevity. This is contrasted against "Clean Industrial White" to create a high-performance workspace feel.

- **Primary (#0A2540):** Used for navigation, headers, and primary branding to establish a solid foundation.
- **Secondary (#0061FF):** Reserved for interactive elements and highlights to signal modern technology.
- **Tertiary (#FFCE01):** Derived from the industrial landscape (warning signs/high visibility); used sparingly for critical alerts or specific feature highlights.
- **Neutral Palette:** Uses a range of cool grays. `#F6F9FC` is the primary background to keep the interface light and legible, while `#697386` handles secondary text and UI borders.

## Typography

This design system uses **Inter** exclusively to ensure maximum legibility and a clean, international aesthetic. Inter’s tall x-height makes it exceptionally readable for dense technical specifications and multi-language support (English and Vietnamese).

- **Headings:** Bold weights (600-700) are used to convey authority. Tight letter-spacing on larger displays provides a more "engineered" and compact feel.
- **Body Text:** Standardized on 16px for optimal readability across technical whitepapers and product descriptions.
- **Labels:** Uppercase styling is used for technical metadata (e.g., "VOLTAGE," "CAPACITY") to differentiate data points from prose.

## Layout & Spacing

The layout utilizes a **12-column fixed grid** for desktop to maintain control over industrial imagery and technical tables. On mobile devices, the system collapses to a single-column fluid layout with 16px margins.

The spacing rhythm is based on an **8px linear scale**, ensuring consistent alignment of hardware components and digital cards. Grouping of technical specifications should use the `stack-sm` (4px) unit, while distinct product sections should use `stack-lg` (24px) to provide sufficient visual breathing room.

## Elevation & Depth

To maintain a professional B2B tone, the system uses **Tonal Layers** and **Low-Contrast Outlines** rather than heavy shadows.

- **Surface Levels:** The primary background is `#F6F9FC`. Interactive cards use a white background with a 1px border (`#E6E9EF`).
- **Interaction Depth:** On hover, cards transition to a very soft, ambient shadow (0px 4px 12px rgba(10, 37, 64, 0.05)) to suggest interactivity without breaking the flat, industrial aesthetic.
- **Modals:** Use a semi-transparent backdrop blur (12px) to focus the user’s attention on quote requests and configuration forms.

## Shapes

The design system employs **Soft (4px)** roundedness. This minimal radius maintains the structural, "hard-ware" feel of the brand while softening the digital experience just enough to feel modern and accessible. 

Buttons, input fields, and product cards all share this 4px radius. "Pill" shapes are strictly reserved for status indicators (e.g., "In Stock," "Active") to distinguish them from functional UI components.

## Components

### Buttons
- **Primary:** Deep Tech Blue (#0A2540) background with white text. Used for "Yêu cầu báo giá" (Get a Quote).
- **Secondary:** Transparent background with 1px Technology Blue (#0061FF) border and text. Used for technical downloads and specs.
- **Sizing:** Large padding (12px 24px) to ensure ease of use on tablets in industrial environments.

### Product Cards
- Cards must feature a high-resolution industrial image at the top.
- The content area uses a white background with a clear hierarchy: Label (Category), Headline (Model Name), and a bulleted list of 3-4 key technical specs.

### Input Fields
- Structured with clear, bold labels.
- Focus state uses a 2px Technology Blue (#0061FF) outer glow.
- Default state uses a subtle Gray border (#D8E2EF).

### Data Tables
- Essential for comparing UPS models. Use a clean, header-driven design with alternating row colors (Zebra striping) in `#F6F9FC` for readability of complex technical data.

### Status Chips
- Used for inventory and equipment status. Small, bold text within high-contrast, low-saturation backgrounds (e.g., Light Green for "Online").