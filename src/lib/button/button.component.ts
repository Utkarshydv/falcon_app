import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common'; // <-- required for ngClass

@Component({
  selector: 'ui-button',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './button.component.html',
  styleUrls: ['./button.component.css']
})
export class ButtonComponent {
  @Input() variant: 'primary' | 'outline' | 'danger' = 'primary';
}