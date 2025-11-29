import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'lib-button',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './button.component.html',
  styleUrls: ['./button.component.css']
})
export class ButtonComponent {
  @Input() variant: 'primary' | 'ghost' | 'danger' = 'primary';
  @Input() size: 'small' | 'normal' | 'large' = 'normal';
  @Input() disabled = false;

  @Output() clicked = new EventEmitter<Event>();

  onClick(e: Event) {
    if (this.disabled) { e.preventDefault(); return; }
    this.clicked.emit(e);
  }

  get classes() {
    return `${this.variant} ${this.size}`;
  }
}