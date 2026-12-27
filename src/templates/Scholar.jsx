import { formatDate } from '../utils/fields.js'

const rule = 'border-y-4 border-double border-(--primary)'

function Person({ heading, name, lines }) {
  return (
    <div className="min-w-0">
      <h3 className="mb-3 border-b border-(--primary) pb-1 text-xl font-semibold text-(--secondary)">{heading}</h3>
      <p className="text-xl font-semibold">{name}</p>
      {lines.filter(Boolean).map((line, i) => <p key={i}>{line}</p>)}
    </div>
  )
}

export default function Scholar({ data: d }) {
  const or = (value, hint) => value.trim() || <span className="text-gray-300" style={{ visibility: 'var(--ph, visible)' }}>{hint}</span>
  const opt = (label, value) => value.trim() && `${label}: ${value}`
  const lab = d.docType === 'Lab Report'

  return (
    <div className="flex flex-1 flex-col items-center gap-8 text-lg leading-snug text-black">
      <header>
        <h1 className="text-4xl font-semibold">{or(d.university, 'University name')}</h1>
        <p className="mt-2 text-2xl">{or(d.department, 'Department name')}</p>
      </header>
      {d.logo && <img src={d.logo} alt="" className="h-36 w-56 object-contain" />}
      <section className={`w-full py-6 ${rule}`}>
        <p className="text-xl text-(--primary)">{d.docType}{d.number.trim() && ` No. ${d.number}`}</p>
        <h2 className="my-3 text-3xl font-semibold">{or(d.title, lab ? 'Experiment name' : 'Assignment title')}</h2>
        <p>Course: {or(d.courseName, 'Course name')}</p>
        <p>Course code: {or(d.courseCode, 'Course code')}</p>
        {d.session.trim() && <p>Session: {d.session}</p>}
      </section>
      <section className="grid w-full grid-cols-2 gap-12">
        <Person heading="Submitted by" name={or(d.studentName, 'Student name')} lines={[
          <>ID: {or(d.studentId, 'Student ID')}</>,
          opt(d.batchLabel.trim() || 'Batch', d.batch), opt('Section', d.section), d.studentDept,
        ]} />
        <Person heading="Submitted to" name={or(d.teacherName, 'Teacher’s name')} lines={[d.designation, d.teacherDept]} />
      </section>
      <footer className="mt-auto flex w-full items-end justify-between gap-8">
        <p>{d.date && `Date of submission: ${formatDate(d.date)}`}</p>
        {d.signature && <p className="w-64 border-t border-black pt-1">Teacher’s signature</p>}
      </footer>
    </div>
  )
}
