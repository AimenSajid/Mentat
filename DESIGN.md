---
name: Mentat
description: A Dune lore archive that answers from cited sources. Folio, Margin Notes variant.
colors:
  canvas: "#0f1114"
  surface: "#171a1f"
  rule: "#2f343b"
  ink: "#e3e7ec"
  ink-muted: "#b2bac4"
  ink-faint: "#96a0ab"
  accent: "#6cbfe6"
  accent-hover: "#8dcfee"
  accent-on: "#08161d"
  danger: "#ef9a9a"
typography:
  wordmark:
    fontFamily: "Michroma, sans-serif"
    fontSize: "1rem"
    letterSpacing: "0.2em"
  greeting:
    fontFamily: "Cormorant Garamond, Georgia, serif"
    fontSize: "1.75rem"
    fontWeight: 500
    lineHeight: 1.3
  body:
    fontFamily: "Spectral, Georgia, serif"
    fontSize: "1.1875rem"
    fontWeight: 400
    lineHeight: 1.65
  note:
    fontFamily: "Spectral, Georgia, serif"
    fontSize: "0.9375rem"
    lineHeight: 1.5
  hint:
    fontFamily: "Spectral, Georgia, serif"
    fontSize: "0.875rem"
    lineHeight: 1.4
rounded:
  none: "0px"
spacing:
  entry-gap: "48px"
  page-top: "40px"
  margin-gap: "56px"
components:
  button-primary:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.accent-on}"
    rounded: "{rounded.none}"
    padding: "0 20px"
    height: "44px"
  button-primary-hover:
    backgroundColor: "{colors.accent-hover}"
  button-secondary:
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "0 20px"
    height: "44px"
  question:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "10px 16px"
  composer-input:
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    padding: "10px 0"
---

# Design System: Mentat

## Overview

**Creative North Star: "The Annotated Archive"**

Mentat reads like a volume from an archive with a scholar's notes in the margin. The Mentat's answer is set as plain reading text in a serif column; the articles it was drawn from sit beside it as a ruled margin note, with their similarity scores. Your question is the only boxed element, a small square note on the right, so the page still reads as a conversation.

The palette is night with cool steel neutrals and one clear blue (the eyes of Ibad). Spacing is compact; type carries all hierarchy. There is no decoration: no glows, gradients, glass or tracked-caps labels.

**Key Characteristics:**
- Answers are text, not bubbles; only the question is boxed
- Sources and scores always visible in the margin (below the answer under 860px)
- An honest refusal gets its own margin note, "Not in the archive"
- One accent, square corners, no shadows

## Colors

Cool near-black neutrals with a single sky-blue accent.

### Primary
- **Ibad Blue** (`accent`): the Ask button, example questions, focus ring, text selection. Nothing else.

### Neutral
- **Night** (`canvas`): page background.
- **Slate** (`surface`): the question box only.
- **Steel Rule** (`rule`): hairlines: header, composer, source list, question border.
- **Pale Steel** (`ink`): answer text and headings.
- **Muted Steel** (`ink-muted`): margin notes, refusal text, "Drawn from", "match", scores.
- **Faint Steel** (`ink-faint`): placeholder, hints, loading line (still ≥ 4.5:1).

### Semantic
- **Signal Rose** (`danger`): error text and border only.

**The One Blue Rule.** The accent appears only on things you can act on. If it is not clickable or focused, it is not blue.

## Typography

**Wordmark:** Michroma · **Display:** Cormorant Garamond · **Body:** Spectral

**Character:** a scholarly serif pairing; Cormorant for the few large lines, Spectral for everything read.

### Hierarchy
- **Wordmark** (Michroma, 0.2em tracking, `tracking-wordmark`): MENTAT in the header at 1rem and on Landing up to 4.5rem.
- **Greeting** (Cormorant Garamond 500, 1.75rem, 1.3): the greeting, which is the Chat page's `h1`.
- **Body** (Spectral 400, 1.1875rem, 1.65): answers, questions, input. Measure capped at 38rem (about 70 characters).
- **Note** (Spectral, 0.9375rem, 1.5): margin notes, sources, errors.
- **Hint** (Spectral, 0.875rem, 1.4): keyboard hint, character count.

**The No Tiny Caps Rule.** Nothing below 0.875rem, and no letter-spaced uppercase labels; italics mark labels instead ("Drawn from").

## Layout

A centred 62rem page with a 16px gutter. Each exchange is a two-column grid from 860px (`margin:` screen): a 38rem text column, a 56px gap, and a margin column for notes. Below 860px the margin note drops under the text. Exchanges are 48px apart. The header and composer are full-width bars with a hairline; the composer sticks to the bottom and its field grows with the text up to 12rem.

## Elevation & Depth

Flat. Depth comes from hairline rules and the one slate surface behind the question. No shadows anywhere.

## Shapes

Square corners (0px) everywhere. One-pixel rules separate regions; the source list is a ruled list.

## Components

### Buttons
- **Primary** (Ask): blue fill, dark text, 44px tall, square; lighter blue on hover; 50% opacity when disabled (empty input or waiting).
- **Secondary** (Try again): hairline border, ink text; border brightens on hover.
- **Quiet** (example questions): italic blue text with a soft underline that strengthens on hover; 44px tall hit area.

### Question
A square slate box with a hairline border, right-aligned to the text column, max 85% wide.

### Answer and sources
Answer text in the column. Margin note: italic "Drawn from" with italic "match" above the score column, then a ruled list of article titles with scores right-aligned in tabular figures, formatted ".82". Each title links to its Fandom wiki article in a new tab, styled like the quiet button (blue, soft underline). Each article appears once, at its best score. New answers are announced through a polite live region.

### Refusal
Shown when the API returns no sources (the model marked its reply as a refusal, or nothing was retrieved). The answer in muted italic, and a margin note: bold "Not in the archive" then "The archive holds nothing on this, so nothing was invented."

### Composer
Underlined field (no box) with an italic placeholder, the Ask button beside it, the keyboard hint below and a character count from 75% of the 1,000 limit. The hint is hidden on touch screens and below 40rem of height. Sending while an answer is coming keeps the text and replaces the hint with "Still answering. Send again once the answer arrives."

### Navigation
Header bar: MENTAT wordmark left, an underlined "Home" link right. Nothing else. Chat lives at `#ask`, so Back returns to Landing, and the conversation is kept in sessionStorage for the tab's life. On devices with a fine pointer the composer takes focus when Chat opens.

### Landing
Left-aligned in the page container, vertically centred: the MENTAT wordmark large (Michroma, up to 4.5rem), the two-sentence statement in Cormorant Garamond with one sentence per line, a muted paragraph saying what Mentat does, the primary "Ask a question" button, and a footer crediting the Dune Fandom wiki (CC-BY-SA) on the left and "Built by … · Source on GitHub" on the right (stacked on narrow screens).

### Not found
`404.html`: the small wordmark, "Not in the archive." in Cormorant, one muted line, and a blue "Go to Mentat" link, left-aligned like Landing.

### States
- **Empty:** the greeting in Cormorant, three example questions as quiet buttons, and a margin note on how sources work, ending in a link to the source code on its own line.
- **Loading:** "Consulting the archive…" in faint italic, breathing slowly; static under reduced motion. Announced as a status.
- **Error:** rose-bordered note with a plain message and a Try again button. Worker 4xx messages are shown as written; 429 says to wait; anything else says the archive could not be reached. Status codes stay in the console.

## Do's and Don'ts

### Do:
- **Do** keep sources and scores visible on every answer.
- **Do** keep the accent to actionable elements (The One Blue Rule).
- **Do** use the global 2px blue focus ring; never remove outlines.
- **Do** fade new messages in once (0.3s); nothing loops except the loading line.

### Don't:
- **Don't** put answers in bubbles or cards.
- **Don't** add glows, gradients, glass, shadows or rounded corners.
- **Don't** use letter-spaced uppercase labels or text under 0.875rem.
- **Don't** add a second accent colour or a tagline to the header.
