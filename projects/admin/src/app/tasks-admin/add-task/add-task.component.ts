import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { TasksService } from '../services/tasks.service';
import { Task } from '../models/task';
import { DataService } from '../../core/services/data.service';
import { UsersService } from '../../manage-users/services/users.service';
import { User } from '../models/user';
import { ApiResponse } from '../../core/models/api_respoens';
import { ToastrService } from 'ngx-toastr';
import { Router } from '@angular/router';
import { NgxSpinnerService } from 'ngx-spinner';

@Component({
  selector: 'app-add-task',
  standalone: false,
  templateUrl: './add-task.component.html',
  styleUrl: './add-task.component.css',
})
export class AddTaskComponent implements OnInit {
  addTaskForm!: FormGroup;
  selectedImage: File | null = null;
  taskUpdated: Task | null=null;
  users: User[] = [];
  constructor(
      private fb: FormBuilder,
      private _toastr: ToastrService,
      private _router: Router,
      private _tasksService: TasksService,
      private _dataService: DataService,
      private _spinner: NgxSpinnerService,
      private _usersService: UsersService
    
  ) {}
 
  
  statusList = [
    { name: 'Complete', id: 'Complete' },
    { name: 'In-Progress', id: 'In-Progress' },
  ];

  ngOnInit(): void {
    this.receptionData();
    this.createForm();
    this.getUsers();
  }

  createForm() {
    this.addTaskForm = this.fb.group({
      title: [this.taskUpdated?.title || '', Validators.required],
      userId: [this.taskUpdated?.userId || '', Validators.required],
      description: [this.taskUpdated?.description || '', Validators.required],
      deadLine: [this.taskUpdated?.deadLine || '', Validators.required],
      status: [this.taskUpdated?.status || '', Validators.required],
      image: [this.taskUpdated?.imageBase64 || '', Validators.required],
    });
  }

  getUsers() {
    this._usersService.getUsers().subscribe({
      next: (res) => {
        this.users = res.data;
      },
      error: (error) => {
        console.log(error);
      },
    });
  }

  createTask() {
    this._spinner.show();
    const formData = this.preperFormData();
    this._tasksService.createTask(formData).subscribe({
      next: (res) => this.handleLoginSuccess(res),
      error: (error) => this.handleLoginError(error),
    });
    this.addTaskForm.reset();
  }

  preperFormData(): FormData {
    const formData = new FormData();
    formData.append('title', this.addTaskForm.get('title')?.value);
    formData.append('userId', this.addTaskForm.get('userId')?.value);
    formData.append('description', this.addTaskForm.get('description')?.value);
    formData.append('status', this.addTaskForm.get('status')?.value); 
    formData.append('deadLine', this.addTaskForm.get('deadLine')?.value);
    if (this.selectedImage) {
      formData.append('image', this.selectedImage);
    }
    return formData;
  }

  onImageSelected(event: Event): void {
    const file = (event.target as HTMLInputElement)?.files?.[0];
    if (file) {
      this.selectedImage = file;
      this.addTaskForm.get('image')?.setValue(file);
    }
  }

  receptionData(): void {
    this._dataService.data$.subscribe({
      next: (req) => {
        this.taskUpdated = req;
      },
      error: (error) => {
        console.log(error);
      },
    });
  }

  updateTask() {
      const task=this.preperFormData();
     console.log(this.taskUpdated?.id);
      this._tasksService.updateTask(this.taskUpdated?.id!,task).subscribe({
        next: (res) => this.handleLoginSuccess(res),
        error: (error) => this.handleLoginError(error),
      });
      this.addTaskForm.reset();
  }


  private handleLoginSuccess(response: any) {
   this._toastr.success(response.message);
    this._router.navigate(['/layout/tasks']);
    this._spinner.hide();
  
  }

  private handleLoginError(error: any) {
    this._toastr.error(error.error.message);
  }

}
