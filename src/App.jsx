import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import UsuariosIndex from "./views/usuarios/IndexUsuarios";
import UsuariosShow from "./views/usuarios/ShowUsuarios";
import Login from "./views/usuarios/Login"
import Register from "./views/usuarios/Register"
import Panel from "./views/Panel"
import IndexCourses from './views/Courses/IndexCourses'
import NewCourses from './views/Courses/NewCourses'
import ShowCourses from './views/Courses/ShowCourses'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Redireccion al login */}
        <Route path="/" element={<Navigate to="/login" replace />} />
        {/* Login y Registro */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        {/* Panel */}
        <Route path="/panel" element={<Panel />} />
        {/* Usuarios */}
        <Route path="/usuarios" element={<UsuariosIndex />} />
        <Route path="/usuarios/:id" element={<UsuariosShow />} />
        {/* Courses */}
        <Route path="/courses" element={<IndexCourses />} />
        <Route path="/courses/new" element={<NewCourses />} />
        <Route path="/courses/:id" element={<ShowCourses />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
