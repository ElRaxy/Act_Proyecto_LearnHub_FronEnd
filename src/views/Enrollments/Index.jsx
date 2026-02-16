import React, { useEffect, useState } from 'react'
import { sendRequest } from '../../utils/functions'
import { useNavigate } from 'react-router-dom'
import {
  canDeleteEnrollments,
  canManageEnrollments,
  canViewEnrollments,
  getRole,
} from '../../utils/auth'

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
    if (!res.success) return alert(res.message)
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
    if (!window.confirm('¿Eliminar matrícula?')) return

    const res = await sendRequest('DELETE', `/enrollments/${id}`)
    if (res.success) {
      getEnrollments()
      return
    }
    alert(res.data?.message || res.message || 'No se pudo eliminar la matrícula')
  }

  return (
    <div style={{ padding: '20px' }}>
      <h1>Listado de Matrículas</h1>
      <div style={{ display: 'flex', gap: '10px', marginBottom: '16px' }}>
        <button onClick={() => navigate('/panel')}>Volver al panel</button>
        {canCreate && (
          <button onClick={() => navigate('/enrollments/new')}>
            Nueva Matrícula
          </button>
        )}
      </div>
      
      <table
        border="1"
        style={{ width: '100%', textAlign: 'left', borderCollapse: 'collapse', marginTop: '20px' }}
      >
        <thead>
          <tr style={{ background: '#f2f2f2' }}>
            <th>Estudiante (User)</th>
            <th>Curso (Course)</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {enrollments.map(e => (
            <tr key={e._id}>
              <td>
                {e.userId ? `${e.userId.firstName} ${e.userId.lastName}` : 'N/A'}
              </td>
              <td>
                {e.courseId ? e.courseId.title : 'N/A'}
              </td> 

              <td>
                <button onClick={() => navigate(`/enrollments/${e._id}`)}>
                  Detalles
                </button>
                {canDelete && (
                  <button
                    onClick={() => handleDelete(e._id)}
                    style={{ color: 'red', marginLeft: '5px' }}
                  >
                    Borrar
                  </button>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default IndexEnrollments
