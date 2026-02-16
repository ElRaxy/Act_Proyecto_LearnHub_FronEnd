import React, { useEffect, useState } from 'react'
import { sendRequest } from '../../utils/functions'
import { useNavigate } from 'react-router-dom'
import {
  canDeleteUsers,
  canEditUser,
  canViewUsersList,
  getRole,
} from '../../utils/auth'

const Index = () => {
  const [usuarios, setUsuarios] = useState([])
  const navigate = useNavigate()

  const role = getRole()
  const canViewList = canViewUsersList(role)
  const canDelete = canDeleteUsers(role)

  const getUsuarios = async () => {
    if (!canViewList) return
    const res = await sendRequest('GET', '/users')
    if (res.success) setUsuarios(res.data)
  }

  const eliminar = async id => {
    if (!canDelete) return
    if (window.confirm('¿Eliminar usuario?')) {
      const res = await sendRequest('DELETE', '/users/' + id, {})
      if (res.success) getUsuarios()
    }
  }

  useEffect(() => {
    if (!canViewList) navigate('/panel')
    else getUsuarios()
  }, [canViewList])

  if (!canViewList) return null

  return (
    <div style={{ padding: '30px', fontFamily: 'Arial, sans-serif' }}>
      <h1>Gestión de Usuarios</h1>
      <button onClick={() => navigate('/panel')}>Volver al panel</button>
      <table border="1" style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          <tr style={{ background: '#343a40', color: 'white' }}>
            <th>DNI</th>
            <th>Nombre</th>
            <th>Perfil</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {usuarios.map(u => {
            const puedeEditar = canEditUser(role)

            return (
              <tr key={u._id || u.id} style={{ textAlign: 'center' }}>
                <td>{u.dni}</td>
                <td>
                  {u.firstName} {u.lastName}
                </td>
                <td>{u.profile}</td>
                <td>
                  <button
                    onClick={() => navigate('/usuarios/' + (u._id || u.id))}
                  >
                    {puedeEditar ? 'Ver / Editar' : 'Ver'}
                  </button>
                  {canDelete && (
                    <button
                      onClick={() => eliminar(u._id || u.id)}
                      style={{ color: 'red', marginLeft: '5px' }}
                    >
                      Borrar
                    </button>
                  )}
                </td>
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}

export default Index
