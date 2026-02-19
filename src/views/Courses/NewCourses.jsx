import GenericFrom from '../../components/GenericFrom' // Verifica que esta ruta sea correcta
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { sendRequest } from '../../utils/functions'
import { canManageCourses, getRole } from '../../utils/auth'
import { notifyError, notifySuccess } from '../../utils/notify'

const NewCourses = () => {
  const navigate = useNavigate()
  const role = getRole()

  const [data, setData] = useState({
    title: '',
    description: '',
    category: '',
    startDate: '',
    endDate: '',
    location: '',
  })

  const fields = [
    { key: 'title', label: 'Título', type: 'text' },
    { key: 'description', label: 'Descripción', type: 'textarea' }, 
    { key: 'category', label: 'Categoría', type: 'text' },
    { key: 'startDate', label: 'Fecha de inicio', type: 'date' },
    { key: 'endDate', label: 'Fecha de fin', type: 'date' },
    { key: 'location', label: 'Ubicación', type: 'text' },
  ]

  const handleChange = (field, value) => {
    setData(prev => ({ ...prev, [field]: value }))
  }

  const handleSave = async () => {
    const res = await sendRequest('POST', '/courses', data)
    if (res.success || res.status === 201 || res.status === 200) {
      await notifySuccess('Curso creado correctamente')
      navigate(`/courses`)
    } else {
      await notifyError(res.data?.message || res.message || 'Error al crear curso')
    }
  }

  if (!canManageCourses(role)) {
    return (
      <div className="app-page">
        <h1 className="app-title">Crear Curso</h1>
        <p className="app-subtitle">No tienes permisos para crear cursos.</p>
        <button className="btn btn-ghost" onClick={() => navigate('/courses')}>
          <i className="fas fa-arrow-left" />
          Volver
        </button>
      </div>
    )
  }

  return (
    <div className="app-page">
      <h1 className="app-title">Crear Curso</h1>
      <GenericFrom
        fields={fields}
        data={data}
        onChange={handleChange}
        onBack={() => navigate(`/courses`)}
        onSave={handleSave}
        isEditing={true} 
      />
    </div>
  )
}

export default NewCourses
