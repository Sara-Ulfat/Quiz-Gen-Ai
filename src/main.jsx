import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom';
import { LanguagePrivider } from './ContextApp/languageProvider.jsx';
import 'react-loading-skeleton/dist/skeleton.css';
createRoot(document.getElementById('root')).render(
  <StrictMode>
        <LanguagePrivider>

    <BrowserRouter>
        <App />
    </BrowserRouter>
    </LanguagePrivider>
  </StrictMode>,
)
