import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import ContactForm from './Components/one.jsx'
import Counter from './Components/counter.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* <App /> */}
    <ContactForm />
    <Counter />
  </StrictMode>,
)
