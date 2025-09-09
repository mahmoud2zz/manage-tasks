import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AddTaskComponent } from './add-task/add-task.component';
import { DashboardModule } from '../dashboard/dashboard.module';

import { ListTasksComponent } from './list-tasks/list-tasks.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import {NgxPaginationModule} from 'ngx-pagination'; // <-- import the module

@NgModule({
  declarations: [
    AddTaskComponent,
    ListTasksComponent
 
  ],
  imports: [
    CommonModule,
    ReactiveFormsModule,
    FormsModule,
    NgxPaginationModule
    

   
  ],
  exports:[
    AddTaskComponent,
    NgxPaginationModule
   
  ]
})
export class TasksAdminModule { }
