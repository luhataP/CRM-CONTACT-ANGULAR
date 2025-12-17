import { Component } from '@angular/core';
import { ReactiveFormsModule, FormGroup, FormControl, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';


@Component({
standalone: true,
selector: 'app-category-form',
templateUrl: './category-form.html',
styleUrls: ['./category-form.css'],
imports: [ReactiveFormsModule, CommonModule]
})
export class CategoryForm {
form = new FormGroup({
name: new FormControl('', { nonNullable: true, validators: [Validators.required] })
});


submit() {
if (this.form.valid) {
// emit or save
console.log('category saved', this.form.value);
}
}
}