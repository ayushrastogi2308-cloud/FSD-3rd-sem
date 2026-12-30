import { useRef, useState } from 'react'

export default function RomanticQuestion({ question, onYes }) {
  const arenaRef = useRef(null)
  const [noPosition, setNoPosition] = useState(null)

  function moveNoButton() {
    const arena = arenaRef.current
    if (!arena) return
    const bounds = arena.getBoundingClientRect()
    const maxX = Math.max(0, bounds.width - 118)
    const maxY = Math.max(0, bounds.height - 50)
    setNoPosition({ left: Math.random() * maxX, top: Math.random() * maxY })
  }

  return (
    <section className="question-section" ref={arenaRef} aria-label="Birthday question">
      <p className="eyebrow">ONE IMPORTANT QUESTION</p>
      <h2>{question}</h2>
      <div className="answer-row">
        <button className="button button-primary" onClick={onYes}>Yes, always <span aria-hidden="true">♡</span></button>
        <button
          className={`button button-quiet ${noPosition ? 'button-roaming' : ''}`}
          style={noPosition ? { left: `${noPosition.left}px`, top: `${noPosition.top}px` } : undefined}
          onPointerEnter={moveNoButton}
          onTouchStart={(event) => { event.preventDefault(); moveNoButton() }}
          onClick={moveNoButton}
        >
          Not today
        </button>
      </div>
    </section>
  )
}
