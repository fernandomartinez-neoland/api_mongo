import { userModel } from '../model/userModel.model.js';

export function userService(email){

    return userModel().find({"correo":email})
} 