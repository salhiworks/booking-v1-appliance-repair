import { Link } from 'react-router-dom'
import { useBusinessIdentity } from '@/hooks/useBusiness'
import { useWeek } from '@/hooks/useWeek'
import { mapsHref, telHref } from '@/lib/links'
import { SITE } from '@/config'
import { BrandMark } from './BrandMark'

/** One sheet of turquoise enamel. The contact links, the hours and the owner's sign-in link come from the dashboard. */
export function Footer() {
  const { groups } = useWeek()
  const { name, phone, email, address } = useBusinessIdentity()
  const link = 'inline-flex min-h-[44px] items-center underline decoration-on-primary/50 underline-offset-4 hover:decoration-on-primary'
  return (
    <footer className="site-footer bg-primary text-on-primary">
      <div className="floor" aria-hidden="true" />
      <div className="wrap pb-8 pt-14 sm:pt-16">
        <div className="flex items-center gap-4 sm:gap-5">
          <BrandMark className="h-12 w-12 shrink-0 sm:h-16 sm:w-16" />
          <p className="text-balance break-words pt-[0.14em] font-display text-[28px] font-semibold leading-[1.05] sm:text-[40px]">{name || SITE.fallbackName}</p>
        </div>
        <div className="mt-10 grid grid-cols-1 gap-x-10 gap-y-6 text-[16px] sm:grid-cols-2 lg:grid-cols-[1.2fr_1fr_1.3fr]">
          <div>
            {address && (
              <a href={mapsHref(address)} target="_blank" rel="noreferrer" className="block max-w-[20rem] text-pretty break-words py-[9px] underline decoration-on-primary/50 underline-offset-4 hover:decoration-on-primary">
                {address}
                <span className="sr-only"> (opens Google Maps in a new tab)</span>
              </a>
            )}
          </div>
          <div className="flex flex-col items-start">
            {phone && (
              <a href={telHref(phone)} className={`tnum ${link}`}>
                {phone}
              </a>
            )}
            {email && (
              <a href={`mailto:${email}`} className={`${link} break-all`}>
                {email}
              </a>
            )}
          </div>
          <ul className="space-y-1.5 sm:pt-2.5">
            {groups.map((g) => (
              <li key={g.label} className="flex flex-wrap justify-between gap-x-4 sm:max-w-[22rem]">
                <span>{g.label}</span> <span className="tnum">{g.hours}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="mt-10 flex flex-wrap items-center justify-between gap-x-6 border-t border-on-primary/35 pt-4 text-[15px]">
          <p>
            © {new Date().getFullYear()} {name || SITE.fallbackName}
          </p>
          <Link to="/admin" className="inline-flex min-h-[44px] items-center underline-offset-4 hover:underline">
            Owner sign-in
          </Link>
        </div>
      </div>
    </footer>
  )
}
