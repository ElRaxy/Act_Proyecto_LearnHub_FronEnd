import React, { useEffect, useState } from 'react'
import { sendRequest } from '../../utils/functions'
import { useNavigate } from "react-router-dom"
import GenericFrom from '../../components/GenericFrom'

const Index = () => {
  const [usuarios, setUsuarios] = useState([])
  const [userData, setUserData] = useState({ dni: '', firstName: '', lastName: '', email: '', profile: 'ALUMNO' })
  const [isCreating, setIsCreating] = useState(false)
  const navigate = useNavigate()
  const role = localStorage.getItem('profile')

  const fields = [
    { key: 'dni', label: 'DNI', type: 'text' },
    { key: 'firstName', label: 'Nombre', type: 'text' },
    { key: 'lastName', label: 'Apellidos', type: 'text' },
    { key: 'email', label: 'Email', type: 'email' },
    { 
      key: 'profile', 
      label: 'Perfil', 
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

  const getUsuarios = async () => {
    const res = await sendRequest("GET", "/users")
    if (res.success) setUsuarios(res.data)
  }

  const handleLogout = () => {
    if(window.confirm("¿Deseas cerrar la sesión?")) {
      localStorage.clear()
      navigate("/")
    }
  }

  

  const eliminar = async (id) => {
    if (window.confirm("¿Deseas probar la eliminación de este usuario?")) {
      const res = await sendRequest("DELETE", "/users/" + id, {})
      if (res.success) {
        alert("Usuario eliminado")
        getUsuarios()
      } else {
        alert("ERROR DEL SERVIDOR (403): No tienes permisos")
      }
    }
  }

  useEffect(() => { 
    if (role) getUsuarios() 
    else navigate("/") 
  }, [role, navigate])

  const handleChange = (key, val) => setUserData({...userData, [key]: val})

  // Estilos constantes para el botón de Logout
  const logoutButtonStyle = {
    backgroundColor: '#dc3545',
    color: 'white',
    border: 'none',
    padding: '8px 16px',
    borderRadius: '4px',
    cursor: 'pointer',
    fontWeight: 'bold',
    fontSize: '14px',
    transition: 'background-color 0.3s'
  };

  return (
    <div style={{ padding: '30px', fontFamily: 'Arial, sans-serif' }}>
      {/* Header Estilizado */}
      <div style={{ 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'center', 
        borderBottom: '2px solid #eee', 
        paddingBottom: '10px',
        marginBottom: '20px' 
      }}>
        <h1 style={{ margin: 0, color: '#333' }}>Gestión de Usuarios</h1>
        
        <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
          <span style={{ fontSize: '14px', color: '#666', background: '#f0f0f0', padding: '5px 10px', borderRadius: '15px' }}>
            Sesión: <strong>{role}</strong>
          </span>
          <button 
            onClick={handleLogout} 
            style={logoutButtonStyle}
            onMouseOver={(e) => e.target.style.backgroundColor = '#c82333'}
            onMouseOut={(e) => e.target.style.backgroundColor = '#dc3545'}
          >
            Cerrar Sesión
          </button>
        </div>
      </div>

      {isCreating && (
        <div style={{ background: '#f8f9fa', padding: '20px', borderRadius: '8px', border: '1px solid #ddd', marginBottom: '30px' }}>
          <h3 style={{ marginTop: 0 }}>Formulario de Registro</h3>
          <GenericFrom 
            data={userData} 
            fields={fields} 
            onChange={handleChange} 
            onSave={handleSaveNew} 
            onBack={() => setIsCreating(false)} 
            isEditing={true} 
          />
        </div>
      )}

      {/* Tabla con mejor espaciado */}
      <table border="1" style={{ width: '100%', borderCollapse: 'collapse', boxShadow: '0 2px 5px rgba(0,0,0,0.1)' }}>
        <thead>
          <tr style={{ background: '#343a40', color: 'white' }}>
            <th style={{ padding: '12px' }}>DNI</th>
            <th>Nombre Completo</th>
            <th>Email</th>
            <th>Perfil</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {usuarios.map(u => (
            <tr key={u._id} style={{ textAlign: 'center' }}>
              <td style={{ padding: '10px' }}>{u.dni}</td>
              <td>{u.firstName} {u.lastName}</td>
              <td>{u.email}</td>
              <td>
                <span style={{ 
                  padding: '3px 8px', 
                  borderRadius: '10px', 
                  fontSize: '12px', 
                  background: u.profile === 'ADMINISTRADOR' ? '#ffeeba' : '#e2e3e5' 
                }}>
                  {u.profile}
                </span>
              </td>
              <td>
                <button 
                  onClick={() => navigate("/usuarios/" + u._id)}
                  style={{ marginRight: '5px', padding: '5px 10px', cursor: 'pointer' }}
                >
                  Ver
                </button>
                <button 
                  onClick={() => eliminar(u._id)} 
                  style={{ color: 'red', padding: '5px 10px', cursor: 'pointer' }}
                >
                  Borrar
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