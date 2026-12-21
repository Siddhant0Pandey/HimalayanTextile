import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import './App.css'
import App from './App.jsx'

// A page chunk failed to load (site redeployed while open, or flaky network): reload once
// to fetch the new files instead of leaving a blank page. The 10s guard stops reload loops.
window.addEventListener('vite:preloadError', () => {
  const last = Number(sessionStorage.getItem('chunk-reload-at') || 0)
  if (Date.now() - last < 10000) return
  sessionStorage.setItem('chunk-reload-at', String(Date.now()))
  window.location.reload()
})

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
