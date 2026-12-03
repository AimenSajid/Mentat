// Dev-only component sheet at /design-lab/components. App.jsx loads it only
// when import.meta.env.DEV is true, so it never ships.
import { useState } from 'react'
import Button from '../components/Button.jsx'
import Header from '../components/Header.jsx'
import Composer from '../components/Composer.jsx'
import { Greeting, Question, Answer, Thinking, ErrorNote } from '../components/Message.jsx'

const examples = ['Who was Zum Garon?', 'What is the Kwisatz Haderach?', 'Why do the Fremen guard their water?']

const conversation = [
  {
    q: 'Who was Zum Garon?',
    a: 'Zum Garon was the Supreme Bashar of the Sardaukar, a position he held for decades. He served as a loyal commander to Emperors Elrood IX and Shaddam IV, leading the Sardaukar armies in various campaigns, including the Great Spice War.',
    sources: [
      { title: 'Zum Garon', score: 0.82 }, { title: 'Zum Garon', score: 0.71 },
      { title: 'Sardaukar', score: 0.61 }, { title: 'Shaddam IV', score: 0.52 }, { title: 'Great Spice War', score: 0.44 },
    ],
  },
  {
    q: "Who was Duke Leto's third cousin who ruled Caladan before him?",
    a: "The archives do not record the name of Duke Leto's third cousin who ruled Caladan before him.",
    sources: [],
  },
  {
    q: 'What happened to House Atreides at Arrakeen, and who betrayed them?',
    a: 'The Harkonnens, supported by Sardaukar in Harkonnen uniform, attacked House Atreides at Arrakeen. They were betrayed from within by Dr. Wellington Yueh, a Suk doctor whose Imperial Conditioning was thought unbreakable, because Baron Harkonnen held his wife Wanna hostage. Duke Leto was captured and died trying to kill the Baron with a poison-gas tooth Yueh had given him.',
    sources: [
      { title: 'Wellington Yueh', score: 0.78 }, { title: 'Arrakeen', score: 0.66 }, { title: 'House Atreides', score: 0.63 },
      { title: 'Leto Atreides I', score: 0.57 }, { title: 'Wanna Marcus', score: 0.41 },
    ],
  },
]

const swatches = [
  ['canvas', 'bg-canvas'], ['surface', 'bg-surface'], ['rule', 'bg-rule'], ['ink', 'bg-ink'],
  ['ink-muted', 'bg-ink-muted'], ['ink-faint', 'bg-ink-faint'], ['accent', 'bg-accent'], ['danger', 'bg-danger'],
]

function Block({ title, children }) {
  return (
    <section className="border-t border-rule py-10">
      <h2 className="mb-6 font-heading text-greeting text-ink">{title}</h2>
      {children}
    </section>
  )
}

export default function ComponentSheet() {
  const [draft, setDraft] = useState('')
  const nearLimit = 'Tell me everything the archive holds about the Bene Gesserit breeding program. '.repeat(10).slice(0, 960)

  return (
    <div className="min-h-screen bg-canvas font-reading text-body text-ink">
      <Header onHome={() => {}} />

      <main className="mx-auto max-w-page px-4 pb-10 pt-10">
        <h1 className="mb-2 font-heading text-4xl font-medium">Component sheet</h1>
        <p className="mb-6 max-w-column text-ink-muted">Every building block of the chat, in the locked-in tokens. Tab through the page to see keyboard focus.</p>

        <Block title="Type">
          <div className="space-y-4">
            <p className="font-display tracking-[0.2em]">MENTAT <span className="text-hint text-ink-faint">wordmark · Michroma</span></p>
            <p className="font-heading text-greeting">Greeting and headings · Cormorant Garamond 1.75rem</p>
            <p className="max-w-column">Body · Spectral 1.1875rem / 1.65. Answers read as text, not chat bubbles, at a measure of about 70 characters.</p>
            <p className="text-note text-ink-muted">Note · 0.9375rem, for margin notes and sources</p>
            <p className="text-hint text-ink-faint">Hint · 0.875rem, for keyboard hints and the character count</p>
          </div>
        </Block>

        <Block title="Colour">
          <ul className="grid grid-cols-2 gap-4 sm:grid-cols-4">
            {swatches.map(([name, cls]) => (
              <li key={name} className="text-note">
                <span className={`mb-2 block h-12 border border-rule ${cls}`} />
                {name}
              </li>
            ))}
          </ul>
        </Block>

        <Block title="Buttons">
          <div className="flex flex-wrap items-center gap-4">
            <Button>Ask</Button>
            <Button disabled>Ask</Button>
            <Button variant="secondary">Try again</Button>
            <Button variant="secondary" disabled>Try again</Button>
            <Button variant="quiet">Who was Zum Garon?</Button>
          </div>
        </Block>

        <Block title="Empty, loading and error">
          <div className="space-y-12">
            <Greeting
              text="I am a Mentat of the Imperium. My memory is the archive, not my own. Ask, and I will compute."
              examples={examples}
              onPick={() => {}}
            />
            <Thinking />
            <ErrorNote message="The archive could not be reached. Check your connection and try again." onRetry={() => {}} />
          </div>
        </Block>

        <Block title="Conversation">
          <div className="space-y-6">
            {conversation.flatMap(({ q, a, sources }) => [
              <Question key={q}>{q}</Question>,
              <Answer key={a} content={a} sources={sources} />,
            ])}
            <Question>What is the Spacing Guild's relationship to the spice?</Question>
            <Thinking />
          </div>
        </Block>

        <Block title="Composer near the limit">
          <Composer value={nearLimit} onChange={() => {}} onSubmit={() => {}} maxChars={1000} />
        </Block>
      </main>

      <Composer value={draft} onChange={setDraft} onSubmit={() => setDraft('')} maxChars={1000} />
    </div>
  )
}
