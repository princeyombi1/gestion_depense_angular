/**
 * Fichier: src/app/app.config.ts
 * Description: Configuration globale de l'application (routes, constantes, providers).
 * Remarques: Regrouper ici les constantes partagées et la configuration injectable.
 */
import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter } from '@angular/router';

import { routes } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes)
  ]
};
