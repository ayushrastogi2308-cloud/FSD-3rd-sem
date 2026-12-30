import { useState } from 'react'
import './App.css'
import birthdayContent from './data/birthdayContent'
import Dialog from './components/Dialog'
import LoveDiary from './components/LoveDiary'
import FloatingMemoryReveals from './components/FloatingMemoryReveals'
import GiftReveal from './components/GiftReveal'
import LoveLetterCollection from './components/LoveLetterCollection'
import MemoryGallery from './components/MemoryGallery'
import MusicController from './components/MusicController'
import QRVideoReveal from './components/QRVideoReveal'
import RomanticQuestion from './components/RomanticQuestion'
import SurpriseGame from './components/SurpriseGame'

function App() {
  const [scene, setScene] = useState('welcome')
  const [lightbox, setLightbox] = useState(null)
  const [lightboxFailed, setLightboxFailed] = useState(false)
  const [gameComplete, setGameComplete] = useState(false)
  const [giftOpened, setGiftOpened] = useState(false)
  const [entering, setEntering] = useState(false)

  function enterStory() {
    setEntering(true)
    window.setTimeout(() => {
      setScene('world')
      setEntering(false)
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }, 750)
  }

  function openMemory(memory) {
    setLightboxFailed(false)
    setLightbox(memory)
  }

  return (
    <main className={`site-shell ${scene === 'world' ? 'world-scene' : 'welcome-scene'} ${entering ? 'is-entering' : ''}`}>
      {scene === 'welcome' ? (
        <section className="welcome-page" aria-labelledby="birthday-title">
          <header className="welcome-header">
            <a className="wordmark" href="#top" aria-label="A birthday story">M<span>♡</span>MENTS</a>
            <span className="header-note">A BIRTHDAY STORY</span>
          </header>
          <div className="welcome-hero" id="top">
            <p className="eyebrow"><span className="sparkle">✳</span> MADE WITH ALL MY HEART</p>
            <h1 id="birthday-title">{birthdayContent.birthdayHeading}</h1>
            <p className="intro-copy">{birthdayContent.introduction}</p>
            <span className="hero-heart" aria-hidden="true">♡</span>
          </div>
          <MemoryGallery memories={birthdayContent.gallery} onOpen={openMemory} />
          <RomanticQuestion question={birthdayContent.question} onYes={enterStory} />
          <footer className="welcome-footer"><span>FOR {birthdayContent.girlfriendName.toUpperCase()}</span><span>WITH LOVE, ALWAYS <span aria-hidden="true">♡</span></span></footer>
          {entering && <div className="heart-transition" aria-hidden="true"><span>♥</span><span>♥</span><span>♥</span><span>♥</span><span>♥</span></div>}
          <Dialog open={Boolean(lightbox)} onClose={() => setLightbox(null)} label={lightbox?.caption} className="lightbox-dialog">
            {lightbox && <figure className="lightbox-content">
              {!lightboxFailed ? <img src={lightbox.image} alt={lightbox.caption} onError={() => setLightboxFailed(true)} /> : <div className="lightbox-placeholder">Add a photograph to <code>public/images</code> to see this memory here.</div>}
              <figcaption>{lightbox.caption}</figcaption>
            </figure>}
          </Dialog>
        </section>
      ) : (
        <div className="world-page">
          <div className="sky-grain" aria-hidden="true" />
          <div className="star-field" aria-hidden="true"><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /></div>
          <div className="petal-field" aria-hidden="true"><i /><i /><i /><i /></div>
          <FloatingMemoryReveals reveals={birthdayContent.floatingReveals} />
          <header className="world-header">
            <a className="wordmark world-wordmark" href="#world-top">M<span>♡</span>MENTS</a>
            <p>A LITTLE WORLD FOR {birthdayContent.girlfriendName.toUpperCase()}</p>
            <MusicController musicUrl={birthdayContent.musicUrl} />
          </header>
          <section className="world-intro" id="world-top">
            <p className="eyebrow">AND THE STORY CONTINUES</p>
            <h1>For you, <em>{birthdayContent.girlfriendName}.</em></h1>
            <p>Take your time. There are a few things here I wanted you to find.</p>
            <span className="world-rule"><span>✳</span></span>
          </section>
          <LoveLetterCollection letters={birthdayContent.loveLetters} />
          <LoveDiary />
          <SurpriseGame clues={birthdayContent.gameClues} completionMessage={birthdayContent.gameCompletionMessage} question={birthdayContent.gameQuestion} answer={birthdayContent.gameAnswer} onComplete={() => setGameComplete(true)} onRestart={() => { setGameComplete(false); setGiftOpened(false) }} />
          <GiftReveal key={gameComplete ? 'unlocked' : 'locked'} unlocked={gameComplete} message={birthdayContent.finalSurpriseMessage} onUnlock={() => setGiftOpened(true)} />
          <QRVideoReveal videoUrl={birthdayContent.videoUrl} qrImage={birthdayContent.qrImage} unlocked={giftOpened} />
          <footer className="world-footer"><span>MADE FOR YOU, ALWAYS</span><span>HAPPY BIRTHDAY <span aria-hidden="true">♡</span></span></footer>
        </div>
      )}
    </main>
  )
}

export default App
