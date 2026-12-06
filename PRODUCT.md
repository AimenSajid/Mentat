# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users
- **Primary: portfolio reviewers** (recruiters, hiring managers, other developers) opening the live link. They give it a minute or two, ask one or two questions, and need to see quickly that it is a real retrieval system that cites its sources and refuses to invent.
- **Secondary: Dune readers** looking up characters, Houses, places and events across the novels, often obscure ones a general chatbot gets wrong.

## Product Purpose
A retrieval-augmented chatbot for *Dune* lore. Each question is embedded, matched against 4,607 Dune Fandom wiki lead sections (5,396 chunks), and answered only from the retrieved passages. Success: a reviewer leaves convinced the answers are grounded, and a fan gets a correct answer or an honest "the archives do not record it".

## Positioning
The name is the mechanism: in Dune, thinking machines are forbidden and Mentats are humans trained for recall and analysis over an archive. Mentat answers from the archive, shows which articles each answer came from with their similarity scores, and says so when nothing relevant was found instead of fabricating.

## Operating Context
- Mostly a single short session from a shared link (README, CV, portfolio), on desktop or phone.
- Two screens: a title/landing screen and the chat.
- Answers are short by design (two or three sentences unless asked for more).

## Capabilities and Constraints
- Cloudflare Worker serves the React app and `/api/chat`; Workers AI (bge-small-en-v1.5 embeddings, llama-3.3-70b generation) and Vectorize. Free tier, no external keys.
- Message length capped at 1,000 characters; last 10 messages sent as history; generation capped.
- Matches below cosine 0.35 are dropped; an empty retrieval yields an honest refusal. The model also marks its own refusals, which return no sources so the UI shows "Not in the archive".
- 10 questions per minute per IP; only user and assistant turns are accepted.
- Each reply returns `sources` (article title + similarity score), possibly several chunks per article.
- No accounts and no server-side storage: the conversation is kept in sessionStorage for the tab's life.

## Brand Commitments
- Name: **Mentat**. The Mentat speaks in character: measured, precise, a little grave; never mentions being an AI.
- Interface voice: light in-world flavour. Headings, the greeting and the Mentat's own lines may use Imperium framing ("the archives"); buttons, hints and errors stay plain and clear.
- Similarity scores are part of the honesty pitch and stay **always visible** next to cited article titles.

## Evidence on Hand
- Live site: https://mentat.aimensajid953.workers.dev
- Worked examples in README.md: Zum Garon (obscure, answered correctly) and Duke Leto's nonexistent third cousin (honest refusal).
- Corpus: Dune Fandom wiki lead sections, CC-BY-SA (attribution required).
- No testimonials, usage numbers or press exist; do not invent any.

## Product Principles
1. Show the grounding: every answer visibly tied to its sources and scores.
2. An honest refusal is a feature, presented as clearly as an answer.
3. A reviewer should understand what this is and try it within seconds.
4. The answer text is the product; everything else supports reading it.
5. Atmosphere never costs clarity.

## Accessibility & Inclusion
WCAG AA contrast, visible keyboard focus, usable at 390px, respects reduced motion.
