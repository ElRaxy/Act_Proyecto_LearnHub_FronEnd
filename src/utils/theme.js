// Hook para manejar el tema claro/oscuro
export const useTheme = () => {
  const getTheme = () => {
    const savedTheme = localStorage.getItem('theme')
    if (savedTheme) return savedTheme
    // Detectar preferencia del sistema
    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
      return 'dark'
    }
    return 'light'
  }

  const setTheme = (theme) => {
    localStorage.setItem('theme', theme)
    document.documentElement.setAttribute('data-theme', theme)
  }

  const toggleTheme = () => {
    const currentTheme = document.documentElement.getAttribute('data-theme') || getTheme()
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark'
    setTheme(newTheme)
    return newTheme
  }

  // Inicializar tema al cargar
  const initTheme = () => {
    const theme = getTheme()
    setTheme(theme)
  }

  return { getTheme, setTheme, toggleTheme, initTheme }
}
