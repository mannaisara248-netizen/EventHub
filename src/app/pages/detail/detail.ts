import { Component, computed, inject, input, numberAttribute } from '@angular/core';
import { DatePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Evenements } from '../../services/evenements';
import { Reservations } from '../../services/reservations';
import { BadgeCategorie } from '../../composants/badge-categorie/badge-categorie';
import { EtatPlaces } from '../../pipes/etat-places';

@Component({
  selector: 'app-detail',
  imports: [DatePipe, RouterLink, BadgeCategorie, EtatPlaces],
  templateUrl: './detail.html',
  styleUrl: './detail.css',
})
export class Detail {
  private readonly evenements = inject(Evenements);
  private readonly reservations = inject(Reservations);

  // Rempli par le paramètre :id grâce à withComponentInputBinding()
  readonly id = input.required({ transform: numberAttribute });

  readonly evenement = computed(() => this.evenements.trouver(this.id()));
  readonly dejaInscrit = computed(() => this.reservations.estInscrit(this.id()));
  readonly maintenant = new Date();
}