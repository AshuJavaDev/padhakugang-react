import { useEffect } from 'react'

const HUB = 'https://script.google.com/macros/s/AKfycbzNbTytJAEy6NW34t08q045h_l70iTz6dubdqRyJeD7_--jZjx9l971qOOukcNL2-zJ/exec'

export default function HubRedirect({ query }) {
  const url = HUB + query
  useEffect(() => {
    window.location.replace(url)
  }, [url])
  return (
    <div style={{ padding: '3rem 1rem', textAlign: 'center' }}>
      <p>Opening the registration page...</p>
      <p><a href={url}>Click here if it does not open</a></p>
    </div>
  )
}
