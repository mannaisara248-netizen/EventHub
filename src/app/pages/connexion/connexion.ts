import { Component, inject, input, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { Session } from '../../services/session';

@Component({
  selector: 'app-connexion',
  imports: [ReactiveFormsModule],
  templateUrl: './connexion.html',
  styleUrl: './connexion.css',
})
export class Connexion {
  private readonly session = inject(Session);
  private readonly router = inject(Router);

  // Paramètre ?retour=... de l'URL
  readonly retour = input<string>();
  readonly erreur = signal('');

  readonly formulaire = new FormGroup({
    email: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.email],
    }),
    motDePasse: new FormControl('', { nonNullable: true, validators: [Validators.required] }),
  });

  valider(): void {
    this.erreur.set('');
    if (this.formulaire.invalid) {
      this.formulaire.markAllAsTouched();
      return;
    }
    const { email, motDePasse } = this.formulaire.getRawValue();
    if (this.session.connecter(email, motDePasse)) {
      this.router.navigateByUrl(this.retour() || '/evenements');
    } else {
      this.erreur.set('E-mail ou mot de passe incorrect');
    }
  }
}