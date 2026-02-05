import { Component, inject } from '@angular/core';
import { AlumnoQuery } from '../../query/alumno.query';
import { Observable } from 'rxjs';
import { Alumno } from '../../model/alumno';
import { AsyncPipe } from '@angular/common';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { AlumnoService } from '../../service/alumno-service';

@Component({
  selector: 'app-alumno-lista',
  imports: [ AsyncPipe, ReactiveFormsModule ],
  templateUrl: './alumno-lista.html',
  styleUrl: './alumno-lista.css',
})
export class AlumnoLista {

  queries = inject(AlumnoQuery);
  alumnoService = inject(AlumnoService);

  alumnos$:Observable<Alumno[]>;

  formaAlumno:FormGroup = new FormGroup<{
    nombre: FormControl<string | null>,
    correo: FormControl<string | null>,
    inscrito: FormControl<boolean | null>
  }>({
    nombre: new FormControl("", [
      Validators.required,
      Validators.minLength(4)
    ]),
    correo: new FormControl("", [
      Validators.required
    ]),
    inscrito: new FormControl(false)
  });

  
  constructor() {
    this.alumnos$ = this.queries.seleccionarAlumnos();
  }

  agregarAlumno() {
    let alumno = {
      id: Date.now(),
      nombre: this.formaAlumno.get("nombre")?.value,
      correo: this.formaAlumno.get("correo")?.value,
      inscrito: this.formaAlumno.get("inscrito")?.value
    };

    this.alumnoService.agregar(alumno);
  }

  borrarAlumno(idAlumno:number) {
    this.alumnoService.eliminar(idAlumno);
  }

  inscribirAlumno(idAlumno:number) {}
}
