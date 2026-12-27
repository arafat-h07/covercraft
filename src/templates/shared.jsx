import { formatDate } from '../utils/fields.js'

export function details(d) {
  const or = (value, hint) => value.trim() || <span className="text-gray-400/60" style={{ visibility: 'var(--ph, visible)' }}>{hint}</span>
  const opt = (label, value) => value.trim() && `${label}: ${value}`
  const lab = d.docType === 'Lab Report'
  return {
    university: or(d.university, 'University name'),
    department: or(d.department, 'Department name'),
    title: or(d.title, lab ? 'Experiment name' : 'Assignment title'),
    kind: `${d.docType}${d.number.trim() ? ` No. ${d.number}` : ''}`,
    course: [['Course', or(d.courseName, 'Course name')], ['Course code', or(d.courseCode, 'Course code')],
      ...(d.session.trim() ? [['Session', d.session]] : [])],
    by: [or(d.studentName, 'Student name'), <>ID: {or(d.studentId, 'Student ID')}</>,
      opt(d.batchLabel.trim() || 'Batch', d.batch), opt('Section', d.section), d.studentDept],
    to: [or(d.teacherName, 'Teacher’s name'), d.designation, d.teacherDept],
    date: formatDate(d.date),
  }
}

export function Person({ heading, lines, color }) {
  const [name, ...rest] = lines
  return (
    <div className="min-w-0">
      <h3 className="mb-2 text-xl font-semibold" style={{ color }}>{heading}</h3>
      <p className="text-xl font-semibold">{name}</p>
      {rest.filter(Boolean).map((line, i) => <p key={i}>{line}</p>)}
    </div>
  )
}

export function Footer({ date, signature }) {
  return (
    <footer className="mt-auto flex w-full items-end justify-between gap-8">
      <p>{date && `Date of submission: ${date}`}</p>
      {signature && <p className="w-60 border-t border-black pt-1 text-center">Teacher’s signature</p>}
    </footer>
  )
}

export const Logo = ({ src, className }) => src ? <img src={src} alt="" style={{ zoom: 'var(--logo-scale)' }} className={`object-contain ${className}`} /> : null

export const Svg = ({ children }) => (
  <svg viewBox="0 0 794 1123" className="absolute inset-0 h-full w-full" style={{ display: 'var(--decor)' }} aria-hidden>{children}</svg>
)
