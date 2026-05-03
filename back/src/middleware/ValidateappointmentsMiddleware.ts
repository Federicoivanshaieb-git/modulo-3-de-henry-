import { Request, Response, NextFunction } from "express";

export const validateAppointment = (req: Request, res: Response, next: NextFunction) => {
    const { date, time, userId, description } = req.body;

    try {
        if (!date || !time || !userId || !description) {
            throw new Error("Faltan datos obligatorios: date, time, description o userId");
        }
        const dateRegex = /^\d{4}-\d{2}-\d{2}$/;
        if (!dateRegex.test(date)) throw new Error("El formato de fecha debe ser YYYY-MM-DD");
        const now = new Date();
        const year = now.getFullYear();
        const month = String(now.getMonth() + 1).padStart(2, '0');
        const day = String(now.getDate()).padStart(2, '0');
        const today = `${year}-${month}-${day}`;
        if (date < today) {
            throw new Error(`No se pueden programar turnos en fechas pasadas. Hoy es ${today}`);
        }
        const timeRegex = /^([01]\d|2[0-3]):([0-5]\d)$/;
        if (!timeRegex.test(time)) throw new Error("El formato de hora debe ser HH:MM");
        if (isNaN(Number(userId))) throw new Error("El userId debe ser un número válido");
        next();
    } catch (error) {
        if (error instanceof Error) {
            return res.status(400).json({ error: error.message });
        }
    }
};