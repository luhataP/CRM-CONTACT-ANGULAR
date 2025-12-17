import { Component, OnInit } from '@angular/core';
import { NgFor } from '@angular/common';
import { ContactService } from '../../core/services/contact.service';
import { CategoryService } from '../../core/services/category.service';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css'],
  imports: [NgFor, CommonModule, RouterLink],
})
export class DashboardComponent implements OnInit {
  totalContacts = 0;
  totalFavorites = 0;
  totalCategories = 0;

  recentContacts: any[] = [];

  constructor(
    private contactService: ContactService,
    private categoryService: CategoryService
  ) {}

  ngOnInit() {
    const contacts = (this.contactService.getContacts() as unknown as any[]) || [];
    this.totalContacts = contacts.length;
    this.totalFavorites = contacts.filter((c: any) => c.isFavorite).length;

    const categories = (this.categoryService.getCategories() as any[]) || [];
    this.totalCategories = categories.length;
  }
}
