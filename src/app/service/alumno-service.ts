import { Injectable } from '@angular/core';
import { AlumnoStore } from '../store/alumno.store';
import { Alumno } from '../model/alumno';
import { AlumnoState } from '../store/alumno.state';

@Injectable({
  providedIn: 'root',
})
export class AlumnoService {

  constructor(private alumnosStore: AlumnoStore) {}

  agregar(alumno:Alumno) {
    this.alumnosStore.update((state:AlumnoState) => ({
      alumnos: [...state.alumnos, alumno]
    }));
  }

  eliminar(idAlumno:number) {
    this.alumnosStore.update((state:AlumnoState) => ({
      alumnos: state.alumnos.filter(alumno => alumno.id !== idAlumno)
    }));
  }
}
