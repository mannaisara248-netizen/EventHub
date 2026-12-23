import { Injectable, inject, signal } from '@angular/core';
import { Reservation } from '../modeles/reservation';
import { Session } from './session';

@Injectable({ providedIn: 'root' })
export class Reservations {
  private readonly session = inject(Session);
  private readonly _reservations = signal<Reservation[]>([]);
  readonly reservations = this._reservations.asReadonly();

  estInscrit(evenementId: number): boolean {
    const email = this.session.utilisateur()?.email;
    return this._reservations().some((r) => r.evenementId === evenementId && r.email === email);
  }
}