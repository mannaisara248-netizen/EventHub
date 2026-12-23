import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

export function placesDisponibles(restantes: number): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null =>
    control.value > restantes ? { placesDisponibles: { restantes } } : null;
}