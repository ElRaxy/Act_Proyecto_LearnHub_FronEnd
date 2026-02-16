import React, { useState, useEffect } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { sendRequest } from '../../utils/functions'
import GenericFrom from '../../components/GenericFrom'
import { canEditUser, canViewUsersList, getRole } from '../../utils/auth'

const ShowUsuario = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  
  const myProfile = getRole()

  const [userData, setUserData] = useState({})
  const [isEditing, setIsEditing] = useState(false)

  const isAdmin = myProfile === 'ADMINISTRADOR'
  const canEdit = canEditUser(myProfile)
  const canView = canViewUsersList(myProfile)

  const fields = [
    { key: 'dni', label: 'DNI', type: 'text', disabled: !isAdmin },
    { key: 'firstName', label: 'Nombre', type: 'text' },
    { key: 'lastName', label: 'Apellidos', type: 'text' },
    { key: 'email', label: 'Email', type: 'email' },
    { 
      key: 'profile', 
      label: 'Perfil', 
      type: 'select',
      disabled: !isAdmin, // El profesor puede editar datos, pero no cambiar roles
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
    if (!canView) return
    const res = await sendRequest("GET", "/users/show/" + id)
    if (res.success) setUserData(res.data)
  }

  useEffect(() => {
    if (!canView) navigate('/panel')
    else getUsuario()
  }, [id, canView])

  const handleSave = async () => {
    const res = await sendRequest("PUT", "/users/" + id, userData)
    if (res.success) {
      setIsEditing(false)
      alert("Cambios guardados con éxito")
    }
  }

  return (
    <div style={{ padding: '30px', fontFamily: 'Arial, sans-serif' }}>
      <h1>Información del Perfil</h1>
      <hr />
      <div style={{ display: 'flex', gap: '10px', marginBottom: '16px' }}>
        <button onClick={() => navigate('/panel')}>Volver al panel</button>
        <button onClick={() => navigate('/usuarios')}>Volver al listado</button>
      </div>
      
      {/* Botón visible para perfiles con permiso de edición */}
      {!isEditing && canEdit && (
        <button 
          onClick={() => setIsEditing(true)} 
          style={{ 
            marginBottom: '20px', 
            padding: '10px 25px', 
            backgroundColor: '#007bff', 
            color: 'white', 
            border: 'none', 
            borderRadius: '4px', 
            cursor: 'pointer',
            fontWeight: 'bold'
          }}
        >
          Activar Edición
        </button>
      )}

      <div style={{ background: '#f9f9f9', padding: '20px', borderRadius: '8px', border: '1px solid #ddd' }}>
        <GenericFrom 
          data={userData}
          fields={fields}
          onChange={(key, val) => setUserData({...userData, [key]: val})}
          onSave={handleSave}
          onBack={() => navigate("/usuarios")}
          isEditing={isEditing} 
        />
      </div>
    </div>
  )
}

export default ShowUsuario
