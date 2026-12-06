import { useEffect, useRef, useState } from 'react'
import Header from '../components/Header.jsx'
import Composer from '../components/Composer.jsx'
import { Greeting, Question, Answer, Thinking, ErrorNote } from '../components/Message.jsx'

const GREETING =
  'I am a Mentat of the Imperium. My memory is the archive, not my own. ' +
  'Ask, and I will compute.'

const EXAMPLES = [
  'Who was Zum Garon?',
  'What is the Kwisatz Haderach?',
  'Why do the Fremen guard their water?',
]

// How many prior messages travel with each request, so cost doesn't grow
// with conversation length.
const MAX_HISTORY = 10

// Mirrors the cap enforced in worker/chat.js, which is the real check.
const MAX_CHARS = 1000

const STORAGE_KEY = 'mentat-chat'

// The worker's 4xx messages are written for people; anything else may be a
// raw status or stack detail, so it stays in the console.
function errorMessage(status, serverError) {
  if (status === 429) return 'Too many questions at once. Wait a moment, then try again.'
  if (status < 500 && serverError) return serverError
  return 'The archive could not be reached. Try again in a moment.'
}

function savedHistory() {
  try {
    return JSON.parse(sessionStorage.getItem(STORAGE_KEY)) ?? []
  } catch {
    return []
  }
}

// Date.now() twice in one tick can collide and produce duplicate React keys.
const newId = () =>
  globalThis.crypto?.randomUUID?.() ?? `${Date.now()}-${Math.random()}`

export default function Chat({ onBack }) {
  const [chatHistory, setChatHistory] = useState(savedHistory)
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const inputRef = useRef(null)

  // Not on touch screens, where focus would open the keyboard over the examples.
  useEffect(() => {
    if (window.matchMedia('(pointer: fine)').matches) inputRef.current?.focus()
  }, [])

  useEffect(() => {
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(chatHistory))
  }, [chatHistory])

  // Scroll the page itself: scrolling the last message into view would leave
  // it under the sticky composer.
  useEffect(() => {
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    window.scrollTo({ top: document.documentElement.scrollHeight, behavior: still ? 'auto' : 'smooth' })
  }, [chatHistory, loading, error])

  // Sends a history whose last message is the user's question. Retry calls it
  // again with the same history, so a failed question isn't duplicated.
  async function request(history) {
    setError('')
    setLoading(true)

    // Only role and content reach the model.
    const forApi = history
      .slice(-MAX_HISTORY)
      .map(({ role, content }) => ({ role, content }))

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: forApi }),
      })

      const data = await response.json().catch(() => ({}))

      if (!response.ok) {
        console.error(`Chat request failed (${response.status}):`, data.error)
        throw new Error(errorMessage(response.status, data.error))
      }

      setChatHistory((prev) => [
        ...prev,
        {
          id: newId(),
          role: 'assistant',
          content: data.reply || 'The archives are silent. Ask again.',
          // Kept on the message so the sources stay attached to that reply.
          sources: data.sources ?? [],
        },
      ])
    } catch (err) {
      console.error(err)
      setError(err instanceof TypeError ? errorMessage(0) : err.message)
    } finally {
      setLoading(false)
    }
  }

  function ask(question) {
    if (!question.trim() || loading) return

    // A question that failed and wasn't retried would reach the model as a
    // second user turn in a row, so it gives way to the new one.
    const kept = chatHistory.at(-1)?.role === 'user' ? chatHistory.slice(0, -1) : chatHistory
    const history = [...kept, { id: newId(), role: 'user', content: question.trim() }]
    setInput('')
    setChatHistory(history)
    request(history)
  }

  return (
    <div className="flex min-h-screen flex-col bg-canvas font-reading text-body text-ink">
      <Header onHome={onBack} />

      <main className="mx-auto w-full max-w-page flex-1 space-y-6 px-4 pb-12 pt-10">
        <Greeting text={GREETING} examples={EXAMPLES} onPick={ask} />

        <div aria-live="polite" className="space-y-6">
          {chatHistory.map((m) =>
            m.role === 'user'
              ? <Question key={m.id}>{m.content}</Question>
              : <Answer key={m.id} content={m.content} sources={m.sources} />
          )}
        </div>

        {loading && <Thinking />}
        {error && <ErrorNote message={error} onRetry={() => request(chatHistory)} />}
      </main>

      <Composer
        value={input}
        onChange={setInput}
        onSubmit={() => ask(input)}
        disabled={loading}
        maxChars={MAX_CHARS}
        inputRef={inputRef}
      />
    </div>
  )
}
