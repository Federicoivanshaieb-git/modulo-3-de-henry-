import { DataSource } from "typeorm";
import { DB_HOST, DB_NAME, DB_PASSWORD, DB_PORT, DB_USER } from "./enviroments";
import User from "../entities/UserEntity";
import Credential from "../entities/CredentialsEntity";
import Appointment from "../entities/AppointmentsEntity";

export const AppDataSource = new DataSource({
    type: "postgres",
    host: DB_HOST,
    port: Number (DB_PORT),
    username: DB_USER,
    password: DB_PASSWORD,
    database: DB_NAME,
    synchronize: true,
    dropSchema:false,
    logging: true,
    entities: [User,Credential,Appointment],
    subscribers: [],
    migrations: [],
});

