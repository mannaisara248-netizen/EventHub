import { Component, inject } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { Session } from '../../services/session';
import { Reservations } from '../../services/reservations';
@Component({
  imports: [RouterLink, RouterLinkActive],
  selector: 'app-en-tete',
  styleUrl: './en-tete.css',
  templateUrl: './en-tete.html',
})
export class EnTete {
  protected readonly session = inject(Session);
  private readonly router = inject(Router);
  protected readonly reservations = inject(Reservations);

  deconnecter(): void {
    this.session.deconnecter();
    this.router.navigateByUrl('/evenements');
  }
}