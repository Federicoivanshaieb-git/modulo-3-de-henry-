import { Request, Response, NextFunction } from "express";
import iUserDto from "../dtos/usersDto";

const validateUser = (
    req: Request<{}, {}, iUserDto>,
    res: Response,
    next: NextFunction
) => {
    const { name, email, birthdate, nDni, username, password } = req.body;

    try {
        
        if (!name || !email || !birthdate || !nDni || !username || !password) {
            throw new Error("Todos los campos son obligatorios: name, email, birthdate, nDni, username, password");
        }
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) throw new Error("El formato del email es inválido");
        if (isNaN(Number(nDni))) throw new Error("El DNI debe ser un número");
        if (password.length < 6) throw new Error("La contraseña debe tener al menos 6 caracteres");
        if (name.length > 50) throw new Error("El nombre no puede superar los 50 caracteres");
        next();
    } catch (error) {
        if (error instanceof Error) {
            return res.status(400).json({ error: error.message });
        }
    }


};

export default validateUser;