import React from 'react';
import {BrowserRouter, Routes, Route} from 'react-router-dom'
import UsuariosIndex from "./views/usuarios/IndexUsuarios";
import UsuariosShow from "./views/usuarios/ShowUsuarios";
import Login from "./views/usuarios/Login"
import './App.css'

function App() {


  return (
    <BrowserRouter>
      <Routes>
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


