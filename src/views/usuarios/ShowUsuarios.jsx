import React, { useState, useEffect } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { sendRequest } from '../../utils/functions'
import GenericFrom from '../../components/GenericFrom'
import { canEditUser, canViewUsersList, getRole } from '../../utils/auth'
import { notifyError, notifySuccess } from '../../utils/notify'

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
      await notifySuccess('Cambios guardados con éxito')
      return
    }
    await notifyError(res.data?.message || res.message || 'No se pudo guardar')
  }

  return (
    <div className="app-page">
      <h1 className="app-title">Información del Perfil</h1>
      <hr />
      <div className="app-actions">
        <button className="btn btn-ghost" onClick={() => navigate('/panel')}>
          <i className="fas fa-arrow-left" />
          Volver al panel
        </button>
        <button className="btn btn-ghost" onClick={() => navigate('/usuarios')}>
          <i className="fas fa-list" />
          Volver al listado
        </button>
        {!isEditing && canEdit && (
          <button className="btn btn-primary" onClick={() => setIsEditing(true)}>
            <i className="fas fa-edit" />
            Activar Edición
          </button>
        )}
      </div>

      <div>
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
