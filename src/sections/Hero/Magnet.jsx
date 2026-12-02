import { useRef } from 'react'

let topZ = 10 // module-level counter: last dragged magnet sits on top

export default function Magnet({ m }) {
  const ref = useRef(null)
  const drag = useRef(null)

  const onPointerDown = (e) => {
    if (e.button !== undefined && e.button !== 0) return
    const el = ref.current
    const fridge = el.parentElement.getBoundingClientRect()
    const rect = el.getBoundingClientRect()
    const hero = (el.closest('.hero') || el.parentElement).getBoundingClientRect()
    drag.current = {
      startX: e.clientX,
      startY: e.clientY,
      baseLeft: el.offsetLeft,
      baseTop: el.offsetTop,
      // limits: the whole Hero section (not just the .fridge stage)
      minDx: hero.left - rect.left,
      maxDx: hero.right - rect.right,
      minDy: hero.top - rect.top,
      maxDy: hero.bottom - rect.bottom,
      fridgeW: fridge.width,
      fridgeH: fridge.height,
      dx: 0,
      dy: 0,
      raf: 0,
    }
    el.setPointerCapture(e.pointerId)
    el.style.zIndex = ++topZ
    el.classList.add('is-dragging')
    e.preventDefault()
  }

  const onPointerMove = (e) => {
    const d = drag.current
    if (!d) return
    d.dx = Math.min(d.maxDx, Math.max(d.minDx, e.clientX - d.startX))
    d.dy = Math.min(d.maxDy, Math.max(d.minDy, e.clientY - d.startY))
    if (!d.raf) {
      d.raf = requestAnimationFrame(() => {
        d.raf = 0
        const el = ref.current
        if (!el) return
        el.style.setProperty('--dx', d.dx + 'px')
        el.style.setProperty('--dy', d.dy + 'px')
      })
    }
  }

  const end = () => {
    const d = drag.current
    if (!d) return
    cancelAnimationFrame(d.raf)
    const el = ref.current
    // commit the final spot as % so it keeps scaling with the fridge on resize
    el.style.left = ((d.baseLeft + d.dx) / d.fridgeW) * 100 + '%'
    el.style.top = ((d.baseTop + d.dy) / d.fridgeH) * 100 + '%'
    el.style.setProperty('--dx', '0px')
    el.style.setProperty('--dy', '0px')
    el.classList.remove('is-dragging')
    drag.current = null
  }

  const style = {
    left: m.x + '%',
    top: m.y + '%',
    width: m.w + '%',
    '--r': (m.r || 0) + 'deg',
  }

  return (
    <div
      ref={ref}
      className={'magnet' + (m.text ? ' magnet--letter' : '')}
      style={m.text ? { ...style, color: m.color, aspectRatio: '1' } : style}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={end}
      onPointerCancel={end}
      role="img"
      aria-label={m.alt}
    >
      {m.text ? (
        <span>{m.text}</span>
      ) : (
        <img
          src={m.src}
          alt=""
          draggable={false}
          decoding="async"
          loading="lazy"
          style={{ aspectRatio: m.ratio }}
        />
      )}
    </div>
  )
}
