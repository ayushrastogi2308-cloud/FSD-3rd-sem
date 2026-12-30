import { useRef, useState } from 'react'
import Dialog from './Dialog'

const symbols = [
  { symbol: '♡', name: 'A little love' },
  { symbol: '✿', name: 'A flower' },
  { symbol: '☾', name: 'A moonlit night' },
  { symbol: '✧', name: 'A little magic' },
]

function makeDeck() {
  const deck = [...symbols, ...symbols].map((card, index) => ({ ...card, id: index, pair: card.name }))
  for (let index = deck.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1))
    ;[deck[index], deck[swapIndex]] = [deck[swapIndex], deck[index]]
  }
  return deck
}

function normalizeAnswer(value) {
  return value.trim().toLocaleLowerCase().replace(/[^\p{L}\p{N}]+/gu, '')
}

export default function SurpriseGame({ clues, completionMessage, question, answer, onComplete, onRestart }) {
  const [deck, setDeck] = useState(makeDeck)
  const [flipped, setFlipped] = useState([])
  const [matched, setMatched] = useState([])
  const [answerText, setAnswerText] = useState('')
  const [answerError, setAnswerError] = useState(false)
  const [answered, setAnswered] = useState(false)
  const locked = useRef(false)
  const pairs = symbols.length
  const complete = matched.length === pairs * 2

  function chooseCard(card) {
    if (locked.current || complete || flipped.includes(card.id) || matched.includes(card.id)) return
    const nextFlipped = [...flipped, card.id]
    setFlipped(nextFlipped)
    if (nextFlipped.length !== 2) return

    locked.current = true
    const [firstId, secondId] = nextFlipped
    const firstCard = deck.find((item) => item.id === firstId)
    const secondCard = deck.find((item) => item.id === secondId)
    window.setTimeout(() => {
      if (firstCard.pair === secondCard.pair) {
        setMatched((current) => [...current, firstId, secondId])
      } else {
        setFlipped([])
      }
      setFlipped((current) => current.filter((id) => id !== firstId && id !== secondId))
      locked.current = false
    }, 680)
  }

  function submitAnswer(event) {
    event.preventDefault()
    if (normalizeAnswer(answerText) !== normalizeAnswer(answer)) {
      setAnswerError(true)
      return
    }
    setAnswerError(false)
    setAnswered(true)
    onComplete()
  }

  function restart() {
    setDeck(makeDeck())
    setFlipped([])
    setMatched([])
    setAnswerText('')
    setAnswerError(false)
    setAnswered(false)
    locked.current = false
    onRestart()
  }

  return (
    <>
      <section className="game-section matching-game" aria-labelledby="game-title">
        <div className="game-copy">
          <p className="eyebrow">A LITTLE MEMORY GAME</p>
          <h2 id="game-title">Find the matching moments.</h2>
          <p>Turn over two keepsakes at a time. See if you can find all four pairs.</p>
          <div className="progress-label"><span>PAIRS FOUND</span><span>{matched.length / 2} / {pairs}</span></div>
          <div className="progress-track" role="progressbar" aria-valuemin={0} aria-valuemax={pairs} aria-valuenow={matched.length / 2} aria-label="Matching pairs found"><span style={{ width: `${matched.length / 2 / pairs * 100}%` }} /></div>
          <p className="game-clue" aria-live="polite">{complete ? completionMessage : clues[Math.min(matched.length / 2, clues.length - 1)]}</p>
          {complete && <button className="text-button" onClick={restart}>Play again <span aria-hidden="true">↺</span></button>}
        </div>
        <div className="memory-board" role="group" aria-label="Memory matching game">
          {deck.map((card) => {
            const isMatched = matched.includes(card.id)
            const isFlipped = flipped.includes(card.id) || isMatched
            return (
              <button key={card.id} className={`memory-card ${isFlipped ? 'is-flipped' : ''} ${isMatched ? 'is-matched' : ''}`} onClick={() => chooseCard(card)} disabled={isMatched || answered} aria-label={isFlipped ? card.name : 'Turn over a keepsake'} aria-pressed={isFlipped}>
                <span className="memory-card-inner">
                  <span className="memory-card-back" aria-hidden="true">♡</span>
                  <span className="memory-card-front" aria-hidden="true">{card.symbol}</span>
                </span>
              </button>
            )
          })}
        </div>
      </section>
      <Dialog open={complete && !answered} onClose={() => {}} label="One last question" className="game-question-dialog" dismissable={false}>
        {complete && !answered && <form className="game-question" onSubmit={submitAnswer}>
          <p className="eyebrow">YOU FOUND THEM ALL</p>
          <h2>{question}</h2>
          <label htmlFor="birthday-answer">Your answer</label>
          <input id="birthday-answer" autoComplete="off" value={answerText} onChange={(event) => { setAnswerText(event.target.value); setAnswerError(false) }} aria-invalid={answerError} aria-describedby={answerError ? 'answer-error' : undefined} />
          {answerError && <p className="answer-error" id="answer-error" role="alert">Not quite. Try once more, sweetheart.</p>}
          <button className="button button-primary" type="submit">Unlock the surprise <span aria-hidden="true">♡</span></button>
        </form>}
      </Dialog>
    </>
  )
}
