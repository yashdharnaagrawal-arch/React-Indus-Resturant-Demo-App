/**
 * HelpChat.jsx — Floating "Help" button + chat panel (demo bot, no real backend)
 *
 * BEGINNER GUIDE:
 *   App.jsx renders: <HelpChat />  (no props needed)
 *
 *   User clicks Help → panel opens → quick topic or typed question → bot replies
 *   Replies come from data/helpChatData.js (keyword matching, not AI).
 *
 *   No useRef needed — autoFocus on the input handles focus when the panel opens.
 */

import { useState } from 'react'
import {
  findAutoReply,
  HELPLINE,
  QUICK_TOPICS,
  WELCOME_MESSAGE,
} from '../../data/helpChatData'
import './HelpChat.css'

/** Returns current time like "6:05 PM" for message timestamps. */
function nowLabel() {
  return new Date().toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' })
}

function HelpChat() {
  const [open, setOpen] = useState(false)
  const [input, setInput] = useState('')
  const [messages, setMessages] = useState([
    { from: 'bot', text: WELCOME_MESSAGE, time: nowLabel() },
  ])

  function closeChat() {
    setOpen(false)
  }

  function toggleChat() {
    setOpen((wasOpen) => !wasOpen)
  }

  function handleInputChange(event) {
    setInput(event.target.value)
  }

  /** Add one user message + one bot reply to the chat history. */
  function addExchange(userText, botText) {
    const time = nowLabel()

    setMessages((previousMessages) => [
      ...previousMessages,
      { from: 'user', text: userText, time },
      { from: 'bot', text: botText, time },
    ])
  }

  /** User clicked a quick topic button (e.g. "Opening hours"). */
  function handleQuickTopic(topic) {
    addExchange(topic.userText, topic.reply)
  }

  /** User submitted the text form. */
  function handleSend(event) {
    event.preventDefault()

    const trimmed = input.trim()
    if (!trimmed) return

    const botReply = findAutoReply(trimmed)
    addExchange(trimmed, botReply)
    setInput('')
  }

  const helplinePhone = HELPLINE.phone
  const helplineTel = HELPLINE.tel
  const helplineHours = HELPLINE.hours
  const canSend = input.trim().length > 0

  return (
    <div className={`help-chat${open ? ' is-open' : ''}`}>

      {/* Chat panel — only rendered when open is true */}
      {open && (
        <div className="help-chat-panel">

          {/* Header with title + close button */}
          <header className="help-chat-header">
            <div>
              <p className="help-chat-eyebrow">Indus Valley Support</p>
              <h2>How can we help?</h2>
            </div>
            <button type="button" className="help-chat-close" onClick={closeChat}>
              ×
            </button>
          </header>

          {/* Phone helpline */}
          <div className="help-chat-helpline">
            <span className="help-chat-helpline-label">Helpline</span>
            <a href={`tel:${helplineTel}`} className="help-chat-helpline-phone">
              {helplinePhone}
            </a>
            <span className="help-chat-helpline-hours">{helplineHours}</span>
          </div>

          {/* Shortcut buttons — one per topic in QUICK_TOPICS array */}
          <div className="help-chat-quick">
            <p>Quick topics</p>
            <div className="help-chat-quick-btns">
              {QUICK_TOPICS.map((topic) => (
                <button
                  key={topic.id}
                  type="button"
                  className="help-chat-quick-btn"
                  onClick={() => handleQuickTopic(topic)}
                >
                  {topic.label}
                </button>
              ))}
            </div>
          </div>

          {/* Message list — user and bot bubbles */}
          <div className="help-chat-body">
            {messages.map((msg, index) => (
              <div
                key={index}
                className={`help-chat-bubble help-chat-bubble--${msg.from}`}
              >
                <p>{msg.text}</p>
                <time>{msg.time}</time>
              </div>
            ))}
          </div>

          {/* Type a question + Send — autoFocus puts cursor here when panel opens */}
          <form className="help-chat-input-row" onSubmit={handleSend}>
            <input
              type="text"
              placeholder="Type your question…"
              value={input}
              onChange={handleInputChange}
              maxLength={300}
              autoFocus
            />
            <button type="submit" disabled={!canSend}>
              Send
            </button>
          </form>

        </div>
      )}

      {/* Floating Help button (always visible) */}
      <button type="button" className="help-chat-toggle" onClick={toggleChat}>
        {open ? (
          <span>✕</span>
        ) : (
          <>
            <span className="help-chat-toggle-icon">💬</span>
            <span className="help-chat-toggle-text">Help</span>
          </>
        )}
      </button>

    </div>
  )
}

export default HelpChat
