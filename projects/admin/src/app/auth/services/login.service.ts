import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Log } from 'mongodb';
import { LoginModel } from '../models/login.model';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { ApiResponse } from '../../core/models/api_respoens';
import { LoginResponseModel } from '../models/login_respones_model';
import { RefreshTokenResponse } from '../models/refresh_token_respones';
@Injectable({
  providedIn: 'root'
})
export class LoginService {

  constructor(private _http:HttpClient) { 
  }

  login(model:FormData):Observable<ApiResponse<LoginResponseModel>>{
  return this._http.post<any>(environment.url+'Auth/login', model);
  }

  refeshToken(): Observable<ApiResponse<RefreshTokenResponse>> {
    const formData = new FormData();
    formData.append('refreshToken', localStorage.getItem('refreshToken') || '');
    return this._http.post<ApiResponse<RefreshTokenResponse>>(environment.url + 'Auth/refresh', formData);
  }
  
  logout():Observable<ApiResponse<any>>{
  return this._http.post<ApiResponse<any>>(environment.url + 'Auth/logout',null);
  }

}
