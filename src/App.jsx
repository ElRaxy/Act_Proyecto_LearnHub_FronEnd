import { BrowserRouter, Route, Routes, Navigate } from 'react-router-dom'
import { useState } from 'react'
import IndexCourses from './views/Courses/IndexCourses'
import NewCourses from './views/Courses/NewCourses'
import ShowCourses from './views/Courses/ShowCourses'

function App() {


  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/courses" />} />
        <Route path="/courses" element={<IndexCourses />} />
        <Route path="/courses/new" element={<NewCourses />} />
        <Route path="/courses/:id" element={<ShowCourses />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
