import { Store, StoreConfig } from "@datorama/akita";
import { AlumnoState, createInitialState } from "./alumno.state";
import { Injectable } from "@angular/core";

@Injectable({providedIn: 'root'})
@StoreConfig({ name: 'alumnosTienda' })
export class AlumnoStore extends Store<AlumnoState> {
  constructor() {
    super(createInitialState());
  }
}
