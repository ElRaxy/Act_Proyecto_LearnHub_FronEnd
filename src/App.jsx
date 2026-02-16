import React from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'

//. Panel para elegir entre vistas
import Panel from './views/Panel'

//Login y Registro
import Login from './views/usuarios/Login'
import Register from './views/usuarios/Register'

//Users
import UsuariosIndex from './views/usuarios/IndexUsuarios'
import UsuariosShow from './views/usuarios/ShowUsuarios'
//Courses
import IndexCourses from './views/Courses/IndexCourses'
import NewCourses from './views/Courses/NewCourses'
import ShowCourses from './views/Courses/ShowCourses'
//Enrollments
import IndexEnrollments from './views/Enrollments/Index'
import NewEnrollment from './views/Enrollments/New'
import ShowEnrollment from './views/Enrollments/Show'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Redireccion allogin */}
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

        <Route path="/enrollments" element={<IndexEnrollments />} />
        <Route path="/enrollments/new" element={<NewEnrollment />} />
        <Route path="/enrollments/:id" element={<ShowEnrollment />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
