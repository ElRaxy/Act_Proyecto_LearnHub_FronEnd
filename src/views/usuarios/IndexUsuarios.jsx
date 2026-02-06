import React, { useEffect, useState } from 'react'
import { sendRequest } from '../../utils/functions'
import { useNavigate } from "react-router-dom"

const Index = () => {
  const [usuarios, setUsuarios] = useState([])
  const navigate = useNavigate()

  const getUsuarios = async () => {
    const res = await sendRequest("GET", "/users")
    if (res.success) setUsuarios(res.data)
  }

  // ESTA ES LA OPCIÓN DE ELIMINAR (No es una vista, es una función)
  const eliminar = async (id) => {
    if(window.confirm("¿Deseas eliminar este usuario?")) {
      const res = await sendRequest("DELETE", "/users/" + id)
      if(res.success) getUsuarios() // Recargamos la lista
    }
  }

  useEffect(() => { getUsuarios() }, [])

  return (
    <div>
      <h1>Listado de Usuarios</h1>
      <table border="1px">
        <thead>
          <tr>
            <th>ID</th>
            <th>NOMBRE</th>
            <th>EMAIL</th>
            <th>ACCIONES</th>
          </tr>
        </thead>
        <tbody>
          {usuarios.map((u) => (
            <tr key={u._id}>
              <td>{u._id}</td>
              <td>{u.firstName + " " + u.lastName}</td>
              <td>{u.email}</td>
              <td>
                {/* Opción 1: Ver detalles (Vista) */}
                <button onClick={() => navigate("/usuarios/" + u._id)}>Ver detalles</button>

                {/* Opción 2: Eliminar (Acción) */}
                <button onClick={() => eliminar(u._id)} style={{color: 'red'}}>Eliminar</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
export default Index
