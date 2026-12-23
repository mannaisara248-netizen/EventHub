import { Injectable, computed, signal } from '@angular/core';
import { Utilisateur } from '../modeles/utilisateur';

@Injectable({ providedIn: 'root' })
export class Session {
  private readonly _utilisateur = signal<Utilisateur | null>(null);
  readonly utilisateur = this._utilisateur.asReadonly();
  readonly connecte = computed(() => this._utilisateur() !== null);
  readonly role = computed(() => this._utilisateur()?.role ?? null);
}
