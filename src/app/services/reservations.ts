import { Injectable, computed, inject, signal } from '@angular/core';
import { Reservation } from '../modeles/reservation';
import { Evenements } from './evenements';
import { Session } from './session';

@Injectable({ providedIn: 'root' })
export class Reservations {
  private readonly session = inject(Session);
  private readonly evenements = inject(Evenements);
  private readonly _reservations = signal<Reservation[]>([]);
  readonly reservations = this._reservations.asReadonly();

  // Uniquement les réservations de l'utilisateur connecté
  readonly mesReservations = computed(() => {
    const email = this.session.utilisateur()?.email;
    return this._reservations().filter((r) => r.email === email);
  });

  estInscrit(evenementId: number): boolean {
    return this.mesReservations().some((r) => r.evenementId === evenementId);
  }

  ajouter(evenementId: number, nbPlaces: number, telephone: string): void {
    const email = this.session.utilisateur()?.email;
    if (!email) return;

    const id = Math.max(0, ...this._reservations().map((r) => r.id)) + 1;
    this._reservations.update((liste) => [
      ...liste,
      { id, evenementId, email, nbPlaces, telephone, dateReservation: new Date() },
    ]);
    this.evenements.modifierPlaces(evenementId, nbPlaces);
  }

  annuler(id: number): void {
    const reservation = this.mesReservations().find((r) => r.id === id);
    if (!reservation) return;

    this._reservations.update((liste) => liste.filter((r) => r.id !== id));
    this.evenements.modifierPlaces(reservation.evenementId, -reservation.nbPlaces);
  }
}