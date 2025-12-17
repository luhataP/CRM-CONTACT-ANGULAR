import { Component } from '@angular/core';
import { NgFor } from '@angular/common';
import { CommonModule } from '@angular/common';


@Component({
standalone: true,
selector: 'app-category-list',
templateUrl: './category-list.html',
styleUrls: ['./category-list.css'],
imports: [NgFor, CommonModule]
})
export class CategoryList {
categories: any[] = [];
}