import { Component, OnInit, computed, inject, input, numberAttribute, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { Evenements } from '../../services/evenements';
import { Reservations } from '../../services/reservations';
import { Session } from '../../services/session';
import { nomComplet } from '../../validateurs/nom-complet';
import { placesDisponibles } from '../../validateurs/places-disponibles';

@Component({
  selector: 'app-reservation',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './reservation.html',
  styleUrl: './reservation.css',
})
export class Reservation implements OnInit {
  private readonly evenements = inject(Evenements);
  private readonly reservations = inject(Reservations);
  private readonly session = inject(Session);

  readonly id = input.required({ transform: numberAttribute });
  readonly evenement = computed(() => this.evenements.trouver(this.id()));
  readonly dejaInscrit = computed(() => this.reservations.estInscrit(this.id()));
  readonly confirme = signal(false);
  readonly maintenant = new Date();

  readonly formulaire = new FormGroup({
    nom: new FormControl(this.session.utilisateur()?.nom ?? '', {
      nonNullable: true,
      validators: [Validators.required, nomComplet],
    }),
    telephone: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.pattern(/^\d{8}$/)],
    }),
    nbPlaces: new FormControl(1, {
      nonNullable: true,
      validators: [Validators.required, Validators.min(1), Validators.max(4)],
    }),
    reglement: new FormControl(false, {
      nonNullable: true,
      validators: [Validators.requiredTrue],
    }),
  });

  // L'input id n'est disponible qu'à partir de ngOnInit
  ngOnInit(): void {
    const e = this.evenement();
    if (!e) return;
    const controle = this.formulaire.controls.nbPlaces;
    controle.addValidators(placesDisponibles(e.capacite - e.placesReservees));
    controle.updateValueAndValidity();
  }

  valider(): void {
    if (this.formulaire.invalid) {
      this.formulaire.markAllAsTouched();
      return;
    }
    const { nbPlaces, telephone } = this.formulaire.getRawValue();
    this.reservations.ajouter(this.id(), nbPlaces, telephone);
    this.confirme.set(true);
  }
}