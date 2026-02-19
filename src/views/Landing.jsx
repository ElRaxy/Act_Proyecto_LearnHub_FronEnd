import React from 'react'
import { Link } from 'react-router-dom'
import './Landing.css'

const Landing = () => {
  const hasSession = Boolean(localStorage.getItem('token'))

  return (
    <div className="landing-root">
      <div className="landing-hero">
        <div className="landing-content">
          <div className="landing-badge">
            <i className="fas fa-graduation-cap" />
            <span>Plataforma de aprendizaje</span>
          </div>
          <h1 className="landing-title">
            Aprende sin límites con <span className="landing-highlight">LearnHub</span>
          </h1>
          <p className="landing-subtitle">
            Gestiona cursos, matrículas y usuarios en una sola plataforma.
            Accede a todo el contenido educativo que necesitas.
          </p>
          <div className="landing-actions">
            {hasSession ? (
              <Link to="/panel" className="btn btn-primary landing-btn">
                <i className="fas fa-th-large" />
                Ir al Panel
              </Link>
            ) : (
              <>
                <Link to="/login" className="btn btn-primary landing-btn">
                  <i className="fas fa-sign-in-alt" />
                  Iniciar sesión
                </Link>
                <Link to="/register" className="btn btn-ghost landing-btn">
                  <i className="fas fa-user-plus" />
                  Registrarse
                </Link>
                <Link to="/courses" className="btn landing-btn-outline">
                  <i className="fas fa-book" />
                  Ver cursos
                </Link>
              </>
            )}
          </div>
        </div>
      </div>

      <section className="landing-features">
        <h2 className="landing-section-title">¿Qué ofrece LearnHub?</h2>
        <div className="landing-features-grid">
          <div className="landing-feature-card">
            <div className="landing-feature-icon">
              <i className="fas fa-book-open" />
            </div>
            <h3>Cursos</h3>
            <p>Explora y gestiona catálogos de cursos con toda la información detallada.</p>
          </div>
          <div className="landing-feature-card">
            <div className="landing-feature-icon">
              <i className="fas fa-users" />
            </div>
            <h3>Usuarios</h3>
            <p>Administra alumnos, profesores y perfiles con roles diferenciados.</p>
          </div>
          <div className="landing-feature-card">
            <div className="landing-feature-icon">
              <i className="fas fa-clipboard-list" />
            </div>
            <h3>Matrículas</h3>
            <p>Gestiona inscripciones y seguimiento de estudiantes en los cursos.</p>
          </div>
        </div>
      </section>

      <footer className="landing-footer">
        <p>© LearnHub — Plataforma educativa</p>
      </footer>
    </div>
  )
}

export default Landing
