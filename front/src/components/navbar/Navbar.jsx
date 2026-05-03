import styles from "./Navbar.module.css"; 
import logo from "../../assets/logo.jpg";
import calendario from "../../assets/calendario.jpg";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { getUserIdFromLocalStorage } from "../../helpers/currentUser";

export default function Navbar() {
    const navigate = useNavigate();

    const currentUserId=getUserIdFromLocalStorage();

    const handleLogOut = () => {
        const confirmed = confirm("¿Desea cerrar sesión?");
        if (confirmed) {
            localStorage.removeItem("user");
            navigate("/");
        }
    };

    const activeStyle = ({ isActive }) => (isActive ? { backgroundColor: "#3182ce", color: "white", borderRadius: "5px" } : null);

    return (
        <nav className={styles.navbarContainer}>
            <div className={styles.logoSection}>
                <img src={logo} alt="Clínica Shaieb Logo" className={styles.logoImg} />
            </div>

            <div className={styles.menuSection}>
                <div className={styles.links}>
                    <NavLink to="/home" style={activeStyle}>
                        <span>PRINCIPAL</span>
                    </NavLink>
                    {
                        currentUserId && (
                            <NavLink to="/appointmentform" style={activeStyle}>
                                <span>NUEVA RESERVA</span>
                            </NavLink>
                        )
                    }

                    {
                        currentUserId && (
                            <NavLink to="/appointments" style={activeStyle}>
                                <span> RESERVA</span>
                            </NavLink>
                        )
                    }
                    <NavLink to="/about" style={activeStyle}>
                        <span>NOSOTROS</span>
                    </NavLink>
                    <NavLink to="/contacto" style={activeStyle}>
                        <span>CONTACTO</span>
                    </NavLink>
                    
                    {
                        currentUserId ?( <span onClick={handleLogOut} className={styles.logoutBtn}>
                        LOGOUT
                    </span>
                    ):(
                        <Link to="/login">
                            ingresar
                        </Link>
                    )
                    }

                </div>
                <div className={styles.iconSection}>
                    <img src={calendario} alt="Calendario" className={styles.calIcon} />
                </div>
            </div>
        </nav>
    );
}