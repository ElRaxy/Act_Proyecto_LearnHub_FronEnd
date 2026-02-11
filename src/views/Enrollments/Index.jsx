//Listado de Matrículas con la relación Curso - Usuarios

import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { sendRequest } from '../../utils/functions';
import { useNavigate } from 'react-router-dom'

const Index = () => {
    const [enrollments, setEnrollments] = useState([]);

    const getEnrollments = async () => {

        const res = await sendRequest("GET", "/enrollments")
        if(res.success){
            setEnrollments(res.data)
        }else{
            alert(res.message)
        }
    }

    useEffect(() => {
        getEnrollments()
    }, [])  

    return (
        <div>
            <h1>Listado de Matrículas</h1>
            <button onClick={() => navigate("/enrollments/new")}>Crear Matrícula</button>
            <table border="1px">
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Curso</th>
                        <th>Usuario</th>
                    </tr>
                </thead>
                <tbody>
                    {enrollments.map((e) => 
                        <tr key={e._id}>
                            <td>{e._id}</td>
                            <td>{e.course.name}</td>
                            <td>{e.user.name}</td>
                            <td>
                                <button onClick={() => navigate("/enrollments/" + e._id)}>Ver</button>
                            </td>
                        </tr>
                    )}
                </tbody>
            </table>
        </div>
    );

    

    

}

export default Index