import { Column, Entity, JoinColumn, OneToMany, OneToOne, PrimaryGeneratedColumn } from "typeorm";
import Credential from "./CredentialsEntity";
import Appointment from "./AppointmentsEntity";

@Entity({name:"users"})
class User{
    @PrimaryGeneratedColumn()
    id!:number;

    @Column({
        type:"varchar",
        length:50,
        nullable:false})
    name! :string;

    @Column({
        type:"varchar",
        length:100,
        nullable:false,
        unique:true,})
    email!:string;

    @Column({
        type:"date",
        nullable:false,})
    birthdate!:Date;

    @Column({
        type:"int",
        nullable:false})
    nDni!:number;
    @OneToOne(()=>Credential)
    @JoinColumn({name:"credential_id"})
    credential!:Credential;

    @OneToMany(()=>Appointment,(appointment)=>appointment.user )
    appointments!:Appointment[];
}
export default User;