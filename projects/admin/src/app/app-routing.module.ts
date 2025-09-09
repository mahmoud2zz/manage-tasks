import { NgModule } from '@angular/core';
import { LoginComponent } from './auth/components/login/login.component';
import { RouterModule, Routes } from '@angular/router';
import { LayoutComponent } from './dashboard/layout/layout.component';
import { ListTasksComponent } from './tasks-admin/list-tasks/list-tasks.component';
import { AddTaskComponent } from './tasks-admin/add-task/add-task.component';
import { UsersComponent } from './manage-users/users/users.component';

const routes: Routes = [

  {path:'login', component: LoginComponent},
  {path:'layout',component:LayoutComponent,children:[

    { path: 'tasks', component: ListTasksComponent },
    { path: '', redirectTo: 'tasks', pathMatch: 'full' },
    { path: 'add-task', component: AddTaskComponent },
    {path:'users',component:UsersComponent}
  ]},
  {path:'',redirectTo:'login',pathMatch:'full'}
  
  

];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
