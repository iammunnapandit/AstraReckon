import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

// Each HTML entry (index.html, about/index.html, ...) names its page in data-page
const root = document.getElementById('root')

createRoot(root).render(
  <StrictMode>
    <App page={root.dataset.page || 'home'} />
  </StrictMode>,
)
