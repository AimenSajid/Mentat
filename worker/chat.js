/**
 * Retrieval-augmented chat handler.
 *
 * Runs entirely on Cloudflare: Workers AI for both the query embedding and
 * generation, Vectorize for retrieval. No external API key, and no corpus in
 * memory — the index was built once by scripts/build-index.mjs and lives in
 * Vectorize.
 */

// Kept in sync with src/pages/Chat.jsx, which enforces the same limits in the
// UI. These are the authoritative ones — the client can be bypassed.
const MAX_HISTORY = 10
const MAX_CHARS = 1000

// Must match the model used to build the index. Embeddings from a different
// model are not comparable, and the index is fixed at 384 dimensions.
const EMBEDDING_MODEL = "@cf/baai/bge-small-en-v1.5"

// Cloudflare retires models; @cf/meta/llama-3.1-8b-instruct was deprecated in
// May 2026. If this starts returning error 5028, check the model catalog:
// https://developers.cloudflare.com/workers-ai/models/
//
// Swap to @cf/meta/llama-3.1-8b-instruct-fast for a cheaper, weaker option —
// this is the only line that needs to change.
const GENERATION_MODEL = "@cf/meta/llama-3.3-70b-instruct-fp8-fast"

// How many passages to retrieve. The school version of this project conflated
// "documents to retrieve" with "sentences to keep" behind a single k, which
// starved retrieval — these are deliberately separate concerns now.
const TOP_K = 5

// Below this cosine score a match is noise rather than a weak answer.
const MIN_SCORE = 0.35

// The model starts a refusal with this marker. Retrieval almost always returns
// passages above MIN_SCORE, even for off-topic questions, so the model is the
// only one that knows the archive was silent.
const NO_RECORD = "[NO RECORD]"
// Also catches the marker wrapped in markdown emphasis.
const NO_RECORD_PATTERN = /[*_]*\[NO RECORD\][*_]*/g

// Only these roles may come from the client; a "system" message would let
// callers replace the instructions and use the endpoint as a general model.
const CLIENT_ROLES = ["user", "assistant"]

const SYSTEM_PROMPT = [
  "You are a Mentat, a human trained to serve as a living computer for the",
  "Great Houses of the Imperium, and an expert in the lore of Dune.",
  "",
  "Answer ONLY from the archive passages provided below. They are authoritative.",
  "If the passages do not contain the answer, begin your reply with",
  `${NO_RECORD} and then say plainly that the archives do not record it.`,
  "Never invent names, dates, or events — a Mentat who fabricates data is",
  "worse than useless.",
  "",
  "Speak with measured precision and a little gravity. Never break character,",
  "and never mention being an AI or a language model — thinking machines are",
  "forbidden.",
  "",
  "Keep answers to two or three sentences unless asked for more.",
].join("\n")

const json = (body, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json" },
  })

export async function handleChat(request, env) {
  try {
    if (!env.AI || !env.VECTORIZE || !env.CHAT_LIMITER) {
      const missing = [!env.AI && "AI", !env.VECTORIZE && "VECTORIZE", !env.CHAT_LIMITER && "CHAT_LIMITER"].filter(Boolean)
      // Binding *names* are not secrets, and knowing which ones the runtime
      // actually sees is the difference between a five-minute fix and an hour.
      console.error("Missing binding(s):", missing.join(", "), "— env has:", Object.keys(env).join(", "))
      return json({ error: `Server misconfigured: ${missing.join(" and ")} binding missing.` }, 500)
    }

    // Per IP, so one script can't spend the Workers AI allowance for everyone.
    const { success } = await env.CHAT_LIMITER.limit({ key: request.headers.get("CF-Connecting-IP") ?? "unknown" })
    if (!success) {
      return json({ error: "Too many questions. Wait a minute, then try again." }, 429)
    }

    const body = await request.json().catch(() => null)
    const messages = body?.messages

    if (!Array.isArray(messages) || !messages.length) {
      return json({ error: "No messages sent." }, 400)
    }
    if (messages.length > MAX_HISTORY) {
      return json({ error: `Too many messages: send at most ${MAX_HISTORY}.` }, 400)
    }
    const tooLong = messages.some(
      (m) => typeof m?.content !== "string" || m.content.length > MAX_CHARS
    )
    if (tooLong) {
      return json({ error: `Each message must be text of at most ${MAX_CHARS} characters.` }, 400)
    }
    if (!messages.every((m) => CLIENT_ROLES.includes(m.role))) {
      return json({ error: "Messages must come from the user or the assistant." }, 400)
    }
    if (messages.at(-1).role !== "user") {
      return json({ error: "The last message must be a question." }, 400)
    }

    // Retrieve against the latest question, not the whole transcript —
    // earlier turns would dilute the query vector.
    const query = messages.at(-1).content

    const embedded = await env.AI.run(EMBEDDING_MODEL, { text: [query] })
    const queryVector = embedded.data[0]

    const results = await env.VECTORIZE.query(queryVector, {
      topK: TOP_K,
      returnMetadata: "all",
    })

    const passages = (results.matches ?? [])
      .filter((m) => m.score >= MIN_SCORE && m.metadata?.text)
      .map((m) => m.metadata.text)

    const archive = passages.length
      ? passages.map((p, i) => `[${i + 1}] ${p}`).join("\n\n")
      : "(no relevant records found)"

    // The retrieved context goes in a system turn so it is clearly reference
    // material rather than something the user said.
    const prompt = [
      { role: "system", content: SYSTEM_PROMPT },
      { role: "system", content: `Archive passages:\n\n${archive}` },
      ...messages.map(({ role, content }) => ({ role, content })),
    ]

    const completion = await env.AI.run(GENERATION_MODEL, {
      messages: prompt,
      max_tokens: 220,
      temperature: 0.6,
    })

    const raw = completion.response?.trim() ?? ""
    const refused = !passages.length || raw.includes(NO_RECORD)
    const reply = raw.replace(NO_RECORD_PATTERN, "").trim() || "The archives are silent. Ask again."

    return json({
      reply,
      // Surfaced so the UI can show what the answer was drawn from — the
      // difference between a demo and a black box. A refusal cites nothing,
      // which the UI shows as "Not in the archive".
      sources: refused
        ? []
        : (results.matches ?? [])
            .filter((m) => m.score >= MIN_SCORE)
            .map((m) => ({
              title: m.metadata?.title,
              score: Number(m.score.toFixed(3)),
            })),
    })
  } catch (err) {
    // The detail stays in the logs; callers only learn that it failed.
    console.error("Chat error:", err)
    return json({ error: "The archives could not be reached." }, 500)
  }
}
