import { Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from "typeorm";
import { AppointmentStatus } from "../interfaces/appointmentsinterface";
import User from "./UserEntity";

@Entity({name:"appointment"})
class Appointment{
    @PrimaryGeneratedColumn()
    id!:number;

    @Column({
        type:"date",
        nullable:false,
    })
    date!:Date;

    @Column({
        type:"varchar",
        length:5,
        nullable:false,
    })
    time!:string;

    @Column({
        type:"enum",
        enum:AppointmentStatus,
        default:AppointmentStatus.ACTIVE,
    })
    status!:AppointmentStatus;

    @Column({
        type:"text",
        nullable:false
    })
    description!:string;

    @ManyToOne(()=>User,(user)=>user.appointments )
    @JoinColumn({name:"user_id"})
    user!:User;
}

export default Appointment