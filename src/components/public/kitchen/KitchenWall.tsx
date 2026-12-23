import type { CSSProperties, ReactNode } from 'react'
import { useBusiness } from '@/hooks/useBusiness'
import { useBookingIntent } from '@/hooks/useBookingIntent'
import { alongTheWall, type ApplianceKind } from '@/lib/applianceKind'
import { formatFee } from '@/lib/serviceFacts'
import { ServiceName } from '@/components/ServiceName'
import { Bay } from './drawings'

/** The kitchen while the visits load, or when there are none: a drawing, not buttons. */
const EMPTY_KITCHEN: ApplianceKind[] = ['fridge', 'range', 'dishwasher', 'washer', 'dryer', 'pair']

/** Machines per row. Up to six stand on one floor line; more share two; phones take three at a time. */
function perRow(n: number) {
  return { '--phone': n === 4 ? 2 : Math.min(n, 3), '--wide': n <= 6 ? n : Math.min(Math.ceil(n / 2), 6) } as CSSProperties
}

/**
 * The signature: a drawn kitchen wall where every machine is a visit. The visits come from the dashboard;
 * a visit's name decides its drawing, and pressing it starts the booking with that visit chosen.
 */
export function KitchenWall() {
  const { setup, services } = useBusiness()
  const { requestBooking } = useBookingIntent()
  const visits = alongTheWall(services)

  if (!visits.length) {
    return (
      <Wall style={perRow(EMPTY_KITCHEN.length)}>
        {EMPTY_KITCHEN.map((kind) => (
          <li key={kind} className="kw-bay">
            <div className="kw-art">
              <Bay kind={kind} />
            </div>
            <div className="kw-name" aria-hidden="true">
              {setup === 'loading' && (
                <>
                  <span className="skeleton mx-auto block h-5 w-3/4" />
                  <span className="skeleton mx-auto mt-2 block h-4 w-1/2" />
                </>
              )}
            </div>
          </li>
        ))}
      </Wall>
    )
  }

  return (
    <Wall style={perRow(visits.length)} label="Choose the appliance">
      {visits.map(({ service: s, kind }) => (
        <li key={s.id} className="kw-bay">
          <button type="button" className="kw-button opens" onClick={() => requestBooking({ serviceId: s.id })}>
            <span className="kw-art">
              <Bay kind={kind} />
            </span>
            <span className="kw-name">
              <span className="kw-title">
                <ServiceName name={s.name} />
              </span>
              <span className="kw-facts tnum">
                <span className="sr-only">, </span>
                <span className="whitespace-nowrap">{s.duration_minutes} min</span>
                {formatFee(s.price) && (
                  <span className="whitespace-nowrap font-medium text-ink">
                    <span className="sr-only">, </span>
                    {formatFee(s.price)}
                  </span>
                )}
                <span className="sr-only">. Choose a time.</span>
              </span>
            </span>
          </button>
        </li>
      ))}
    </Wall>
  )
}

function Wall({ children, style, label }: { children: ReactNode; style: CSSProperties; label?: string }) {
  return (
    <div className="overflow-hidden">
      <ul className="kw" style={style} aria-label={label} aria-hidden={label ? undefined : true}>
        {children}
      </ul>
    </div>
  )
}
