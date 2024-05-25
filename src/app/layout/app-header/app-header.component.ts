import { Component } from '@angular/core';
import { SearchBarComponent } from '../../shared/components/search-bar/search-bar.component';
import { ProfileHeaderComponent } from './profile-header/profile-header.component';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [SearchBarComponent, ProfileHeaderComponent, CommonModule],
  templateUrl: './app-header.component.html',
  styles: ``,
})
export class AppHeaderComponent {}
