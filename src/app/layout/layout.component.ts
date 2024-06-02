import { Component } from '@angular/core';
import { AppFooterComponent } from './app-footer/app-footer.component';
import { AppHeaderComponent } from './app-header/app-header.component';
import { AppSidebarComponent } from './app-sidebar/app-sidebar.component';
import { RouterOutlet } from '@angular/router';
import { LayoutModule } from './layout.module';

const components = [
  AppFooterComponent,
  AppHeaderComponent,
  AppSidebarComponent,
];

@Component({
  selector: 'app-layout',
  standalone: true,
  imports: [components, RouterOutlet],
  templateUrl: './layout.component.html',
  styles: ``,
})
export class LayoutComponent {}
