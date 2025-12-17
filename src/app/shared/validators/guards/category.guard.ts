import { Injectable } from '@angular/core';
import { CanActivate, Router, ActivatedRouteSnapshot, RouterStateSnapshot } from '@angular/router';
import { CategoryService } from '../../../core/services/category.service';

@Injectable({ providedIn: 'root' })
export class CategoryGuard implements CanActivate {
  constructor(private categories: CategoryService, private router: Router) {}

  canActivate(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): boolean {
    const id = route.paramMap.get('id');
    if (!id) {
      this.router.navigate(['/categories']);
      return false;
    }
    const exists = !!this.categories.getById(id);
    if (!exists) {
      this.router.navigate(['/categories']);
      return false;
    }
    return true;
  }
}
