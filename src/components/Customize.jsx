const box = 'mt-1 w-full rounded-md border border-line bg-white px-3 py-2'
const fonts = [['EB Garamond', '"EB Garamond", serif'], ['Source Sans', '"Source Sans 3 Variable", sans-serif'],
  ['Times New Roman', '"Times New Roman", serif'], ['Arial', 'Arial, sans-serif']]

export default function Customize({ data, update, template }) {
  const select = (key, label, options) => (
    <label className="block">{label}
      <select className={box} value={data[key]} onChange={(e) => update(key, e.target.value)}>
        {options.map(([text, value]) => <option key={text} value={value}>{text}</option>)}
      </select>
    </label>
  )
  const check = (key, label) => (
    <label className="flex items-center gap-2">
      <input type="checkbox" checked={data[key]} onChange={(e) => update(key, e.target.checked)} /> {label}
    </label>
  )

  return (
    <details className="border-b border-line px-5 py-4">
      <summary className="cursor-pointer font-semibold">Customize</summary>
      <div className="mt-3 space-y-3">
        <div className="flex gap-6">
          {['Primary', 'Secondary'].map((name, i) => (
            <label key={name} className="flex items-center gap-2">{name}
              <input type="color" value={data[name.toLowerCase()] || template.colors[i]} onChange={(e) => update(name.toLowerCase(), e.target.value)} />
            </label>
          ))}
        </div>
        <button type="button" className="text-accent underline" onClick={() => { update('primary', ''); update('secondary', '') }}>Use template colors</button>
        {select('font', 'Font', [['Template default', ''], ...fonts])}
        {select('align', 'Text alignment', [['Template default', ''], ['Left', 'left'], ['Center', 'center']])}
        {select('border', 'Extra border', [['None', ''], ['Single line', 'solid'], ['Double line', 'double']])}
        <label className="block">Logo size
          <input type="range" min="0.7" max="1.2" step="0.05" value={data.logoScale} onChange={(e) => update('logoScale', Number(e.target.value))} className="w-full" />
        </label>
        {check('decor', 'Show background decoration')}
        {check('watermark', 'Show logo as watermark')}
      </div>
    </details>
  )
}
