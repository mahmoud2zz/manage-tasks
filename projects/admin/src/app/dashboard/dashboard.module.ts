import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { LayoutComponent } from './layout/layout.component';

import { RouterModule } from '@angular/router'; // ✅ أضف هذا السطر
import { ListTasksComponent } from '../tasks-admin/list-tasks/list-tasks.component';
import { AddTaskComponent } from '../tasks-admin/add-task/add-task.component';
import { TasksAdminModule } from '../tasks-admin/tasks-admin.module';

@NgModule({
  declarations: [
    LayoutComponent,
  
  ],
  imports: [
    CommonModule,
    RouterModule,
    TasksAdminModule
    
  ],
  exports: [
    LayoutComponent ,
  ]

})
export class DashboardModule { }
