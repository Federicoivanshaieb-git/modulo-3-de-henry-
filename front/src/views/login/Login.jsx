import React, { useState } from "react";
import axios from "axios";
import './styles.css';
import validateLogin from "../../helpers/validateLogin";
import{Link, useNavigate} from "react-router-dom"

export default function Login() {
    const POST_LOGIN_URL = "http://localhost:3002/users/login";
    const navigate=useNavigate();
    const initialState = {
        username: "",
        password: ""
    };

    const [user, setUser] = useState(initialState);
    const [errors,setErrors] = useState(()=>validateLogin(initialState));

    const handleChange = (event) => {
        const { name, value } = event.target;
        setUser({
            ...user,
            [name]: value
        });
    };

    const handleSubmit = (event) => {
        event.preventDefault();

        axios
            .post(POST_LOGIN_URL, user)
            .then(({ data }) => {
                localStorage.setItem("user",JSON.stringify(data.user));
                alert("Sesión iniciada correctamente. ¡Bienvenido!");
                setUser(initialState);
                setErrors(validateLogin(initialState));
                navigate("/home");
                
            })
            .catch((error) => {
                const message = error.response?.data?.error || 
                                error.response?.data?.message || 
                                error.message || 
                                "Error al iniciar sesión";
                alert(message);
            });
    };

    
    const loginFormData = [
        { label: "Usuario:", name: "username", type: "text", placeholder: "Ingresar usuario" },
        { label: "Contraseña:", name: "password", type: "password", placeholder: "Ingresar contraseña" }
    ];

    return (
        <div className="form-container">
            <h2 className="form-title">Iniciar Sesión</h2>
            <form onSubmit={handleSubmit}>
                {loginFormData.map(({ label, name, type, placeholder }) => (
                    <div key={name} className="input-group">
                        <label htmlFor={name}>{label}</label>
                        <input
                            id={name}
                            name={name}
                            type={type}
                            value={user[name]}
                            onChange={handleChange}
                            placeholder={placeholder}
                        />
                    </div>
                ))}

                <div className="button-group">
                    <button 
                        type="submit" 
                        className="btn-submit"
                        disabled={!user.username || !user.password}
                    >
                        Ingresar
                    </button>
                    <br />
                    <Link to="/register">
                        <button 
                            type="button" 
                            className="btn-submit"
                        >
                            ir a registro
                        </button>
                    </Link>
                </div>
            </form>
        </div>
    );
}