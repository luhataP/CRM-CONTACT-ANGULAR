import { Component } from '@angular/core';
import { NgFor } from '@angular/common';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';


@Component({
standalone: true,
selector: 'app-favorites',
templateUrl: './favorites.html',
styleUrls: ['./favorites.css'],
imports: [NgFor, CommonModule, RouterLink]
})
export class Favorites {
favorites: any[] = [];
}