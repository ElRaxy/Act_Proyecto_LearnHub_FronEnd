import React, { useState, useEffect } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { sendRequest } from '../../utils/functions'

const ShowUsuario = () => {
    const { id } = useParams()
    const navigate = useNavigate()
    const myProfile = localStorage.getItem('profile')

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
            setDni(res.data.dni || ''); setFirstName(res.data.firstName || '')
            setLastName(res.data.lastName || ''); setEmail(res.data.email || '')
            setPhone(res.data.phone || ''); setProfile(res.data.profile || '')
        }
    }

    useEffect(() => {
        if (!myProfile) navigate("/")
        else getUsuario()
    }, [id])

    const handleSave = async () => {
        const res = await sendRequest("PUT", "/users/" + id, { dni, firstName, lastName, email, phone, profile })
        if (res.success) { setIsEditing(false); alert("Cambios guardados con éxito"); }
    }

    const inputStyle = { width: '90%', padding: '8px', border: isEditing ? '1px solid #007bff' : 'none', textAlign: 'center' }

    return (
        <div style={{ padding: '20px' }}>
            <h1>Detalle del Usuario</h1>
            <table border="1" style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'center' }}>
                <thead style={{ backgroundColor: '#f2f2f2' }}>
                    <tr>
                        <th>DNI</th><th>Nombre</th><th>Apellidos</th><th>Email</th><th>Rol</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td><input value={dni} disabled={!isEditing || myProfile !== 'ADMINISTRADOR'} onChange={e => setDni(e.target.value)} style={inputStyle} /></td>
                        <td><input value={firstName} disabled={!isEditing} onChange={e => setFirstName(e.target.value)} style={inputStyle} /></td>
                        <td><input value={lastName} disabled={!isEditing} onChange={e => setLastName(e.target.value)} style={inputStyle} /></td>
                        <td><input value={email} disabled={!isEditing} onChange={e => setEmail(e.target.value)} style={inputStyle} /></td>
                        <td>
                            <select value={profile} disabled={!isEditing || myProfile !== 'ADMINISTRADOR'} onChange={e => setProfile(e.target.value)} style={inputStyle}>
                                <option value="ADMINISTRADOR">ADMINISTRADOR</option>
                                <option value="PROFESOR">PROFESOR</option>
                                <option value="ALUMNO">ALUMNO</option>
                            </select>
                        </td>
                    </tr>
                </tbody>
            </table>
            <div style={{ marginTop: '20px' }}>
                <button onClick={() => navigate("/usuarios")}>Volver</button>
                {/* EL ALUMNO NO PUEDE EDITAR (Botón oculto para él) */}
                {myProfile !== 'ALUMNO' && (
                    !isEditing ? 
                    <button onClick={() => setIsEditing(true)} style={{ marginLeft: '10px' }}>Editar Datos</button> : 
                    <button onClick={handleSave} style={{ marginLeft: '10px', backgroundColor: 'green', color: 'white' }}>Guardar</button>
                )}
            </div>
        </div>
    )
}

export default ShowUsuario