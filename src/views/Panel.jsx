import React from 'react'
import { Link } from 'react-router-dom'
import './Panel.css'
import {
  canReadCourses,
  canViewEnrollments,
  canViewUsersList,
  getRole,
} from '../utils/auth'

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
                <i className="fas fa-book-open panel-icon" />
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
                <i className="fas fa-users panel-icon" />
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
                <i className="fas fa-clipboard-list panel-icon" />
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
