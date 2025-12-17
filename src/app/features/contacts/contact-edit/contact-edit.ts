import { Component } from '@angular/core';
import { ContactForm } from '../contact-form/contact-form';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
standalone: true,
selector: 'app-contact-edit',
templateUrl: './contact-edit.html',
styleUrls: ['./contact-edit.css'],
imports: [ContactForm, CommonModule, RouterLink]
})
export class ContactEdit {
contact: any = null; // you should load by route param in real app


onSubmit(updated: any) {
// handle save (call service)
console.log('saved', updated);
}
}