import { Router } from "express";
import { getAllUsers, getUserById,login,register } from "../controllers/usersController";
import validateUser from "../middleware/ValidateUserMiddleware";


const usersRouter=Router();

usersRouter.post("/login", login);
usersRouter.post("/register", validateUser, register);
usersRouter.get("/:id", getUserById);
usersRouter.get("/", getAllUsers);
export default usersRouter;