import React, { useEffect, useState } from 'react'
import { sendRequest } from '../../utils/functions'
import { useNavigate } from "react-router-dom"

const Index = () => {
  const [usuarios, setUsuarios] = useState([])
  const navigate = useNavigate()

  const getUsuarios = async () => {
    const res = await sendRequest("GET", "/users")
    if (res.success) {
      setUsuarios(res.data)
    } else {
      console.error("Error al cargar usuarios:", res.message)
    }
  }

  const eliminar = async (id) => {
    // 1. Verificación de seguridad de ID
    if (!id || typeof id !== 'string' || id.length < 10) {
        alert("ID de usuario no válido para el sistema");
        return;
    }

    if (window.confirm("¿Estás seguro de eliminar este usuario?")) {
      // 2. Limpieza extrema del ID
      const cleanId = id.trim();
      
      // 3. Petición con manejo de error específico
      // Nota: Algunos backends necesitan un objeto vacío {} como tercer parámetro en DELETE
      const res = await sendRequest("DELETE", "/users/" + cleanId, {});
      
      if (res.success) {
        alert("Usuario eliminado correctamente");
        getUsuarios(); 
      } else {
        // Mostramos el mensaje exacto que devuelve el servidor
        alert("El servidor rechazó la acción (400): " + (res.message || "Error de validación"));
        console.log("Respuesta completa del error:", res);
      }
    }
  }

  useEffect(() => { getUsuarios() }, [])

  return (
    <div style={{ padding: '20px' }}>
      <h1>Listado de Usuarios</h1>
      <table border="1px" style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead style={{ backgroundColor: '#f2f2f2' }}>
          <tr>
            <th>DNI</th>
            <th>NOMBRE COMPLETO</th>
            <th>EMAIL</th>
            <th>PERFIL</th>
            <th>ACCIONES</th>
          </tr>
        </thead>
        <tbody>
          {usuarios.map((u) => (
            <tr key={u._id}>
              <td style={{ padding: '8px' }}>{u.dni}</td>
              <td style={{ padding: '8px' }}>{u.firstName} {u.lastName}</td>
              <td style={{ padding: '8px' }}>{u.email}</td>
              <td style={{ padding: '8px' }}>{u.profile}</td>
              <td style={{ padding: '8px' }}>
                <button onClick={() => navigate("/usuarios/" + u._id)}>Ver</button>
                <button 
                  onClick={() => eliminar(u._id)} 
                  style={{ color: 'red', marginLeft: '10px' }}
                >
                  Eliminar
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default Index