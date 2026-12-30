import { useState } from 'react'

function MemoryImage({ memory, className = '' }) {
  const [failed, setFailed] = useState(false)
  return (
    <div className={`memory-image ${failed ? 'is-placeholder' : ''} ${className}`}>
      {!failed && <img src={memory.image} alt={memory.caption} loading="lazy" decoding="async" onError={() => setFailed(true)} />}
      {failed && <span className="image-placeholder">Your photo<br />goes here</span>}
    </div>
  )
}

export default function MemoryGallery({ memories, onOpen }) {
  return (
    <section className="gallery-section" aria-label="Birthday memories">
      <div className="section-kicker"><span /> LITTLE MOMENTS, KEPT CLOSE <span /></div>
      <div className="gallery-window">
        <div className="gallery-track">
          {[0, 1].map((copy) => (
            <div className="gallery-group" key={copy} aria-hidden={copy === 1}>
              {memories.map((memory, index) => (
                <button className={`memory-frame frame-${memory.tone}`} key={`${memory.image}-${index}`} tabIndex={copy === 1 ? -1 : 0} onClick={() => onOpen(memory)} aria-label={`View ${memory.caption}`}>
                  <MemoryImage memory={memory} />
                  <span className="frame-caption">{memory.caption}</span>
                </button>
              ))}
            </div>
          ))}
        </div>
      </div>
      <p className="gallery-note">A few spaces for the moments that are yours and mine.</p>
    </section>
  )
}
