/** The mark: a round door with its glass a little off center. Decorative: the business name beside it is the real label. */
export function BrandMark({ className = 'h-9 w-9' }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden="true" focusable="false">
      <path
        fill="currentColor"
        fillRule="evenodd"
        d="M20 1.5a18.5 18.5 0 1 0 0 37 18.5 18.5 0 0 0 0-37zM23.5 13a10.5 10.5 0 1 1 0 21 10.5 10.5 0 0 1 0-21z"
      />
      <circle cx="23.5" cy="23.5" r="6" fill="currentColor" />
    </svg>
  )
}
