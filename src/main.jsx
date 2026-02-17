import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { Aside } from './components/aside'
import { Chat } from './components/chat'

// estilos principales
import './styles/main.css'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <main className="app">
      <Aside />
      <Chat />
    </main>
  </StrictMode>
)