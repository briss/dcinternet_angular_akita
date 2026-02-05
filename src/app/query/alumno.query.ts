import { Query } from "@datorama/akita";
import { AlumnoState } from "../store/alumno.state";
import { AlumnoStore } from "../store/alumno.store";
import { Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { Alumno } from "../model/alumno";

@Injectable({providedIn: 'root'})
export class AlumnoQuery extends Query<AlumnoState> {

    constructor(protected override store: AlumnoStore) {
        super(store);
    }


    seleccionarAlumnos():Observable<Alumno[]> {
        return this.select(state => state.alumnos);
    }
}
