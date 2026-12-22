import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router'
import { littleLetter, person } from '../data/siteData.mjs'
import { publicAsset } from '../utils/publicAsset'
import './Preview.css'

const letterNotes = littleLetter.notes

const Preview = () => {
  const navigate = useNavigate()
  const [flipped, setFlipped] = useState(false)
  const [letterOpen, setLetterOpen] = useState(false)
  const [noteIndex, setNoteIndex] = useState(0)

  useEffect(() => {
    if (!flipped || !letterOpen || letterNotes.length < 2) return undefined

    const timer = window.setInterval(() => {
      setNoteIndex((index) => (index + 1) % letterNotes.length)
    }, 3800)

    return () => window.clearInterval(timer)
  }, [flipped, letterOpen])

  const changeNote = (direction) => {
    setNoteIndex((index) => (index + direction + letterNotes.length) % letterNotes.length)
  }

  return (
    <main className="birthday-preview">
      <header className="birthday-preview__topbar">
        <Link to="/flowers">← Back to the flowers</Link>
        <span>Preview 1 · For {person.name}</span>
      </header>

      <section className="birthday-preview__book" aria-label="Two-sided birthday preview">
        <div className={`birthday-preview__page${flipped ? ' is-flipped' : ''}`}>
          <div className="birthday-preview__face birthday-preview__front" aria-hidden={flipped}>
            <img src={publicAsset('/preview-1.png')} alt={`Happy birthday ${person.name} Gotham birthday poster`} />
          </div>
          <div className="birthday-preview__face birthday-preview__back" aria-hidden={!flipped}>
            <p className="birthday-preview__back-kicker">THE OTHER SIDE</p>
            <h1>One more little surprise</h1>
            <p className="birthday-preview__back-copy">
              Turn it back any time, or continue to the birthday desk.
            </p>
            <div className={`birthday-preview__letter${letterOpen ? ' is-open' : ''}`}>
              {letterOpen && letterNotes.length > 0 && (
                <div
                  className="birthday-preview__letter-note"
                  id="birthday-preview-letter-note"
                  aria-live="polite"
                >
                  {letterNotes.length > 1 && (
                    <button
                      type="button"
                      className="birthday-preview__note-arrow birthday-preview__note-arrow--previous"
                      onClick={() => changeNote(-1)}
                      aria-label="Previous little letter note"
                    >
                      ‹
                    </button>
                  )}
                  <p key={noteIndex}>{letterNotes[noteIndex]}</p>
                  {letterNotes.length > 1 && (
                    <button
                      type="button"
                      className="birthday-preview__note-arrow birthday-preview__note-arrow--next"
                      onClick={() => changeNote(1)}
                      aria-label="Next little letter note"
                    >
                      ›
                    </button>
                  )}
                </div>
              )}
              <button
                type="button"
                className="birthday-preview__envelope"
                onClick={() => setLetterOpen((open) => !open)}
                aria-expanded={letterOpen}
                aria-controls="birthday-preview-letter-note"
                aria-label={letterOpen ? 'Close the little letter' : 'Open the little letter'}
              >
                <span className="birthday-preview__envelope-flap" aria-hidden="true"></span>
                <span className="birthday-preview__envelope-seal" aria-hidden="true">♥</span>
              </button>
              <span className="birthday-preview__letter-caption" aria-hidden="true">
                {letterOpen ? 'a little note for you' : 'open your little letter'}
              </span>
            </div>
          </div>
        </div>
      </section>

      <div className="birthday-preview__actions">
        <button
          className="birthday-preview__turn birthday-preview__turn--flip"
          type="button"
          onClick={() => setFlipped((value) => !value)}
          aria-pressed={flipped}
        >
          {flipped ? 'Flip back to the front' : 'Flip to the other side'}
        </button>
        <button
          className="birthday-preview__turn"
          type="button"
          onClick={() => navigate('/desk')}
        >
          Continue to the birthday desk <span aria-hidden="true">→</span>
        </button>
      </div>
    </main>
  )
}

export default Preview
