import React, { useEffect, useState } from 'react'
import GenericForm from '../../components/GenericForm'
import { useNavigate, useParams } from 'react-router-dom'
import { sendRequest } from '../../utils/functions'

// Editar una matricula
const Edit = () => {
    const navigate = useNavigate()
    const { id } = useParams()

    const [data, setData] = useState({
        course: "",
        user: "",
        enrollmentsDate: "",
        status: "pendiente",
        notes: ""
    })

    const fields = [
        { name: "course", label: "Curso" },
        { name: "user", label: "Usuario" },
        { name: "enrollmentsDate", label: "Fecha de matrícula", type: "date" },
        { name: "status", label: "Estado", type: "select", options: [
            { value: "pendiente", label: "Pendiente" },
            { value: "aprobado", label: "Aprobado" },
            { value: "rechazado", label: "Rechazado" }
        ]},
        { name: "notes", label: "Notas", type: "textarea" }
    ]

    useEffect(() => {
        const fetchData = async () => {
            const res = await sendRequest("GET", `/enrollments/${id}`)
            if (res.success) {
                setData({
                    course: res.data.course,
                    user: res.data.user,
                    enrollmentsDate: res.data.enrollmentsDate ? res.data.enrollmentsDate.split('T')[0] : "",
                    status: res.data.status || "pendiente",
                    notes: res.data.notes || ""
                })
            } else {
                alert("No se pudo cargar la matrícula")
                navigate("/enrollments")
            }
        }
        fetchData()
    }, [id, navigate])

    const handleChange = (field, value) => {
        setData(prev => ({
            ...prev,
            [field]: value
        }))
    }

    const handleSave = async () => {
        const res = await sendRequest("PUT", `/enrollments/${id}`, data)
        if (res.success) {
            navigate("/enrollments")
        } else {
            alert(res.message)
        }
    }

    //Eliminar matrícula (es una opción, no una vista)

    const handleDelete = async () => {
        if (window.confirm("¿Seguro que quieres eliminar esta matrícula?")) {
            const res = await sendRequest("DELETE", `/enrollments/${id}`)
            if (res.success) {
                navigate("/enrollments")
            } else {
                alert(res.message)
            }
        }
    }

    return (
        <div>
            <h1>Editar Matrícula</h1>
            <GenericForm
                fields={fields}
                data={data}
                onChange={handleChange}
                onBack={() => navigate("/enrollments")}
                onSave={handleSave}
                isEditing={true}
            />
            <button onClick={handleDelete}>Eliminar Matrícula</button>
        </div>
    )

    

    



    

    

}



export default Edit