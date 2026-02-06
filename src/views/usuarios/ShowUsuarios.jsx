import React, { useState, useEffect } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { sendRequest } from '../../utils/functions'

const ShowUsuario = () => {
    const { id } = useParams()
    const navigate = useNavigate()
    
    const [dni, setDni] = useState('')
    const [firstName, setFirstName] = useState('')
    const [lastName, setLastName] = useState('')
    const [email, setEmail] = useState('')
    const [phone, setPhone] = useState('')
    const [profile, setProfile] = useState('') 
    
    const [isEditing, setIsEditing] = useState(false)

    const getUsuario = async () => {
        const res = await sendRequest("GET", "/users/show/" + id)
        if (res.success) {
            setDni(res.data.dni || '')
            setFirstName(res.data.firstName || '')
            setLastName(res.data.lastName || '')
            setEmail(res.data.email || '')
            setPhone(res.data.phone || '')
            setProfile(res.data.profile || '')
        } else {
            alert("Error: " + res.message)
        }
    }

    useEffect(() => { getUsuario() }, [id])

    const handleSave = async () => {
        const datosActualizados = { dni, firstName, lastName, email, phone, profile }
        const res = await sendRequest("PUT", "/users/" + id, datosActualizados)
        
        if (res.success) {
            setIsEditing(false);
            alert("Usuario actualizado con éxito");
            navigate("/usuarios");
        } else {
            alert(res.message);
        }
    }

    const inputStyle = {
        width: '90%',
        padding: '8px',
        border: isEditing ? '1px solid #007bff' : 'none',
        backgroundColor: isEditing ? '#fff' : 'transparent',
        textAlign: 'center', // Centrado para que encaje con los títulos
        outline: 'none',
        fontSize: '14px'
    }

    return (
        <div style={{ padding: '20px' }}>
            <h1>Gestión de Usuario</h1>
            <p>ID: <code>{id}</code></p>

            <div style={{ overflowX: 'auto' }}>
                <table border="1" style={{ width: '100%', borderCollapse: 'collapse', marginTop: '20px', textAlign: 'center' }}>
                    <thead style={{ backgroundColor: '#f2f2f2' }}>
                        <tr>
                            <th style={{ padding: '12px' }}>DNI</th>
                            <th style={{ padding: '12px' }}>Nombre</th>
                            <th style={{ padding: '12px' }}>Apellido</th>
                            <th style={{ padding: '12px' }}>Email</th>
                            <th style={{ padding: '12px' }}>Teléfono</th>
                            <th style={{ padding: '12px' }}>Perfil / Rol</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td style={{ padding: '10px' }}>
                                <input type="text" value={dni} onChange={(e) => setDni(e.target.value)} disabled={!isEditing} style={inputStyle} />
                            </td>
                            <td style={{ padding: '10px' }}>
                                <input type="text" value={firstName} onChange={(e) => setFirstName(e.target.value)} disabled={!isEditing} style={inputStyle} />
                            </td>
                            <td style={{ padding: '10px' }}>
                                <input type="text" value={lastName} onChange={(e) => setLastName(e.target.value)} disabled={!isEditing} style={inputStyle} />
                            </td>
                            <td style={{ padding: '10px' }}>
                                <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} disabled={!isEditing} style={inputStyle} />
                            </td>
                            <td style={{ padding: '10px' }}>
                                <input type="text" value={phone} onChange={(e) => setPhone(e.target.value)} disabled={!isEditing} style={inputStyle} />
                            </td>
                            <td style={{ padding: '10px' }}>
                                <select 
                                    value={profile} 
                                    onChange={(e) => setProfile(e.target.value)} 
                                    disabled={!isEditing} 
                                    style={{...inputStyle, appearance: isEditing ? 'auto' : 'none'}}
                                >
                                    <option value="ADMINISTRADOR">ADMINISTRADOR</option>
                                    <option value="PROFESOR">PROFESOR</option>
                                    <option value="ALUMNO">ALUMNO</option>
                                </select>
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div>

            <div style={{ marginTop: '30px' }}>
                <button onClick={() => navigate("/usuarios")} style={{ padding: '10px 20px', cursor: 'pointer' }}>
                    Volver
                </button>

                {!isEditing ? (
                    <button 
                        onClick={() => setIsEditing(true)} 
                        style={{ marginLeft: '10px', padding: '10px 20px', backgroundColor: '#007bff', color: 'white', border: 'none', cursor: 'pointer' }}
                    >
                        Editar
                    </button>
                ) : (
                    <button 
                        onClick={handleSave} 
                        style={{ marginLeft: '10px', padding: '10px 20px', backgroundColor: 'green', color: 'white', border: 'none', cursor: 'pointer' }}
                    >
                        Guardar Cambios
                    </button>
                )}
            </div>
        </div>
    )
}

export default ShowUsuario