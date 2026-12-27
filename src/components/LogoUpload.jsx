import { useState } from 'react'

const TYPES = ['image/png', 'image/jpeg', 'image/svg+xml']

export default function LogoUpload({ logo, onChange }) {
  const [error, setError] = useState('')

  function pick(e) {
    const file = e.target.files[0]
    e.target.value = ''
    if (!file) return
    if (!TYPES.includes(file.type)) return setError('Choose a PNG, JPG or SVG image.')
    if (file.size > 2 * 1024 * 1024) return setError('Choose an image smaller than 2 MB.')
    const reader = new FileReader()
    reader.onload = () => { setError(''); onChange(reader.result) }
    reader.onerror = () => setError('That file could not be read. Try another one.')
    reader.readAsDataURL(file)
  }

  return (
    <div>
      <label className="block">Institution logo
        <input type="file" accept={TYPES.join(',')} onChange={pick} className="mt-1 block w-full text-sm" />
      </label>
      {error && <p role="alert" className="mt-1 text-red-700">{error}</p>}
      {logo && <button type="button" onClick={() => onChange('')} className="mt-1 text-accent underline">Remove logo</button>}
    </div>
  )
}
