// src/app/services/user.ts
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';

/**
 * App-friendly user shape (keeps compatibility with existing components)
 */
export interface ApiUser {
  id: number;
  name: string;
  username?: string;
  email: string;
  address?: { city?: string; state?: string; country?: string };
  phone?: string;
  company?: { name?: string };
}

@Injectable({
  providedIn: 'root'
})
export class UserService {
  // Using randomuser.me for realistic Indian users
  private API = 'https://randomuser.me/api/?results=25&nat=IN';

  constructor(private http: HttpClient) {}

  /**
   * Fetch a list of Indian users and map RandomUser fields to ApiUser.
   */
  getUsers(): Observable<ApiUser[]> {
    return this.http.get<any>(this.API).pipe(
      map(res => {
        const results = res?.results || [];
        return results.map((r: any, index: number) => {
          const id = index + 1;
          const nameParts = r.name || {};
          const fullName = [nameParts.title, nameParts.first, nameParts.last]
            .filter(Boolean)
            .join(' ').trim();

          return {
            id,
            name: fullName || r.login?.username || `User ${id}`,
            username: r.login?.username,
            email: r.email,
            address: {
              city: r.location?.city || '',
              state: r.location?.state || '',
              country: r.location?.country || 'India'
            },
            phone: r.phone || r.cell || '',
            company: { name: r.location?.timezone?.description || '' }
          } as ApiUser;
        });
      })
    );
  }

  /**
   * Optional: fetch a single user (fetches one random Indian user).
   * Not used by current UI but provided for completeness.
   */
  getUser(): Observable<ApiUser> {
    return this.http.get<any>('https://randomuser.me/api/?results=1&nat=IN').pipe(
      map(res => {
        const r = (res?.results && res.results[0]) || null;
        const nameParts = r?.name || {};
        const fullName = [nameParts.title, nameParts.first, nameParts.last]
          .filter(Boolean)
          .join(' ').trim();
        return {
          id: 1,
          name: fullName || r?.login?.username || 'User 1',
          username: r?.login?.username,
          email: r?.email,
          address: { city: r?.location?.city || '', state: r?.location?.state || '', country: 'India' },
          phone: r?.phone || r?.cell || '',
          company: { name: r?.location?.timezone?.description || '' }
        } as ApiUser;
      })
    );
  }
}