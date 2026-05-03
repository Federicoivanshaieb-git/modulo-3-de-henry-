import { error } from "node:console";
import ICredentialDto from "../dtos/credentialsDto";
import ICredential from "../interfaces/credentialsinterface";
import { credentialRepository } from "../repositories/indexRepository";
import Credential from "../entities/CredentialsEntity";
import { promises } from "node:dns";

export const createCredentialService =async (
    createCredentialDto: ICredentialDto,
): Promise<Credential> =>{
    const {username,password}=createCredentialDto;
    
    const foundCredential= await credentialRepository.findOneBy({username:username});
    if (foundCredential) throw new Error (`el username ${username}ya se encuentra registrado`)

    const newCredential:Credential=credentialRepository.create({
        username:username,
        password:password,
    });
    await credentialRepository.save(newCredential);
    return newCredential;
}

export const validateCredentialService = async (
    validateCRedentialDto: ICredentialDto,
):Promise<number> => {
    const {username,password}=validateCRedentialDto;
    const foundCredential: ICredential | null =await credentialRepository.findOneBy({username});
    if(!foundCredential) throw new Error("Credenciales incorrectas");
    if (foundCredential.password !==password) throw new Error("Credenciales incorrectas");
    return foundCredential.id;
};