import { useEffect, useState } from 'react'
import { Link } from 'react-router'
import BookCanvas from '../BookCanvas'
import { birthdayBook, littleLetter, loveNotes, person, sender } from '../data/siteData.mjs'
import { publicAsset } from '../utils/publicAsset'
import './Desk.css'

const EnvelopeLetter = ({ isOpen, onOpen, onClose }) => {
  const [noteIndex, setNoteIndex] = useState(0)

  useEffect(() => {
    if (!isOpen) return undefined

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') onClose()
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [isOpen, onClose])

  const currentNote = loveNotes[noteIndex]

  return (
    <>
      <button
        className="desk-envelope"
        type="button"
        onClick={() => {
          setNoteIndex(0)
          onOpen()
        }}
      >
        <span className="desk-envelope__flap" aria-hidden="true" />
        <span className="desk-envelope__to">For {person.name}</span>
        <span className="desk-envelope__stamp">
          <img src={littleLetter.stamp} alt="" />
        </span>
        <span className="desk-envelope__seal" aria-hidden="true">🦇</span>
        <span className="desk-envelope__hint">Touch to open</span>
      </button>

      {isOpen && (
        <div
          className="desk-letter-overlay"
          role="dialog"
          aria-modal="true"
          aria-label={`${sender.name}'s love notes for ${person.name}`}
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) onClose()
          }}
        >
          <article className="desk-letter">
            <button type="button" onClick={onClose} aria-label="Close letter">×</button>
            {currentNote ? (
              <>
                <p className="desk-letter__kicker">A LITTLE NOTE FOR {person.name.toUpperCase()}</p>
                <p className="desk-letter__note">{currentNote}</p>
                <p className="desk-letter__signature">
                  With love, {littleLetter.signature} ({sender.name})
                </p>
              </>
            ) : (
              <p className="desk-letter__empty">No notes yet.</p>
            )}
            {loveNotes.length > 0 && (
              <nav className="desk-letter__navigation" aria-label="Love note navigation">
                <button
                  type="button"
                  onClick={() => setNoteIndex((index) => Math.max(index - 1, 0))}
                  disabled={noteIndex === 0}
                >
                  Previous
                </button>
                <span aria-live="polite">
                  Note {noteIndex + 1} of {loveNotes.length}
                </span>
                <button
                  type="button"
                  onClick={() => setNoteIndex((index) => Math.min(index + 1, loveNotes.length - 1))}
                  disabled={noteIndex >= loveNotes.length - 1}
                >
                  Next
                </button>
              </nav>
            )}
            <div className="desk-letter__bat" aria-hidden="true">
              🦇
            </div>
          </article>
        </div>
      )}
    </>
  )
}

const Desk = () => {
  const [bookClosed, setBookClosed] = useState(true)
  const [envelopeOpen, setEnvelopeOpen] = useState(false)

  return (
    <main className="desk-page">
      <header className="desk-page__topbar">
        <Link to="/preview">← Back to preview</Link>
        <span>For {person.name} · {person.birthday}</span>
      </header>

      <section className="desk-page__hero">
        <img src={publicAsset('/deskBanner.png')} alt={`Gotham birthday desk for ${person.name}`} />
        <span className="desk-page__banner-cleanup" aria-hidden="true" />
      </section>

      <div className="desk-page__hero-copy">
        <p>YOUR BIRTHDAY DESK</p>
        <h1>Pick a little surprise</h1>
      </div>

      <section className="desk-page__actions" aria-label="Birthday desk">
        <article className="desk-action desk-action--envelope">
          <h2>Envelope of love</h2>
          <EnvelopeLetter
            isOpen={envelopeOpen}
            onOpen={() => setEnvelopeOpen(true)}
            onClose={() => setEnvelopeOpen(false)}
          />
        </article>

        <button className="desk-action desk-action--book" type="button" onClick={() => setBookClosed(false)}>
          <span className="desk-action__book-art" aria-hidden="true">MEMORIES</span>
          <span className="desk-action__eyebrow">{birthdayBook.pages.length} handwritten wishes</span>
          <span className="desk-action__title">Book of Memories</span>
          <span className="desk-action__hint">Open the book →</span>
        </button>

        <Link className="desk-action desk-action--scrapbook" to="/scrapbook">
          <span className="desk-action__icon" aria-hidden="true">▤</span>
          <span className="desk-action__eyebrow">Turn through our moments</span>
          <span className="desk-action__title">Our Scrapbook</span>
          <span className="desk-action__hint">Open the scrapbook →</span>
        </Link>

      </section>

      <BookCanvas active={bookClosed} setActive={setBookClosed} />
    </main>
  )
}

export default Desk
