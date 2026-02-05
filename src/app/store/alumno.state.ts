import { Alumno } from "../model/alumno";

export interface AlumnoState {
    alumnos: Alumno[]
}

export function createInitialState(): AlumnoState {
    return {
        alumnos: [{
            id: 0,
            nombre: "",
            correo: "",
            inscrito: false
        }]
    };
}