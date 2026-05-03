import { AppDataSource } from "../config/data-source";
import Appointment from "../entities/AppointmentsEntity";
import Credential from "../entities/CredentialsEntity";
import User from "../entities/UserEntity";

export const userRepository=AppDataSource.getRepository(User);
export const credentialRepository=AppDataSource.getRepository(Credential);
export const appointmentsRepository=AppDataSource.getRepository(Appointment);