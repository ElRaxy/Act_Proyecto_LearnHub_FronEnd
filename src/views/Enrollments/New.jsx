import React, { useState, useEffect } from 'react'
import GenericFrom from '../../components/GenericFrom'
import { useNavigate } from 'react-router-dom'
import { sendRequest } from '../../utils/functions'
import { canManageEnrollments, getRole } from '../../utils/auth'

const NewEnrollment = () => {
  const navigate = useNavigate()
  const role = getRole()
  const canManage = canManageEnrollments(role)
  const [users, setUsers] = useState([])
  const [courses, setCourses] = useState([])
  const [loading, setLoading] = useState(true)

  const [data, setData] = useState({
    userId: '',
    courseId: '',
    enrollmentsDate: '',
    status: 'pendiente',
    notes: ''
  })

  useEffect(() => {
    if (!canManage) {
      navigate('/enrollments')
      return
    }
    const fetchData = async () => {
      setLoading(true)
      const usersRes = await sendRequest('GET', '/users')
      const coursesRes = await sendRequest('GET', '/courses')
      setUsers(usersRes.data || [])
      setCourses(coursesRes.data || [])
      setLoading(false)
    }
    fetchData()
  }, [canManage])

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
    const res = await sendRequest('POST', '/enrollments', data)
    if (res.success) {
      navigate('/enrollments')
    } else {
      alert(res.message || 'Error al crear la matrícula')
    }
  }

  if (!canManage) return null

  if (loading) return <div>Cargando datos...</div>

  return (
    <div style={{ padding: '20px' }}>
      <h1>Crear Matrícula</h1>
      <button onClick={() => navigate('/enrollments')}>Volver al listado</button>
      <GenericFrom
        fields={fields}
        data={data}
        onChange={handleChange}
        onBack={() => navigate('/enrollments')}
        onSave={handleSave}
        isEditing={true}
      />
    </div>
  )
}

export default NewEnrollment
