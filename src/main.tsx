import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import UIKit from './pages/UIKit'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <UIKit />
  </StrictMode>,
)
