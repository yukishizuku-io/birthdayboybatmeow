import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { publicAsset } from './utils/publicAsset.js'

const rootStyles = document.documentElement.style
rootStyles.setProperty('--paper-light-image', `url("${publicAsset('/stickers/paper-light.webp')}")`)
rootStyles.setProperty('--tape-three-image', `url("${publicAsset('/stickers/tape-3.webp')}")`)
rootStyles.setProperty('--sticker-three-image', `url("${publicAsset('/stickers/sticker-3.webp')}")`)

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
