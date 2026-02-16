import React from 'react'
import { NavLink, useLocation, useNavigate } from 'react-router-dom'
import { sendRequest } from '../utils/functions'
import {
  canReadCourses,
  canViewEnrollments,
  canViewUsersList,
  getRole,
} from '../utils/auth'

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

  if (isLoginOrRegister) return null

  return (
    <header className="topnav">
      <div className="topnav-left">
        <NavLink
          to={hasSession ? '/panel' : '/courses'}
          className="topnav-logo"
        >
          <span className="topnav-dot" />
          <span>LearnHub</span>
        </NavLink>
        <nav className="topnav-links">
          {canReadCourses(role) && (
            <NavLink to="/courses" className="topnav-link">
              Cursos
            </NavLink>
          )}
          {hasSession && canViewUsersList(role) && (
            <NavLink to="/usuarios" className="topnav-link">
              Usuarios
            </NavLink>
          )}
          {hasSession && canViewEnrollments(role) && (
            <NavLink to="/enrollments" className="topnav-link">
              Matrículas
            </NavLink>
          )}
        </nav>
      </div>

      <div className="topnav-right">
        {hasSession ? (
          <div className="topnav-session">
            <span className="topnav-user">Hola, {userName}</span>
            <button className="btn btn-danger" onClick={onLogout}>
              Cerrar sesión
            </button>
          </div>
        ) : (
          <div className="topnav-auth">
            <NavLink to="/login" className="btn btn-ghost">
              Entrar
            </NavLink>
            <NavLink to="/register" className="btn btn-primary">
              Registro
            </NavLink>
          </div>
        )}
      </div>
    </header>
  )
}

export default TopNav
