import React from 'react'
import { NavLink, useLocation, useNavigate } from 'react-router-dom'
import { sendRequest } from '../utils/functions'
import { getRole } from '../utils/auth'

const TopNav = () => {
  const location = useLocation()
  const navigate = useNavigate()
  const role = getRole()
  const userName = localStorage.getItem('userName') || role

  const onLogout = async () => {
    await sendRequest('POST', '/users/logout')
    localStorage.removeItem('token')
    localStorage.removeItem('profile')
    localStorage.removeItem('userId')
    localStorage.removeItem('userName')
    navigate('/login')
  }

  const isLoginOrRegister =
    location.pathname === '/login' || location.pathname === '/register'
  const hasSession = Boolean(localStorage.getItem('token'))

  if (isLoginOrRegister || !hasSession) return null

  return (
    <header className="topnav">
      <div className="topnav-left">
        <NavLink to="/panel" className="topnav-logo">
          LearnHub
        </NavLink>
        <nav className="topnav-links">
          <NavLink to="/courses" className="topnav-link">
            Cursos
          </NavLink>
          <NavLink to="/usuarios" className="topnav-link">
            Usuarios
          </NavLink>
          <NavLink to="/enrollments" className="topnav-link">
            Matrículas
          </NavLink>
        </nav>
      </div>

      <div className="topnav-right">
        <span className="topnav-user">Hola, {userName}</span>
        <button className="btn btn-danger" onClick={onLogout}>
          Cerrar sesión
        </button>
      </div>
    </header>
  )
}

export default TopNav
