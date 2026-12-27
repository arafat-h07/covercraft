import { details, Person, Footer, Logo, Svg } from './shared.jsx'

const C = 'var(--primary)'

export const BlueprintDecor = () => (
  <Svg>
    <defs><pattern id="grid" width="24" height="24" patternUnits="userSpaceOnUse"><path d="M24 0H0V24" fill="none" stroke={C} strokeOpacity=".09" /></pattern></defs>
    <rect width="794" height="1123" fill="url(#grid)" />
    <path d="M28 72V28H72M722 28H766V72M766 1051V1095H722M72 1095H28V1051" fill="none" stroke="var(--secondary)" strokeWidth="3" />
  </Svg>
)

export default function Blueprint({ data }) {
  const t = details(data)
  return (
    <div className="flex flex-1 flex-col gap-8 text-lg leading-snug">
      <header className="flex items-center justify-between gap-6">
        <div className="min-w-0"><h1 className="text-3xl font-bold" style={{ color: C }}>{t.university}</h1><p className="text-xl">{t.department}</p></div>
        <Logo src={data.logo} className="h-24 w-32 shrink-0" />
      </header>
      <section className="mt-14">
        {data.number.trim() && <p className="break-all text-8xl font-bold" style={{ color: C }}>{data.number}</p>}
        <p className="text-2xl">{data.docType}</p>
        <h2 className="mt-3 text-4xl font-bold leading-tight">{t.title}</h2>
      </section>
      <dl className="border-2 bg-white" style={{ borderColor: C }}>
        {t.course.map(([k, v]) => <div key={k} className="flex border-b last:border-0" style={{ borderColor: C }}><dt className="w-40 shrink-0 border-r px-3 py-2 font-semibold" style={{ borderColor: C }}>{k}</dt><dd className="min-w-0 px-3 py-2">{v}</dd></div>)}
      </dl>
      <div className="grid grid-cols-2 gap-8"><Person heading="Submitted by" lines={t.by} color={C} /><Person heading="Submitted to" lines={t.to} color={C} /></div>
      <Footer date={t.date} signature={data.signature} />
    </div>
  )
}
