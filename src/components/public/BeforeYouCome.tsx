import { images } from '@/data/images'

/** What to do before the technician arrives. Plain and honest: edit the lines here. */
const STEPS = [
  {
    title: 'Put the address and the brand in the message',
    body: 'The form has no separate line for them. Add the street address, the appliance brand and what the machine is doing.',
  },
  {
    title: 'The office contacts you',
    body: 'Someone checks the address and the time with you. Until then your request is pending.',
  },
  {
    title: 'Clear a path to the machine',
    body: 'Move what is on top of it and in front of it, so it can be pulled out.',
  },
  {
    title: 'Hear the quote first',
    body: 'The technician looks at the machine and quotes the repair before starting it. You decide whether to go ahead.',
  },
]

export function BeforeYouCome() {
  return (
    <section id="before" aria-labelledby="before-title" className="scroll-mt-[65px] bg-band">
      <div className="wrap grid grid-cols-1 gap-x-10 gap-y-10 py-16 sm:py-20 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:gap-x-20 lg:py-24">
        <img
          src={images.laundry.src}
          srcSet={images.laundry.srcSet}
          sizes="(min-width: 1024px) 800px, 92vw"
          width={1080}
          height={900}
          alt={images.laundry.alt}
          loading="lazy"
          className="order-last aspect-[6/5] w-full self-stretch rounded-xl object-cover object-right sm:aspect-[2/1] sm:object-[right_18%] lg:order-none lg:aspect-auto lg:h-full lg:object-right"
        />
        <div>
          <h2 id="before-title" className="title">
            Before we come
          </h2>
          <ol className="mt-8 border-b border-primary/35 lg:mt-10">
            {STEPS.map((s, i) => (
              <li key={s.title} className="grid grid-cols-[2.75rem_minmax(0,1fr)] gap-x-3 border-t border-primary/35 py-6 sm:grid-cols-[4rem_minmax(0,1fr)]">
                <span aria-hidden="true" className="pt-1 font-display text-[40px] font-semibold leading-none text-primary sm:text-[48px]">
                  {i + 1}
                </span>
                <div>
                  <h3 className="text-balance text-[22px] leading-[1.15] sm:text-[24px]">{s.title}</h3>
                  <p className="mt-1.5 max-w-[34rem] text-pretty text-[17px] text-ink-muted">{s.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
