import { Component, OnInit } from '@angular/core';
import { TaskResponseModel } from '../../models/task-response-model';
import { ActivatedRoute, Router } from '@angular/router';
import { TasksService } from '../../services/tasks.service';
import { error } from 'jquery';
import { ToastrService } from 'ngx-toastr';
import { NgxSpinnerService } from 'ngx-spinner';

@Component({
  selector: 'app-task-details',
  standalone: false,
  templateUrl: './task-details.component.html',
  styleUrl: './task-details.component.css',
})
export class TaskDetailsComponent implements OnInit {
  task: TaskResponseModel | null = null;
  taskId!: any;

  constructor(
    private route: ActivatedRoute,
    private _router:Router,
    private _tasksService: TasksService,
    private _toastr: ToastrService,
          private _spinner: NgxSpinnerService
  ) {}
  ngOnInit(): void {
    this.taskId = this.route.snapshot.paramMap.get('id');
    if (this.taskId) {
      this.getTask();
    }
  }

  getTask() {
    this._tasksService.getTask(this.taskId).subscribe({
      next: (res) => {
        this.task = res.data;
      },
      error: (error) => {
        console.log(error.error.message);
      },
    });
  }

  updateTask(){
    this._spinner.show();
    const formData=this.preperFormData();
   this._tasksService.updateTask(this.taskId,formData).subscribe({
    next:(res)=>{
      console.log(res); 
      this._toastr.success(res.message);

      this._router.navigate(['/layout/list-tasks']);
      this._spinner.show();
    },
    error:(error)=>{
      this._spinner.show();
    }
   });
  }


  preperFormData(): FormData {
    const formData = new FormData();
    formData.append('title', this.task?.title??"");
    formData.append('userId', this.task?.userId??"");
    formData.append('description',this.task?.description??""),
    formData.append('status', "Is_Complete");
    formData.append('deadLine',this.task?.deadLine??"");

    return formData;
  }
  
}
