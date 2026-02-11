import IndexEnrollments from "./views/Enrollments/Index"
import NewEnrollment from "./views/Enrollments/New"
//import EditEnrollment from "./views/Enrollments/Edit"
import ShowEnrollment from "./views/Enrollments/Show";


import React, { useState } from 'react';
import { BrowserRouter, Route, Routes, Navigate } from 'react-router-dom';

// Estilos
import './App.css';

// Vistas de Cursos
import IndexCourses from './views/Courses/IndexCourses';
import NewCourses from './views/Courses/NewCourses';
import ShowCourses from './views/Courses/ShowCourses';

// Vistas de Usuarios
import UsuariosIndex from "./views/usuarios/IndexUsuarios";
import UsuariosShow from "./views/usuarios/ShowUsuarios";
import Login from "./views/usuarios/Login";

function App() {
  //Javascript
  //HOOKs
  
  //HTML "tuneado"
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/enrollments" element={<IndexEnrollments />} />
        <Route path="/enrollments/new" element={<NewEnrollment />} />
        <Route path="/enrollments/:id" element={<ShowEnrollment />} />
        
        <Route path="/courses" element={<IndexCourses />} />
        <Route path="/courses/new" element={<NewCourses />} />
        <Route path="/courses/:id" element={<ShowCourses />} />
        {/* Ruta para el listado general */}
        <Route path="/usuarios" element={<UsuariosIndex />} />

        <Route path="/usuarios/:id" element={<UsuariosShow />} />
      </Routes>
    </BrowserRouter>    


  )
}

export default App


