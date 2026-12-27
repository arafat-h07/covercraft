import { details, Person, Footer, Logo, Svg } from './shared.jsx'

const C = 'var(--primary)'

export const SpineDecor = ({ data }) => (
  <>
    <Svg><rect width="170" height="1123" fill={C} /><rect x="178" width="3" height="1123" fill="var(--secondary)" /></Svg>
    {data.logo && <div className="absolute left-5 top-14 rounded-full bg-white p-4"><Logo src={data.logo} className="h-24 w-24" /></div>}
  </>
)

export default function Spine({ data }) {
  const t = details(data)
  return (
    <div className="flex flex-1 flex-col gap-10 text-lg leading-snug">
      <header><h1 className="text-4xl font-semibold">{t.university}</h1><p className="mt-2 text-2xl">{t.department}</p></header>
      <section className="mt-12">
        <p className="text-2xl" style={{ color: C }}>{t.kind}</p>
        <h2 className="mt-2 text-5xl font-semibold leading-tight">{t.title}</h2>
      </section>
      <dl className="border-t-2 pt-4" style={{ borderColor: C }}>
        {t.course.map(([k, v]) => <div key={k} className="flex gap-3"><dt className="w-32 shrink-0 font-semibold">{k}</dt><dd className="min-w-0">{v}</dd></div>)}
      </dl>
      <Person heading="Submitted by" lines={t.by} color={C} />
      <Person heading="Submitted to" lines={t.to} color={C} />
      <Footer date={t.date} signature={data.signature} />
    </div>
  )
}
