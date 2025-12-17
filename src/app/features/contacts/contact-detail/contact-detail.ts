import { Component, Input } from '@angular/core';
import { NgIf } from '@angular/common';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';


@Component({
standalone: true,
selector: 'app-contact-detail',
templateUrl: './contact-detail.html',
styleUrls: ['./contact-detail.css'],
imports: [NgIf, RouterLink, CommonModule]
})
export class ContactDetail {
@Input() contact?: any;
  contactService: any;

toggleFavorite() {
  if (this.contact) {
    this.contact.isFavorite = !this.contact.isFavorite;
    this.contactService.updateContact(this.contact);
  }
}

}