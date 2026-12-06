import Button from './Button.jsx'
import { REPO_URL } from '../links.js'

// Answer text on the left, its notes in the margin on wide screens; the notes
// drop below the text on narrow ones.
const ENTRY = 'grid grid-cols-1 gap-x-14 gap-y-4 margin:grid-cols-[minmax(0,38rem)_minmax(0,1fr)]'

const LINK = 'text-accent underline decoration-accent/40 underline-offset-4 hover:decoration-accent'

/**
 * Collapse the raw match list into one entry per article.
 *
 * Long articles are split across several chunks at index time, so a single
 * source can match more than once. Keep each title once, at its best score.
 */
export function dedupeSources(sources) {
  const best = new Map()

  for (const { title, score } of sources ?? []) {
    if (!title) continue
    if (!best.has(title) || best.get(title) < score) {
      best.set(title, score)
    }
  }

  return [...best.entries()]
    .sort((a, b) => b[1] - a[1])
    .map(([title, score]) => ({ title, score }))
}

const formatScore = (score) => score.toFixed(2).replace(/^0/, '')

const wikiUrl = (title) => `https://dune.fandom.com/wiki/${encodeURIComponent(title.replaceAll(' ', '_'))}`

export function Greeting({ text, examples, onPick }) {
  return (
    <section className={ENTRY}>
      <div>
        <h1 className="mb-4 text-pretty font-heading text-greeting font-medium text-ink">{text}</h1>
        <ul>
          {examples.map((q) => (
            <li key={q}>
              <Button variant="quiet" onClick={() => onPick(q)}>{q}</Button>
            </li>
          ))}
        </ul>
      </div>
      <aside className="text-note text-ink-muted margin:pt-2">
        Each answer cites the wiki articles it was drawn from, with how closely each
        matched the question. When nothing matches, the Mentat says so.
        <a href={REPO_URL} target="_blank" rel="noopener" className={`${LINK} mt-2 block w-fit`}>How it works, and the source code</a>
      </aside>
    </section>
  )
}

export function Question({ children }) {
  return (
    <div className={`${ENTRY} pt-6`}>
      <p className="ml-auto w-fit max-w-question whitespace-pre-wrap break-words border border-rule bg-surface px-4 py-2.5 text-ink animate-enter">
        {children}
      </p>
    </div>
  )
}

export function Answer({ content, sources }) {
  const cited = dedupeSources(sources)
  const refused = cited.length === 0

  return (
    <section className={`${ENTRY} animate-enter`}>
      <p className={`whitespace-pre-wrap text-pretty ${refused ? 'italic text-ink-muted' : 'text-ink'}`}>{content}</p>

      <aside className="text-note margin:pt-1">
        {refused ? (
          <p className="text-ink-muted">
            <b className="mb-1 block font-medium text-ink">Not in the archive</b>
            The archive holds nothing on this, so nothing was invented.
          </p>
        ) : (
          <>
            <div className="mb-2 flex justify-between gap-3 italic text-ink-muted">
              <h2>Drawn from</h2>
              <span>match</span>
            </div>
            <ol className="border-t border-rule">
              {cited.map(({ title, score }) => (
                <li key={title} className="flex justify-between gap-3 border-b border-rule py-1 text-ink">
                  <a href={wikiUrl(title)} target="_blank" rel="noopener" className={LINK}>
                    {title}
                  </a>
                  <span className="tabular-nums lining-nums text-ink-muted">{formatScore(score)}</span>
                </li>
              ))}
            </ol>
          </>
        )}
      </aside>
    </section>
  )
}

export function Thinking() {
  return <p role="status" className="animate-breathe italic text-ink-faint">Consulting the archive…</p>
}

export function ErrorNote({ message, onRetry }) {
  return (
    <div role="alert" className="flex max-w-column flex-wrap items-center justify-between gap-x-4 gap-y-2 border border-danger/50 px-4 py-3 text-note">
      <p className="text-danger">{message}</p>
      {onRetry && <Button variant="secondary" onClick={onRetry}>Try again</Button>}
    </div>
  )
}
