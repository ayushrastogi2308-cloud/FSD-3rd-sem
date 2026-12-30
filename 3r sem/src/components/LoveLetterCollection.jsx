import { useState } from 'react'
import Dialog from './Dialog'

export default function LoveLetterCollection({ letters }) {
  const [selected, setSelected] = useState(null)
  return (
    <section className="letters-section" aria-labelledby="letters-title">
      <div className="section-heading">
        <p className="eyebrow">OPEN WHENEVER YOU LIKE</p>
        <h2 id="letters-title">A few words, folded just for you.</h2>
      </div>
      <div className="letter-row">
        {letters.map((letter, index) => (
          <button className="letter-item" key={letter.title} onClick={() => setSelected(letter)} aria-label={`Open letter: ${letter.title}`}>
            <span className={`envelope envelope-${index + 1}`}><span className="envelope-seal">♡</span></span>
            <span className="letter-title">{letter.title}</span>
            <span className="letter-open">Open letter <span aria-hidden="true">↗</span></span>
          </button>
        ))}
      </div>
      <Dialog open={Boolean(selected)} onClose={() => setSelected(null)} label={selected?.title}>
        {selected && <article className="letter-note"><p className="eyebrow">A NOTE FOR YOU</p><h2>{selected.title}</h2><p>{selected.note}</p><span className="note-signoff">With all my love <span>♡</span></span></article>}
      </Dialog>
    </section>
  )
}
