import React, { use, useState } from 'react'
import GenericForm from '../../components/GenericForm'
import { useNavigate } from 'react-router-dom'
import { sendRequest } from '../../utils/functions'


//Crear una matrícula

const New = () => {

    const navigate = useNavigate()

    //Plantilla inical de matrículas
    const [data,setData] = useState({
        course: "",
        user: ""
    })

    const fields = [
        {name:"course", label:"Curso" },
        {name:"user", label:"Usuario"}
    ]

    const handleChange = (field, value) => {
        setData(prev => ({
            ...prev,
            [field]: value
        }))
    }

    const handleSave = async() => {

        const res = await sendRequest("POST", "/enrollments", data)
        if(res.success){
            navigate("/enrollments")
        }else{
            alert(res.message)
        }
    }
    
    return (
        <div>
            <h1>Crear Matrícula</h1>
            <GenericForm 
                fields={fields} 
                data={data} 
                onChange={handleChange} 
                onBack={() => navigate("/enrollments")}
                onSave={handleSave}
                isEditing={true} 
                />
        </div>
    )
}

export default New