import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import axios from "axios" //npm i axios

const clean = value => (value || '').replace(/"/g, '').replace(/\/+$/, '')

const getBaseUrl = () => {
  const target = (import.meta.env.VITE_BACKEND_TARGET || '').toLowerCase()
  const localUrl = clean(import.meta.env.VITE_BASE_URL_BACKEND_LOCAL)
  const cloudUrl = clean(import.meta.env.VITE_BASE_URL_BACKEND_CLOUD)
  const legacyUrl = clean(import.meta.env.VITE_BASE_URL_BACKEND)

  if (target === 'local' && localUrl) return localUrl
  if (target === 'cloud' && cloudUrl) return cloudUrl
  if (legacyUrl) return legacyUrl
  return cloudUrl || localUrl || ''
}

const host = getBaseUrl()

// Configuración global de Axios
window.axios = axios
window.axios.defaults.baseURL = host
window.axios.defaults.headers.common["Accept"] = "application/json"
window.axios.defaults.headers.common["Content-Type"] = "application/json"
window.axios.defaults.headers.common["X-Requested-With"] = "XMLHttpRequest"
window.axios.defaults.withCredentials = true//Trabajar con cookies (httpOnly - Token)

// Inicializar tema antes de renderizar
const getTheme = () => {
  const savedTheme = localStorage.getItem('theme')
  if (savedTheme) return savedTheme
  if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
    return 'dark'
  }
  return 'light'
}

const initTheme = () => {
  const theme = getTheme()
  document.documentElement.setAttribute('data-theme', theme)
}

initTheme()

createRoot(document.getElementById('root')).render(
    <App />
)
