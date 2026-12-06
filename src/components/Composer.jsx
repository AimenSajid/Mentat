import { useEffect, useState } from 'react'
import Button from './Button.jsx'

export default function Composer({ value, onChange, onSubmit, disabled, maxChars, inputRef }) {
  // Set when someone sends while an answer is still coming, so the send isn't silently dropped.
  const [held, setHeld] = useState(false)
  useEffect(() => { if (!disabled) setHeld(false) }, [disabled])

  const submit = (e) => {
    e.preventDefault()
    if (!value.trim()) return
    if (disabled) setHeld(true)
    else onSubmit()
  }

  const onKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) submit(e)
  }

  return (
    <form onSubmit={submit} className="sticky bottom-0 border-t border-rule bg-canvas">
      <div className="mx-auto max-w-page px-4 pb-4 pt-3">
        <div className="flex max-w-column items-end gap-4">
          <textarea
            ref={inputRef}
            value={value}
            onChange={(e) => onChange(e.target.value)}
            onKeyDown={onKeyDown}
            rows={1}
            maxLength={maxChars}
            aria-label="Your question"
            placeholder="Ask the archive…"
            className="max-h-48 min-h-12 flex-1 resize-none border-0 border-b border-ink-faint bg-transparent py-2.5 font-reading text-body text-ink [field-sizing:content] placeholder:italic placeholder:text-ink-faint focus:border-accent"
          />
          <Button type="submit" disabled={disabled || !value.trim()}>Ask</Button>
        </div>
        <p className="mt-2 flex max-w-column justify-between gap-4 text-hint text-ink-faint">
          {held ? (
            <span role="status">Still answering. Send again once the answer arrives.</span>
          ) : (
            // Useless on touch keyboards, and short screens need the room for answers.
            <span className="[@media(max-height:40rem)]:hidden [@media(pointer:coarse)]:hidden">
              Enter to send, Shift+Enter for a new line
            </span>
          )}
          {value.length > maxChars * 0.75 && (
            <span className={value.length >= maxChars ? 'text-danger' : ''}>
              {value.length} / {maxChars}
            </span>
          )}
        </p>
      </div>
    </form>
  )
}
