import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { ReactiveFormsModule } from '@angular/forms';

import { App } from './app';
import { Header } from './core/components/header/header';
import { Footer } from './core/components/footer/footer';
import { DashboardComponent } from './features/dashboard/dashboard.component';
import { Favorites } from './features/favorites/favorites/favorites';

@NgModule({
  declarations: [],
  imports: [BrowserModule, ReactiveFormsModule, Header, App,
    Footer,
    DashboardComponent,
    Favorites

],
  bootstrap: [App]
})
export class AppModule {}