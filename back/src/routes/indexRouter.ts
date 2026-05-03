import { Router, Request, Response } from "express";
import usersRouter from "./usersRouter";
import appointmentsRouter from "./appointmentRouter";


const indexRouter = Router();
indexRouter.get("/", (req: Request, res: Response) => {
    res.status(200).send("Bienvenido a la API de Turnos Médicos - Módulo 3");
});

indexRouter.use("/users", usersRouter);
indexRouter.use("/appointments", appointmentsRouter);

export default indexRouter;