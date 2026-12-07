import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { AuthProvider } from './context/AuthProvider'
import { FavoritesProvider } from './context/FavoritesProvider'

createRoot(document.getElementById('root')!).render(
    <StrictMode>
        <AuthProvider>
            {/* Provide favorites to all application components */}
            <FavoritesProvider>
                <App />
            </FavoritesProvider>
        </AuthProvider>
    </StrictMode>,
)