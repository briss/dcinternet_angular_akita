import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { App } from './app/app';
import { AlumnoLista } from './app/components/alumno-lista/alumno-lista';

bootstrapApplication(AlumnoLista, appConfig)
  .catch((err) => console.error(err));
