import { useState } from 'react'
import { Link } from 'react-router'
import { person, sender } from '../data/siteData.mjs'
import './Message.css'

const Message = () => {
  const [message, setMessage] = useState('')
  const trimmedMessage = message.trim()
  const whatsappUrl = trimmedMessage && sender.whatsappNumber
    ? `https://wa.me/${sender.whatsappNumber}?text=${encodeURIComponent(trimmedMessage)}`
    : undefined

  return (
    <main className="message-page">
      <Link className="message-back" to="/scrapbook">← Back to our scrapbook</Link>

      <section className="message-card" aria-labelledby="message-title">
        <p className="message-kicker">One last little thing</p>
        <h1 id="message-title">Now it’s your turn, {person.name}</h1>
        <p className="message-intro">
          Kemon laglo? Mon ja bolte chay, ekhane likhe WhatsApp-e pathiye dio.
        </p>

        <label className="message-label" htmlFor="birthday-message">Your message</label>
        <textarea
          id="birthday-message"
          value={message}
          onChange={(event) => setMessage(event.target.value)}
          maxLength={1000}
          placeholder="Write whatever you feel like..."
          rows={6}
        />
        <p className="message-hint">
          {sender.whatsappNumber
            ? 'WhatsApp will open with your message ready to review and send.'
            : 'WhatsApp contact is not configured for this build.'}
        </p>

        {whatsappUrl ? (
          <a className="message-send" href={whatsappUrl} target="_blank" rel="noopener noreferrer">
            Send it on WhatsApp <span aria-hidden="true">↗</span>
          </a>
        ) : (
          <button className="message-send" type="button" disabled>
            {sender.whatsappNumber ? 'Write a message to continue' : 'WhatsApp contact not configured'}
          </button>
        )}
      </section>
    </main>
  )
}

export default Message
