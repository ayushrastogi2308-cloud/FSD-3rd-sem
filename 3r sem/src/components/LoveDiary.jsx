import { useEffect, useState } from 'react'

const storageKey = 'birthday-story-diary'

function loadEntries() {
  try {
    const saved = localStorage.getItem(storageKey)
    return saved ? JSON.parse(saved) : []
  } catch {
    return []
  }
}

export default function LoveDiary() {
  const [entries, setEntries] = useState(loadEntries)
  const [currentPage, setCurrentPage] = useState(0)
  const [draft, setDraft] = useState('')
  const [filling, setFilling] = useState(false)

  useEffect(() => {
    try {
      localStorage.setItem(storageKey, JSON.stringify(entries))
    } catch {
      // Diary entries remain available in memory if browser storage is unavailable.
    }
  }, [entries])

  const entry = entries[currentPage]

  function saveEntry(event) {
    event.preventDefault()
    const text = draft.trim()
    if (!text) return
    const newEntry = { id: `${Date.now()}-${Math.random()}`, text, date: new Date().toISOString() }
    setEntries((current) => [newEntry, ...current])
    setCurrentPage(0)
    setDraft('')
    setFilling('fill')
    window.setTimeout(() => setFilling(false), 1000)
  }

  function changePage(nextPage, direction) {
    setFilling(false)
    setCurrentPage(nextPage)
    setFilling(direction)
    window.setTimeout(() => setFilling(false), 650)
  }

  return (
    <section className="diary-section" aria-labelledby="diary-title">
      <div className="section-heading">
        <p className="eyebrow">A PLACE FOR YOUR THOUGHTS</p>
        <h2 id="diary-title">Our little diary.</h2>
        <p className="diary-intro">A page for the things you want to remember, or just get out of your head.</p>
      </div>
      <div className="diary-layout">
        <form className="diary-compose" onSubmit={saveEntry}>
          <label htmlFor="diary-draft">Write a new page</label>
          <textarea id="diary-draft" value={draft} maxLength={700} onChange={(event) => setDraft(event.target.value)} placeholder="Today, I want to remember..." rows={5} />
          <div className="diary-compose-footer">
            <span>{draft.length} / 700</span>
            <button className="button diary-save" type="submit" disabled={!draft.trim()}>Save page <span aria-hidden="true">↗</span></button>
          </div>
          <p className="diary-privacy">Your notes stay in this browser on this device.</p>
        </form>
        <div className={`diary-book ${filling ? `is-${filling}` : ''}`}>
          <div className="diary-binding" aria-hidden="true"><i /><i /><i /><i /><i /></div>
          <article className="diary-page" aria-live="polite" key={entry?.id ?? 'empty'}>
            {entry ? <>
              <p className="diary-date">{new Date(entry.date).toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' })}</p>
              <p className="diary-entry-text">{entry.text}</p>
              <span className="diary-page-heart" aria-hidden="true">♡</span>
            </> : <div className="diary-empty"><span aria-hidden="true">✧</span><p>This page is waiting for your words.</p></div>}
            <span className="diary-page-number">{entries.length ? `${entries.length - currentPage}` : '—'}</span>
          </article>
          <nav className="diary-pages" aria-label="Diary pages">
            <button className="diary-page-control" type="button" onClick={() => changePage(currentPage + 1, 'turn-back')} disabled={currentPage >= entries.length - 1} aria-label="Read older entry">← Older</button>
            <span>{entries.length ? `${currentPage + 1} / ${entries.length}` : '0 / 0'}</span>
            <button className="diary-page-control" type="button" onClick={() => changePage(currentPage - 1, 'turn-forward')} disabled={currentPage === 0} aria-label="Read newer entry">Newer →</button>
          </nav>
        </div>
      </div>
    </section>
  )
}
