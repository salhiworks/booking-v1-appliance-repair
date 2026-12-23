import { useBusiness } from '@/hooks/useBusiness'
import { todayStatus } from '@/lib/openStatus'
import { scrollThenFocus } from '@/lib/scrollFocus'
import { KitchenWall } from './kitchen/KitchenWall'

/** A question, and the kitchen that answers it. */
export function Hero() {
  const { hours, blocked, timeZone } = useBusiness()
  const status = todayStatus(hours, blocked, timeZone)
  return (
    <section id="top" aria-labelledby="hero-title" className="scroll-mt-24">
      <div className="wrap pb-7 pt-9 text-center sm:pb-9 sm:pt-12 lg:pt-14">
        <h1 id="hero-title" className="text-balance text-[clamp(2.125rem,10.6vw,3.25rem)] leading-[1.02] md:text-[60px] lg:text-[80px]">
          Which appliance needs repair?
        </h1>
        <p className="mx-auto mt-4 max-w-[38rem] text-pretty text-[17px] text-ink-muted sm:text-[19px]">
          Choose the machine and a time. The technician looks at it and quotes the repair before starting.
        </p>
        <div className="mt-6 flex flex-col items-center gap-x-6 gap-y-2 sm:flex-row sm:justify-center">
          <a
            href="#book"
            onClick={(e) => {
              const book = document.getElementById('book')
              if (!book) return
              e.preventDefault()
              scrollThenFocus(book, document.getElementById('book-title'))
            }}
            className="btn-primary h-[52px] w-full px-8 text-[17px] sm:w-auto"
          >
            Book a visit
          </a>
          <p className="tnum min-h-[26px] text-[15px] text-ink-muted">{status}</p>
        </div>
      </div>
      <KitchenWall />
    </section>
  )
}
