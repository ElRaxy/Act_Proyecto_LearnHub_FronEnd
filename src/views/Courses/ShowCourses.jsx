import React, { useState, useEffect } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { sendRequest } from '../../utils/functions'
import GenericFrom from '../../components/GenericFrom'
import {
  canDeleteCourses,
  canManageCourses,
  canReadCourses,
  getRole,
} from '../../utils/auth'
import { confirmAction, notifyError, notifySuccess } from '../../utils/notify'

const ShowShow = () => {
  const { id } = useParams()
  const role = getRole()
  const canRead = canReadCourses(role)
  const canEdit = canManageCourses(role)
  const canDelete = canDeleteCourses(role)
  const navigate = useNavigate()

  // Por defecto NO editamos (solo lectura)
  const [isEditing, setIsEditing] = useState(false)

  const [data, setData] = useState({
    title: '',
    description: '',
    category: '',
    startDate: '',
    endDate: '',
    location: '',
  })

  const getCourses = async () => {
    if (!canRead) return
    if (!id || id === '0' || id === 'new') return
    const res = await sendRequest('GET', `/courses/show/` + id)
    if (res && res.success) {
      setData({
        title: res.data.title || '',
        description: res.data.description || '',
        category: res.data.category || '',
        startDate: res.data.startDate ? res.data.startDate.slice(0, 10) : '',
        endDate: res.data.endDate ? res.data.endDate.slice(0, 10) : '',
        location: res.data.location || '',
      })
    } else {
      await notifyError('No se pudo cargar el curso')
    }
  }

  const fields = [
    { key: 'title', label: 'Titulo', type: 'text' },
    { key: 'description', label: 'Descripcion', type: 'textarea' },
    { key: 'category', label: 'Categoría', type: 'text' },
    { key: 'startDate', label: 'Fecha de inicio', type: 'date' },
    { key: 'endDate', label: 'Fecha de fin', type: 'date' },
    { key: 'location', label: 'Ubicación', type: 'text' },
  ]

  const handleChange = (fields, value) => {
    setData(prev => ({ ...prev, [fields]: value }))
  }

  const handleSave = async () => {
    const dataToSend = {
      title: data.title,
      description: data.description,
      category: data.category,
      startDate: data.startDate,
      endDate: data.endDate,
      location: data.location,
    }
    const res = await sendRequest('PUT', `/courses/${id}`, dataToSend)

    if (res && res.success) {
      await notifySuccess('Se ha actualizado correctamente')
      navigate(`/courses`)
    } else {
      await notifyError(
        'Error ' + res.status + ' ' + (res.data?.message || res.message)
      )
    }
  }

  const handleDelete = async () => {
    if (!canDelete) return
    const confirmed = await confirmAction({
      title: 'Eliminar curso',
      text: '¿Estás seguro de que quieres eliminar este curso?',
      confirmButtonText: 'Sí, eliminar',
    })
    if (!confirmed) return

    const res = await sendRequest('DELETE', `/courses/${id}`)
    if (res && res.success) {
      await notifySuccess('Curso eliminado correctamente')
      navigate('/courses')
    } else {
      await notifyError('Error al eliminar: ' + (res.data?.message || res.message))
    }
  }

  useEffect(() => {
    if (!canRead) {
      navigate('/login')
      return
    }
    getCourses()
  }, [id, canRead])

  return (
    <div className="app-page">
      <h1 className="app-title">Detalles del curso</h1>
      <p className="app-subtitle">ID: {id}</p>

      <div className="app-actions">
        <button className="btn btn-ghost" onClick={() => navigate('/panel')}>
          <i className="fas fa-arrow-left" />
          Volver al panel
        </button>
        <button className="btn btn-ghost" onClick={() => navigate('/courses')}>
          <i className="fas fa-list" />
          Volver al listado
        </button>
        {canEdit && !isEditing ? (
          <button className="btn btn-primary" onClick={() => setIsEditing(true)}>
            <i className="fas fa-edit" />
            Editar
          </button>
        ) : canEdit ? (
          <button className="btn" onClick={() => setIsEditing(false)}>
            <i className="fas fa-times" />
            Cancelar Edición
          </button>
        ) : null}
        {canDelete && (
          <button className="btn btn-danger" onClick={handleDelete}>
            <i className="fas fa-trash-alt" />
            Eliminar
          </button>
        )}
      </div>
      <GenericFrom
        fields={fields}
        data={data}
        onChange={handleChange}
        onBack={() => navigate(`/courses`)}
        onSave={handleSave}
        isEditing={isEditing && canEdit}
      />
    </div>
  )
}
export default ShowShow
