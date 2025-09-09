import { Component, OnInit } from '@angular/core';
import { TasksService } from '../../services/tasks.service';
import { error } from 'jquery';
import { TaskResponseModel } from '../../models/task-response-model';
import { NgxSpinnerService } from 'ngx-spinner';

@Component({
  selector: 'app-list-task',
  standalone: false,
  templateUrl: './list-task.component.html',
  styleUrl: './list-task.component.css'
})
export class ListTaskComponent implements OnInit {

  tasks:TaskResponseModel[]=[];
  user!:any;
  userId!:any;
  page = 1; 
  itemsPerPage = 3;
  constructor(private _tasksService :TasksService, private _spinner: NgxSpinnerService){

  }
  ngOnInit(): void {
    this.getUserData();
    this.getTasks();
  }

 getUserData(){
 
 var token=JSON.stringify(localStorage.getItem('token'));
  try {
    const payload = token.split('.')[1]; 
    const decoded = JSON.parse(window.atob(payload));
    this.user = decoded;
    this.userId=this.user.uid;
   
  } catch (err) {
    console.error("Invalid token", err);
   
  }
 }
 getTasks():void{
  this._spinner.show();
  this._tasksService.getTasksByUserId(this.userId).subscribe({
  next:(res)=>{
  this.tasks=res.data;
  console.log(this.tasks);
  this._spinner.hide();
  },error:(error)=>{
   console.log(error.error.message);
   this._spinner.hide();
  }
  });
 }

 changePage(event:any) {
  this.page = event;
  console.log('Current page:', this.page);

}

}