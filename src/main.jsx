import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource/laila/400.css'
import '@fontsource/laila/600.css'
import '@fontsource/kalam/400.css'
import App from './App.jsx'
import './styles.css'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
