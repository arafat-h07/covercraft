import { toPng } from 'html-to-image'
import { jsPDF } from 'jspdf'

export async function exportPdf(fileName) {
  const node = document.getElementById('cover-page')
  node.style.setProperty('--ph', 'hidden') // hide the grey hints
  try {
    await document.fonts.ready
    const options = { pixelRatio: 3.125, width: 794, height: 1123, style: { transform: 'none' } } // about 300 DPI
    await toPng(node, options) // first pass warms up fonts and images (Safari)
    const image = await toPng(node, options)
    const pdf = new jsPDF({ unit: 'mm', format: 'a4' })
    pdf.addImage(image, 'PNG', 0, 0, 210, 297, undefined, 'FAST')
    pdf.save(`${fileName.replace(/[\\/:*?"<>|]+/g, ' ').trim().slice(0, 80) || 'cover-page'}.pdf`)
  } finally {
    node.style.removeProperty('--ph')
  }
}
