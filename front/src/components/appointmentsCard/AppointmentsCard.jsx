import styles from "./AppointmentCard.module.css";

export default function AppointmentCard({ id, date, time, description, status, handleAppointmentCancel }) {

    const handleClick = () => {
        const appointmentDate = new Date(date);
        appointmentDate.setHours(0, 0, 0, 0);
        
        const today = new Date();
        today.setHours(0, 0, 0, 0);

        if (appointmentDate <= today) {
            return alert("No se puede cancelar un turno de hoy o anterior a hoy");
        }

        if (confirm(`¿Desea cancelar la reserva del día ${date} a la hora ${time}?`)) {
            handleAppointmentCancel(id);
        }
    };

    return (
        <div className={styles.container}>
            <span>{date}</span>
            <span>{time}</span>
            <span>{description}</span>
            {status === "active" ? (
                <span 
                    className={styles.active} 
                    onClick={handleClick}
                    style={{ cursor: "pointer" }}
                >
                    {status.toUpperCase()}
                </span>
            ) : (
                <span className={styles.cancelled}>
                    {status.toUpperCase()}
                </span>
            )}
        </div>
    );
}