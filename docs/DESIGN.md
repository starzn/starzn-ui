---
name: Starzn UI
description: Neutral, familiar React controls with app-level light, dark, and brand themes.
colors:
  surface: "#ffffff"
  foreground: "#20242a"
  muted: "#f0f2f4"
  muted-foreground: "#616975"
  hover: "#e5e8ec"
  border: "#cdd2d9"
  primary: "#265bc7"
  primary-hover: "#194aa9"
  primary-foreground: "#ffffff"
  danger: "#bb3247"
  danger-hover: "#9c2538"
  danger-foreground: "#ffffff"
  ring: "#4779da"
  dark-surface: "#1c2027"
  dark-foreground: "#edf0f5"
  dark-muted: "#292e37"
  dark-muted-foreground: "#adb5c2"
  dark-hover: "#353c47"
  dark-border: "#4a5260"
  dark-primary: "#9abbff"
  dark-primary-hover: "#b6cdff"
  dark-primary-foreground: "#142346"
  dark-danger: "#fa8997"
  dark-danger-hover: "#ffadb7"
  dark-danger-foreground: "#3a1019"
  dark-ring: "#9abbff"
typography:
  control:
    fontFamily: "inherit"
    fontSize: "0.875rem"
    fontWeight: 500
    lineHeight: "1.25rem"
  input:
    fontFamily: "inherit"
    fontSize: "0.875rem"
    lineHeight: "1.25rem"
  dialog-title:
    fontSize: "1.125rem"
    fontWeight: 600
    lineHeight: "1.75rem"
    letterSpacing: "-0.025em"
  dialog-description:
    fontSize: "0.875rem"
    lineHeight: "1.5rem"
rounded:
  control: "0.375rem"
  dialog: "0.75rem"
spacing:
  gap: "0.5rem"
  field-inline: "0.75rem"
  control-inline: "1rem"
  dialog: "1.5rem"
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.primary-foreground}"
    typography: "{typography.control}"
    rounded: "{rounded.control}"
    padding: "0 1rem"
    height: "2.5rem"
  button-secondary:
    backgroundColor: "{colors.muted}"
    textColor: "{colors.foreground}"
    typography: "{typography.control}"
    rounded: "{rounded.control}"
    padding: "0 1rem"
    height: "2.5rem"
  button-outline:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.foreground}"
    typography: "{typography.control}"
    rounded: "{rounded.control}"
    padding: "0 1rem"
    height: "2.5rem"
  button-ghost:
    backgroundColor: "transparent"
    textColor: "{colors.foreground}"
    typography: "{typography.control}"
    rounded: "{rounded.control}"
    padding: "0 1rem"
    height: "2.5rem"
  button-destructive:
    backgroundColor: "{colors.danger}"
    textColor: "{colors.danger-foreground}"
    typography: "{typography.control}"
    rounded: "{rounded.control}"
    padding: "0 1rem"
    height: "2.5rem"
  button-link:
    backgroundColor: "transparent"
    textColor: "{colors.primary}"
    typography: "{typography.control}"
    rounded: "{rounded.control}"
    padding: "0 1rem"
    height: "2.5rem"
  input:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.foreground}"
    typography: "{typography.input}"
    rounded: "{rounded.control}"
    padding: "0.5rem 0.75rem"
    height: "2.5rem"
  label:
    textColor: "{colors.foreground}"
    typography: "{typography.control}"
  dialog:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.foreground}"
    rounded: "{rounded.dialog}"
    padding: "1.5rem"
---

# Design System: Starzn UI

## Overview

**Creative North Star: "Familiar foundations"**

Starzn UI uses a neutral, simple default appearance for reusable React controls. Cool surfaces, restrained blue actions, and consistent control geometry make states easy to recognize. The personality is practical and familiar, matching the confirmed brand commitment in docs/PRODUCT.md.

The library inherits its consumer’s font family and provides explicit component sizes, weights, colors, and interaction states. Its documentation showcase supplies its own system typography and reading layout; those page choices do not constrain consuming applications.

**Key Characteristics:**

- Cool neutral surfaces with one configurable action accent.
- Compact controls with visible keyboard focus and semantic states.
- Light and dark palettes governed at the application root.
- Consumer-safe styling; documentation layout stays local to the showcase.

## Colors

The default palette pairs cool neutral surfaces with a restrained blue action color and a separate rose-red danger role. Frontmatter colors record the canonical light values and their `dark-` counterparts from `src/styles/index.css`; these are theme alternatives, not simultaneous accents.

### Primary

- **Action Blue:** `primary` fills the default button and colors link buttons; `primary-hover` marks hover and `primary-foreground` maintains readable text.
- **Focus Blue:** `ring` supplies the keyboard-focus outline independently of the action fill.
- **Danger Rose:** `danger`, `danger-hover`, and `danger-foreground` identify destructive actions; the danger role also marks invalid field borders. This is a semantic status color, not a second brand accent.

### Neutral

- **Surface:** fields, outlined buttons, and modal content.
- **Foreground:** primary text and ordinary controls.
- **Muted / Muted Foreground:** secondary fills, disabled fields, placeholders, descriptions, and quieter copy.
- **Hover / Border:** secondary-button hover and visible control boundaries.

The CSS names mirror frontmatter keys with the `--starzn-` prefix. Dark mode replaces those same variables through `:root[data-theme="dark"]` or `:root.dark`; `dark-` is a documentation key prefix, not a CSS variable prefix. Sidecar tonal ramps are synthesized visualization aids, not additional shipped color tokens. The showcase demonstrates blue, teal, and plum root overrides; teal and plum are examples of customization, not additional required library palettes.

**The Semantic Theme Rule.** Use the shared surface, foreground, border, primary, danger, and ring roles rather than hardcoding colors inside components. Set application themes at the root so portal content shares them.

## Typography

**Library font:** inherited from the consuming application. Buttons and labels use the control role; inputs use the input role. Dialog title and description roles establish a modest hierarchy without adding a display face. These rem-based values follow the consumer’s root font size.

**Showcase font:** `-apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Microsoft YaHei", sans-serif`. Documentation titles are (36px, weight 650, line-height 1.3), section headings (22px, weight 620, line-height 1.4), and introduction copy (15px, line-height 1.85). At the showcase mobile breakpoint these become (30px), (21px), and (13px). Supporting copy generally spans (11–14px); code uses `ui-monospace, SFMono-Regular, Menlo, Consolas, monospace` at (12px, line-height 1.9). This is a compact role hierarchy, not a universal modular type scale.

**The Inherited Type Rule.** Let components inherit the consumer’s font family. Keep showcase heading and reset rules scoped or in the base layer so they do not mask component typography or link colors.

## Layout

The library imposes no page grid or reading-column width. Buttons use an inline layout with the shared gap; inputs fill their available width. Dialog content centers within the viewport, stays within `calc(100% - 2rem)` and a maximum width of (28rem), and scrolls within `calc(100dvh - 3rem)`. Content padding and section gaps share the dialog spacing token. The footer wraps and aligns actions to the end; its gap and the header gap use the smaller shared spacing token.

The documentation showcase uses a narrow navigation column beside one reading area. Its shell is capped at (1536px), with a (228px) sidebar and a main region capped at (1160px); the sidebar reduces to (196px) at (1100px). At (760px), navigation moves above the document and field examples stack. These are surface-specific facts; the complete composition belongs to `.impeccable/surfaces/playground-src-app-tsx.md`.

## Elevation & Depth

Ordinary controls remain flat. Surface fills and borders carry most separation. Dialog content alone uses `--starzn-dialog-shadow`, with a broad light-theme shadow (`0 20px 65px -15px rgb(16 24 40 / 30%)`) and a darker black shadow in dark mode (`0 20px 65px -15px rgb(0 0 0 / 65%)`). A fixed black overlay at (45% opacity) separates the modal from the page; content and overlay share stacking level (50).

**The Modal Depth Rule.** Reserve the library’s shadow treatment for Dialog content; ordinary buttons and fields rely on fills, borders, and focus outlines.

## Shapes

Controls use gently rounded corners through the control radius token. Dialog content uses the larger dialog radius. Buttons and inputs use (1px) borders; transparent button borders preserve consistent geometry across variants. The dialog close control is a compact (2rem) square with control-radius corners. Circular demo avatars and brand swatches belong to the showcase, not to exported components.

## Components

### Buttons

Familiar, compact actions with six explicit visual variants. Primary and destructive buttons use their semantic fills; secondary uses muted fill; outline uses surface plus border; ghost is transparent until hover; link uses the primary text color and underlines on hover with a (4px) underline offset.

Medium buttons use the frontmatter defaults. Small buttons are (2rem) high with (0.75rem) horizontal padding, large buttons (2.75rem) high with (1.25rem) padding, and icon buttons (2.5rem) square with no padding. Text and icons share a (0.5rem) gap. Disabled buttons use (50%) opacity and a not-allowed cursor. Loading adds a (16px) spinner, preserves the label, marks the button busy, and disables repeated actions. Icon-only actions need accessible names.

### Inputs and Labels

Inputs are surface-filled, full-width controls with the shared border and radius. Placeholders use muted foreground. Invalid state changes the border to danger; the consumer supplies validation and descriptive error text. Disabled inputs use muted fill, (60%) opacity, and a not-allowed cursor. Labels are block-level, medium-weight control text and must remain associated with their fields.

### Dialog

A plain elevated surface with a title, muted description, content, and wrapping end-aligned actions. The header leaves room for the top-right close control. Radix provides modal focus containment, dismissal, and focus restoration; compose the accessible title and description with the exported primitives. The profile editor is a demonstration composition, not a separate library component.

### Shared Focus and Motion

Keyboard focus uses a solid ring (2px) with an outward offset (3px). Button and input color transitions run for (150ms). Dialog opening uses a fade and scale from (0.97) over (160ms, ease-out); closing reverses over (120ms, ease-in). The overlay fades on the same timing. Loading uses the shared `LoaderIcon` and spins over (900ms, linear). Reduced motion disables library animations and transitions.

### Animated Icons

The `starzn-ui/icons` entry provides twelve 24 × 24 outline icons with inherited color, round caps/joins, and a default stroke width of 1.75. Each owns a small, semantic interaction: the copy sheet separates, the download arrow descends, and the check draws itself. One-shot feedback lasts 480ms; continuous rotation belongs only to explicit loading state. Parent button hover and keyboard focus can trigger the icons, with an explicit boolean override for business state. Reduced motion leaves the full static geometry visible. Shared Button loading and Dialog close controls use this family.

### Showcase Navigation and Specimens

Navigation highlights the current section with surface fill, primary text, and medium-heavy weight; hover uses muted fill. Preview/code/API tabs use an underline for selection. All multiline code samples share a React code syntax renderer with theme-specific colors for keywords, strings, tags, attributes, functions, and comments; these documentation colors stay independent of the brand palette. Bordered specimen stages display real exported controls; API tables document properties, types, defaults, and constraints, with horizontal scrolling on narrow screens. These supporting patterns belong to the documentation surface and are not exported library APIs.

## Do's and Don'ts

### Do:

- **Do** use the semantic CSS variables for both light and dark themes.
- **Do** change primary, primary-hover, primary-foreground, and ring together when applying a brand theme.
- **Do** retain visible keyboard focus, accessible labels, and reduced-motion behavior.
- **Do** scope showcase styles so the examples reveal the package’s actual appearance.

### Don't:

- **Don't** introduce global resets through the component package.
- **Don't** treat showcase navigation widths, content spacing, or demo data as constraints on consumer applications.
- **Don't** communicate invalid fields only through color; pair aria-invalid with an associated explanation.
- **Don't** assume a consumer has Tailwind utilities or the showcase font loaded.
