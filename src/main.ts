/**
 * Fichier: src/main.ts
 * Description: Point d'entrée de l'application. Initialise et démarre l'application Angular.
 * Remarques: Configure le bootstrap et les imports globaux.
 */
import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { App } from './app/app';

bootstrapApplication(App, appConfig)
  .catch((err) => console.error(err));
