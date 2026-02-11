import { BrowserRouter, Routes, Route} from "react-router-dom"
import './App.css'
import IndexEnrollments from "./views/Enrollments/Index"
import NewEnrollment from "./views/Enrollments/New"
import EditEnrollment from "./views/Enrollments/Edit"
import Login from "./views/usuarios/Login"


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
        <Route path="*" element={<Login />} />
      </Routes>
    </BrowserRouter>    
  )
}

export default App
