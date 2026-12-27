// [key, label, options]
export const sections = [
  { title: 'Institution', fields: [
    ['university', 'College or university name', { required: true }],
    ['department', 'Department name', { required: true }],
  ] },
  { title: 'Course', fields: [
    ['courseName', 'Course name', { required: true }],
    ['courseCode', 'Course code', { required: true, max: 30 }],
  ] },
  { title: 'Assignment or experiment', fields: [
    ['docType', 'Document type', { choices: ['Assignment', 'Lab Report'] }],
    ['title', 'Title', { required: true, max: 200 }],
    ['number', 'Number', { max: 20 }],
    ['date', 'Submission date', { type: 'date' }],
    ['session', 'Session', { max: 30 }],
  ] },
  { title: 'Submitted by', fields: [
    ['studentName', 'Student name', { required: true }],
    ['studentId', 'Student ID or roll', { required: true, max: 40 }],
    ['batch', 'Batch', { max: 30 }],
    ['batchLabel', 'Label for batch (for example, Intake)', { max: 15 }],
    ['section', 'Section', { max: 20 }],
    ['studentDept', 'Department', {}],
  ] },
  { title: 'Submitted to', fields: [
    ['teacherName', 'Teacher’s name', { required: true }],
    ['designation', 'Designation', {}],
    ['teacherDept', 'Department', {}],
    ['signature', 'Show teacher’s signature line', { type: 'checkbox' }],
  ] },
]

export const emptyForm = {
  ...Object.fromEntries(sections.flatMap((s) => s.fields.map(([k]) => [k, '']))),
  docType: 'Assignment', batchLabel: 'Batch', signature: false, logo: '',
  primary: '', secondary: '', font: '', align: '', border: '', logoScale: 1, decor: true, watermark: false,
}

export function labelFor(key, label, docType) {
  const lab = docType === 'Lab Report'
  if (key === 'title') return lab ? 'Experiment name' : 'Assignment title'
  if (key === 'number') return lab ? 'Experiment number' : 'Assignment number'
  return label
}

export function formatDate(value) {
  if (!value) return ''
  return new Date(`${value}T00:00:00`).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })
}
