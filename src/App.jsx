import { BrowserRouter, Routes, Route} from "react-router-dom"
import React from 'react';
import UsuariosIndex from "./views/usuarios/IndexUsuarios";
import UsuariosShow from "./views/usuarios/ShowUsuarios";
import Login from "./views/usuarios/Login"
import './App.css'
import IndexEnrollments from "./views/Enrollments/Index"
import NewEnrollment from "./views/Enrollments/New"
import EditEnrollment from "./views/Enrollments/Edit"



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
        <Route path="/enrollments/:id" element={<EditEnrollment />} />
        
        <Route path="/" element={<Login />} />
        <Route path="/usuarios" element={<UsuariosIndex />} />

        <Route path="/usuarios/:id" element={<UsuariosShow />} />
        <Route path="*" element={<Login />} />
      </Routes>
    </BrowserRouter>    


  )
}

export default App


