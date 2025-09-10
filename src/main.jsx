import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { BrowserRouter } from 'react-router-dom'
import App from './App.jsx'
import PlayercontextProvider from './context/Playercontext.jsx'


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
     <PlayercontextProvider>
       <App />
     </PlayercontextProvider>
    </BrowserRouter>
  </StrictMode>,
)
