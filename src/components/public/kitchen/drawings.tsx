import type { ReactNode } from 'react'
import type { ApplianceKind } from '@/lib/applianceKind'

/**
 * One kitchen, drawn in one line weight. Every appliance is drawn at the same scale and stands on y = 340,
 * so the same drawing works in the wall, beside its visit, and next to its neighbours.
 * Fills: w = enamel white, g = pale enamel, y = butter, s = solid turquoise (see .art in index.css).
 * "shut" and "open" swap when the drawing is pointed at.
 */
const FEET = (
  <>
    <rect className="w" x="58" y="328" width="12" height="12" rx="2" />
    <rect className="w" x="170" y="328" width="12" height="12" rx="2" />
  </>
)

const MACHINE: Record<ApplianceKind, ReactNode> = {
  fridge: (
    <>
      {FEET}
      <path className="w" d="M44 98a36 36 0 0 1 36-36h80a36 36 0 0 1 36 36v220a10 10 0 0 1-10 10H54a10 10 0 0 1-10-10z" />
      <path d="M44 142h152" />
      <rect className="w" x="60" y="104" width="7" height="26" rx="3.5" />
      <rect className="s" x="106" y="90" width="28" height="7" rx="3.5" />
      <g className="shut">
        <rect className="w" x="60" y="154" width="7" height="58" rx="3.5" />
        <path className="fine" d="M58 308h124M58 315h124" />
        <g transform="rotate(5 156 184)">
          <rect className="y" x="138" y="164" width="36" height="42" />
          <path className="fine" d="M145 180h22M145 188h22M145 196h13" />
          <circle className="s" cx="156" cy="168" r="4.5" />
        </g>
      </g>
      <g className="open">
        <rect className="g" x="54" y="150" width="132" height="168" rx="8" />
        <path d="M54 196h132M54 240h132M54 280h132" />
        <path className="w" d="M68 196v-24l3-5v-8h10v8l3 5v24z" />
        <rect className="w" x="96" y="168" width="22" height="28" rx="3" />
        <rect className="y" x="130" y="178" width="40" height="18" rx="4" />
        <path className="w" d="M76 222h50c0 12-10 18-25 18s-25-6-25-18z" />
        <rect className="w" x="142" y="212" width="26" height="28" rx="6" />
        <circle className="w" cx="78" cy="273" r="7" />
        <circle className="w" cx="96" cy="273" r="7" />
        <circle className="w" cx="114" cy="273" r="7" />
        <rect className="w" x="62" y="288" width="116" height="24" rx="5" />
        <path d="M108 298h24" />
        <rect className="w" x="22" y="146" width="20" height="178" rx="7" />
      </g>
    </>
  ),
  range: (
    <>
      {FEET}
      <path className="w" d="M50 180v-22a10 10 0 0 1 10-10h120a10 10 0 0 1 10 10v22z" />
      <rect className="g" x="112" y="157" width="32" height="14" rx="4" />
      <circle className="w" cx="160" cy="164" r="6" />
      <circle className="w" cx="178" cy="164" r="6" />
      <path className="fine" d="M160 158v6M178 158v6" />
      <rect className="w" x="44" y="180" width="152" height="148" rx="10" />
      <path d="M44 192h152" />
      <rect className="w" x="58" y="204" width="124" height="88" rx="12" />
      <rect className="w" x="74" y="211" width="92" height="7" rx="3.5" />
      <rect className="g shut" x="78" y="230" width="84" height="48" rx="10" />
      <g className="open">
        <rect className="y" x="78" y="230" width="84" height="48" rx="10" />
        <path d="M78 267h84" />
        <path className="w" d="M96 267c-3-26 51-26 48 0z" />
        <path className="fine" d="M112 250l4 7M124 249l4 7" />
      </g>
      <path d="M44 303h152" />
      <rect className="w" x="102" y="311" width="36" height="6" rx="3" />
    </>
  ),
  microwave: (
    <>
      <rect className="w" x="48" y="102" width="144" height="74" rx="12" />
      <rect className="g" x="60" y="114" width="86" height="50" rx="9" />
      <circle className="w" cx="169" cy="126" r="8" />
      <circle className="w" cx="169" cy="152" r="8" />
      <path d="M169 118v8M169 144v8" />
      <path className="fine" d="M72 128l12-8M72 138l26-18" />
      <path d="M62 176v4M178 176v4" />
    </>
  ),
  dishwasher: (
    <>
      {FEET}
      <rect className="w" x="44" y="188" width="152" height="140" rx="8" />
      <path d="M44 214h152" />
      <circle className="w" cx="62" cy="201" r="4.5" />
      <circle className="w" cx="77" cy="201" r="4.5" />
      <circle className="w" cx="92" cy="201" r="4.5" />
      <rect className="g" x="108" y="196" width="40" height="10" rx="5" />
      <circle className="w" cx="176" cy="201" r="8" />
      <path d="M176 193v8" />
      <g className="shut">
        <rect className="g" x="82" y="224" width="76" height="10" rx="5" />
        <path className="fine" d="M96 304h48M96 311h48M96 318h48" />
      </g>
      <g className="open">
        <rect className="g" x="52" y="214" width="136" height="100" />
        <path d="M60 246h120M60 300h120" />
        <path className="w" d="M68 228h20v12a6 6 0 0 1-6 6h-8a6 6 0 0 1-6-6zM98 228h20v12a6 6 0 0 1-6 6h-8a6 6 0 0 1-6-6zM128 246l4-22h16l4 22z" />
        <circle className="w" cx="84" cy="280" r="20" />
        <circle className="w" cx="104" cy="280" r="20" />
        <circle className="w" cx="124" cy="280" r="20" />
        <circle cx="124" cy="280" r="12" />
        <path className="fine" d="M156 300v-20M164 300v-20M172 300v-20" />
        <rect className="w" x="34" y="310" width="172" height="17" rx="6" />
      </g>
    </>
  ),
  washer: (
    <>
      {FEET}
      <rect className="w" x="44" y="180" width="152" height="148" rx="12" />
      <path d="M44 208h152" />
      <rect className="w" x="55" y="187" width="42" height="14" rx="5" />
      <circle className="s" cx="116" cy="194" r="2.5" />
      <circle className="s" cx="128" cy="194" r="2.5" />
      <circle className="s" cx="140" cy="194" r="2.5" />
      <circle className="w" cx="174" cy="194" r="8.5" />
      <path d="M174 185.5v8" />
      <g className="shut">
        <circle className="w" cx="120" cy="267" r="48" />
        <circle className="g" cx="120" cy="267" r="35" />
        <path className="w" d="M85 268c10-10 20 5 33-3s26-9 37 2a35 35 0 0 1-70 1z" />
        <path className="fine" d="M97 247a30 30 0 0 1 13-9" />
        <rect className="w" x="159" y="257" width="9" height="20" rx="4.5" />
      </g>
      <g className="open">
        <circle className="w" cx="120" cy="267" r="48" />
        <circle className="g" cx="120" cy="267" r="37" />
        <g className="fine">
          <circle cx="120" cy="267" r="3" />
          <circle cx="120" cy="247" r="3" />
          <circle cx="137" cy="257" r="3" />
          <circle cx="137" cy="277" r="3" />
          <circle cx="120" cy="287" r="3" />
          <circle cx="103" cy="277" r="3" />
          <circle cx="103" cy="257" r="3" />
        </g>
        <ellipse className="w" cx="60" cy="267" rx="12" ry="47" />
        <ellipse className="g" cx="58" cy="267" rx="6" ry="34" />
      </g>
    </>
  ),
  dryer: (
    <>
      {FEET}
      <path className="w" d="M50 180v-22a10 10 0 0 1 10-10h120a10 10 0 0 1 10 10v22z" />
      <circle className="w" cx="164" cy="164" r="10" />
      <path d="M164 154v9" />
      <rect className="w" x="62" y="159" width="18" height="10" rx="5" />
      <rect className="w" x="88" y="159" width="18" height="10" rx="5" />
      <rect className="w" x="44" y="180" width="152" height="148" rx="12" />
      <path d="M44 194h152" />
      <g className="shut">
        <rect className="w" x="64" y="206" width="112" height="100" rx="22" />
        <rect className="g" x="76" y="218" width="88" height="76" rx="14" />
        <path d="M102 234c-7 8 7 14 0 22s7 14 0 22M120 234c-7 8 7 14 0 22s7 14 0 22M138 234c-7 8 7 14 0 22s7 14 0 22" />
        <path className="fine" d="M70 246v20" />
      </g>
      <g className="open">
        <rect className="w" x="64" y="206" width="112" height="100" rx="22" />
        <circle className="g" cx="120" cy="256" r="40" />
        <path className="y" d="M108 232h18v22l12 9c8 7-2 19-11 13l-15-10c-3-2-4-5-4-8z" />
        <path d="M108 240h18" />
        <path className="w" d="M88 270c8-6 14 2 20-1l6 12c-8 8-20 4-26-11z" />
        <rect className="w" x="180" y="204" width="16" height="104" rx="7" />
      </g>
    </>
  ),
  pair: (
    <>
      <rect className="w" x="30" y="328" width="10" height="12" rx="2" />
      <rect className="w" x="96" y="328" width="10" height="12" rx="2" />
      <rect className="w" x="134" y="328" width="10" height="12" rx="2" />
      <rect className="w" x="200" y="328" width="10" height="12" rx="2" />
      <rect className="w" x="20" y="188" width="96" height="140" rx="9" />
      <path d="M20 213h96" />
      <rect className="w" x="29" y="194" width="28" height="12" rx="4" />
      <circle className="w" cx="100" cy="200.5" r="7" />
      <path d="M100 193.5v7" />
      <g className="shut">
        <circle className="w" cx="68" cy="266" r="34" />
        <circle className="g" cx="68" cy="266" r="24" />
        <path className="w" d="M44 267c7-7 14 3 23-2s18-6 25 1a24 24 0 0 1-48 1z" />
      </g>
      <g className="open">
        <circle className="w" cx="68" cy="266" r="34" />
        <circle className="g" cx="68" cy="266" r="26" />
        <path className="y" d="M50 270c6-14 16-4 22-10s14 0 14 8-8 16-18 16-18-4-18-14z" />
        <ellipse className="w" cx="28" cy="266" rx="8" ry="33" />
      </g>
      <rect className="w" x="124" y="188" width="96" height="140" rx="9" />
      <path d="M124 213h96" />
      <circle className="w" cx="142" cy="200.5" r="5.5" />
      <circle className="w" cx="161" cy="200.5" r="5.5" />
      <circle className="w" cx="180" cy="200.5" r="5.5" />
      <circle className="s" cx="204" cy="200.5" r="2.5" />
      <rect className="w" x="142" y="222" width="60" height="7" rx="3.5" />
      <rect className="g shut" x="140" y="240" width="64" height="42" rx="9" />
      <g className="open">
        <rect className="y" x="140" y="240" width="64" height="42" rx="9" />
        <path className="w" d="M154 272c-2-20 38-20 36 0z" />
        <path d="M140 272h64" />
      </g>
      <path d="M124 296h96" />
      <rect className="w" x="158" y="307" width="28" height="6" rx="3" />
    </>
  ),
  other: (
    <>
      <path className="w" d="M92 134v-22c0-10 56-10 56 0v22z" />
      <path className="w" d="M72 176v-26a22 22 0 0 1 22-22h52a22 22 0 0 1 22 22v26z" />
      <path className="fine" d="M88 164h50" />
      <rect className="w" x="153" y="144" width="8" height="16" rx="4" />
      <path d="M84 176v4M156 176v4" />
    </>
  ),
}

/** The part of the drawing that is only the shut machine, for the pages of visits; an open door may reach outside it. */
const CUT: Record<ApplianceKind, [x: number, y: number, w: number, h: number]> = {
  fridge: [42, 58, 158, 282],
  range: [42, 144, 156, 196],
  microwave: [46, 98, 148, 82],
  dishwasher: [42, 186, 158, 154],
  washer: [42, 176, 156, 164],
  dryer: [42, 144, 156, 196],
  pair: [18, 184, 204, 156],
  other: [70, 100, 100, 80],
}

const COUNTER = <rect className="w" x="1" y="180" width="238" height="8" rx="2" />

/** Cabinet fronts beside a machine: butter, not enamel, so the machine stands out. */
function Cabinet({ x, w, knob }: { x: number; w: number; knob: number }) {
  return (
    <>
      <rect x={x} y="188" width={w} height="140" />
      <path d={`M${x + 5} 328v12M${x + w - 5} 328v12`} />
      <rect className="fine" x={x + 7} y="197" width={w - 14} height="121" rx="4" />
      <circle className="s" cx={knob} cy="224" r="3" />
    </>
  )
}

const SIDES = (
  <>
    <Cabinet x={2} w={42} knob={32} />
    <Cabinet x={196} w={42} knob={208} />
  </>
)

const BASE = (
  <>
    <Cabinet x={2} w={118} knob={104} />
    <Cabinet x={120} w={118} knob={136} />
  </>
)

/** What stands behind, above and on top of each machine on the kitchen wall. */
const AROUND: Record<ApplianceKind, { behind?: ReactNode; front?: ReactNode }> = {
  fridge: {
    behind: (
      <>
        <path className="g" d="M116 38C98 34 90 20 88 8c15 3 26 14 28 30zM124 38c18-4 26-18 28-30-15 3-26 14-28 30z" />
        <path className="g" d="M120 38c-12-14-11-27 0-37 11 10 12 23 0 37z" />
        <path className="w" d="M99 36h42l-5 26h-32z" />
      </>
    ),
  },
  range: {
    behind: (
      <>
        {SIDES}
        <rect className="w" x="1" y="180" width="43" height="8" rx="2" />
        <rect className="w" x="196" y="180" width="43" height="8" rx="2" />
        <path className="w" d="M100-20h40v56h-40z" />
        <path className="w" d="M100 36h40l46 40H54z" />
        <rect className="w" x="50" y="76" width="140" height="12" rx="3" />
        <path className="fine" d="M100 26h40" />
      </>
    ),
    front: (
      <>
        <path className="open" d="M42 142c-6-8 6-12 0-20M52 137c-6-8 6-12 0-20" />
        <path className="w" d="M62 166l-16-15 6-6 14 9" />
        <path d="M66 150c-2-28 38-28 36 0" />
        <path className="w" d="M60 180c-3-24 9-36 24-36s27 12 24 36z" />
        <circle className="w" cx="84" cy="140" r="4.5" />
      </>
    ),
  },
  microwave: {
    behind: (
      <>
        {BASE}
        {COUNTER}
        <path d="M44-20v86h152v-86M120-20v86" />
        <circle className="s" cx="110" cy="50" r="3" />
        <circle className="s" cx="130" cy="50" r="3" />
      </>
    ),
  },
  dishwasher: {
    behind: (
      <>
        {SIDES}
        {COUNTER}
        <rect className="g" x="48" y="12" width="144" height="102" rx="4" />
        <path d="M120 12v50M48 40h144" />
        <path
          className="w"
          d="M50 62v40q11.7 10 23.3 0q11.7 10 23.3 0q11.7 10 23.4 0q11.7 10 23.3 0q11.7 10 23.4 0q11.7 10 23.3 0V62z"
        />
        <path className="fine" d="M73 66v36M97 66v36M120 66v36M143 66v36M167 66v36" />
        <path d="M42 62h156" />
        <rect className="w" x="40" y="114" width="160" height="7" rx="2" />
        <path d="M170 180v-28a12 12 0 0 1 24 0v5M170 166h-12" />
        <circle className="w" cx="72" cy="158" r="19" />
        <circle className="w" cx="88" cy="158" r="19" />
        <circle className="w" cx="104" cy="158" r="19" />
        <circle className="fine" cx="104" cy="158" r="11" />
        <path d="M46 180l-3-16M130 180l3-16M45 173h86" />
      </>
    ),
  },
  washer: {
    behind: (
      <>
        <rect className="w" x="1" y="86" width="238" height="7" rx="2" />
        <path d="M22 93v12M218 93v12" />
        <rect className="w" x="30" y="36" width="38" height="50" rx="2" />
        <circle className="y" cx="49" cy="58" r="11" />
        <path className="fine" d="M38 76h22" />
        <rect className="w" x="88" y="42" width="12" height="10" rx="2" />
        <rect className="w" x="82" y="52" width="24" height="34" rx="6" />
        <rect className="g" x="130" y="72" width="70" height="14" rx="6" />
        <rect className="w" x="134" y="58" width="64" height="14" rx="6" />
        <rect className="y" x="132" y="44" width="66" height="14" rx="6" />
        <path className="w" d="M78 144c2-16 20-18 28-6 6-14 28-12 30 1 8-6 20-3 20 5z" />
        <path className="w" d="M72 150h96l-8 30H80z" />
        <path className="fine" d="M90 159v11M103 159v11M116 159v11M129 159v11M142 159v11" />
        <rect className="w" x="66" y="143" width="108" height="8" rx="4" />
      </>
    ),
  },
  dryer: {
    behind: (
      <>
        <rect className="w" x="1" y="86" width="238" height="7" rx="2" />
        <path d="M218 93v12M22 93v12M22 101h196" />
        <path className="w" d="M36 86c2-18 16-26 34-26h22v26z" />
        <path d="M52 62c2-14 12-19 26-17 9 1 13 6 13 15" />
        <path className="w" d="M140 86V52c0-5 40-5 40 0v34z" />
        <rect className="g" x="136" y="40" width="48" height="10" rx="4" />
        <path className="fine" d="M150 60v18M160 60v18M170 60v18" />
        <path className="w" d="M46 101h38v40H46z" />
        <path className="fine" d="M46 131h38M46 126h38" />
        <path className="y" d="M112 101h12v20l8 6c6 5-1 13-7 9l-10-7c-2-1-3-4-3-6z" />
        <path className="y" d="M140 101h12v20l8 6c6 5-1 13-7 9l-10-7c-2-1-3-4-3-6z" />
        <path className="w" d="M176 101h30v32h-30z" />
      </>
    ),
  },
  pair: {
    behind: (
      <>
        <rect className="w" x="8" y="180" width="224" height="8" rx="2" />
        <path d="M120-20v50" />
        <path className="y" d="M110 66a10 9 0 0 0 20 0z" />
        <path className="w" d="M82 66c0-24 17-36 38-36s38 12 38 36z" />
        <circle className="y" cx="64" cy="147" r="10" />
        <circle className="y" cx="84" cy="147" r="10" />
        <circle className="y" cx="74" cy="138" r="10" />
        <path className="w" d="M44 152h60c0 17-12 28-30 28s-30-11-30-28z" />
        <path d="M180 144c20-4 20 26 2 28" />
        <path className="w" d="M150 152l-14-12-4 5 17 21" />
        <path className="w" d="M146 180l5-44h28l5 44z" />
        <path className="w" d="M151 136c0-14 28-14 28 0z" />
        <circle className="w" cx="165" cy="122" r="4" />
      </>
    ),
  },
  other: {
    behind: (
      <>
        {BASE}
        {COUNTER}
        <circle className="w" cx="120" cy="50" r="34" />
        <path d="M120 50V30M120 50l13 8" />
        <path className="fine" d="M120 22v5M120 73v5M92 50h5M143 50h5" />
      </>
    ),
  },
}

/** One stretch of the kitchen wall with one machine in it, floor to ceiling. */
export function Bay({ kind }: { kind: ApplianceKind }) {
  const { behind, front } = AROUND[kind]
  return (
    <svg viewBox="0 -13 240 354" className="art block h-auto w-full" aria-hidden="true" focusable="false">
      {behind}
      {MACHINE[kind]}
      {front}
    </svg>
  )
}

/** Only the machine, at the same scale for every kind, standing on the line below it. */
export function Machine({ kind, scale = 0.6 }: { kind: ApplianceKind; scale?: number }) {
  const [x, y, w, h] = CUT[kind]
  return (
    <svg
      viewBox={`${x} ${y} ${w} ${h}`}
      width={Math.round(w * scale)}
      height={Math.round(h * scale)}
      className="art block h-auto max-w-full overflow-visible"
      aria-hidden="true"
      focusable="false"
    >
      {MACHINE[kind]}
    </svg>
  )
}

const GLYPH: Record<ApplianceKind, ReactNode> = {
  fridge: <path d="M10 10a6 6 0 0 1 6-6h8a6 6 0 0 1 6 6v23a2 2 0 0 1-2 2H12a2 2 0 0 1-2-2zM10 15h20M14.5 9.5v2.5M14.5 19v6M14 35v2M26 35v2" />,
  range: (
    <>
      <path d="M9 11V6h22v5M7 13a2 2 0 0 1 2-2h22a2 2 0 0 1 2 2v20a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2zM7 17h26M14 20.5h12" />
      <rect x="12.5" y="24" width="15" height="7" rx="2" />
    </>
  ),
  microwave: (
    <>
      <rect x="4" y="10" width="32" height="21" rx="3" />
      <rect x="8" y="14" width="17" height="13" rx="2" />
      <circle cx="30.5" cy="17" r="1.6" />
      <circle cx="30.5" cy="24" r="1.6" />
    </>
  ),
  dishwasher: (
    <>
      <rect x="7" y="6" width="26" height="29" rx="2.5" />
      <path d="M7 13h26M11 9.5h4M25 9.5h4" />
      <circle cx="20" cy="24" r="7" />
      <circle cx="20" cy="24" r="3.6" />
    </>
  ),
  washer: (
    <>
      <rect x="7" y="5" width="26" height="30" rx="2.5" />
      <path d="M7 12h26M11 8.5h6M12.5 24.5c3-3 5 1.5 8-.5s5-1.5 7 .5" />
      <circle cx="20" cy="23.5" r="7.7" />
      <circle cx="28.5" cy="8.5" r="1" />
    </>
  ),
  dryer: (
    <>
      <path d="M9 11V6h22v5" />
      <rect x="7" y="11" width="26" height="24" rx="2.5" />
      <rect x="11.5" y="15.5" width="17" height="15" rx="4" />
      <path d="M17.5 19c-1.5 2 1.5 3 0 5s1 2.5 0 3.5M22.5 19c-1.5 2 1.5 3 0 5s1 2.5 0 3.5" />
    </>
  ),
  pair: (
    <>
      <path d="M2 10h36" />
      <rect x="4" y="10" width="14.5" height="25" rx="2" />
      <rect x="21.5" y="10" width="14.5" height="25" rx="2" />
      <circle cx="11.25" cy="24" r="4.3" />
      <path d="M4 15.5h14.5M21.5 15.5H36M25 19.5h7.5" />
      <rect x="25" y="23" width="7.5" height="5.5" rx="1.5" />
    </>
  ),
  other: <path d="M12 15V9.5c0-2.5 16-2.5 16 0V15M6 32V21a6 6 0 0 1 6-6h16a6 6 0 0 1 6 6v11zM11 27h13M29 21v4M10 32v2M30 32v2" />,
}

/** The same machines reduced to a few lines, for small places. */
export function ApplianceGlyph({ kind, className = 'h-10 w-10' }: { kind: ApplianceKind; className?: string }) {
  return (
    <svg
      viewBox="0 0 40 40"
      className={`fill-none stroke-primary ${className}`}
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {GLYPH[kind]}
    </svg>
  )
}
