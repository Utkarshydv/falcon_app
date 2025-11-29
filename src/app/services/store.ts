// src/app/services/store.ts
import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { ApiUser } from './user';

@Injectable({
  providedIn: 'root'
})
export class StoreService {
  private selectedUserSubject = new BehaviorSubject<ApiUser | null>(null);
  selectedUser$ = this.selectedUserSubject.asObservable();

  setSelectedUser(user: ApiUser | null) {
    this.selectedUserSubject.next(user);
  }

  clearSelectedUser() {
    this.selectedUserSubject.next(null);
  }
}