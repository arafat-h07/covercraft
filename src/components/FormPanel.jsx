import Customize from './Customize.jsx'
import LogoUpload from './LogoUpload.jsx'
import { sections, labelFor } from '../utils/fields.js'

const box = 'mt-1 w-full rounded-md border border-line bg-white px-3 py-2'

export default function FormPanel({ data, update, template }) {
  return (
    <aside className="border-line bg-white lg:overflow-y-auto lg:border-r">
      {sections.map((section, i) => (
        <details key={section.title} open={i === 0} className="border-b border-line px-5 py-4">
          <summary className="cursor-pointer font-semibold">{section.title}</summary>
          <div className="mt-3 space-y-3">
            {section.fields.map(([key, label, o]) => {
              if (o.type === 'checkbox') return (
                <label key={key} className="flex items-center gap-2">
                  <input type="checkbox" checked={data[key]} onChange={(e) => update(key, e.target.checked)} /> {label}
                </label>
              )
              const props = { value: data[key], onChange: (e) => update(key, e.target.value), className: box }
              return (
                <label key={key} className="block">
                  {labelFor(key, label, data.docType)}
                  {!o.required && !o.choices && <span className="text-muted"> (optional)</span>}
                  {o.choices
                    ? <select {...props}>{o.choices.map((c) => <option key={c}>{c}</option>)}</select>
                    : <input {...props} type={o.type || 'text'} maxLength={o.max || 100} />}
                </label>
              )
            })}
            {i === 0 && <LogoUpload logo={data.logo} onChange={(v) => update('logo', v)} />}
          </div>
        </details>
      ))}
      <Customize data={data} update={update} template={template} />
    </aside>
  )
}
