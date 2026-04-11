import { ChangeDetectionStrategy, Component } from '@angular/core';
import { SidebarComponent } from '../../shared/sidebar.component/sidebar.component';
import { HeaderComponent } from '../../shared/header.component/header.component';
import { FooterComponent } from '../../shared/footer.component/footer.component';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-layout.component',
  imports: [ SidebarComponent, HeaderComponent, FooterComponent, RouterOutlet ],
  templateUrl: './layout.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LayoutComponent {}
