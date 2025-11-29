// src/app/pages/components/components-demo.ts
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

import { ButtonComponent } from '../../../lib/button/button.component';
import { CardComponent } from '../../../lib/card/card.component';
import { ModalComponent } from '../../../lib/modal/modal.component';
import { TableComponent } from '../../../lib/table/table.component';

@Component({
  selector: 'app-components-demo',
  standalone: true,
  imports: [
    CommonModule,
    ButtonComponent,
    CardComponent,
    ModalComponent,
    TableComponent
  ],
  templateUrl: './components-demo.html',
  styleUrls: ['./components-demo.css']
})
export class ComponentsDemo {
  modalOpen = false;

  sampleTableData = [
    { name: 'Amit', city: 'Delhi', email: 'amit@example.com' },
    { name: 'Priya', city: 'Mumbai', email: 'priya@example.com' },
    { name: 'Raj', city: 'Bangalore', email: 'raj@example.com' }
  ];

  sampleColumns = ['name', 'city', 'email'];

  openModal() {
    this.modalOpen = true;
  }

  closeModal() {
    this.modalOpen = false;
  }
}