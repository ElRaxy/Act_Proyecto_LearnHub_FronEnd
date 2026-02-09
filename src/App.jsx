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


  return (
    <BrowserRouter>
      <Routes>
        <Route path="/courses" element={<IndexCourses />} />
        <Route path="/courses/new" element={<NewCourses />} />
        <Route path="/courses/:id" element={<ShowCourses />} />
        {/* Ruta para el listado general */}
        <Route path="/" element={<Login />} />
        <Route path="/usuarios" element={<UsuariosIndex />} />

        {/* Ruta dinámica para ver el detalle de UN usuario */}
        {/* El :id es lo que useParams() capturará en Show.js */}
        <Route path="/usuarios/:id" element={<UsuariosShow />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App


