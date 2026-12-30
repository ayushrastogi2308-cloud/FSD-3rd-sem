import { useRef, useState } from 'react'

export default function MusicController({ musicUrl }) {
  const audioRef = useRef(null)
  const [playing, setPlaying] = useState(false)
  const [error, setError] = useState(false)

  async function toggleMusic() {
    if (!musicUrl || !audioRef.current) return
    if (playing) {
      audioRef.current.pause()
      setPlaying(false)
      return
    }
    try {
      await audioRef.current.play()
      setError(false)
      setPlaying(true)
    } catch {
      setError(true)
    }
  }

  return (
    <div className="music-control">
      {musicUrl && <audio ref={audioRef} src={musicUrl} loop preload="none" onEnded={() => setPlaying(false)} />}
      <button className="music-button" onClick={toggleMusic} disabled={!musicUrl} aria-pressed={playing} aria-label={playing ? 'Pause background music' : musicUrl ? 'Play background music' : 'Add a music URL to enable music'}>
        <span aria-hidden="true">{playing ? 'Ⅱ' : '♫'}</span>{playing ? 'PAUSE MUSIC' : 'PLAY MUSIC'}
      </button>
      {error && <span className="music-error" role="status">Could not play this audio file.</span>}
    </div>
  )
}
