import React, { useEffect, useState } from 'react'
import { sendRequest } from '../../utils/function'

const IndexEnrollments = () => {
  const [enrollments, setEnrollments] = useState([])

  const getEnrollments = async () => {
    const res = await sendRequest('GET', '/enrollments')
    if (res.succes) {
      setEnrollments(Array.isArray(res.data) ? res.data : [])
    } else {
      alert(res.message)
    }
  }

  useEffect(() => {
    getEnrollments()
  }, [])

  return (
    <div style={{ padding: '20px' }}>
      <h1>Listado de Matrículas</h1>
      <table
        border="1"
        style={{ width: '100%', textAlign: 'left', borderCollapse: 'collapse' }}
      >
        <thead>
          <tr style={{ background: '#f2f2f2' }}>
            <th>ID</th>
            <th>Usuario</th>
            <th>Curso</th>
          </tr>
        </thead>
        <tbody>
          {enrollments.map(e => (
            <tr key={e._id}>
              <td>{e._id}</td>
              <td>{e.userId?.email || e.userId || '-'}</td>
              <td>{e.courseId?.title || e.courseId || '-'}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default IndexEnrollments
