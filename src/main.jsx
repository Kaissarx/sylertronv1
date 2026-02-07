import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
// global styles (variables, reset, helpers)
import './assets/styles/global.css'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
