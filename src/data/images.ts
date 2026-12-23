import { asset } from '@/lib/asset'

/**
 * Every photo on the site, in one place. Replace a file in public/images to change it everywhere.
 * All photos: Unsplash License (free for commercial use). Credits: README.md → "Photography".
 */
export interface SiteImage {
  src: string
  srcSet?: string
  alt: string
}

export const images = {
  kitchen: {
    src: asset('/images/kitchen-1600.webp'),
    srcSet: `${asset('/images/kitchen-900.webp')} 900w, ${asset('/images/kitchen-1600.webp')} 1600w`,
    alt: 'A sunlit kitchen with an electric range, pale green cabinets and a bowl of lemons on a round table',
  },
  laundry: {
    src: asset('/images/laundry-1080.webp'),
    srcSet: `${asset('/images/laundry-600.webp')} 600w, ${asset('/images/laundry-1080.webp')} 1080w`,
    alt: 'A white washing machine with a plant and a soap bottle standing on top of it, beside a low shelf',
  },
} satisfies Record<string, SiteImage>
