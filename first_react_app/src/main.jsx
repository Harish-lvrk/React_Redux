import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import HaButton from './HaButton.jsx'   
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
    <HaButton/>
  </StrictMode>,
)
