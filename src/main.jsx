import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './styles/tokens.css'
import './styles/base.css'
import App from './App.jsx'
import { captureCampaign } from './utils/campaign.js'

// Keep this visit's UTM tags / click IDs before the router changes the URL.
captureCampaign()

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
