import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';  // <-- required
import { FormsModule } from '@angular/forms';    // <-- required for ngModel

@Component({
  selector: 'ui-table',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './table.component.html',
  styleUrls: ['./table.component.css']
})
export class TableComponent {
  @Input() data: any[] = [];
  @Input() columns: string[] = [];

  searchTerm = '';
  sortColumn = '';
  sortAsc = true;

  get filteredRows() {
    let rows = [...this.data];

    if (this.searchTerm) {
      rows = rows.filter(r =>
        Object.values(r)
          .join(' ')
          .toLowerCase()
          .includes(this.searchTerm.toLowerCase())
      );
    }

    if (this.sortColumn) {
      rows.sort((a, b) => {
        const A = a[this.sortColumn];
        const B = b[this.sortColumn];
        return this.sortAsc ? A.localeCompare(B) : B.localeCompare(A);
      });
    }

    return rows;
  }

  sort(col: string) {
    if (this.sortColumn === col) {
      this.sortAsc = !this.sortAsc;
    } else {
      this.sortColumn = col;
      this.sortAsc = true;
    }
  }
}