import React, { useEffect, useState } from 'react'
import { sendRequest } from '../../utils/functions'
import { useNavigate } from "react-router-dom"

const Index = () => {
  const [usuarios, setUsuarios] = useState([])
  const navigate = useNavigate()
  const role = localStorage.getItem('profile')

  const getUsuarios = async () => {
    const res = await sendRequest("GET", "/users")
    if (res.success) setUsuarios(res.data)
  }

  const eliminar = async (id) => {
    if (role !== 'ADMINISTRADOR') return
    if (window.confirm("¿Estás seguro de eliminar este usuario?")) {
      const res = await sendRequest("DELETE", "/users/" + id, {})
      if (res.success) { alert("Usuario eliminado"); getUsuarios(); }
    }
  }

  useEffect(() => { 
    if (role) getUsuarios() 
    else navigate("/") 
  }, [role])

  return (
    <div style={{ padding: '20px' }}>
      <h1>Listado de Usuarios</h1>
      <table border="1px" style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead style={{ backgroundColor: '#f2f2f2' }}>
          <tr>
            <th>DNI</th><th>NOMBRE COMPLETO</th><th>EMAIL</th><th>PERFIL</th><th>ACCIONES</th>
          </tr>
        </thead>
        <tbody>
          {usuarios.map((u) => (
            <tr key={u._id}>
              <td>{u.dni}</td>
              <td>{u.firstName} {u.lastName}</td>
              <td>{u.email}</td>
              <td>{u.profile}</td>
              <td>
                <button onClick={() => navigate("/usuarios/" + u._id)}>Ver Detalles</button>
                {role === 'ADMINISTRADOR' && (
                  <button onClick={() => eliminar(u._id)} style={{ color: 'red', marginLeft: '10px' }}>Borrar</button>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default Index