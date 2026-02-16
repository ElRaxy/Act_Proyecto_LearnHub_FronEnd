import axios from 'axios'

const BASE_URL = (import.meta.env.VITE_BASE_URL_BACKEND || '').replace(/"/g, '')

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
    const response = await axios({
      method,
      url: `${BASE_URL}${urlEndpoint}`,
      data: params,
      headers: token ? { Authorization: `Bearer ${token}` } : {},
      withCredentials: true,
    })

    res.success = true
    res.status = response.status
    res.data = response.data
    res.message = 'Operación exitosa'

    if (redir !== '') window.location.href = redir
  } catch (error) {
    res.status = error.response?.status || 500
    res.data = error.response?.data || null
    res.message =
      error.response?.data?.message || error.message || 'Error del servidor'
  }

  return res
}
