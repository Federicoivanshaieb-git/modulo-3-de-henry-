import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function NotFound() {
    const navigate = useNavigate();

    useEffect(() => {
        const timeout = setTimeout(() => {
            navigate("/home");
        }, 5000);

        // Limpieza del timeout si el componente se desmonta
        return () => clearTimeout(timeout);
    }, [navigate]);

    return (
        <div>
            <h2>No hay nada aquí...</h2>
            <p>Redirigiendo al inicio en 5 segundos.</p>
        </div>
    );
}