// src/app/pages/users/users.ts
import { Component, OnInit, Inject } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { UserService, ApiUser } from '../../services/user';
import { StoreService } from '../../services/store';

@Component({
  selector: 'app-users',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './users.html',
  styleUrls: ['./users.css']
})
export class UsersComponent implements OnInit {
  users: ApiUser[] = [];
  loading = false;
  error = '';
  search = '';
  sortKey: 'name' | 'city' = 'name';
  sortAsc = true;

  constructor(
    @Inject(UserService) private userService: UserService,
    @Inject(StoreService) private store: StoreService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadUsers();
  }

  loadUsers(): void {
    this.loading = true;
    this.error = '';

    this.userService.getUsers().subscribe({
      next: (users: ApiUser[]) => {
        this.users = users || [];
        this.loading = false;
        this.applySort();
      },
      error: (err: unknown) => {
        console.error(err);
        this.error = 'Failed to load users. Please try again.';
        this.loading = false;
      }
    });
  }

  selectUser(user: ApiUser) {
    this.store.setSelectedUser(user);
  }

  /**
   * NEW: Select the user in the store and navigate to Profile.
   * Uses Router.navigate to keep SPA behavior (no full page reload).
   */
  openUser(user: ApiUser) {
    this.store.setSelectedUser(user);
    this.router.navigate(['/profile']);
  }

  applySort() {
    this.users.sort((a, b) => {
      const av = (this.sortKey === 'name' ? (a.name || '') : (a.address?.city || '')).toLowerCase();
      const bv = (this.sortKey === 'name' ? (b.name || '') : (b.address?.city || '')).toLowerCase();
      if (av === bv) return 0;
      return (av > bv ? 1 : -1) * (this.sortAsc ? 1 : -1);
    });
  }

  toggleSort(key: 'name' | 'city') {
    if (this.sortKey === key) this.sortAsc = !this.sortAsc;
    else { this.sortKey = key; this.sortAsc = true; }
    this.applySort();
  }

  get filtered() {
    const q = (this.search || '').toLowerCase();
    return this.users.filter(u =>
      (u.name || '').toLowerCase().includes(q) ||
      (u.address?.city || '').toLowerCase().includes(q) ||
      (u.address?.state || '').toLowerCase().includes(q)
    );
  }
}