import axios from 'axios'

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

const BASE_URL = getBaseUrl()

export const sendRequest = async (
  method,
  urlEndpoint,
  params = null,
  redir = ''
) => {
  const res = {
    success: false,
    status: null,
    data: null,
    message: '',
  }

  try {
    const token = localStorage.getItem('token')
    const config = {
      method,
      url: `${BASE_URL}${urlEndpoint.startsWith('/') ? '' : '/'}${urlEndpoint}`,
      headers: token ? { Authorization: `Bearer ${token}` } : {},
      withCredentials: true,
    }

    // No enviar body en GET/DELETE para evitar errores 400 del parser JSON en Express.
    if (method !== 'GET' && method !== 'DELETE' && params !== null) {
      config.data = params
    }

    const response = await axios(config)

    res.success = true
    res.status = response.status
    res.data = response.data
    res.message = 'Operación exitosa'

    if (redir !== '') window.location.href = redir
  } catch (error) {
    res.status = error.response?.status || 500
    res.data = error.response?.data || null
    const apiMessage =
      error.response?.data?.message ||
      error.response?.data?.error ||
      error.response?.data?.detail
    res.message =
      apiMessage || error.message || 'Error del servidor'
  }

  return res
}
