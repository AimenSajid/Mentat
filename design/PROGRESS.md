# Design progress

**Mode:** redesign · **Branch:** `design` · **Current phase:** 4 (Review) fixes applied. Next: optional Phase 5 (starter kit)

## Stack
React 18 + Vite, Tailwind 3.4 (tokens in `tailwind.config.js`, extras in `src/styles.css`), plain React components, Cloudflare Worker backend. No tests. Screenshots via headless Chrome.

## Decisions
- Impeccable: installed into `.claude/` (project)
- Dark mode: dark only
- Mobile: fully responsive
- Motion: subtle
- Key screens: Chat (defines the look), then Landing
- References: user delegated; kept Perplexity, Stripe Press, Are.na, iA Writer, Linear Now (see `design/references/notes.md`). Raycast and Teenage Engineering rejected.

## Pre-Impeccable audit (superseded by the Impeccable audit, 11/20)
1. Glow shadows on every bubble/button
2. Low-contrast 10–11px labels (~2.5:1)
3. Overuse of tiny letter-spaced uppercase
4. Answers boxed in narrow bubbles
5. Two accents (spice + ibad) plus red
6. Weak/missing keyboard focus
7. No suggested questions after greeting
8. Raw similarity scores in sources
9. Generic centered landing hero, vague "Begin"
10. Hardcoded hex/rgba and ad-hoc sizes; frosted header/footer

Not in scope (behaviour): Back discards the conversation.

## Product (from init, see PRODUCT.md)
- Audience: portfolio reviewers first, Dune fans second
- Similarity scores: always visible
- UI voice: light in-world flavour; controls/errors plain

## Next
1. ~~`/impeccable init` → `PRODUCT.md`~~ done
2. ~~document → `DESIGN.md` (baseline record), audit → 11/20, saved in `.impeccable/audit/`~~ done
3. Phase 1: `design/taste.md` written; project `CLAUDE.md` points UI work at DESIGN.md + taste.md
4. Phase 2: explore-variants on Chat. Step 1: 7 reference candidates at `design/references/index.html` (dev-only, served by Vite). Done.
5. Phase 2 step 2: four Chat directions in `design/lab/` (A Folio, B Cited, C Reading Column, D Ledger), compared at `/design/lab/`. User chose **A · Folio**; B/C/D deleted.
6. Phase 2 step 3: Folio variations A1 Folio, A2 Margin Notes, A3 Catalogue. User chose **A2 Margin Notes**; A1/A3 and the comparison page deleted.
7. Phase 2 step 4: tweaks panel on `design/lab/a2-margin.html`. Done.
8. Phase 2 step 5 lock-in: tweak values Cormorant Garamond headings, Spectral body, 19px/1.65, Ibad blue #6cbfe6, cool neutrals, radius 0, compact, no shadow. User chose **Hybrid** layout (question in a small right-aligned box, answer as text, sources in the margin) and **no header tagline**. Tokens in `tailwind.config.js`, new components in `src/components/` (Button, Message, Header, Composer), sheet in `src/dev/ComponentSheet.jsx`, DESIGN.md rewritten, lab deleted.
9. Phase 3 done: disabled buttons have no hover (user tweak); Chat on new components (examples ask on click, errors have Try again, page scrolls so the last answer clears the composer); Landing redesigned left-aligned with a plain description, "Ask a question" and the CC-BY-SA credit; old tokens, glows, grain, Barlow and MessageBubble removed.
10. Phase 4 (next, fresh session): `/impeccable critique` + `/impeccable audit` on Landing, Chat and the component sheet; report pass/fail table; fix only after approval.
11. Phase 4 review run (2026-12-04): critique 28/40 Good, audit 14/20 Good, detector clean on product UI. Reports in `.impeccable/critique/` and `.impeccable/audit/`. P1: raw status in error copy; Chat focus/h1/aria-live. P2: Chat has no URL (behaviour, needs approval); Landing shows no cited example. Waiting on the user's choice of fixes.
12. Phase 4 fixes (user chose P1s + small fixes, `#ask` URL with sessionStorage, linked sources): plain error copy, Chat h1/h2, aria-live log, status loading line, composer focus on fine pointers, wordmark/question tokens, danger counter, break-words + grid-cols-1, reduced-motion scroll, source titles link to the wiki with a "match" label, DESIGN.md and taste.md synced. Not done: Landing worked example (user skipped).
