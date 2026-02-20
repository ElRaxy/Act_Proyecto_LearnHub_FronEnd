import React, { useEffect, useState } from 'react'
import { sendRequest } from '../../utils/functions'
import { useNavigate } from 'react-router-dom'
import {
  canDeleteEnrollments,
  canManageEnrollments,
  canViewEnrollments,
  getRole,
} from '../../utils/auth'
import { confirmAction, notifyError, notifySuccess } from '../../utils/notify'

const IndexEnrollments = () => {
  const [enrollments, setEnrollments] = useState([])
  const navigate = useNavigate()
  const role = getRole()
  const canView = canViewEnrollments(role)
  const canCreate = canManageEnrollments(role)
  const canDelete = canDeleteEnrollments(role)

  const getEnrollments = async () => {
    if (!canView) return
    const res = await sendRequest('GET', '/enrollments')
    if (!res.success) {
      await notifyError(res.data?.message || res.message || 'No se pudo cargar matrículas')
      return
    }
    setEnrollments(Array.isArray(res.data) ? res.data : [])
  }

  useEffect(() => {
    if (!canView) {
      navigate('/panel')
      return
    }
    getEnrollments()
  }, [canView])

  const handleDelete = async id => {
    if (!canDelete) return
    const confirmed = await confirmAction({
      title: 'Eliminar matrícula',
      text: 'Esta acción no se puede deshacer.',
      confirmButtonText: 'Sí, eliminar',
    })
    if (!confirmed) return

    const res = await sendRequest('DELETE', `/enrollments/${id}`)
    if (res.success) {
      await notifySuccess('Matrícula eliminada correctamente')
      await getEnrollments()
      return
    }
    await notifyError(
      res.data?.message || res.message || 'No se pudo eliminar la matrícula'
    )
  }

  return (
    <div className="app-page">
      <h1 className="app-title">Listado de Matrículas</h1>
      <div className="app-actions">
        <button className="btn btn-ghost" onClick={() => navigate('/panel')}>
          <i className="fas fa-arrow-left" />
          Volver al panel
        </button>
        {canCreate && (
          <button
            className="btn btn-primary"
            onClick={() => navigate('/enrollments/new')}
          >
            <i className="fas fa-plus" />
            Nueva Matrícula
          </button>
        )}
      </div>

      {enrollments.length === 0 ? (
        <div className="empty-state">No hay matrículas registradas.</div>
      ) : (
        <div className="entity-grid">
          {enrollments.map(e => (
            <article className="entity-card" key={e._id}>
              <h2 className="entity-title">
                {e.courseId ? e.courseId.title : 'Curso no disponible'}
              </h2>
              <p className="entity-meta">
                Alumno:{' '}
                {e.userId
                  ? `${e.userId.firstName} ${e.userId.lastName}`
                  : 'N/A'}
              </p>
              <p className="entity-meta">Estado: {e.status || 'N/A'}</p>
              <div className="entity-id">{e._id}</div>
              <div className="entity-actions">
                <button
                  className="btn"
                  onClick={() => navigate(`/enrollments/${e._id}`)}
                >
                  <i className="fas fa-info-circle" />
                  Detalles
                </button>
                {canDelete && (
                  <button
                    className="btn btn-danger"
                    onClick={() => handleDelete(e._id)}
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

export default IndexEnrollments
