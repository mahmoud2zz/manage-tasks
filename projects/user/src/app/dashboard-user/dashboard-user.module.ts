import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LayoutComponent } from './layout/layout.component';
import { RouterOutlet } from "@angular/router";
import { TasksUserModule } from '../tasks-user/tasks-user.module';



@NgModule({
  declarations: [
    LayoutComponent
  ],
  imports: [
    CommonModule,
    RouterOutlet,
    TasksUserModule
]
})
export class DashboardUserModule { }
