---
name: Alder Landing United Church
description: A clean, traditional small-town church website with scripture throughout
colors:
  steeple-blue: "#173b66"
  evening-blue: "#0f2949"
  ink: "#1d2935"
  slate: "#4b5a69"
  morning-mist: "#eef3f8"
  pew-line: "#cfdae5"
  clapboard-white: "#ffffff"
typography:
  display:
    fontFamily: "Libre Caslon Display, Georgia, serif"
    fontSize: "clamp(42px, 5vw, 76px)"
    fontWeight: 400
    lineHeight: 1.1
  headline:
    fontFamily: "Libre Caslon Display, Georgia, serif"
    fontSize: "clamp(34px, 3.6vw, 54px)"
    fontWeight: 400
    lineHeight: 1.1
  scripture:
    fontFamily: "Libre Caslon Text, Georgia, serif"
    fontSize: "clamp(26px, 2.9vw, 44px)"
    fontWeight: 400
    lineHeight: 1.35
  body:
    fontFamily: "Source Sans 3, sans-serif"
    fontSize: "clamp(17px, 0.25vw + 16px, 20px)"
    fontWeight: 400
    lineHeight: 1.6
rounded:
  sm: "3px"
spacing:
  gutter: "clamp(20px, 6vw, 96px)"
  section: "clamp(64px, 8vw, 120px)"
components:
  button-primary:
    backgroundColor: "{colors.steeple-blue}"
    textColor: "{colors.clapboard-white}"
    rounded: "{rounded.sm}"
    padding: "12px 26px"
  button-primary-hover:
    backgroundColor: "{colors.evening-blue}"
---

# Design System: Alder Landing United Church

## Overview
**Creative North Star: "White clapboard, blue sky"**

A clean, traditional church site. White clapboard and clear blue sky set the palette, and scripture gets the largest quiet spaces on the page.

The page alternates white, pale blue and deep blue sections. Photos are plain rectangles. Nothing decorates the text.

**Key Characteristics:**
- White, pale blue and deep blue sections
- Caslon headings and scripture
- Thin rules between rows
- Verses with wide space around them

## Colors
Two deep blues and white, taken from the church photo.

### Primary
- **Steeple Blue** (#173b66): Headings, links, buttons and scripture sections.
- **Evening Blue** (#0f2949): Footer and button hover.

### Neutral
- **Ink** (#1d2935): Body text.
- **Slate** (#4b5a69): Verse references and event details.
- **Morning Mist** (#eef3f8): Alternate section ground.
- **Pew Line** (#cfdae5): Rules between rows.
- **Clapboard White** (#ffffff): Page ground, text on blue.

## Typography
**Display Font:** Libre Caslon Display. **Scripture Font:** Libre Caslon Text. **Body Font:** Source Sans 3.

### Hierarchy
- **Display** (400, clamp(42px, 5vw, 76px), 1.1): Libre Caslon Display.
- **Headline** (400, clamp(34px, 3.6vw, 54px), 1.1): Libre Caslon Display.
- **Scripture** (400, clamp(26px, 2.9vw, 44px), 1.35): Libre Caslon Text.
- **Body** (400, clamp(17px, 0.25vw + 16px, 20px), 1.6): Source Sans 3.
- **Label** (600, body size): Times, dates and buttons.

**The Scripture Rule.** Every verse is quoted exactly from the King James Version and shows its reference below it.

## Layout
Full-width sections with the gutter and section spacing tokens. Two equal columns for text beside a photo or a verse. Everything stacks at 860px.

## Elevation & Depth
No shadows. Section colour and thin rules separate content.

## Shapes
Plain rectangles. Buttons have 3px corners. The only mark is a plain cross beside the church name.

## Components
### Buttons
Filled blue, outlined blue, or white on blue. At least 50px tall. Focus shows a 3px outline. Disabled is 40% opacity.
### Navigation
Church name on the left, three links on the right. The current page has a 2px underline.
### Proverb for today
One proverb for each day of the month, from the chapter with the same number, with previous and next controls.
### Event rows
Date, event and a calendar link, separated by thin rules.

## Do's and Don'ts
### Do:
- **Do** give each main verse its own section.
- **Do** keep one filled button per section.

### Don't:
- **Don't** add bright accent colours or patterns.
- **Don't** place a verse on top of a photo.
