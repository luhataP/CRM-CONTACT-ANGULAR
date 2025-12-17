import { Component, Input } from '@angular/core';
import { NgFor } from '@angular/common';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';


@Component({
standalone: true,
selector: 'app-contact-list',
templateUrl: './contact-list.html',
styleUrls: ['./contact-list.css'],
imports: [NgFor, RouterLink, CommonModule]
})
export class ContactList {
@Input() contacts: any[] = [];
}