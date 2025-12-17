import { Pipe, PipeTransform } from '@angular/core';

@Pipe({ name: 'contactFilter', standalone: true })
export class ContactFilterPipe implements PipeTransform {
  transform(contacts: any[] | null | undefined, term?: string): any[] {
    if (!contacts) return [];
    const t = (term || '').trim().toLowerCase();
    if (!t) return contacts;
    return contacts.filter(c => {
      return (
        (c.firstName || '').toString().toLowerCase().includes(t) ||
        (c.lastName || '').toString().toLowerCase().includes(t) ||
        (c.email || '').toString().toLowerCase().includes(t) ||
        (c.phone || '').toString().toLowerCase().includes(t) ||
        (c.company || '').toString().toLowerCase().includes(t)
      );
    });
  }
}
