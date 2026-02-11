import axios from 'axios'

const BASE_URL = import.meta.env.VITE_BASE_URL_BACKEND.replace(/"/g, '')

export const sendRequest = async (
  method,
  urlEndpoint,
  params = null,
  redir = ''
) => {
  let res = {
    succes: false,
    message: '',
    data: null,
    status: null,
  }

  try {
    // Obtener token de localStorage (ajusta si lo guardas en otro sitio)
    const token = localStorage.getItem('token')
    const headers = token ? { Authorization: `Bearer ${token}` } : {}

    const config = {
      method: method,
      url: `${BASE_URL}${urlEndpoint}`,
      headers,
    }

    if (method !== 'GET' && method !== 'DELETE') {
      config.data = params
    }

    const response = await axios(config)

    res.succes = true
    res.data = response.data
    res.status = response.status
    res.message = 'Operación exitosa'

    if (redir !== '') {
      window.location.href = redir
    }
  } catch (error) {
    console.error('Error en la petición:', error)
    res.status = error.response?.status || 500
    res.data = error.response?.data || null
    res.message =
      error.response?.data?.message || 'Error al conectar con el servidor.'
  }

  return res
}
