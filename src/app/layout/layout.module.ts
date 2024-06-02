import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { viewRoutes } from '../views/views.routes';

@NgModule({
  declarations: [],
  imports: [CommonModule, RouterModule.forChild(viewRoutes)],
})
export class LayoutModule {}
