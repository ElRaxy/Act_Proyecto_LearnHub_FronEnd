import GenericFrom from '../../components/GenericFrom'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { sendRequest } from '../../utils/function'

const NewCourses = () => {
  const navigate = useNavigate()

  const [data, setData] = useState({
    title: '',
    description: '',
    category: '',
  })

  const fields = [
    { key: 'title', label: 'Titulo', type: 'text' },
    { key: 'description', label: 'Descripcion', type: 'text' },
    {
      key: 'category',
      label: 'Categoria',
      type: 'select',
      option: categorias,
      optionValue: '_id',
      optionLabel: 'title',
    },
  ]

  const handleChange = (field, value) => {
    setData(prev => ({ ...prev, [field]: value }))
  }

  const handleSave = async () => {
    const res = await sendRequest('POST', '/courses', data)
    if (res.succes) {
      alert('Curso creado correctamente')
      navigate(`/courses`)
    } else {
      alert('Error' + res.status + '' + (res.data?.message || res.message))
    }
  }

  return (
    <div>
      <h1>Nuevo curso</h1>
      <GenericFrom
        fields={fields}
        data={data}
        onChange={handleChange}
        onBack={() => navigate(`/courses`)}
        onSave={handleSave}
        isEditing={isEditing}
      />
    </div>
  )
}

export default NewCourses
