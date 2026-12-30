import { useEffect, useRef, useState } from 'react'
import Dialog from './Dialog'

function RevealContent({ reveal }) {
  const [imageFailed, setImageFailed] = useState(false)
  return (
    <div className="floating-note">
      {reveal.image && (imageFailed
        ? <div className="reveal-image-placeholder">Add a photo in <code>public/images</code></div>
        : <img src={reveal.image} alt="A birthday memory" onError={() => setImageFailed(true)} />)}
      <p>{reveal.message}</p><span aria-hidden="true">♡</span>
    </div>
  )
}

function randomPosition(existing, container) {
  const bounds = container.getBoundingClientRect()
  for (let attempt = 0; attempt < 18; attempt += 1) {
    const point = { left: 8 + Math.random() * 84, top: 8 + Math.random() * 72 }
    const left = bounds.left + bounds.width * point.left / 100
    const top = bounds.top + bounds.height * point.top / 100
    const overlapsControl = [...document.querySelectorAll('.world-header, .world-intro h1, .letters-section button, .game-section button, .gift-button, .video-section a')]
      .some((element) => {
        const rect = element.getBoundingClientRect()
        return left + 56 > rect.left && left < rect.right && top + 56 > rect.top && top < rect.bottom
      })
    if (!overlapsControl && existing.every((item) => Math.hypot(item.left - point.left, item.top - point.top) > 18)) return point
  }
  return null
}

export default function FloatingMemoryReveals({ reveals }) {
  const [floating, setFloating] = useState([])
  const [selected, setSelected] = useState(null)
  const skyRef = useRef(null)
  const activeRef = useRef([])

  useEffect(() => {
    let timeout
    let nextId = 0
    const spawn = () => {
      const position = randomPosition(activeRef.current, skyRef.current)
      if (position) {
        const reveal = reveals[nextId % reveals.length]
        const item = { ...position, reveal, id: nextId }
        nextId += 1
        activeRef.current = [...activeRef.current.slice(-3), item]
        setFloating(activeRef.current)
      }
      timeout = window.setTimeout(spawn, 4000 + Math.random() * 3000)
    }
    timeout = window.setTimeout(spawn, 1800)
    return () => window.clearTimeout(timeout)
  }, [reveals])

  return (
    <>
      <div className="reveal-sky" ref={skyRef} aria-label="Floating surprises">
        {floating.map((item) => (
          <button key={item.id} className="floating-memory" style={{ left: `${item.left}%`, top: `${item.top}%` }} onClick={() => { setSelected(item.reveal); activeRef.current = activeRef.current.filter((entry) => entry.id !== item.id); setFloating(activeRef.current) }} aria-label="Open a floating birthday surprise">
            <span aria-hidden="true">♡</span>
          </button>
        ))}
      </div>
      <Dialog open={Boolean(selected)} onClose={() => setSelected(null)} label="A floating birthday surprise" className="memory-dialog">
        {selected && <RevealContent reveal={selected} />}
      </Dialog>
    </>
  )
}
