import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

export const dateFuture: ValidatorFn = (control: AbstractControl): ValidationErrors | null => {
  if (!control.value) return null; // "required" gère le champ vide
  return new Date(control.value) > new Date() ? null : { dateFuture: true };
};