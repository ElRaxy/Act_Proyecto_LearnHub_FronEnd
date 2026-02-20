import React, { useEffect, useState } from 'react'
import { sendRequest } from '../../utils/functions'
import { useNavigate, Link } from 'react-router-dom'
import {
  canDeleteCourses,
  canManageCourses,
  canReadCourses,
  getRole,
} from '../../utils/auth'
import { confirmAction, notifyError, notifySuccess } from '../../utils/notify'

const IndexCourses = () => {
  const [courses, setCourses] = useState([])
  const role = getRole()
  const canRead = canReadCourses(role)
  const canCreateOrEdit = canManageCourses(role)
  const canDelete = canDeleteCourses(role)
  const navigate = useNavigate()

  const getCourses = async () => {
    if (!canRead) return
    const res = await sendRequest('GET', '/courses')
    if (res.success) {
      setCourses(res.data)
    } else {
      await notifyError(res.data?.message || res.message || 'No se pudo cargar cursos')
    }
  }

  useEffect(() => {
    if (!canRead) {
      navigate('/login')
      return
    }
    getCourses()
  }, [canRead])

  const handleDelete = async id => {
    if (!canDelete) return
    const confirmed = await confirmAction({
      title: 'Eliminar curso',
      text: 'Esta acción no se puede deshacer.',
      confirmButtonText: 'Sí, eliminar',
    })
    if (!confirmed) return

    const res = await sendRequest('DELETE', `/courses/${id}`)
    if (res.success) {
      await notifySuccess('Curso eliminado correctamente')
      await getCourses()
      return
    }
    await notifyError(
      res.data?.message || res.message || 'No se pudo eliminar el curso'
    )
  }

  return (
    <div className="app-page">
      <h1 className="app-title">Listado de Cursos</h1>
      <div className="app-actions">
        <button className="btn btn-ghost" onClick={() => navigate('/panel')}>
          <i className="fas fa-arrow-left" />
          Volver al panel
        </button>
        {canCreateOrEdit && (
          <button
            className="btn btn-primary"
            onClick={() => navigate('/courses/new')}
          >
            <i className="fas fa-plus" />
            Nuevo Curso
          </button>
        )}
      </div>

      {courses.length === 0 ? (
        <div className="empty-state">No hay cursos disponibles.</div>
      ) : (
        <div className="entity-grid">
          {courses.map(m => (
            <article className="entity-card" key={m._id}>
              <h2 className="entity-title">{m.title}</h2>
              <p className="entity-meta">{m.description}</p>
              <p className="entity-meta">
                {m.category ? `Categoría: ${m.category}` : 'Sin categoría'}
              </p>
              <div className="entity-id">{m._id}</div>
              <div className="entity-actions">
                <Link to={`/courses/${m._id}`}>
                  <button className="btn">
                    <i className="fas fa-eye" />
                    {canCreateOrEdit ? 'Ver / Editar' : 'Ver'}
                  </button>
                </Link>
                {canDelete && (
                  <button
                    className="btn btn-danger"
                    onClick={() => handleDelete(m._id)}
                  >
                    <i className="fas fa-trash-alt" />
                    Borrar
                  </button>
                )}
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  )
}

export default IndexCourses

// const mongoose = require('mongoose')

// const courseSchema = new mongoose.Schema({
//   title: { type: String, required: true },
//   description: { type: String, required: true },
//   category: { type: String, required: true },
//   startDate: { type: Date, required: true },
//   endDate: { type: Date, required: true },
//   location: { type: String, required: true },
//   createdAt: { type: Date, default: Date.now },
//   updatedAt: { type: Date, default: Date.now },
// })

// // Usa exactamente "courses"
// module.exports = mongoose.models.Course || mongoose.model('Course', courseSchema, 'courses')
