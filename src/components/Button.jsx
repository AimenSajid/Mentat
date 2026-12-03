const variants = {
  primary: 'px-5 font-medium bg-accent text-accent-on enabled:hover:bg-accent-hover',
  secondary: 'px-5 border border-rule text-ink enabled:hover:border-ink-faint',
  quiet: 'text-left italic text-accent underline decoration-accent/40 underline-offset-4 enabled:hover:decoration-accent',
}

export default function Button({ variant = 'primary', className = '', ...props }) {
  return (
    <button
      className={`min-h-11 font-reading transition-colors disabled:cursor-not-allowed disabled:opacity-50 ${variants[variant]} ${className}`}
      {...props}
    />
  )
}
