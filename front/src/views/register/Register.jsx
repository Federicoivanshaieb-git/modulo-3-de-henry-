import React, { useState } from "react";
import validateUser from "../../helpers/validateUser";
import axios from "axios";
import './styles.css';
import { Link, useNavigate } from "react-router-dom";
const POST_USER_URL="http://localhost:3002/users/register"
export default function Register() {

    const navigate=useNavigate();

    const initialState={
    "name": "",
    "email": "",
    "birthdate": "",
    "nDni": "",
    "username": "",
    "password": "",
    "confirmPassword":"",
};
    const [user,setUser] = useState(initialState);
    const [errors,setErrors] = useState(()=>validateUser(initialState));

    /*handlers*/ 
    const handleChange=(event)=>{
        const {name,value}=event.target;
        const updateUser={...user,[name]:value};
        setUser(updateUser);
        setErrors(validateUser(updateUser));
    };
    const handleReset = (event) => {
        event.preventDefault(); 
        setUser(initialState);
        setErrors({});
    };
    const handleSubmit=(event)=>{
        event.preventDefault();
        const userData={
            name:user.name,
            username:user.username,
            email:user.email,
            birthdate:user.birthdate,
            nDni:Number(user.nDni),
            password:user.password,
        };
        axios
            .post(POST_USER_URL,userData)
            .then(({data})=>{
                alert (`Bienvenido ${data.name}, has sido registrado`);
                setUser(initialState)
                setErrors(validateUser(initialState));
                navigate("/home");
            })
            .catch((error)=>{
                const menssage = error.response?.data?.error || error.response?.data?.message|| error.message||"error inesperado"
                alert (menssage)
            })
    };


    const formData=[
        {label:"nombre:",name:"name",type:"text"},
        {label:"Username:",name:"username",type:"text"},
        {label:"contraseña:",name:"password",type:"password"},
        {label:"confirmar contraseña:",name:"confirmPassword",type:"password"},
        {label:"Email:",name:"email",type:"text"},
        {label:"Fecha de nacimiento:",name:"birthdate",type:"date"},
        {label:"Numero de Documento:",name:"nDni",type:"text"},
    ]



    return (
        <div className="form-container">
            <h2 className="form-title">Crear Cuenta</h2>
            <form onSubmit={handleSubmit}>
                {formData.map(({ label, name, type }) => (
                    <div key={name} className="input-group">
                        <label htmlFor={name}>{label}</label>
                        <input 
                            id={name}
                            name={name}
                            type={type} 
                            value={user[name]} 
                            onChange={handleChange} 
                            placeholder={`Ej: ${label.replace(':', '')}`} 
                        />
                        {errors[name] && <span className="error-text">{errors[name]}</span>}
                    </div>
                ))}

                <div className="button-group">
                    <button 
                        type="submit" 
                        className="btn-submit"
                        disabled={Object.keys(errors).length > 0 || Object.keys(user).some(k => !user[k])}
                    >
                        Registrar
                    </button>
                    <button type="button" className="btn-reset" onClick={handleReset}>
                        Limpiar
                    </button>
                </div>
            </form>
                <Link to="/login">
                    <button type="button" className="btn-reset">Ir a Login</button>
                </Link>
        </div>
    );
}
