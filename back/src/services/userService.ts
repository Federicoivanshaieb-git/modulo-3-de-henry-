import iUserDto from "../dtos/usersDto";
import Credential from "../entities/CredentialsEntity";
import User from "../entities/UserEntity";
import ICredential from "../interfaces/credentialsinterface";
import IUser from "../interfaces/usersinterface";
import { userRepository } from "../repositories/indexRepository";
import { createCredentialService } from "./credentialsServices";

export const getAllUsersService=async()=>{
    const allUsers : User[] = await userRepository.find({
        relations:{appointments:true}
    });
    return allUsers;
};

export const getUserByIdService= async (id:number):Promise<User> => {
    const user:User|null=await userRepository.findOne({
        where:{id:id},
        relations:["appointments"],
    });
    if(!user) throw new Error(`usuario con id ${id}no encontrado`)
    return user;
}

export const createUserService = async (userDto:iUserDto)=>{
    const {
        name,email,birthdate,nDni,username,password
    }=userDto;

    const foundUser:User|null=await userRepository.findOneBy( {email});
    if(foundUser)throw new Error(`el email${email}ya se encuentra registrado`);
    
    const newCredential:Credential = await createCredentialService({username,password});

    const newUser = await userRepository.create({
        name,
        email,
        birthdate,
        nDni,
    });
    await userRepository.save(newUser);

    newUser.credential=newCredential;
    await userRepository.save(newUser)
    const {credential,...userWithoutCredentials}=newUser
    return userWithoutCredentials;
}

export const findUserByCredentialIdService=async (credentialId:number) =>{
    const user=await userRepository.findOneBy( {id:credentialId});
    if(!user) throw new Error(`usuario con credential_id ${credentialId}no encontrado`)
    return user;
};
