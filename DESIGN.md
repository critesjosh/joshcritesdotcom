---
name: Josh Crites
description: A field notebook of work, questions, books, and experiments.
colors:
  rust: "#a44e22"
  rust-wash: "#f0e6d4"
  rust-edge: "#d8b68e"
  ink: "#292a22"
  ink-soft: "#4e5045"
  muted: "#6c6b5c"
  paper: "#f4f0e5"
  paper-shade: "#eee9dc"
  line: "#d8cfb8"
  forest-night: "#182015"
  field-cream: "#fff2d2"
  field-amber: "#ffc267"
  moss: "#b8c28b"
typography:
  display:
    fontFamily: "Georgia, \"Times New Roman\", serif"
    fontSize: "clamp(4rem, 8.5vw, 8rem)"
    fontWeight: 400
    lineHeight: 0.88
    letterSpacing: "-0.05em"
  headline:
    fontFamily: "Georgia, \"Times New Roman\", serif"
    fontSize: "clamp(1.8rem, 4vw, 2.7rem)"
    fontWeight: 500
    lineHeight: 1.1
    letterSpacing: "0em"
  title:
    fontFamily: "Georgia, \"Times New Roman\", serif"
    fontSize: "1.3rem"
    fontWeight: 600
    lineHeight: 1.2
  tagline:
    fontFamily: "Georgia, \"Times New Roman\", serif"
    fontSize: "clamp(1.35rem, 2.6vw, 2.2rem)"
    fontWeight: 400
    lineHeight: 1.1
  body:
    fontFamily: "Georgia, \"Times New Roman\", serif"
    fontSize: "18px"
    fontWeight: 400
    lineHeight: 1.65
  label:
    fontFamily: "ui-monospace, SFMono-Regular, Menlo, Consolas, monospace"
    fontSize: "0.73rem"
    fontWeight: 400
    lineHeight: 1.65
    letterSpacing: "0.05em"
rounded:
  none: "0"
spacing:
  entry: "1.4rem"
  gutter: "2.5rem"
  group: "2.75rem"
  section: "4.5rem"
  margin-column: "180px"
components:
  link:
    textColor: "{colors.rust}"
  status-tag:
    backgroundColor: "{colors.rust-wash}"
    textColor: "{colors.rust}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "0.12rem 0.38rem"
  disclosure-panel:
    backgroundColor: "{colors.paper-shade}"
    rounded: "{rounded.none}"
    padding: "0.8rem 1rem"
  skip-link:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    padding: "0.4rem 0.65rem"
  field-navigation:
    backgroundColor: "{colors.forest-night}"
    textColor: "{colors.field-cream}"
    rounded: "{rounded.none}"
    padding: "1.15rem 1.25rem"
---

# Design System: Josh Crites

## Overview

**Creative North Star: "The Field Notebook"**

The site reads like a naturalist's notebook kept by an engineer: warm paper, a serif hand for the thinking, small monospace labels for the bookkeeping, and section numbers in the left margin. The outdoor world shows up at the edges, as a landscape at the top of the homepage and a sunset behind the footer, while the pages in between stay quiet and text-led.

Density is low and the reading column is narrow (720px of content beside a 180px margin). Hierarchy comes from type size, the serif/mono contrast, and hairline rules, not from boxes, cards, or color fields. A single rust accent carries every link, number, and marker. The world is flat: no shadows, no rounded corners, no surfaces lifted off the page.

The opening landscape scene (one sunset photograph, a still concept-graph canvas, a dark green scrim) is **provisional**. It is the current homepage expression, documented so it can be maintained, but it is not a binding part of the system and may be replaced.

**Key Characteristics:**
- Warm paper ground, near-black olive ink, one rust accent.
- Georgia for all reading and headings; uppercase monospace for labels, metadata, numbers, and secondary actions.
- Hairline 1px rules separate everything; nothing is boxed.
- A fixed left margin column holds zero-padded section numbers (01–07).
- Native `<details>` disclosures keep long sections folded without JavaScript.
- Square corners everywhere.

## Colors

An earthy, low-chroma palette: paper and olive ink, with rust as the only voice.

### Primary
- **Rust** (`rust`): every link, section and question number, disclosure summary, status tag text, focus outline, and the left rule on blockquotes and callouts. It is the only saturated color on the paper surface.
- **Rust Wash** (`rust-wash`) and **Rust Edge** (`rust-edge`): fill and border of the small status tags ("developing", "research prototype"). Nowhere else.

### Neutral
- **Paper** (`paper`): the page ground for the homepage body. Also the skip link's text and the color the hero and footer scrims fade into.
- **Paper Shade** (`paper-shade`): background of expanded inline disclosures inside entries; the one tonal step off paper.
- **Ink** (`ink`): body text and headings.
- **Soft Ink** (`ink-soft`): section intros and book annotations, one step quieter than body.
- **Muted** (`muted`): monospace metadata, group labels, the "Explore" heading, link separators.
- **Line** (`line`): every 1px rule.

### Field (opening scene and footer)
- **Forest Night** (`forest-night`): the dark ground behind the hero and footer imagery, the scrim tint, and `theme-color`.
- **Field Cream** (`field-cream`): text over imagery; at 72% opacity for intro copy and 24% / 14% for rules on the dark navigation panel.
- **Field Amber** (`field-amber`): the accent over imagery (tagline, actions, nav numbers, focus outline). Rust does not appear on dark grounds.
- **Moss** (`moss`): far particles in the hero canvas only.

### Named Rules
**The One Voice Rule.** Rust is the only accent on paper; Field Amber is its counterpart on dark imagery. No second accent, no gradients on paper.

**The Converge Rule.** Homepage values are canonical. Essay pages (`assets/post.css`) currently use a lighter paper (`#f8f7f2`), redder accent (`#9d351e`), and cooler neutrals; they should converge on these tokens when next touched.

## Typography

**Display and body font:** Georgia (with "Times New Roman", serif)
**Label font:** system monospace (`ui-monospace, SFMono-Regular, Menlo, Consolas, monospace`)

**Character:** A bookish serif for anything meant to be read or thought about, paired with a terminal monospace for anything that is index, date, tag, or instrument. The pairing is the site's handmade/technical duality in two typefaces.

### Hierarchy
- **Display** (400, clamp 4–8rem, line-height 0.88, tracking -0.05em): the name in the opening scene only.
- **Tagline** (italic 400, clamp 1.35–2.2rem): the line under the name, in Field Amber. Currently "empathic engineering".
- **Headline** (500, clamp 1.8–2.7rem, line-height 1.1): section `h2`s. Essay `h1`s use the same weight at clamp 2.6–4.8rem, line-height 1, max 18ch.
- **Title** (600, 1.3rem, line-height 1.2): entry, book, and career `h3`s.
- **Body** (400, 18px, line-height 1.65; 17px under 700px): running text. Intros cap at 58–65ch; essays read at 1.7 line-height in a 760px column.
- **Label** (mono, 0.73–0.85rem, tracking 0.05em, uppercase): section numbers, metadata rows, group labels, status tags, disclosure summaries (summaries stay sentence case), link rows.

### Named Rules
**The Two Hands Rule.** Serif speaks, mono annotates. Never set prose in mono or labels in serif.

**The No Bold Headline Rule.** Large headings sit at 400–500; weight 600 is reserved for small titles that need to hold their own against body text.

## Layout

A two-column editorial grid at `min(1100px, 100% - 2.5rem)`: a 180px margin column and a content column capped at 720px, with a 2.5rem gutter. Section numbers live in the margin; everything else lives in the content column. Sections are separated by 4.5rem of vertical padding and a hairline rule; entries within a section by 1.4–1.6rem and a rule. Group labels get 2.75rem above.

Under 700px the grid collapses to one column: section numbers move above their headings, padding drops to 3.25rem, two-column lists (Now, career) stack, and the page width becomes `100% - 2rem`.

Essay pages drop the margin column for a single 760px column with a mono header bar.

**The Margin Rule.** The left margin holds only numbers. Never put content, images, or navigation there.

## Elevation & Depth

Completely flat on paper: no `box-shadow` anywhere. Depth comes from hairline rules and one tonal step (Paper Shade) for opened disclosures. The only atmosphere is in the provisional opening scene and footer, where a photograph, a scrim, and a fade into Paper set the mood. No blur or glass anywhere.

**The Flat Paper Rule.** Nothing on the paper surface casts a shadow or floats. If something needs separation, use a rule.

## Shapes

Square corners throughout (radius 0). Form comes from lines: 1px rules between rows and sections, a 2px rust left rule on callouts and inline disclosures, a 3px rust left rule on blockquotes. Images in essays get a 1px Line border.

## Components

### Links
- **Style:** Rust, underlined at 1px with 0.14em offset; hover thickens the underline to 2px. No color change on hover.
- **Focus:** 3px solid Rust outline, 4px offset (Field Amber over imagery).
- **External:** a trailing ↗ marked `aria-hidden`, plus visually hidden "(external site)" text. Same tab.
- **Link rows:** mono at 0.8rem, joined by a muted " / " separator.

### Status tags
- **Style:** inline mono label, Rust text on Rust Wash with a 1px Rust Edge border, square. Used for honest state ("developing", "seed", "research prototype"), never for a content type such as "Essay" and never as decoration.

### Entries
- **Structure:** a 1px top rule, inline serif title, a muted mono metadata row (tags and status), one or two paragraphs, then a mono link row. Not cards: no fill, no border box.

### Disclosures
- **Section disclosures:** native `<details>` with a Rust mono summary ("View questions") and a Rust marker; content opens below with 1.5rem padding. Each section ends with a muted mono "Close section" control.
- **Inline disclosures:** inside entries, a Paper Shade panel with a 2px Rust left rule.

### Section numbers
- Zero-padded mono numbers in Rust, positioned in the margin column at heading baseline; above the heading on mobile. Questions use the same treatment via CSS counters.

### Quotes and callouts
- **Blockquote:** italic serif at 1.1rem in a soft ink, 3px Rust left rule, mono citation.
- **Callout** (e.g. availability): plain text with a 2px Rust left rule and 1rem indent.

### Field navigation (signature, provisional)
- The "Explore" list inside the opening scene (`#explore`): a solid Forest Night panel with a Field Cream hairline border, mono "Explore" label, serif link rows at 2.75rem min height, Field Amber numbers at label size, and a ↘ that slides in on hover/focus (150ms; off under reduced motion). Each section ends with a muted mono "Contents ↑" link back to it.

### Opening scene (provisional)
- Full-viewport (100svh) sunset photograph that settles once on load (2.4s scale ease-out, none under reduced motion) and then holds still. A left-weighted Forest Night scrim keeps text legible (a uniform scrim under 760px). The concept-graph canvas draws a still frame and redraws only when an Explore link is hovered or focused. Forced colors hides imagery; without JS the canvas is hidden.

## Do's and Don'ts

### Do:
- **Do** use Rust for every interactive and numbering element on paper, and Field Amber for the same roles over imagery.
- **Do** separate content with 1px Line rules and whitespace, keeping corners square.
- **Do** set labels, dates, tags, and numbers in uppercase mono; set everything readable in Georgia.
- **Do** keep section numbers in the 180px margin column and content within 720px.
- **Do** use native `<details>` for anything folded, so it works without JavaScript.
- **Do** keep a reduced-motion and forced-colors path for any imagery or motion.

### Don't:
- **Don't** add cards, box shadows, rounded corners, or filled panels on the paper surface.
- **Don't** introduce a second accent color or decorative gradients on paper.
- **Don't** use generic SaaS styling, glassmorphism or backdrop blur, stock or futuristic AI imagery, skill bars, testimonial carousels, corporate timelines, scroll-jacking, auto-rotating content, or motion that loops.
- **Don't** spread the opening scene's imagery or canvas to other sections or pages; it is provisional and homepage-only.
- **Don't** add new palette values in `assets/post.css`; converge essays on the homepage tokens instead.
