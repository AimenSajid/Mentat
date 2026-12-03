export default function Header({ onHome }) {
  return (
    <header className="border-b border-rule">
      <div className="mx-auto flex max-w-page items-center justify-between px-4 py-2">
        <span className="font-display text-base tracking-wordmark text-ink">MENTAT</span>
        <button
          onClick={onHome}
          className="min-h-11 font-reading text-note text-ink-muted underline underline-offset-4 hover:text-ink"
        >
          Home
        </button>
      </div>
    </header>
  )
}
