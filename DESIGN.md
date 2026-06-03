# FocusFlow Design Specification

This document details the visual style, design tokens, and branding identity of the **FocusFlow / Task Deconstructor** project.

## Branding Concept
- **Identity**: Minimalist Professional
- **Philosophy**: Low cognitive load, breathability, and calm momentum.
- **Aesthetic**: Restrained contrast, generous whitespace, clear structural hierarchy, and soft tonal depth.

---

## 1. Color Palette

The FocusFlow palette is built to prevent visual fatigue and create a calm "deep-work" environment.

| Color Name | Hex Code | Tailwind Equivalent (Custom Mapping) | Purpose & Usage |
| :--- | :--- | :--- | :--- |
| **Primary (Focus Blue)** | `#326085` | `bg-primary`, `text-primary` | Main branding color, active focus states, primary action buttons, step indicators. |
| **Secondary (Sage Green)** | `#4a654e` | `bg-secondary`, `text-secondary` | Success metrics, completion checks, progress gauges, momentum badges. |
| **Background** | `#f8f9fd` | `bg-background` | Global workspace backdrop (very cool, low-saturation gray-blue). |
| **Surface Lowest** | `#ffffff` | `bg-surface-container-lowest` | Elevated interactive cards, text input containers, modal boxes. |
| **Surface Low** | `#f2f4f7` | `bg-surface-container-low` | Soft background panels, timeline tiles, visual anchors. |
| **Surface Container** | `#eceef1` | `bg-surface-container` | Interactive borders, profile backdrops, icon rings. |
| **On Surface** | `#191c1f` | `text-on-surface` | Primary typography, body text, header labels. |
| **On Surface Variant**| `#42474e` | `text-on-surface-variant` | Subtext, paragraph descriptions, disabled metadata. |
| **Outline / Borders** | `#72787f` | `border-outline` | Focus border outlines, distinct separating lines. |
| **Outline Variant** | `#c2c7cf` | `border-outline-variant` | Soft decorative lines, tree connectors. |

---

## 2. Typography Hierarchy

The typeface used throughout the application is **Inter**, selected for its high readability and structured modern look.

| Token | Size | Line Height | Weight | Usage |
| :--- | :--- | :--- | :--- | :--- |
| **display** | `48px` | `56px` | Bold (`700`) | Main desktop titles, hero big picture. |
| **headline-lg** | `32px` | `40px` | Semi-Bold (`600`) | Main section headers, active project titles. |
| **headline-md** | `24px` | `32px` | Semi-Bold (`600`) | Task category containers, sidebar titles, input labels. |
| **body-lg** | `18px` | `28px` | Regular (`400`) | Lead intro paragraphs, body introductions. |
| **body-md** | `16px` | `24px` | Regular (`400`) | Standard task names, sidebar metadata, description text. |
| **label-md** | `14px` | `20px` | Medium (`500`) | Button labels, chip values, category badges. |
| **label-sm** | `12px` | `16px` | Semi-Bold (`600`) | Stepper breadcrumbs, tag subtitles, utility hints. |

---

## 3. Shapes & Roundness

 approachable shapes that nested nicely together:
- **Default/Small (Radius `4px`)**: Checkboxes, subtask bullet indicators, inline micro-badges.
- **Medium / Card (Radius `8px` = `0.5rem`)**: Secondary control buttons, progress gauges.
- **Large / Interactive (Radius `12px` = `0.75rem`)**: Main control deck input, strategy cards, task list blocks, focus bento items.
- **Full / Pill (Radius `9999px`)**: Navigation chips, stepper circles, export and control buttons.

---

## 4. Spacing Scale

Based on a strict **8px base grid** system to maintain rhythm.

- **xs (`4px`)**: Minor padding gaps (chip icons, text-to-subtext spacing).
- **base (`8px`)**: Layout micro-padding (nested subtask indents).
- **sm (`12px`)**: Minor gaps (list item separators, sidebar buttons).
- **md (`24px`)**: General gutter margins, inner card paddings, list-to-list gaps.
- **lg (`40px`)**: Section margins, page header buffers.
- **xl (`64px`)**: Outer wrapper bounds, page margins (desktop).
