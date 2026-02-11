import React, { useState, useEffect } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { sendRequest } from '../../utils/functions'
import GenericFrom from '../../components/GenericFrom' // Asegúrate de que el nombre coincida

const ShowUsuario = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const myProfile = localStorage.getItem('profile')

  const [userData, setUserData] = useState({})
  const [isEditing, setIsEditing] = useState(false)

  const fields = [
    { key: 'dni', label: 'DNI', type: 'text' },
    { key: 'firstName', label: 'Nombre', type: 'text' },
    { key: 'lastName', label: 'Apellidos', type: 'text' },
    { key: 'email', label: 'Email', type: 'email' },
    { 
      key: 'profile', 
      label: 'Perfil / Rol', 
      type: 'select',
      options: [
        { id: 'ADMINISTRADOR', nombre: 'ADMINISTRADOR' },
        { id: 'PROFESOR', nombre: 'PROFESOR' },
        { id: 'ALUMNO', nombre: 'ALUMNO' }
      ],
      optionValue: 'id',
      optionLabel: 'nombre'
    }
  ]

  const getUsuario = async () => {
    const res = await sendRequest("GET", "/users/show/" + id)
    if (res.success) setUserData(res.data)
  }

  useEffect(() => {
    if (!myProfile) navigate("/")
    else getUsuario()
  }, [id])

  const handleSave = async () => {
    const res = await sendRequest("PUT", "/users/" + id, userData)
    if (res.success) {
      setIsEditing(false)
      alert("Cambios guardados con éxito")
    } else {
      alert("ERROR DE PERMISOS: " + (res.message || "No puedes realizar esta acción"))
    }
  }

  return (
    <div style={{ padding: '20px' }}>
      <h1>Información del Perfil</h1>
      
      {!isEditing && (
        <button onClick={() => setIsEditing(true)} style={{ marginBottom: '20px' }}>
          Activar Edición
        </button>
      )}

      <GenericFrom 
        data={userData}
        fields={fields}
        onChange={(key, val) => setUserData({...userData, [key]: val})}
        onSave={handleSave}
        onBack={() => navigate("/usuarios")}
        isEditing={isEditing}
      />
    </div>
  )
}

export default ShowUsuario