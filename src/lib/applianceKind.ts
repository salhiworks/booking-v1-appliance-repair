import type { Service } from '@/types/database'

/** The drawings the kitchen has. A visit is matched to one by the words in its name, so the owner never picks an icon. */
export type ApplianceKind = 'fridge' | 'range' | 'microwave' | 'dishwasher' | 'washer' | 'dryer' | 'pair' | 'other'

const WORDS: [ApplianceKind, RegExp][] = [
  ['dishwasher', /dish\s?-?\s?wash\w*/g],
  ['microwave', /microwave(\s+oven)?/g],
  ['fridge', /refrigerator|fridge|freezer|ice\s?-?maker|wine cooler/g],
  ['range', /oven|range|stove|cook\s?-?top|\bhob\b|burner/g],
  ['dryer', /dryer|drier|tumble/g],
  ['washer', /washer|washing machine|laundry/g],
]

export function applianceKind(name: string): ApplianceKind {
  let text = name.toLowerCase()
  if (/\b(two|three|four|2|3|4|multi\w*|several|both)\b/.test(text) && /applianc|machine/.test(text)) return 'pair'
  const found: ApplianceKind[] = []
  for (const [kind, re] of WORDS) {
    // Remove each match, so "dishwasher" is never read as "washer" as well.
    const rest = text.replace(re, ' ')
    if (rest !== text) found.push(kind)
    text = rest
  }
  return found.length > 1 ? 'pair' : found[0] ?? 'other'
}

/** Left to right along the wall: the kitchen first, then the laundry, then everything else. */
const WALL_ORDER: ApplianceKind[] = ['fridge', 'range', 'microwave', 'dishwasher', 'washer', 'dryer', 'pair', 'other']

export function alongTheWall(services: Service[]): { service: Service; kind: ApplianceKind }[] {
  return services
    .map((service) => ({ service, kind: applianceKind(service.name) }))
    .sort((a, b) => WALL_ORDER.indexOf(a.kind) - WALL_ORDER.indexOf(b.kind))
}
