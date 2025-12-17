import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';
import { RouterModule, Routes } from '@angular/router';

import { ContactList } from './contact-list/contact-list';
import { ContactDetail } from './contact-detail/contact-detail';
import { ContactForm } from './contact-form/contact-form';
import { ContactEdit } from './contact-edit/contact-edit';

import { ContactFilterPipe } from '../../shared/validators/pipes/contact-filter.pipe';
import { CategoryGuard } from '../../shared/validators/guards/category.guard';

const routes: Routes = [
  { path: '', component: ContactList },
  { path: 'new', component: ContactForm, canActivate: [CategoryGuard] },
  { path: ':id', component: ContactDetail },
  { path: ':id/edit', component: ContactEdit }
];

@NgModule({
  declarations: [],
  imports: [
    CommonModule,
    ReactiveFormsModule,
    ContactFilterPipe,
    ContactEdit,
    ContactList,
    ContactForm,
    ContactDetail,
    RouterModule.forChild(routes)
  ]
})
export class ContactModule {}