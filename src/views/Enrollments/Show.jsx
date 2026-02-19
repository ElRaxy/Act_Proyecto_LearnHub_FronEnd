import React, { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { sendRequest } from '../../utils/functions'
import GenericFrom from '../../components/GenericFrom'
import {
  canDeleteEnrollments,
  canManageEnrollments,
  canViewEnrollments,
  getRole,
} from '../../utils/auth'
import { confirmAction, notifyError, notifySuccess } from '../../utils/notify'

const ShowEnrollment = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const role = getRole()
  const canView = canViewEnrollments(role)
  const canEdit = canManageEnrollments(role)
  const canDelete = canDeleteEnrollments(role)
  const [enrollment, setEnrollment] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [isEditing, setIsEditing] = useState(false)
  const [data, setData] = useState({
    userId: '',
    courseId: '',
    enrollmentsDate: '',
    status: '',
    notes: ''
  })
  const [users, setUsers] = useState([])
  const [courses, setCourses] = useState([])

  // Cargar matrícula
  useEffect(() => {
    if (!canView) {
      navigate('/panel')
      return
    }
    const fetchEnrollment = async () => {
      setLoading(true)
      setError('')
      try {
        const res = await sendRequest('GET', `/enrollments/show/${id}`)
        setEnrollment(res.data)
        setData({
          userId: res.data.userId?._id || res.data.userId || '',
          courseId: res.data.courseId?._id || res.data.courseId || '',
          enrollmentsDate: res.data.enrollmentsDate ? res.data.enrollmentsDate.slice(0,10) : '',
          status: res.data.status || '',
          notes: res.data.notes || ''
        })
      } catch (err) {
        setError('No se pudo encontrar la matrícula: ' + (err.message || 'Error desconocido'))
      }
      setLoading(false)
    }
    fetchEnrollment()
  }, [id, canView])

  // Cargar usuarios y cursos solo cuando se entra en modo edición
  useEffect(() => {
    if (isEditing && canEdit) {
      const fetchUsersAndCourses = async () => {
        const usersRes = await sendRequest('GET', '/users')
        const coursesRes = await sendRequest('GET', '/courses')
        setUsers(usersRes.data || [])
        setCourses(coursesRes.data || [])
      }
      fetchUsersAndCourses()
    }
  }, [isEditing, canEdit])

  // Campos del formulario
  const fields = [
    {
      key: 'userId',
      label: 'Usuario',
      type: 'select',
      options: users.map(u => ({
        value: u._id,
        label: `${u.firstName} ${u.lastName} (${u.email})`
      })),
      optionValue: 'value',
      optionLabel: 'label'
    },
    {
      key: 'courseId',
      label: 'Curso',
      type: 'select',
      options: courses.map(c => ({
        value: c._id,
        label: `${c.title} (${c.category})`
      })),
      optionValue: 'value',
      optionLabel: 'label'
    },
    { key: 'enrollmentsDate', label: 'Fecha de Matrícula', type: 'date' },
    {
      key: 'status',
      label: 'Estado',
      type: 'select',
      options: [
        { value: 'pendiente', label: 'Pendiente' },
        { value: 'aprobado', label: 'Aprobado' },
        { value: 'rechazado', label: 'Rechazado' }
      ],
      optionValue: 'value',
      optionLabel: 'label'
    },
    { key: 'notes', label: 'Notas', type: 'textarea' }
  ]

  const handleChange = (key, value) => {
    setData(prev => ({
      ...prev,
      [key]: value
    }))
  }

  const handleSave = async () => {
    const dataToSend = {
      userId: data.userId,
      courseId: data.courseId,
      enrollmentsDate: data.enrollmentsDate,
      status: data.status,
      notes: data.notes
    }
    const res = await sendRequest('PUT', `/enrollments/${id}`, dataToSend)
    if (res && res.success) {
      await notifySuccess('Matrícula actualizada correctamente')
      navigate('/enrollments') // Redirige al listado
    } else {
      await notifyError(
        'Error al actualizar: ' + (res.data?.message || res.message)
      )
    }
  }

  const handleDelete = async () => {
    if (!canDelete) return
    const confirmed = await confirmAction({
      title: 'Eliminar matrícula',
      text: 'Esta acción no se puede deshacer.',
      confirmButtonText: 'Sí, eliminar',
    })
    if (!confirmed) return
    const res = await sendRequest('DELETE', `/enrollments/${id}`)
    if (res.success) {
      await notifySuccess('Matrícula eliminada')
      navigate('/enrollments')
      return
    }
    await notifyError(res.data?.message || res.message || 'No se pudo eliminar')
  }

  if (loading) return <div className="app-page">Cargando matrícula...</div>
  if (error) return <div className="app-page error-text">{error}</div>
  if (!enrollment) return <div className="app-page">No se encontró la matrícula.</div>

  return (
    <div className="app-page">
      <h1 className="app-title">Detalle de Matrícula</h1>
      <div className="app-actions">
        <button className="btn btn-ghost" onClick={() => navigate('/panel')}>
          <i className="fas fa-arrow-left" />
          Volver al panel
        </button>
        <button className="btn btn-ghost" onClick={() => navigate('/enrollments')}>
          <i className="fas fa-list" />
          Volver al listado
        </button>
        {!isEditing && canEdit && (
          <button className="btn btn-primary" onClick={() => setIsEditing(true)}>
            <i className="fas fa-edit" />
            Editar
          </button>
        )}
        {canDelete && (
          <button className="btn btn-danger" onClick={handleDelete}>
            <i className="fas fa-trash-alt" />
            Eliminar
          </button>
        )}
      </div>
      {isEditing ? (
        <GenericFrom
          fields={fields}
          data={data}
          onChange={handleChange}
          onBack={() => setIsEditing(false)}
          onSave={handleSave}
          isEditing={true}
        />
      ) : (
        <div className="table-shell">
        <table className="table">
          <tbody>
            <tr>
              <td><b>ID:</b></td>
              <td>{enrollment._id}</td>
            </tr>
            <tr>
              <td><b>Usuario:</b></td>
              <td>
                {enrollment.userId
                  ? `${enrollment.userId.firstName} ${enrollment.userId.lastName} (${enrollment.userId.email})`
                  : enrollment.userId}
              </td>
            </tr>
            <tr>
              <td><b>Curso:</b></td>
              <td>
                {enrollment.courseId
                  ? `${enrollment.courseId.title} (${enrollment.courseId.category})`
                  : enrollment.courseId}
              </td>
            </tr>
            <tr>
              <td><b>Fecha de Matrícula:</b></td>
              <td>{enrollment.enrollmentsDate ? new Date(enrollment.enrollmentsDate).toLocaleDateString() : ''}</td>
            </tr>
            <tr>
              <td><b>Estado:</b></td>
              <td>{enrollment.status}</td>
            </tr>
            <tr>
              <td><b>Notas:</b></td>
              <td>{enrollment.notes}</td>
            </tr>
            <tr>
              <td><b>Creado:</b></td>
              <td>{enrollment.createdAt ? new Date(enrollment.createdAt).toLocaleString() : ''}</td>
            </tr>
            <tr>
              <td><b>Actualizado:</b></td>
              <td>{enrollment.updatedAt ? new Date(enrollment.updatedAt).toLocaleString() : ''}</td>
            </tr>
          </tbody>
        </table>
        </div>
      )}
    </div>
  )
}

export default ShowEnrollment
