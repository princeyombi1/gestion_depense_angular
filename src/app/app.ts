/**
 * Fichier: src/app/app.ts
 * Description: Composant/app principal. Contient l'initialisation du module et le point d'ancrage des vues.
 * Remarques: Décrire brièvement les injections et le cycle de vie utilisés.
 */
import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Expenses } from "./features/expenses/expenses/expenses";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Expenses],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('gestion-depense-perso');
}
