import React, { useState } from 'react'
import { sendRequest } from '../../utils/functions'
import { useNavigate, Link } from 'react-router-dom'
import { notifyError, notifySuccess } from '../../utils/notify'

const Register = () => {
  const [dni, setDni] = useState('')
  const [firstName, setFirstName] = useState('')
  const [lastName, setLastName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [birthDate, setBirthDate] = useState('')
  const [profile, setProfile] = useState('ALUMNO')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const navigate = useNavigate()

  const passwordRegex =
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[-_!?,@#$%^&*()])[A-Za-z\d-_!?,@#$%^&*()]{8,}$/

  const handleRegister = async () => {
    if (password !== confirmPassword) {
      await notifyError('Las contraseñas no coinciden')
      return
    }

    if (!passwordRegex.test(password)) {
      await notifyError(
        'La contraseña debe tener 8+ caracteres, mayúscula, minúscula, número y un carácter especial.'
      )
      return
    }

    const res = await sendRequest('POST', '/users/register', {
      dni,
      firstName,
      lastName,
      email,
      phone,
      birthDate,
      profile,
      password,
    })

    if (res.success) {
      await notifySuccess(
        'Usuario registrado correctamente. Ahora puedes iniciar sesión.'
      )
      navigate('/login')
    } else {
      await notifyError(res.data?.message || res.message || 'Error al registrar')
    }
  }

  return (
    <div className="auth-wrap">
      <div className="auth-card">
        <h1 className="app-title">Registro</h1>
        <p className="app-subtitle">Crea tu cuenta para entrar en LearnHub.</p>
        <div className="form-grid">
          <div className="form-row">
            <label className="field-label">DNI</label>
            <input
              className="input"
              type="text"
              placeholder="DNI..."
              value={dni}
              onChange={e => setDni(e.target.value)}
            />
          </div>
          <div className="form-row">
            <label className="field-label">Nombre</label>
            <input
              className="input"
              type="text"
              placeholder="Nombre..."
              value={firstName}
              onChange={e => setFirstName(e.target.value)}
            />
          </div>
          <div className="form-row">
            <label className="field-label">Apellidos</label>
            <input
              className="input"
              type="text"
              placeholder="Apellidos..."
              value={lastName}
              onChange={e => setLastName(e.target.value)}
            />
          </div>
          <div className="form-row">
            <label className="field-label">Email</label>
            <input
              className="input"
              type="email"
              placeholder="Email..."
              value={email}
              onChange={e => setEmail(e.target.value)}
            />
          </div>
          <div className="form-row">
            <label className="field-label">Teléfono</label>
            <input
              className="input"
              type="text"
              placeholder="Teléfono..."
              value={phone}
              onChange={e => setPhone(e.target.value)}
            />
          </div>
          <div className="form-row">
            <label className="field-label">Fecha de nacimiento</label>
            <input
              className="input"
              type="date"
              value={birthDate}
              onChange={e => setBirthDate(e.target.value)}
            />
          </div>
          <div className="form-row">
            <label className="field-label">Perfil</label>
            <select
              className="select"
              value={profile}
              onChange={e => setProfile(e.target.value)}
            >
              <option value="ALUMNO">ALUMNO</option>
              <option value="PROFESOR">PROFESOR</option>
              <option value="ADMINISTRADOR">ADMINISTRADOR</option>
            </select>
          </div>
          <div className="form-row">
            <label className="field-label">Contraseña</label>
            <input
              className="input"
              type="password"
              placeholder="Contraseña..."
              value={password}
              onChange={e => setPassword(e.target.value)}
            />
          </div>
          <div className="form-row">
            <label className="field-label">Repetir contraseña</label>
            <input
              className="input"
              type="password"
              placeholder="Repetir contraseña..."
              value={confirmPassword}
              onChange={e => setConfirmPassword(e.target.value)}
            />
          </div>
        </div>
        <div className="auth-actions">
          <button className="btn btn-primary" onClick={handleRegister}>
            <i className="fas fa-user-plus" />
            Registrar
          </button>
          <Link className="btn btn-ghost" to="/login">
            <i className="fas fa-arrow-left" />
            Volver al login
          </Link>
        </div>
      </div>
    </div>
  )
}

export default Register
