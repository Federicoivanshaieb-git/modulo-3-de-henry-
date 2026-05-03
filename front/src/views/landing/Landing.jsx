import { Link } from "react-router-dom";
import "./Landing.css";

export default function Landing() {
    return (
        <div className="landing-page">
            <div className="landing-card">
                <h1 className="landing-title">Clínica Shaieb</h1>
                <p className="landing-text">
                    Bienvenido a nuestra página de internet. 
                    Por favor, <strong>loguéate</strong> para acceder a todas las funcionalidades.
                </p>
                <div className="landing-buttons">
                    <Link to="/home">
                        <button className="btn-primary">Ingresar como Invitado</button>
                    </Link>
                    <Link to="/login">
                        <button className="btn-primary">Logueate</button>
                    </Link>
                    <Link to="/register">
                        <button className="btn-secondary">Registrate</button>
                    </Link>
                    
                </div>
            </div>
        </div>
    );
}