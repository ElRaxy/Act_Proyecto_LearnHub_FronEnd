import React from 'react'
import { NavLink, useLocation, useNavigate } from 'react-router-dom'
import { sendRequest } from '../utils/functions'
import {
  canReadCourses,
  canViewEnrollments,
  canViewUsersList,
  getRole,
} from '../utils/auth'
import ThemeToggle from './ThemeToggle'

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
          to={hasSession ? '/panel' : '/'}
          className="topnav-logo"
        >
          <i className="fas fa-graduation-cap topnav-logo-icon" />
          <span>LearnHub</span>
        </NavLink>
        <nav className="topnav-links">
          {canReadCourses(role) && (
            <NavLink
              to="/courses"
              className={({ isActive }) =>
                `topnav-link${isActive ? ' active' : ''}`
              }
            >
              <i className="fas fa-book" />
              Cursos
            </NavLink>
          )}
          {hasSession && canViewUsersList(role) && (
            <NavLink
              to="/usuarios"
              className={({ isActive }) =>
                `topnav-link${isActive ? ' active' : ''}`
              }
            >
              <i className="fas fa-users" />
              Usuarios
            </NavLink>
          )}
          {hasSession && canViewEnrollments(role) && (
            <NavLink
              to="/enrollments"
              className={({ isActive }) =>
                `topnav-link${isActive ? ' active' : ''}`
              }
            >
              <i className="fas fa-clipboard-list" />
              Matrículas
            </NavLink>
          )}
        </nav>
      </div>

      <div className="topnav-right">
        <ThemeToggle />
        {hasSession ? (
          <div className="topnav-session">
            <span className="topnav-user">Hola, {userName}</span>
            <button className="btn btn-danger" onClick={onLogout}>
              <i className="fas fa-sign-out-alt" />
              Cerrar sesión
            </button>
          </div>
        ) : (
          <div className="topnav-auth">
            <NavLink to="/login" className="btn btn-ghost">
              <i className="fas fa-sign-in-alt" />
              Entrar
            </NavLink>
            <NavLink to="/register" className="btn btn-primary">
              <i className="fas fa-user-plus" />
              Registro
            </NavLink>
          </div>
        )}
      </div>
    </header>
  )
}

export default TopNav
