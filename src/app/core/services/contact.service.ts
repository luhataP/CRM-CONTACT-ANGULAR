import { Injectable } from '@angular/core';
import { v4 as uuidv4 } from 'uuid';
import { LocalStorageService } from './local-storage.service';
import type { Contact } from '../models/contact.models';

const STORAGE_KEY = 'contact_crm_contacts_v1';

@Injectable({ providedIn: 'root' })
export class ContactService {
  getContacts() {
      throw new Error('Method not implemented.');
  }
  constructor(private storage: LocalStorageService) {}

  private read(): Contact[] {
    return this.storage.get<Contact[]>(STORAGE_KEY, []);
  }

  private write(items: Contact[]) {
    this.storage.set(STORAGE_KEY, items);
  }

  getAll(): Contact[] {
    return this.read();
  }

  getById(id: string): Contact | undefined {
    return this.read().find(c => c.id === id);
  }

  create(payload: Omit<Contact, 'id'>): Contact {
    const items = this.read();
    const contact: Contact = { id: uuidv4(), ...payload };
    items.push(contact);
    this.write(items);
    return contact;
  }

  update(id: string, patch: Partial<Contact>): Contact | undefined {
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

  toggleFavorite(id: string): Contact | undefined {
    const items = this.read();
    const idx = items.findIndex(c => c.id === id);
    if (idx === -1) return undefined;
    items[idx].favorite = !items[idx].favorite;
    this.write(items);
    return items[idx];
  }
}
