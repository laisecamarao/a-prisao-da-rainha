import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import './estilo.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <audio
      src="/sub_clair-tension-suspense-634857.mp3"
      autoPlay
      loop
      controls
    />
    <App />
  </StrictMode>,
)
