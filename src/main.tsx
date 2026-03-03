import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import NomadPulse from './components/NomadPulse'
import './index.css'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <NomadPulse/>
  </StrictMode>,
)
