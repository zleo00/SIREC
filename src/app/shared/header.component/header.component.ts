import { ChangeDetectionStrategy, Component } from '@angular/core';
import { AuthService } from '../../services/auth.services';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-header',
  imports: [CommonModule],
  templateUrl: './header.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HeaderComponent {
  user$;

  constructor(private authService: AuthService) {
    this.user$ = this.authService.user$;
  }

  getFullName(user: any): string {
    return `${user?.nombre ?? ''} ${user?.apellido ?? ''}`;
  }

  getIcon(user: any): string {
    return user?.genero === 'F' ? 'person_2' : 'person';
  }
}
