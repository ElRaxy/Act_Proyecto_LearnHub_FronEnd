import React from 'react'
import { Link } from 'react-router-dom'
import './Panel.css'
import {
  canReadCourses,
  canViewEnrollments,
  canViewUsersList,
  getRole,
} from '../utils/auth'

const CourseIcon = () => (
  <svg
    className="panel-icon"
    viewBox="0 0 24 24"
    fill="none"
    aria-hidden="true"
  >
    <path
      d="M12 4 3 8.5 12 13l9-4.5L12 4Zm-6 7.8V15c0 1.7 2.7 3 6 3s6-1.3 6-3v-3.2L12 15l-6-3.2Z"
      fill="currentColor"
    />
  </svg>
)

const UsersIcon = () => (
  <svg
    className="panel-icon"
    viewBox="0 0 24 24"
    fill="none"
    aria-hidden="true"
  >
    <path
      d="M9 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6Zm6 1a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5ZM4 18.2C4 16 6.2 14.5 9 14.5s5 1.5 5 3.7V20H4v-1.8Zm11.2 1.8v-1.2c0-1-.4-1.8-1-2.5 2.3.1 4.8 1.1 4.8 3.1V20h-3.8Z"
      fill="currentColor"
    />
  </svg>
)

const EnrollmentsIcon = () => (
  <svg
    className="panel-icon"
    viewBox="0 0 24 24"
    fill="none"
    aria-hidden="true"
  >
    <path
      d="M6 4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9l-5-5H6Zm8 1.5L18.5 10H14V5.5ZM8 13h8v1.8H8V13Zm0 3.5h6v1.8H8v-1.8Z"
      fill="currentColor"
    />
  </svg>
)

const Panel = () => {
  const role = getRole()

  return (
    <div className="panel-root">
      <div className="panel-bg" />

      <div className="panel-wrap">
        <h1>Panel de Gestión</h1>

        <div className="panel-options">
          {canReadCourses(role) && (
            <Link
              to="/courses"
              className="panel-item fadeUp"
              style={{ '--d': '0s' }}
            >
              <div className="panel-iconFrame">
                <CourseIcon />
              </div>
              <span>Cursos</span>
            </Link>
          )}

          {canViewUsersList(role) && (
            <Link
              to="/usuarios"
              className="panel-item fadeUp"
              style={{ '--d': '0.12s' }}
            >
              <div className="panel-iconFrame">
                <UsersIcon />
              </div>
              <span>Usuarios</span>
            </Link>
          )}
          {canViewEnrollments(role) && (
            <Link
              to="/enrollments"
              className="panel-item fadeUp"
              style={{ '--d': '0.24s' }}
            >
              <div className="panel-iconFrame">
                <EnrollmentsIcon />
              </div>
              <span>Matrículas</span>
            </Link>
          )}
        </div>
      </div>
    </div>
  )
}

export default Panel
