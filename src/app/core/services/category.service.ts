import { Injectable } from '@angular/core';
import { v4 as uuidv4 } from 'uuid';
import { LocalStorageService } from './local-storage.service';
import type { Category } from '../models/category.models';

const STORAGE_KEY = 'contact_crm_categories_v1';

@Injectable({ providedIn: 'root' })
export class CategoryService {
  getCategories(): any[] {
      throw new Error('Method not implemented.');
  }
  constructor(private storage: LocalStorageService) {}

  private read(): Category[] {
    return this.storage.get<Category[]>(STORAGE_KEY, []);
  }

  private write(items: Category[]) {
    this.storage.set(STORAGE_KEY, items);
  }

  getAll(): Category[] {
    return this.read();
  }

  getById(id: string): Category | undefined {
    return this.read().find(c => c.id === id);
  }

  create(payload: Omit<Category, 'id'>): Category {
    const items = this.read();
    const category: Category = { id: uuidv4(), ...payload };
    items.push(category);
    this.write(items);
    return category;
  }

  update(id: string, patch: Partial<Category>): Category | undefined {
    const items = this.read();
    const idx = items.findIndex(c => c.id === id);
    if (idx === -1) return undefined;
    items[idx] = { ...items[idx], ...patch };
    this.write(items);
    return items[idx];
  }

  delete(id: string): boolean {
    const items = this.read();
    const filtered = items.filter(c => c.id !== id);
    if (filtered.length === items.length) return false;
    this.write(filtered);
    return true;
  }
}
