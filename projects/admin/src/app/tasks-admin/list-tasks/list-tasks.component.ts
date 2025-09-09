import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { AddTaskComponent } from '../add-task/add-task.component';
import { TasksService } from '../services/tasks.service';
import { Task } from '../models/task';
import { NgxSpinner, NgxSpinnerService } from 'ngx-spinner';
import { DataService } from '../../core/services/data.service';
import { Router } from '@angular/router';
import { User } from '../models/user';
import { UsersService } from '../../manage-users/services/users.service';

@Component({
  selector: 'app-list-tasks',
  standalone: false,
  templateUrl: './list-tasks.component.html',
  styleUrl: './list-tasks.component.css',
})
export class ListTasksComponent implements OnInit {
  tasksFilter!: FormGroup;
  dataSource:Task[]=[];
  users: User[] = [];
  page = 1; 
  itemsPerPage = 3;
  statusList = [
    { name: 'Complete', id: 'Complete' },
    { name: 'In-Progress', id: 'In-Progress' },
    { name: 'Pending', id: 'Pending' },
  ];
  constructor(private _router: Router,private fb: FormBuilder,private _tasksService :TasksService, private _spinner: NgxSpinnerService,private _dataService: DataService, private _usersService: UsersService) {}
  
  ngOnInit(): void {
  
    this.createForms();
    this.getAllTasks();
    this.getUsers();
   
  }

  

  
  

  createForms() {
    this.tasksFilter = this.fb.group({
      title: [''],
      userId: [''],
      status: [''],
      fromDate: [''],
      toDate: [''],
    });
  }

  getUsers() {
    this._usersService.getUsers().subscribe({
      next: (res) => {
        this.users = res.data;
        console.log(this.users);
      },
      error: (error) => {
        console.log(error);
      },
    });
  }



  applyFilter() {
    this._spinner.show();
  const filter={
         title: this.tasksFilter.get('title')?.value||'',
         userId:this.tasksFilter.get('userId')?.value||'',
       status:this.tasksFilter.get('status')?.value||'',
       fromDate:this.tasksFilter.get('fromDate')?.value||'',
       toDate:this.tasksFilter.get('toDate')?.value||'',   
   }
   console.log(filter);
      this._tasksService.getFilteredTasks(filter).subscribe({
        next:(req)=>{
          console.log(req);
          this.dataSource = req.data;
          this._spinner.hide();
        },
        error:(error)=>{
          console.log(error);
          this._spinner.hide();
        }
      })
   
  }

  addTask(): void {
    const modalElement = document.getElementById('addTaskModal');
  }
  getAllTasks():void{
   
    this._tasksService.getAllTasks().subscribe({
      next:(res)=>{
       this.dataSource=res.data;
        console.log(this.dataSource);   
   
        this._spinner.hide();
      },
      error:(error)=>{
       console.log(error);
      }
    });
  }

 
  deleteTask(taskId: number): void {
    this._spinner.show();
    if (confirm('Are you sure you want to delete this task?')) {
       this._tasksService.removeTask(taskId).subscribe({
        next:(res)=>{
          console.log(res);
         this.dataSource = this.dataSource.filter(task => task.id !== taskId);
          this._spinner.hide();
        },
        error:(error)=>{
          console.log(error);
          this._spinner.hide();
        }
       }) 
    }
  }

 sendTask(task:any){
  this._dataService.sendData(task);
  this._router.navigate(['/layout/add-task']);

 }

 changePage(event:any) {
    this.page = event;
    console.log('Current page:', this.page);
  } 
 
  
}
