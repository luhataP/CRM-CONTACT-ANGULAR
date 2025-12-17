import { Component, Input, Output, EventEmitter } from '@angular/core';
import { ReactiveFormsModule, FormGroup, FormControl, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
standalone: true,
selector: 'app-contact-form',
templateUrl: './contact-form.html',
styleUrls: ['./contact-form.css'],
imports: [ReactiveFormsModule, CommonModule, RouterLink]
})
export class ContactForm {
@Input() contact: any | null = null;
@Output() formSubmit = new EventEmitter<any>();


form = new FormGroup({
firstName: new FormControl('', { nonNullable: true, validators: [Validators.required] }),
lastName: new FormControl('', { nonNullable: true, validators: [Validators.required] }),
email: new FormControl('', { nonNullable: true, validators: [Validators.email] }),
phone: new FormControl('', { nonNullable: true }),
company: new FormControl(''),
jobTitle: new FormControl(''),
notes: new FormControl(''),
favorite: new FormControl(false)
});


ngOnChanges() {
if (this.contact) {
this.form.patchValue(this.contact);
}
}


submit() {
if (this.form.valid) {
this.formSubmit.emit(this.form.value);
}
}
}