import { useEffect, useState } from "react";
import AppointmentCard from "../../components/appointmentsCard/AppointmentsCard";
import axios from "axios";
import { getUserIdFromLocalStorage } from "../../helpers/currentUser";
import { useNavigate } from "react-router-dom";
import { API_ROUTES } from "../../helpers/constants";

export default function Appointments() {
    const [appointments, setAppointments] = useState([]);
    const navigate = useNavigate();
    const userId = getUserIdFromLocalStorage();

    useEffect(() => {
        if (!userId) {
            navigate("/");
        }
    }, [userId, navigate]);

    useEffect(() => {
        if (userId) {
            axios
                .get(API_ROUTES.get_userById + userId)
                .then((response) => response.data)
                .then((user) => {
                    setAppointments(user.appointments);
                })
                .catch((error) => {
                    console.error(error.message);
                });
        }
    }, [userId]);

    const handleAppointmentCancel = (appointmentId) => {
    axios
        .post(`${API_ROUTES.put_cancelAppointmentById}/${appointmentId}`) 
        .then(() => {
            return axios.get(API_ROUTES.get_userById + userId);
        })
        .then((response) => response.data)
        .then((user) => {
            setAppointments(user.appointments);
            alert("Turno cancelado con éxito");
        })
        .catch((error) => {
            console.error("Error al cancelar:", error.message);
            alert("No se pudo cancelar el turno");
        });
};
    return (
        <div>
            <h1>Mis Reservas</h1>
            {appointments && appointments.length ? (
                appointments.map((appt) => (
                    <AppointmentCard
                        key={appt.id}
                        id={appt.id}
                        date={appt.date}
                        time={appt.time}
                        status={appt.status}
                        description={appt.description}
                        handleAppointmentCancel={handleAppointmentCancel}
                    />
                ))
            ) : (
                <h3>Aún no has reservado un turno</h3>
            )}
        </div>
    );
}