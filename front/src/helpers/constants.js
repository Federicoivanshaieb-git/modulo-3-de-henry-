const BASE_URL = "http://localhost:3002";

export const API_ROUTES = {
    get_allAppointments: `${BASE_URL}/appointments`,
    post_schedule: `${BASE_URL}/appointments/schedule`,
    put_cancelAppointmentById: `${BASE_URL}/appointments/cancel`,
    get_userById: `${BASE_URL}/users/`,
    post_login: `${BASE_URL}/users/login`,
    post_register: `${BASE_URL}/users/register`,
};