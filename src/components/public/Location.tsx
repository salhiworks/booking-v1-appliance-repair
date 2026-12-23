import { useBusinessIdentity } from '@/hooks/useBusiness'
import { useWeek } from '@/hooks/useWeek'
import { images } from '@/data/images'
import { mapsHref, telHref } from '@/lib/links'
import { formatDateKey } from '@/lib/time'
import { Knob } from './Knob'

const hoursOf = (from: string | null, to: string | null) => {
  if (!from || !to) return 0
  const m = (t: string) => Number(t.slice(0, 2)) * 60 + Number(t.slice(3, 5))
  return Math.max(0, (m(to) - m(from)) / 60)
}

/** The front of a range: the week on its knobs, a kitchen in its oven window. Hours and contacts come from the dashboard. */
export function Location() {
  const { loading, known, days, closures } = useWeek()
  const { address, phone, email } = useBusinessIdentity()
  const marks = Math.max(12, Math.ceil(Math.max(0, ...days.map((d) => hoursOf(d.from, d.to)))))

  return (
    <section id="location" aria-labelledby="location-title" className="scroll-mt-[121px]">
      <div className="wrap pb-16 sm:pb-20 lg:pb-24">
        <h2 id="location-title" className="title">
          Hours and location
        </h2>
        <div className="mt-4 grid grid-cols-1 gap-x-10 gap-y-7 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
          <p className="max-w-[26rem] text-pretty text-[17px] text-ink-muted">Visits happen at your home, inside these hours. The office takes calls and plans the visits.</p>
          <address className="grid grid-cols-1 gap-x-10 gap-y-3 not-italic sm:grid-cols-[repeat(2,auto)] sm:justify-start lg:justify-end">
            {address && (
              <div>
                <p className="max-w-[20rem] text-pretty break-words text-[17px]">{address}</p>
                <a href={mapsHref(address)} target="_blank" rel="noreferrer" className="link inline-flex min-h-[44px] items-center">
                  Get directions<span className="sr-only"> (opens Google Maps in a new tab)</span>
                </a>
              </div>
            )}
            {(phone || email) && (
              <div className="-mt-2.5 sm:-mt-2">
                {phone && (
                  <a href={telHref(phone)} className="tnum flex min-h-[44px] items-center text-[22px] font-medium text-ink hover:text-link" aria-label={`Call ${phone}`}>
                    {phone}
                  </a>
                )}
                {email && (
                  <a href={`mailto:${email}`} className="link inline-flex min-h-[44px] items-center break-all">
                    {email}
                  </a>
                )}
              </div>
            )}
          </address>
        </div>

        <div className="range-front mt-10">
          {loading ? (
            <div className="p-6 lg:p-8" aria-hidden="true">
              <div className="skeleton h-[420px] rounded-xl lg:h-[150px]" />
            </div>
          ) : !known ? (
            <p className="p-6 text-ink-muted lg:p-8">Opening hours will be published soon.</p>
          ) : (
            <ul className="range-panel" aria-label="Opening hours, Monday to Sunday, in the business’s local time">
              {days.map((d) => (
                <li key={d.dow} className="range-day">
                  <Knob hours={hoursOf(d.from, d.to)} marks={marks} today={d.isToday} className="range-knob" />
                  <span className="range-name">{d.name}</span>
                  <span className={`range-hours tnum ${d.open ? 'text-ink' : 'text-ink-muted'}`}>
                    {d.open ? (
                      <>
                        <span className="whitespace-nowrap">{d.opens} –</span> <span className="whitespace-nowrap">{d.closes}</span>
                      </>
                    ) : (
                      'Closed'
                    )}
                  </span>
                  {d.isToday && <span className="range-today">Today</span>}
                </li>
              ))}
            </ul>
          )}
          <div className="range-door">
            <span className="range-handle" aria-hidden="true" />
            <img
              src={images.kitchen.src}
              srcSet={images.kitchen.srcSet}
              sizes="(min-width: 1216px) 1080px, 92vw"
              width={1600}
              height={753}
              alt={images.kitchen.alt}
              loading="lazy"
              className="range-window"
            />
          </div>
        </div>

        {!loading && closures.length > 0 && (
          <div className="mt-8 flex flex-wrap items-baseline gap-x-8 gap-y-1">
            <h3 className="text-[20px]">Closed on</h3>
            <ul className="flex flex-wrap gap-x-8 gap-y-1">
              {closures.map((b) => (
                <li key={b.id} className="flex flex-wrap gap-x-3">
                  <span className="tnum font-medium">{formatDateKey(b.blocked_date, 'short')}</span>
                  {b.reason && <span className="text-ink-muted">{b.reason}</span>}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </section>
  )
}
