import { useLayoutEffect, useRef, useState } from 'react'

// The room's messages in their own scrolling box, like any chat app.
// At the bottom: stays with the newest message. Scrolled up to read: stays put and offers a button.
export default function ChatBox({ count, children }) {
  const box = useRef(null)
  const atEnd = useRef(true)
  const [more, setMore] = useState(false)

  const toEnd = () => {
    box.current.scrollTop = box.current.scrollHeight
    atEnd.current = true
    setMore(false)
  }

  useLayoutEffect(() => {
    if (atEnd.current) toEnd()
    else setMore(true)
  }, [count])

  const onScroll = () => {
    const b = box.current
    atEnd.current = b.scrollHeight - b.scrollTop - b.clientHeight < 60
    if (atEnd.current) setMore(false)
  }

  return (
    <div className="pg-chatwrap">
      {/* tabIndex: people using a keyboard can scroll it too. A preview picture that loads late keeps the end in view. */}
      <div className="pg-msgs" ref={box} onScroll={onScroll} onLoadCapture={() => { if (atEnd.current) toEnd() }}
        tabIndex={0} role="log" aria-label="Room messages">
        {count === 0 ? <p className="pg-msgs-empty">No messages yet. Say hello 👋</p> : children}
      </div>
      {more && <button type="button" className="pg-more" onClick={toEnd}>↓ New messages</button>}
    </div>
  )
}
