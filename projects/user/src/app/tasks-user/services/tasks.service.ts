import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiResponse } from '../../core/models/api_respoens';
import { TaskResponseModel } from '../models/task-response-model';
import { environment } from '../../../environments/environment.prod';

@Injectable({
  providedIn: 'root'
})
export class TasksService {

  constructor(private _httpClinte  :HttpClient) { }


  getTasksByUserId(userId:string):Observable<ApiResponse<TaskResponseModel[]>>{
    return this._httpClinte.get<ApiResponse<TaskResponseModel[]>>(environment.url+'Tasks/user/'+userId);
  }

  getTask(userId:string):Observable<ApiResponse<TaskResponseModel>>{
    return this._httpClinte.get<ApiResponse<TaskResponseModel>>(environment.url+'Tasks/'+userId);
  }

  updateTask(taskId:number,formData:FormData){
    return this._httpClinte.put<ApiResponse<TaskResponseModel>>(environment.url+'Tasks/update/'+taskId,formData);
  }

  
}
