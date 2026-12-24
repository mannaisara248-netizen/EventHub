import { Injectable, signal } from '@angular/core';
import { Evenement } from '../modeles/evenement';
import { EVENEMENTS_INITIAUX } from '../donnees/evenements';

@Injectable({ providedIn: 'root' })
export class Evenements {
  private readonly _evenements = signal<Evenement[]>(EVENEMENTS_INITIAUX);
  readonly evenements = this._evenements.asReadonly();

  trouver(id: number): Evenement | undefined {
    return this._evenements().find((e) => e.id === id);
  }

  // nb positif : on réserve ; nb négatif : on libère
  modifierPlaces(id: number, nb: number): void {
    this._evenements.update((liste) =>
      liste.map((e) => (e.id === id ? { ...e, placesReservees: e.placesReservees + nb } : e)),
    );
  }

  ajouter(donnees: Omit<Evenement, 'id' | 'placesReservees'>): number {
  const id = Math.max(0, ...this._evenements().map((e) => e.id)) + 1;
  this._evenements.update((liste) => [...liste, { ...donnees, id, placesReservees: 0 }]);
  return id;
}
}