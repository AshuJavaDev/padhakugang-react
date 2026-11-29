import React from 'react'
import { Link } from 'react-router-dom'
import './Footer.css'

function Footer() {
  return (
    <footer className="pg-footer">
      <nav className="pg-footer-links" aria-label="Footer links">
        <Link to="/terms">Terms</Link><span aria-hidden="true">·</span>
        <Link to="/privacy">Privacy</Link><span aria-hidden="true">·</span>
        <Link to="/grievance">Grievance</Link><span aria-hidden="true">·</span>
        <Link to="/faq">FAQ</Link><span aria-hidden="true">·</span>
        <Link to="/about">About</Link>
      </nav>
      <p>PadhakuGang is not connected with UPSC, BPSC, SSC, NTA or any exam body or government department.</p>
      <p>Feeling low or stressed? Tele-MANAS (free, 24x7):{' '}
        {React.createElement('a', { href: 'tel:14416' }, '14416')}{' or '}
        {React.createElement('a', { href: 'tel:18008914416' }, '1-800-891-4416')}
      </p>
      <p className="pg-footer-copyright">© 2026 PadhakuGang · 100% Free · All exams</p>
    </footer>
  )
}

export default Footer
