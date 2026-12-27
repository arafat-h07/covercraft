import { useEffect, useRef, useState } from 'react'

// A4 at 96 DPI. The page keeps this size and is only scaled for display.
const PAGE_W = 794
const PAGE_H = 1123

export default function Preview({ template, data }) {
  const boxRef = useRef(null)
  const [scale, setScale] = useState(0.5)

  const [top, right, bottom, left] = template.pad
  const innerH = PAGE_H - top - bottom
  const contentRef = useRef(null)
  const [fit, setFit] = useState(1)

  // Shrink long content so it never runs off the page.
  useEffect(() => {
    const observer = new ResizeObserver(() => {
      setFit(Math.min(1, innerH / contentRef.current.offsetHeight))
    })
    observer.observe(contentRef.current)
    return () => observer.disconnect()
  }, [innerH])

  useEffect(() => {
    const observer = new ResizeObserver(([entry]) => {
      setScale(Math.min(entry.contentRect.width / PAGE_W, 1))
    })
    observer.observe(boxRef.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section aria-label="Cover page preview" className="p-4 lg:overflow-y-auto lg:p-8">
      <div ref={boxRef} className="mx-auto max-w-[794px]">
        <div className="mx-auto overflow-hidden shadow-lg" style={{ width: PAGE_W * scale, height: PAGE_H * scale }}>
          <div
            id="cover-page"
            className="origin-top-left relative bg-white text-black break-words"
            style={{ width: PAGE_W, height: PAGE_H, transform: `scale(${scale})`,
              fontFamily: data.font || template.font, textAlign: data.align || template.align,
              '--primary': data.primary || template.colors[0], '--secondary': data.secondary || template.colors[1],
              '--logo-scale': data.logoScale, '--decor': data.decor ? 'block' : 'none' }}
          >
            {template.Decor && <template.Decor data={data} />}
            {data.watermark && data.logo && <img src={data.logo} alt="" className="absolute left-1/2 top-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 object-contain opacity-[0.07]" />}
            {data.border && <div className="pointer-events-none absolute inset-3 border-(--primary)" style={{ borderStyle: data.border, borderWidth: data.border === 'double' ? 6 : 2 }} />}
            <div className="relative" style={{ padding: `${top}px ${right}px ${bottom}px ${left}px` }}>
              <div ref={contentRef} className="relative flex origin-top flex-col" style={{ minHeight: innerH, transform: `scale(${fit})` }}>
                <template.Component data={data} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
