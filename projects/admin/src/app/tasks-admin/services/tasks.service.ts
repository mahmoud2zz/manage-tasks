import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Task } from '../models/task';
import { environment } from '../../../environments/environment.prod';
import { Observable } from 'rxjs';
import { ApiResponse } from '../../core/models/api_respoens';

@Injectable({
  providedIn: 'root',
})
export class TasksService {
  constructor(private _httpClinte: HttpClient) {}

  createTask(modal: any): Observable<ApiResponse<Task>> {
    console.log(modal);
    return this._httpClinte.post<ApiResponse<Task>>(environment.url + 'Tasks/create', modal);
  }

  getAllTasks(): Observable<ApiResponse<Task[]>> {
    return this._httpClinte.get<any>(environment.url +'Tasks/tasks');
  }

  removeTask(taskId: number): Observable<ApiResponse<null>> {
    return this._httpClinte.delete<ApiResponse<null>>(
      `${environment.url}Tasks/${taskId}`
    );
  }
  // deleteTask(taskId: string): Observable<any> {
  //   return this._httpClinte.delete(
  //     `${environment.url}tasks/delete-task/${taskId}`
  //   );
  // }

  updateTask(taskId: number, taskData: any): Observable<any> {
    console.log('id', taskData);
    return this._httpClinte.put(
      `${environment.url}Tasks/update/${taskId}`,
      taskData
    );
  }

  getFilteredTasks(filter: {
    title: any;
    userId: any;
    status: any;
    fromDate: any;
    toDate: any;
  }) {
    
    let params = new HttpParams();
if (filter.status) params = params.append('status', filter.status);
if (filter.fromDate) params = params.append('fromDate', filter.fromDate);
if (filter.toDate) params = params.append('toDate', filter.toDate);
if (filter.userId) params = params.append('userId', filter.userId);
if (filter.title) params = params.append('title', filter.title);
return this._httpClinte.get<any>(environment.url + 'Tasks/filter', { params:params });
  }
}
