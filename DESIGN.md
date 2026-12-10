---
name: Luis Cañadilla — Swiss Clinical Grid
description: Exposed 1px architectural grid portfolio system built for an AI Adoption & Governance Specialist in European Pharma.
colors:
  chalk-white: "#FFFFFF"
  lab-mist: "#F5F6F7"
  carbon-ink: "#0E1113"
  slate-muted: "#424A50"
  slate-subtle: "#59626A"
  hairline-rule: "#D8DDE2"
  signal-vermilion: "#C83219"
  signal-vermilion-deep: "#A32612"
  signal-vermilion-tint: "#FCECE9"
  graphite-dark: "#0B0D0F"
  graphite-surface: "#121619"
  chalk-dark-ink: "#F2F4F6"
  vermilion-dark: "#F26349"
typography:
  display:
    fontFamily: "Bricolage Grotesque, -apple-system, BlinkMacSystemFont, sans-serif"
    fontSize: "clamp(2.35rem, 1.5rem + 2.6vw, 3.75rem)"
    fontWeight: 600
    lineHeight: 1.06
    letterSpacing: "-0.03em"
  headline:
    fontFamily: "Bricolage Grotesque, -apple-system, BlinkMacSystemFont, sans-serif"
    fontSize: "clamp(1.35rem, 1.15rem + 0.6vw, 1.7rem)"
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: "-0.02em"
  title:
    fontFamily: "Bricolage Grotesque, -apple-system, BlinkMacSystemFont, sans-serif"
    fontSize: "1.3rem"
    fontWeight: 600
    lineHeight: 1.24
    letterSpacing: "-0.02em"
  body:
    fontFamily: "DM Sans, -apple-system, BlinkMacSystemFont, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.62
    letterSpacing: "0em"
  body-sm:
    fontFamily: "DM Sans, -apple-system, BlinkMacSystemFont, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 500
    lineHeight: 1.5
    letterSpacing: "0em"
  caption:
    fontFamily: "DM Sans, -apple-system, BlinkMacSystemFont, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.45
    letterSpacing: "0em"
  label:
    fontFamily: "IBM Plex Mono, ui-monospace, monospace"
    fontSize: "0.75rem"
    fontWeight: 500
    lineHeight: 1.4
    letterSpacing: "0em"
rounded:
  none: "0px"
  xs: "2px"
spacing:
  xs: "0.5rem"
  sm: "1rem"
  md: "1.5rem"
  lg: "2.5rem"
  xl: "3.5rem"
components:
  button-primary:
    backgroundColor: "{colors.carbon-ink}"
    textColor: "{colors.chalk-white}"
    rounded: "{rounded.xs}"
    padding: "12px 22px"
  button-secondary:
    backgroundColor: "{colors.chalk-white}"
    textColor: "{colors.carbon-ink}"
    rounded: "{rounded.xs}"
    padding: "12px 20px"
---

# Design System: Luis Cañadilla — Swiss Clinical Grid

## Overview

**Creative North Star: "Swiss Clinical Grid"**

Inspired by Dieter Rams technical documentation and Swiss pharmaceutical monographs, the entire interface is organized inside an exposed `1px` architectural grid (`1120px` max-width). Adjacent sections—Hero copy, full-bleed portrait compartment, 4-column production metrics, and 2-column case studies—share razor-thin borders with zero shadows, zero floating cards, and zero highlighter decoration.

**Key Characteristics:**
- Exposed `1px` structural grid with sharp `2px` architectural corners and flat surfaces.
- Expressive modern grotesque display (`Bricolage Grotesque`) paired with crisp `DM Sans` body and `IBM Plex Mono` for clinical indices, dates, and code.
- Monochromatic chalk-and-carbon light monograph accented solely by **Signal Vermilion** (`#C83219`), meeting WCAG AA across every surface (no dark-mode toggle chrome).

## Colors

Stark white and deep carbon ink anchored by a single restrained Signal Vermilion accent used for active route markers, quantified indices, and hover highlights.

## Typography

**Display Font:** Bricolage Grotesque (500–700)
**Body Font:** DM Sans (400–700)
**Data/Code Font:** IBM Plex Mono (400–500)

## Layout

Single `1120px` framed column bounded by vertical `1px` hairlines (`sw-frame`). All compartments fuse along shared `1px` dividers so the structure reads as one engineered object rather than scattered cards.

## Elevation & Depth

Strictly flat (`box-shadow: none`). State and hierarchy are communicated through `1px` borders, subtle tonal fills (`#F5F6F7` / `#121619`), and Signal Vermilion directional shifts.

## Shapes

Sharp architectural geometry (`0px` on grid cells and images, `2px` on buttons).

## Do's and Don'ts

### Do:
- **Do** preserve shared `1px` grid boundaries and flat hover tonal shifts.
- **Do** keep copy concise and scannable across Home, Work, and About.

### Don't:
- **Don't** add drop shadows, floating pill navbars, highlighter `<mark>` blocks, or cartoon borders.
- **Don't** place uppercase eyebrow kickers above headings.
