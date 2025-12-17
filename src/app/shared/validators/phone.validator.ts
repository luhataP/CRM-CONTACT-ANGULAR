import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

export function phoneValidator(): ValidatorFn {
  // Very permissive: digits, spaces, hyphens, plus sign, parentheses
  const re = /^[0-9+\-\s().]{6,20}$/;
  return (control: AbstractControl): ValidationErrors | null => {
    const val = control.value;
    if (val == null || val === '') return null;
    return re.test(val) ? null : { phone: { valid: false, value: val } };
  };
}
