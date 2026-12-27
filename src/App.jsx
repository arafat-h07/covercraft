import { useState } from 'react'
import Header from './components/Header.jsx'
import FormPanel from './components/FormPanel.jsx'
import Preview from './components/Preview.jsx'
import { templates } from './templates'
import { emptyForm, sections, labelFor } from './utils/fields.js'

export default function App() {
  const [templateId, setTemplateId] = useState(templates[0].id)
  const [data, setData] = useState(emptyForm)
  const update = (key, value) => setData((d) => ({ ...d, [key]: value }))
  const reset = () => window.confirm('Clear everything you entered?') && setData(emptyForm)
  const template = templates.find((t) => t.id === templateId)

  const [busy, setBusy] = useState(false)

  async function download() {
    const missing = sections.flatMap((s) => s.fields)
      .filter(([key, , o]) => o.required && !data[key].trim())
      .map(([key, label]) => labelFor(key, label, data.docType))
    if (missing.length && !window.confirm(`Still empty: ${missing.join(', ')}. Download anyway?`)) return
    setBusy(true)
    try {
      const { exportPdf } = await import('./utils/exportPdf.js')
      await exportPdf(`${data.studentId} ${data.title || 'cover-page'}`)
    } catch {
      window.alert('The PDF could not be created. Try again, or use a smaller PNG logo.')
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="flex min-h-dvh flex-col lg:h-dvh">
      <Header templateId={templateId} onTemplateChange={setTemplateId} onReset={reset} onDownload={download} busy={busy} />
      <main className="grid flex-1 grid-cols-1 lg:min-h-0 lg:grid-cols-[26rem_1fr]">
        <FormPanel data={data} update={update} template={template} />
        <Preview template={template} data={data} />
      </main>
    </div>
  )
}
