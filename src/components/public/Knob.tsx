/**
 * One day of the week as a knob on a range. Off points straight up; each mark around it is one open hour,
 * so a longer day is turned further. Decorative: the hours are written beside it.
 */
export function Knob({ hours, marks, today, className = '' }: { hours: number; marks: number; today: boolean; className?: string }) {
  const step = 360 / (marks + 1)
  const angle = Math.min(hours, marks) * step
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden="true" focusable="false">
      <circle cx="50" cy="6" r="3.5" className={hours ? 'fill-control' : 'fill-ink'} />
      {Array.from({ length: marks }, (_, i) => (
        <path
          key={i}
          d="M50 3v10"
          transform={`rotate(${(i + 1) * step} 50 50)`}
          className={i + 1 <= Math.round(hours) ? 'stroke-primary' : 'stroke-control'}
          strokeWidth={i + 1 <= Math.round(hours) ? 4 : 1.5}
          strokeLinecap="round"
        />
      ))}
      <circle cx="50" cy="50" r="30" strokeWidth="2.5" className={today ? 'fill-primary stroke-primary' : 'fill-paper stroke-primary'} />
      <g transform={`rotate(${angle} 50 50)`} strokeWidth="2.5" className="stroke-primary">
        <rect x="43" y="22" width="14" height="56" rx="7" className={today ? 'fill-paper stroke-paper' : 'fill-band'} />
        <path d="M50 27v12" strokeWidth="3.5" strokeLinecap="round" />
      </g>
    </svg>
  )
}
