import { Pipe, PipeTransform } from '@angular/core';
import { Evenement } from '../modeles/evenement';

export type Tri = 'date-asc' | 'date-desc' | 'places';

@Pipe({ name: 'triEvenements' })
export class TriEvenements implements PipeTransform {
  transform(evenements: readonly Evenement[], tri: Tri): Evenement[] {
    // sort() modifie le tableau : on trie donc une copie
    return [...evenements].sort((a, b) => {
      switch (tri) {
        case 'date-asc':
          return a.date.getTime() - b.date.getTime();
        case 'date-desc':
          return b.date.getTime() - a.date.getTime();
        case 'places':
          return (b.capacite - b.placesReservees) - (a.capacite - a.placesReservees);
      }
    });
  }
}