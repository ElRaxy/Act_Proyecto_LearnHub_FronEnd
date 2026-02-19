import React, { useState } from 'react'
import { sendRequest } from '../../utils/functions'
import { useNavigate, Link } from 'react-router-dom'
import { notifyError, notifySuccess } from '../../utils/notify'

const Login = () => {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const navigate = useNavigate()

  const handleLogin = async () => {
    const res = await sendRequest('POST', '/users/login', { email, password })

    if (res.success) {
      localStorage.setItem('token', res.data.token)
      const user = res.data.user || res.data
      localStorage.setItem('profile', user.profile)
      localStorage.setItem('userId', user._id)
      localStorage.setItem(
        'userName',
        `${user.firstName || ''} ${user.lastName || ''}`.trim() ||
          user.email ||
          user.profile ||
          'Usuario'
      )

      await notifySuccess('¡Bienvenido!')
      navigate('/panel') // Redirigiremos al panel tras el éxito
    } else {
      await notifyError(res.data?.message || res.message || 'Error al iniciar sesión')
    }
  }

  return (
    <div className="auth-wrap">
      <div className="auth-card">
        <h1 className="app-title">Acceso a LearnHub</h1>
        <p className="app-subtitle">Inicia sesión para acceder al panel.</p>
        <div className="form-grid">
          <div className="form-row">
            <label className="field-label">Email</label>
            <input
              className="input"
              type="email"
              placeholder="Email..."
              value={email}
              onChange={e => setEmail(e.target.value)}
            />
          </div>
          <div className="form-row">
            <label className="field-label">Contraseña</label>
            <input
              className="input"
              type="password"
              placeholder="Contraseña..."
              value={password}
              onChange={e => setPassword(e.target.value)}
            />
          </div>
        </div>
        <div className="auth-actions">
          <button className="btn btn-primary" onClick={handleLogin}>
            <i className="fas fa-sign-in-alt" />
            Entrar
          </button>
        </div>
        <div className="auth-link">
          <Link to="/register">¿No tienes cuenta? Regístrate</Link>
        </div>
      </div>
    </div>
  )
}

export default Login
