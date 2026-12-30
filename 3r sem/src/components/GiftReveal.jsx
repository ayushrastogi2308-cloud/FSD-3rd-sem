import { useState } from 'react'

export default function GiftReveal({ unlocked, message, onUnlock }) {
  const [opened, setOpened] = useState(false)
  function openGift() {
    if (!unlocked) return
    setOpened(true)
    onUnlock()
  }

  return (
    <section className={`gift-section ${unlocked ? 'is-unlocked' : ''}`} aria-labelledby="gift-title">
      <p className="eyebrow">THE LAST LITTLE SURPRISE</p>
      <h2 id="gift-title">{opened ? 'All wrapped up in love.' : 'A gift, just for you.'}</h2>
      <button className={`gift-button ${opened ? 'gift-open' : ''}`} onClick={openGift} disabled={!unlocked} aria-label={unlocked ? 'Open birthday gift' : 'Gift locked until the final question is answered'}>
        <span className="gift-lid" /><span className="gift-box"><span className="gift-ribbon" /></span><span className="gift-bow" aria-hidden="true">⌁</span>
      </button>
      <p className="gift-hint" aria-live="polite">{opened ? message : unlocked ? 'Tap to untie the ribbon.' : 'Match every pair and answer the final question to open this gift.'}</p>
      {opened && <a className="text-button gift-link" href="#video-surprise">Your final surprise <span aria-hidden="true">↓</span></a>}
    </section>
  )
}
