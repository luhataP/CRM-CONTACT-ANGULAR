import { Routes } from '@angular/router';
import { DashboardComponent } from './features/dashboard/dashboard.component';
import { ContactList } from './features/contacts/contact-list/contact-list';
import { ContactDetail } from './features/contacts/contact-detail/contact-detail';
import { Favorites } from './features/favorites/favorites/favorites';
import { CategoryList } from './features/categories/category-list/category-list';

export const routes: Routes = [
  { path: '', component: DashboardComponent },
  { path: 'contacts', component: ContactList },
  { path: 'contacts/:id', component: ContactDetail },
  { path: 'favorites', component: Favorites },
  { path: 'categories', component: CategoryList },
];
