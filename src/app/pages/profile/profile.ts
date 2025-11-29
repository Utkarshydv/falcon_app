// src/app/pages/profile/profile.ts
import { Component, OnInit, OnDestroy } from '@angular/core';
import { StoreService } from '../../services/store';
import { FormGroup, FormControl, Validators, ReactiveFormsModule } from '@angular/forms';
import { Subscription } from 'rxjs';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './profile.html',
  styleUrls: ['./profile.css']
})
export class ProfileComponent implements OnInit, OnDestroy {
  sub!: Subscription;

  userForm = new FormGroup({
    id: new FormControl<number | null>(null),
    name: new FormControl<string | null>(null, Validators.required),
    email: new FormControl<string | null>(null, [Validators.required, Validators.email]),
    city: new FormControl<string | null>(null, Validators.required),
    phone: new FormControl<string | null>(null, [
      Validators.required,
      Validators.pattern(/^[6-9]\d{9}$/) // Indian 10-digit mobile numbers
    ])
  });

  constructor(private store: StoreService) {}

  ngOnInit(): void {
    this.sub = this.store.selectedUser$.subscribe(user => {
      if (user) {
        this.userForm.patchValue({
          id: user.id,
          name: user.name,
          email: user.email,
          city: user.address?.city || '',
          phone: user.phone || ''
        });
      } else {
        this.userForm.reset();
      }
    });
  }

  save(): void {
    if (this.userForm.valid) {
      alert('Saved (demo): ' + JSON.stringify(this.userForm.value));
      this.store.clearSelectedUser();
      this.userForm.reset();
    } else {
      this.userForm.markAllAsTouched();
      alert('Please fix validation errors.');
    }
  }

  ngOnDestroy(): void {
    this.sub.unsubscribe();
  }
}