import { useEffect, useState } from 'react'
import { birthdayBook, person } from './data/siteData.mjs'

const BookCanvas = ({ active, setActive }) => {
  const [bookOpen, setBookOpen] = useState(false)
  const [spreadIndex, setSpreadIndex] = useState(0)
  const [turnDirection, setTurnDirection] = useState('next')

  useEffect(() => {
    if (active) return undefined

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setBookOpen(false)
        setSpreadIndex(0)
        setActive(true)
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [active, setActive])

  if (active) return null

  const closeBook = () => {
    setBookOpen(false)
    setSpreadIndex(0)
    setActive(true)
  }

  const turnSpread = (direction) => {
    setTurnDirection(direction > 0 ? 'next' : 'previous')
    setSpreadIndex((index) =>
      Math.max(0, Math.min(
        index + direction,
        Math.floor((birthdayBook.pages.length - 1) / 2) * 2,
      )),
    )
  }

  const visiblePages = birthdayBook.pages.slice(spreadIndex, spreadIndex + 2)

  return (
    <div
      className="memory-book-overlay"
      role="dialog"
      aria-modal="true"
      aria-label={birthdayBook.title}
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) closeBook()
      }}
    >
      <button className="memory-book-close" type="button" onClick={closeBook} aria-label="Close book">
        ×
      </button>

      <div className={`memory-book-stage${bookOpen ? ' is-open' : ''}`}>
        {bookOpen && (
          <div key={spreadIndex} className={`memory-book-spread memory-book-spread--${turnDirection}`}>
            {visiblePages.map((page, index) => (
              <article className="memory-book-page" key={page.author}>
                <p className="memory-book-kicker">A WISH FOR {person.name.toUpperCase()}</p>
                <p className="memory-book-message">{page.message}</p>
                <p className="memory-book-author">With love, {page.author}</p>
                <span className="memory-book-page-number">{spreadIndex + index + 1}</span>
              </article>
            ))}
            {visiblePages.length === 0 && (
              <p className="memory-book-empty">No wishes yet.</p>
            )}

            {birthdayBook.pages.length > 0 && (
              <nav className="memory-book-navigation" aria-label="Book page navigation">
              <button
                type="button"
                onClick={() => turnSpread(-2)}
                disabled={spreadIndex === 0}
                aria-label="Previous pages"
              >
                Previous
              </button>
              <span aria-live="polite">
                Pages {spreadIndex + 1}–{Math.min(spreadIndex + 2, birthdayBook.pages.length)} of {birthdayBook.pages.length}
              </span>
              <button
                type="button"
                onClick={() => turnSpread(2)}
                disabled={spreadIndex + 2 >= birthdayBook.pages.length}
                aria-label="Next pages"
              >
                Next
              </button>
              </nav>
            )}
          </div>
        )}

        <button
          className="memory-book-cover"
          type="button"
          onClick={() => setBookOpen(true)}
          disabled={bookOpen}
          aria-hidden={bookOpen}
          tabIndex={bookOpen ? -1 : 0}
          aria-label={`Open ${birthdayBook.title}`}
        >
          <span className="memory-book-cover__spine" aria-hidden="true" />
          <span className="memory-book-cover__mark" aria-hidden="true">✦</span>
          <span className="memory-book-cover__kicker">A GOTHAM KEEPSAKE</span>
          <span className="memory-book-cover__title">{birthdayBook.title}</span>
          <span className="memory-book-cover__for">For {person.name} · {person.birthday}</span>
          <span className="memory-book-cover__hint">Touch the cover to open</span>
          <span className="memory-book-cover__page-edge" aria-hidden="true" />
        </button>
      </div>
    </div>
  )
}

export default BookCanvas
