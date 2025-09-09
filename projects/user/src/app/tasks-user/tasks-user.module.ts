import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ListTaskComponent } from './components/list-task/list-task.component';
import { TaskDetailsComponent } from './components/task-details/task-details.component';
import { NgxPaginationModule } from 'ngx-pagination';
import { AppRoutingModule } from "../app-routing.module";



@NgModule({
  declarations: [
    ListTaskComponent,
    TaskDetailsComponent,
  ],
  imports: [
    CommonModule,
    NgxPaginationModule,
    AppRoutingModule
]
})
export class TasksUserModule { }
