import React, { useState, useEffect } from 'react'
import { useTheme } from '../utils/theme'
import './ThemeToggle.css'

const ThemeToggle = () => {
  const { toggleTheme, initTheme } = useTheme()
  const [isDark, setIsDark] = useState(false)

  useEffect(() => {
    initTheme()
    const currentTheme = document.documentElement.getAttribute('data-theme')
    setIsDark(currentTheme === 'dark')
    
    // Escuchar cambios en la preferencia del sistema
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)')
    const handleChange = (e) => {
      if (!localStorage.getItem('theme')) {
        const theme = e.matches ? 'dark' : 'light'
        document.documentElement.setAttribute('data-theme', theme)
        setIsDark(theme === 'dark')
      }
    }
    mediaQuery.addEventListener('change', handleChange)
    
    // Observar cambios en el atributo data-theme
    const observer = new MutationObserver(() => {
      const theme = document.documentElement.getAttribute('data-theme')
      setIsDark(theme === 'dark')
    })
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-theme']
    })

    return () => {
      mediaQuery.removeEventListener('change', handleChange)
      observer.disconnect()
    }
  }, [])

  const handleToggle = () => {
    const newTheme = toggleTheme()
    setIsDark(newTheme === 'dark')
  }

  return (
    <button
      className="theme-toggle"
      onClick={handleToggle}
      aria-label={isDark ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro'}
      title={isDark ? 'Modo oscuro activo' : 'Modo claro activo'}
    >
      <i className={`fas ${isDark ? 'fa-sun' : 'fa-moon'}`} />
    </button>
  )
}

export default ThemeToggle
