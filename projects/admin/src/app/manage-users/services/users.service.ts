import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { environment } from '../../../environments/environment';
import { Observable } from 'rxjs';
import { ApiResponse } from '../../core/models/api_respoens';
import { User } from '../../tasks-admin/models/user';
@Injectable({
  providedIn: 'root'
})
export class UsersService {

  constructor(private _httpClient:HttpClient) { }

  getUsers():Observable<ApiResponse<User[]>>{
    return this._httpClient.get<ApiResponse<User[]>>(environment.url + 'Users/users');
  }

  removeUser(userId:string):Observable<ApiResponse<any>>{
    return this._httpClient.delete<ApiResponse<any>>(environment.url + 'Users/' + userId);
  }

  filter(title:string):Observable<ApiResponse<User[]>>{
    let params=new HttpParams();
    if(title) params=params.append('title',title);
    return this._httpClient.get<ApiResponse<User[]>>(environment.url + 'Users/filter',{params:params});
  }
}
