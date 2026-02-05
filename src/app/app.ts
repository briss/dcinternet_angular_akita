import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { AlumnoLista } from "./components/alumno-lista/alumno-lista";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, AlumnoLista],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('tienda-akita');
}
