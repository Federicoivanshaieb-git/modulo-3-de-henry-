import { Router } from "express";
import { cancel, getAllAppointments, getAppointmentsById, schedule } from "../controllers/appointmentController";
import { validateAppointment } from "../middleware/ValidateappointmentsMiddleware";


const appointmentsRouter = Router();

appointmentsRouter.get("/", getAllAppointments);
appointmentsRouter.get("/:turnid", getAppointmentsById);
appointmentsRouter.post("/schedule", validateAppointment, schedule); 
appointmentsRouter.post("/cancel/:turnid", cancel); 

export default appointmentsRouter;