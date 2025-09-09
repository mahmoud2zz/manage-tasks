import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiResponse } from '../../core/models/api_respoens';
import { Log } from 'mongodb';
import { LogiResponseModel } from '../models/login-respoens-model';
import { environment } from '../../../environments/environment.prod';
import { RefreshTokenResponse } from '../models/refresh_token_respones';
import { RegiserResponseModel } from '../models/register_respoens-model';

@Injectable({
  providedIn: 'root',
})
export class AuhtService {
  constructor(private _httpClient: HttpClient) {}



registe(model:FormData): Observable<ApiResponse<RegiserResponseModel>>{
  return this._httpClient.post<ApiResponse<RegiserResponseModel>>(environment.url+'Auth/register',model)
}

  login(model: FormData): Observable<ApiResponse<LogiResponseModel>> {
    return this._httpClient.post<ApiResponse<LogiResponseModel>>(
      environment.url +'Auth/login',
      model
    );
  }

  refeshToken(): Observable<ApiResponse<RefreshTokenResponse>> {
    const formData = new FormData();
    formData.append('refreshToken', localStorage.getItem('refreshToken') || '');
    return this._httpClient.post<ApiResponse<RefreshTokenResponse>>(environment.url + 'Auth/refresh', formData);
  }

  logout():Observable<ApiResponse<any>>{
    return this._httpClient.post<ApiResponse<any>>(environment.url+'Auth/logout',null);
  }

}

