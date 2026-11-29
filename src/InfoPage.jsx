import React from 'react'
import { Link } from 'react-router-dom'
import { PAGES } from './content/infoPages.js'
import './InfoPage.css'

function InlineText({ text }) {
  // Keep the original words and use native links only for published external URLs.
  const pieces = text.split(/(https?:\/\/[^\s]+)/g)
  return pieces.map((piece, index) =>
    /^https?:\/\//.test(piece)
      ? React.createElement('a', { href: piece, target: '_blank', rel: 'noopener noreferrer', key: index }, piece)
      : <React.Fragment key={index}>{piece}</React.Fragment>
  )
}

// Notes for us/the lawyer ([REVIEW] ...) and markdown '---' lines are kept in the data but never shown.
const visible = (t) => typeof t === 'string' && !t.trim().startsWith('[REVIEW]') && t.trim() !== '---'

function InfoPage({ pageKey }) {
  const page = PAGES[pageKey]
  if (!page) return <main className="info-page"><h1>Page not found</h1><Link to="/">Home</Link></main>
  return (
    <main className="info-page">
      <article className="info-paper">
        <header className="info-header">
          <h1>{page.title}</h1>
          {page.updated && <p className="info-updated">Last updated: {page.updated}</p>}
          {page.intro?.filter(visible).map((p, i) => <p key={i}><InlineText text={p} /></p>)}
        </header>
        {(pageKey === 'terms' || pageKey === 'privacy') && (
          <nav className="info-toc" aria-label="On this page">
            <h2>On this page</h2>
            <ul>{page.sections.map(s => <li key={s.id}>{React.createElement('a', { href: `#${s.id}` }, s.heading)}</li>)}</ul>
          </nav>
        )}
        {page.items ? (
          <div className="info-faq">
            {page.items.map((item, i) => (
              <details key={i}>
                <summary>{item.q}</summary>
                <p><InlineText text={item.a} /></p>
              </details>
            ))}
          </div>
        ) : (
          <div className="info-sections">
            {page.sections?.map(section => (
              <section className="info-section" id={section.id} key={section.id}>
                <h2>{section.heading}</h2>
                {section.blocks.map((block, i) => {
                  if (block.type === 'list') {
                    const items = block.items.filter(visible)
                    return items.length > 0 ? (
                      <ul key={i}>
                        {items.map((item, index) => <li key={index}><InlineText text={item} /></li>)}
                      </ul>
                    ) : null
                  }
                  if (!visible(block.text)) return null
                  if (block.type === 'subheading') {
                    return <h3 key={i}><InlineText text={block.text} /></h3>
                  }
                  if (block.type === 'paragraph') {
                    return <p key={i}><InlineText text={block.text} /></p>
                  }
                  return null
                })}
              </section>
            ))}
          </div>
        )}
      </article>
    </main>
  )
}

export default InfoPage
