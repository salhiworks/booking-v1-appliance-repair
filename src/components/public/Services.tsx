import { Phone } from 'lucide-react'
import { useBusiness, useBusinessIdentity } from '@/hooks/useBusiness'
import { useBookingIntent } from '@/hooks/useBookingIntent'
import { formatFee } from '@/lib/serviceFacts'
import { applianceKind } from '@/lib/applianceKind'
import { telHref } from '@/lib/links'
import { ServiceName } from '@/components/ServiceName'
import { Machine } from './kitchen/drawings'

/**
 * The visits, set like the pages of the manual that came with the machine: the drawing stands on a line,
 * and the line carries the minutes, the price and the button. One visit or twelve, all from the dashboard.
 */
export function Services() {
  const { setup, services } = useBusiness()
  const { phone } = useBusinessIdentity()
  const { requestBooking } = useBookingIntent()

  return (
    <section id="services" aria-labelledby="services-title" className="scroll-mt-[65px]">
      <div className="wrap py-16 sm:py-20 lg:py-24">
        <h2 id="services-title" className="title">
          Visits and prices
        </h2>
        <p className="mt-4 max-w-[36rem] text-pretty text-[17px] text-ink-muted">
          The price covers the visit and the diagnosis. A repair is quoted before it starts, and parts are extra.
        </p>

        {setup === 'loading' ? (
          <div className="manual mt-10" aria-busy="true">
            <span className="sr-only" role="status">
              Loading the visits…
            </span>
            {Array.from({ length: 6 }, (_, i) => (
              <div key={i} className="manual-page">
                <div className="skeleton h-[184px] rounded-xl" />
                <div className="skeleton mt-5 h-11 rounded-xl" />
              </div>
            ))}
          </div>
        ) : services.length === 0 ? (
          <div className="mt-10">
            <p>{setup !== 'ready' ? 'The list of visits will appear here soon.' : 'No visits are open for online booking right now.'}</p>
            {phone && (
              <a href={telHref(phone)} className="btn-secondary mt-4">
                <Phone size={16} aria-hidden="true" /> Call {phone} to book
              </a>
            )}
          </div>
        ) : (
          <ul className="manual mt-10">
            {services.map((s) => (
              <li key={s.id} className="manual-page opens">
                <div className="manual-figure">
                  <div className="self-end">
                    <Machine kind={applianceKind(s.name)} />
                  </div>
                  <div className="min-w-0 pb-6">
                    <h3 className="text-balance break-words text-[24px] leading-[1.1] sm:text-[28px]">
                      <ServiceName name={s.name} />
                    </h3>
                    {s.description && <p className="mt-2 text-pretty break-words text-[16px] leading-[1.5] text-ink-muted">{s.description}</p>}
                  </div>
                </div>
                <div className="manual-line">
                  <p className="tnum flex flex-wrap items-baseline gap-x-5">
                    <span className="whitespace-nowrap text-[16px] text-ink-muted">{s.duration_minutes} min</span>
                    <span className="text-[22px] font-medium text-ink">{formatFee(s.price) ?? <span className="text-[16px] font-normal">Price on request</span>}</span>
                  </p>
                  <button type="button" onClick={() => requestBooking({ serviceId: s.id })} className="btn-line" aria-label={`Book ${s.name}`}>
                    Book
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}

        <p className="mt-8 max-w-[46rem] border-l-[6px] border-ink pl-5 text-[17px]">
          <strong className="font-semibold">Smell gas?</strong> Leave the building and call 911 or your gas company.{' '}
          <span className="text-ink-muted">Visits here are for electric ovens and ranges.</span>
        </p>
      </div>
    </section>
  )
}
