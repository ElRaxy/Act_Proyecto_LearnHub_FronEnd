import React, { useEffect, useState } from 'react'
import { sendRequest } from '../../utils/functions'
import { useNavigate, Link } from 'react-router-dom'
import {
  canDeleteCourses,
  canManageCourses,
  canReadCourses,
  getRole,
} from '../../utils/auth'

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
      alert(res.message)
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
    if (!window.confirm('¿Eliminar curso?')) return

    const res = await sendRequest('DELETE', `/courses/${id}`)
    if (res.success) {
      getCourses()
      return
    }
    alert(res.data?.message || res.message || 'No se pudo eliminar el curso')
  }

  return (
    <div style={{ padding: '20px' }}>
      <h1>Listado de Cursos</h1>
      <div style={{ display: 'flex', gap: '10px', marginBottom: '16px' }}>
        <button onClick={() => navigate('/panel')}>Volver al panel</button>
        {canCreateOrEdit && (
          <button onClick={() => navigate('/courses/new')}>Nuevo Curso</button>
        )}
      </div>

      <table
        border="1"
        style={{ width: '100%', textAlign: 'left', borderCollapse: 'collapse' }}
      >
        <thead>
          <tr style={{ background: '#f2f2f2' }}>
            <th>ID</th>
            <th>Titulo del curso</th>
            <th>Descripcion del curso</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {courses.map(m => (
            <tr key={m._id}>
              <td>{m._id}</td>
              <td>{m.title}</td>
              <td>{m.description}</td>
              <td>
                <Link to={`/courses/${m._id}`}>
                  <button>{canCreateOrEdit ? 'Ver / Editar' : 'Ver'}</button>
                </Link>
                {canDelete && (
                  <button
                    onClick={() => handleDelete(m._id)}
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
