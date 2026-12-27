import { details, Person, Footer, Logo, Svg } from './shared.jsx'

const C = 'var(--primary)'

export const ArcDecor = () => (
  <Svg>
    <path d="M250 0C300 180 600 80 794 330V0Z" fill={C} />
    <path d="M200 0C270 220 610 110 794 380" fill="none" stroke="var(--secondary)" strokeWidth="6" />
  </Svg>
)

export default function Arc({ data }) {
  const t = details(data)
  return (
    <div className="flex flex-1 flex-col gap-8 text-lg leading-snug">
      <div className="absolute -top-44 left-0"><Logo src={data.logo} className="h-28 w-36" /></div>
      <header className="max-w-[500px]"><h1 className="text-3xl font-bold">{t.university}</h1><p className="text-xl">{t.department}</p></header>
      <section className="my-8"><p className="text-2xl font-semibold" style={{ color: C }}>{t.kind}</p><h2 className="mt-2 text-6xl font-bold leading-none">{t.title}</h2></section>
      <div>{t.course.map(([k, v]) => <p key={k}><b>{k}:</b> {v}</p>)}</div>
      <div className="grid grid-cols-2 gap-8 border-t-4 pt-5" style={{ borderColor: C }}><Person heading="Submitted by" lines={t.by} color={C} /><Person heading="Submitted to" lines={t.to} color={C} /></div>
      <Footer date={t.date} signature={data.signature} />
    </div>
  )
}
