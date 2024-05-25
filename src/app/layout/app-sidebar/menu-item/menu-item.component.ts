import { Component, Input } from '@angular/core';
import { collapse } from '../../../shared/animations/collapse';
import { CommonModule } from '@angular/common';

@Component({
  selector: '[app-menu-item]',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './menu-item.component.html',
  styleUrl: './menu-item.component.scss',
  animations: [collapse],
})
export class MenuItemComponent {
  @Input() item: any;

  @Input() index!: number;
}
