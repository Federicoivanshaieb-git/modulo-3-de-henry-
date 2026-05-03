import { Request, Response } from "express";
import { 
    getAllAppointmentsService, 
    getAppointmentByIdService, 
    createAppointmentService, 
    cancelAppointmentService 
} from "../services/appointmentsServices";

export const getAllAppointments = async (req: Request, res: Response) => {
    try {
        const appointments = await getAllAppointmentsService();
        res.status(200).json(appointments);
    } catch (error: any) {
        res.status(404).json({ message: error.message });
    }
};

export const getAppointmentsById = async (req: Request, res: Response) => {
    try {
        const { turnid } = req.params; // Unificado con el router
        const appointment = await getAppointmentByIdService(Number(turnid));
        res.status(200).json(appointment);
    } catch (error: any) {
        res.status(404).json({ message: error.message });
    }
};

export const schedule = async (req: Request, res: Response) => {
    try {
        const { date, time, userId, description } = req.body;
        const newAppointment = await createAppointmentService({ date, time, userId, description });
        res.status(201).json(newAppointment); 
    } catch (error: any) {
        res.status(400).json({ message: error.message });
    }
};

export const cancel = async (req: Request, res: Response) => {
    try {
        const { turnid } = req.params; 
        const cancelled = await cancelAppointmentService(Number(turnid));
        res.status(200).json(cancelled);
    } catch (error: any) {
        res.status(404).json({ message: error.message });
    }
};