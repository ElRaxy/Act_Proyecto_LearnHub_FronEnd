import React, { useState } from 'react'
import { sendRequest } from "../../utils/functions"
import { useNavigate, Link } from "react-router-dom"

const Login = () => {
    // Cambiamos 'username' por 'email' para que sea más claro
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const navigate = useNavigate()

    const handleLogin = async() => {
        // Enviamos 'email' y 'password' en el cuerpo de la petición
        const res = await sendRequest(
            "POST",
            "/users/login",
            { email, password }
        )

        if(res.success){
            if (res.data && res.data.token) {
                localStorage.setItem("token", res.data.token)
            }
            alert("¡Bienvenido!")
            navigate("/panel") // Redirigiremos al panel tras el éxito
        } else {
            alert("Error: " + res.message)
        }
    }

    return (
        <div style={{ padding: '20px' }}>
            <h1>Login</h1>
            <input
                type="email" // Cambiado a tipo email para validación básica
                placeholder="Email..."
                value={email}
                onChange={(e) => setEmail(e.target.value)}
            />
            <br />
            <input
                type="password"
                placeholder='Contraseña...'
                value={password}
                onChange={(e) => setPassword(e.target.value)}
            />
            <br />
            <button onClick={handleLogin}>Entrar</button>
            <div style={{ marginTop: '12px' }}>
                <Link to="/register">¿No tienes cuenta? Regístrate</Link>
            </div>
        </div>
    )
}

export default Login
