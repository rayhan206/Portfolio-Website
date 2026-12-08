import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import '@fontsource/audiowide/latin-400.css'
import '@fontsource/silkscreen/latin-400.css'
import '@fontsource/ibm-plex-mono/latin-400.css'
import './desktop.css'
import './arcade.css'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
