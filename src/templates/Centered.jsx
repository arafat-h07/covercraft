import { details, Person, Footer, Logo, Svg } from './shared.jsx'

const NAVY = 'var(--primary)', GOLD = 'var(--secondary)', ROSE = NAVY, LEAF = GOLD

export const HeritageDecor = () => (
  <Svg>
    <g fill="none"><rect x="24" y="24" width="746" height="1075" stroke={NAVY} strokeWidth="6" /><rect x="38" y="38" width="718" height="1047" stroke={GOLD} strokeWidth="2" /></g>
    {['translate(38 38)', 'translate(756 38) scale(-1 1)', 'translate(38 1085) scale(1 -1)', 'translate(756 1085) scale(-1 -1)'].map((p) => (
      <g key={p} transform={p} fill="none" stroke={GOLD} strokeWidth="2"><path d="M0 60Q50 50 60 0M0 36Q30 30 36 0" /><circle cx="14" cy="14" r="5" fill={NAVY} /></g>
    ))}
  </Svg>
)

export function Heritage({ data }) {
  const t = details(data)
  return (
    <div className="flex flex-1 flex-col items-center gap-7 text-lg leading-snug">
      <Logo src={data.logo} className="h-32 w-48" />
      <header><h1 className="text-4xl font-semibold" style={{ color: NAVY }}>{t.university}</h1><p className="mt-1 text-2xl">{t.department}</p></header>
      <section className="my-4">
        <p className="text-2xl italic" style={{ color: GOLD }}>{t.kind}</p>
        <p className="mt-1">on</p>
        <h2 className="text-4xl font-semibold">{t.title}</h2>
      </section>
      <div>{t.course.map(([k, v]) => <p key={k}>{k}: {v}</p>)}</div>
      <div className="grid w-full grid-cols-2 gap-10"><Person heading="Submitted by" lines={t.by} color={NAVY} /><Person heading="Submitted to" lines={t.to} color={NAVY} /></div>
      <Footer date={t.date} signature={data.signature} />
    </div>
  )
}

const sprig = 'M0 0C40-30 70-80 80-150M20-20q35 5 45-20q-30-8-45 20M45-58q-38-5-42-35q34 2 42 35M63-95q32-2 36-33q-30 4-36 33'

export const BloomDecor = () => (
  <Svg>
    <rect width="794" height="1123" fill="#fbf7f2" />
    <path d="M60 360V250C60 60 250 36 397 36S734 60 734 250V360" fill="none" stroke={ROSE} strokeWidth="2" />
    <g fill="none" stroke={LEAF} strokeWidth="2"><path d={sprig} transform="translate(30 1095)" /><path d={sprig} transform="translate(764 1095) scale(-1 1)" /></g>
  </Svg>
)

export function Bloom({ data }) {
  const t = details(data)
  return (
    <div className="flex flex-1 flex-col items-center gap-7 text-lg leading-snug">
      <Logo src={data.logo} className="h-28 w-40" />
      <header className="px-8"><h1 className="text-4xl" style={{ color: ROSE }}>{t.university}</h1><p className="mt-1 text-xl">{t.department}</p></header>
      <section className="mt-8"><p className="text-2xl italic">{t.kind}</p><h2 className="mt-2 text-5xl leading-tight" style={{ color: ROSE }}>{t.title}</h2></section>
      <div>{t.course.map(([k, v]) => <p key={k}>{k}: {v}</p>)}</div>
      <div className="grid w-full grid-cols-2 gap-6">
        {[['Submitted by', t.by], ['Submitted to', t.to]].map(([h, l]) => <div key={h} className="min-w-0 rounded-t-full border bg-white px-3 pb-5 pt-10" style={{ borderColor: ROSE }}><Person heading={h} lines={l} color={ROSE} /></div>)}
      </div>
      <Footer date={t.date} signature={data.signature} />
    </div>
  )
}
