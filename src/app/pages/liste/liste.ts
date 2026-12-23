import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Evenements } from '../../services/evenements';
import { Categorie, Evenement } from '../../modeles/evenement';
import { FiltreEvenements } from '../../pipes/filtre-evenements';
import { Tri, TriEvenements } from '../../pipes/tri-evenements';
import { CarteEvenement } from '../../composants/carte-evenement/carte-evenement';

@Component({
  selector: 'app-liste',
  imports: [FormsModule, CarteEvenement, FiltreEvenements, TriEvenements],
  templateUrl: './liste.html',
  styleUrl: './liste.css',
})
export class Liste {
  private readonly service = inject(Evenements);
  readonly evenements = this.service.evenements;

  readonly recherche = signal('');
  readonly categorie = signal<Categorie | 'toutes'>('toutes');
  readonly tri = signal<Tri>('date-asc');

  readonly favoris = signal<number[]>([]);

  ajouterFavori(evenement: Evenement): void {
    this.favoris.update((ids) =>
      ids.includes(evenement.id) ? ids : [...ids, evenement.id],
    );
  }
}