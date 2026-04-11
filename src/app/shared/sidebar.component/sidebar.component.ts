import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component } from '@angular/core';
import { AuthService } from '../../services/auth.services';
import { Router } from '@angular/router';

@Component({
  selector: 'app-sidebar',
  imports: [CommonModule],
  templateUrl: './sidebar.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SidebarComponent {
  isExpanded: boolean = false;

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  expand() {
    this.isExpanded = true;
  }

  collapse() {
    this.isExpanded = false;
  }

  logout() {
    this.authService.logout();   // 🔥 limpia sesión
    this.router.navigate(['/login']); // 🔥 redirige
  }
}
