import { base } from '../config/db.config.js'


export function userModel() {
    const db = base();
    const Schema = db.Schema;

    const userSchema = new Schema({
        correo: {
            required: true,
            unique: true,
            type: String
        },
        nombre: String,
        direccion: String
    })
    const uModel = db.models.UserModel || db.model('UserModel', userSchema, 'UserModel');
    return uModel;

}
