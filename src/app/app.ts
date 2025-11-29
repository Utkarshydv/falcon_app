// src/app/app.ts
import { Component, HostListener } from '@angular/core';
import { RouterOutlet, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    RouterOutlet,
    RouterLink,
  ],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class AppComponent {
  sidebarOpen = true;
  title = 'falcon-app';

  // used to change behavior for narrow screens
  isNarrow = false;

  toggleSidebar() {
    // on narrow screens, toggle overlay open/close
    if (this.isNarrow) this.sidebarOpen = !this.sidebarOpen;
    else this.sidebarOpen = !this.sidebarOpen;
  }

  closeSidebarOverlay() {
    if (this.isNarrow) this.sidebarOpen = false;
  }

  @HostListener('window:resize')
  onResize() {
    this.isNarrow = window.innerWidth <= 980;
    // when switching to narrow, auto-close sidebar to overlay mode
    if (this.isNarrow) {
      this.sidebarOpen = false;
    } else {
      // on desktop ensure sidebar visible by default
      this.sidebarOpen = true;
    }
  }

  ngOnInit() {
    this.onResize();
  }
}