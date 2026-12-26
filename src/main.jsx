import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import {BrowserRouter} from 'react-router-dom'
import '@fontsource/hind/400.css'
import '@fontsource/hind/500.css'
import '@fontsource/hind/600.css'
import '@fontsource/hind/700.css'
import './index.css'
import './motion.css'
import App from './App.jsx'
import { ToastProvider } from './toast.jsx'


createRoot(document.getElementById('root')).render(
  <StrictMode>

    <BrowserRouter>  
    <ToastProvider>
      <App />
    </ToastProvider>
   </BrowserRouter>
   
   </StrictMode>

)
