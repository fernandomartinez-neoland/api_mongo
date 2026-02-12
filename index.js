import express from 'express';
import cors from 'cors';
import {userService} from './services/userServices.service.js'
// import { userModel } from './model/userModel.model.js';
// import {base} from './config/db.config.js'

// base() 
const port = 3000;

const api = express()

api.use(express.json());

api.use(cors())

api.get('/', (peticion, respuesta) => {
    respuesta.status(200).send("holi")
})

api.post('/createuser', async (peticion, respuesta) => {
    const correo= peticion.body.correo;
    const busqueda=await userService(correo)
    console.log(correo)
    respuesta.status(200).json({
        success: true,
        message: busqueda
    })
})

api.listen(port, () => {
    console.log(`conectado a la url http://localhost:${port}`)
})