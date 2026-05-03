import { AppDataSource } from "../config/data-source";
import Appointment from "../entities/AppointmentsEntity";
import User from "../entities/UserEntity";
import { AppointmentStatus } from "../interfaces/appointmentsinterface";
import IAppointmentDto from "../dtos/appoimentsDtos";

// Repositorio de TypeORM
const appointmentRepository = AppDataSource.getRepository(Appointment);
const userRepository = AppDataSource.getRepository(User);

export const getAllAppointmentsService = async (): Promise<Appointment[]> => {
    return await appointmentRepository.find({ relations: ["user"] });
};

export const getAppointmentByIdService = async (id: number): Promise<Appointment> => {
    const appointment = await appointmentRepository.findOne({ 
        where: { id }, 
        relations: ["user"] 
    });
    if (!appointment) throw new Error(`Turno con id ${id} no encontrado`);
    return appointment;
};

export const createAppointmentService = async (appointmentData: IAppointmentDto): Promise<Appointment> => {
    const { date, time, userId, description } = appointmentData;

    const user = await userRepository.findOneBy({ id: userId });
    if (!user) throw new Error("Usuario no encontrado");

    const newAppointment = appointmentRepository.create({
        date: new Date(date),
        time,
        description,
        user,
        status: AppointmentStatus.ACTIVE
    });

    return await appointmentRepository.save(newAppointment);
};

export const cancelAppointmentService = async (id: number): Promise<Appointment> => {
    const appointment = await appointmentRepository.findOneBy({ id });
    if (!appointment) throw new Error(`Turno con id ${id} no existe`);

    appointment.status = AppointmentStatus.CANCELLED;
    return await appointmentRepository.save(appointment);
};