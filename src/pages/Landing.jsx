import Button from '../components/Button.jsx'
import { AUTHOR_URL, REPO_URL } from '../links.js'

const LINK = 'underline underline-offset-4 hover:text-ink'

export default function Landing({ onStart }) {
  return (
    <div className="flex min-h-screen flex-col bg-canvas font-reading text-ink">
      <main className="mx-auto flex w-full max-w-page flex-1 flex-col justify-center px-4 py-16 animate-enter">
        <h1 className="font-display text-4xl tracking-wordmark md:text-7xl">MENTAT</h1>

        <p className="mt-10 text-balance font-heading text-3xl font-medium leading-tight md:text-5xl">
          <span className="block">Thinking machines are forbidden.</span>
          <span className="block">I am what came after.</span>
        </p>

        <p className="mt-6 max-w-column text-pretty text-body text-ink-muted">
          Ask about the lore of Dune. Every answer is drawn from 4,607 wiki articles
          and lists the ones it used, with how closely each matched. When the archive
          holds nothing, it says so instead of guessing.
        </p>

        <Button className="mt-10 self-start" onClick={onStart}>Ask a question</Button>
      </main>

      <footer className="mx-auto flex w-full max-w-page flex-wrap justify-between gap-x-6 gap-y-2 px-4 pb-6 text-hint text-ink-faint">
        <p>
          Lore from the{' '}
          <a href="https://dune.fandom.com" target="_blank" rel="noopener" className={LINK}>Dune Fandom wiki</a>
          , licensed CC-BY-SA.
        </p>
        <p>
          Built by <a href={AUTHOR_URL} target="_blank" rel="noopener" className={LINK}>Aimen Sajid</a>
          {' · '}
          <a href={REPO_URL} target="_blank" rel="noopener" className={LINK}>Source on GitHub</a>
        </p>
      </footer>
    </div>
  )
}
