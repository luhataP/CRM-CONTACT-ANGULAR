import { Component } from '@angular/core';
import { NgFor } from '@angular/common';


@Component({
standalone: true,
selector: 'app-category-detail',
templateUrl: './category-detail.html',
styleUrls: ['./category-detail.css'],
imports: [NgFor]
})
export class CategoryDetail {
contacts: any[] = [];
}