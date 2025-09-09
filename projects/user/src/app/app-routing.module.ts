import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LoginComponent } from './auth-user/components/login/login.component';
import { LayoutComponent } from './dashboard-user/layout/layout.component';
import { ListTaskComponent } from './tasks-user/components/list-task/list-task.component';
import { TaskDetailsComponent } from './tasks-user/components/task-details/task-details.component';
import { RegisterComponent } from './auth-user/components/register/register.component';

const routes: Routes = [
  {path:"login",component:LoginComponent},
  {path:'register',component:RegisterComponent},
 {path:'layout',component:LayoutComponent,children:[
  {path:'list-tasks',component:ListTaskComponent},
  {path:'task-deatails/:id',component:TaskDetailsComponent},
  {path:'',redirectTo:'list-tasks',pathMatch:'full'}
 ]},
 {path:'',redirectTo:'login',pathMatch:'full'}  

  
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
