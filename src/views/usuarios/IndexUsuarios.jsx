import React, { useEffect, useState } from 'react'
import { sendRequest } from '../../utils/functions'
import { useNavigate } from 'react-router-dom'
import {
  canDeleteUsers,
  canEditUser,
  canViewUsersList,
  getRole,
} from '../../utils/auth'
import { confirmAction, notifyError, notifySuccess } from '../../utils/notify'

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
    const confirmed = await confirmAction({
      title: 'Eliminar usuario',
      text: 'Esta acción no se puede deshacer.',
      confirmButtonText: 'Sí, eliminar',
    })
    if (!confirmed) return

    const res = await sendRequest('DELETE', '/users/' + id, {})
    if (res.success) {
      await notifySuccess('Usuario eliminado correctamente')
      await getUsuarios()
      return
    }
    await notifyError(res.data?.message || res.message || 'No se pudo eliminar el usuario')
  }

  useEffect(() => {
    if (!canViewList) navigate('/panel')
    else getUsuarios()
  }, [canViewList])

  if (!canViewList) return null

  return (
    <div className="app-page">
      <h1 className="app-title">Gestión de Usuarios</h1>
      <div className="app-actions">
        <button className="btn btn-ghost" onClick={() => navigate('/panel')}>
          <i className="fas fa-arrow-left" />
          Volver al panel
        </button>
      </div>
      {usuarios.length === 0 ? (
        <div className="empty-state">No hay usuarios para mostrar.</div>
      ) : (
        <div className="entity-grid">
          {usuarios.map(u => {
            const puedeEditar = canEditUser(role)
            const id = u._id || u.id

            return (
              <article className="entity-card" key={id}>
                <h2 className="entity-title">
                  {u.firstName} {u.lastName}
                </h2>
                <p className="entity-meta">DNI: {u.dni}</p>
                <p className="entity-meta">Perfil: {u.profile}</p>
                <p className="entity-meta">{u.email || 'Sin email'}</p>
                <div className="entity-id">{id}</div>
                <div className="entity-actions">
                  <button
                    className="btn"
                    onClick={() => navigate('/usuarios/' + id)}
                  >
                    <i className="fas fa-eye" />
                    {puedeEditar ? 'Ver / Editar' : 'Ver'}
                  </button>
                  {canDelete && (
                    <button
                      className="btn btn-danger"
                      onClick={() => eliminar(id)}
                    >
                      <i className="fas fa-trash-alt" />
                      Borrar
                    </button>
                  )}
                </div>
              </article>
            )
          })}
        </div>
      )}
    </div>
  )
}

export default Index
