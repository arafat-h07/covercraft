import { Download, RotateCcw } from 'lucide-react'
import { templates } from '../templates'

const button = 'inline-flex items-center gap-2 rounded-md px-3 py-2 font-semibold disabled:cursor-not-allowed disabled:opacity-50'

export default function Header({ templateId, onTemplateChange, onReset, onDownload, busy }) {
  return (
    <header className="flex flex-wrap items-center gap-3 border-b border-line bg-white px-4 py-3">
      <span className="mr-auto text-xl font-bold">CoverCraft</span>
      <label className="flex items-center gap-2 text-muted">
        Template
        <select
          value={templateId}
          onChange={(e) => onTemplateChange(e.target.value)}
          className="rounded-md border border-line bg-white px-2 py-2 text-ink"
        >
          {templates.map((t) => <option key={t.id} value={t.id}>{t.name}</option>)}
        </select>
      </label>
      <button onClick={onReset} className={`${button} border border-line`}>
        <RotateCcw size={16} aria-hidden /> Reset
      </button>
      <button onClick={onDownload} disabled={busy} className={`${button} bg-accent text-white`}>
        <Download size={16} aria-hidden /> {busy ? 'Creating PDF' : 'Download PDF'}
      </button>
    </header>
  )
}
