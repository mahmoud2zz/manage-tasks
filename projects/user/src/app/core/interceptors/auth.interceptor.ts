import { Injectable } from '@angular/core';
import {
  HttpRequest,
  HttpHandler,
  HttpEvent,
  HttpInterceptor,
  HttpErrorResponse
} from '@angular/common/http';
import { catchError, Observable, switchMap, throwError } from 'rxjs';
import { AuhtService } from '../../auth-user/services/auht.service';
import { Router } from '@angular/router';

@Injectable()
export class AuthInterceptor implements HttpInterceptor {
  constructor(private authService: AuhtService, private _router: Router) {}
  intercept(request: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
  
      const token = localStorage.getItem('token');
     
    if (request.url.includes('/Auth/login')|| request.url.includes('/Auth/register') ||request.url.includes('/Auth/refresh')) {
      return next.handle(request);
    }

    const authReq = token
      ? request.clone({
          setHeaders: { Authorization: `Bearer ${token}` },
        })
      : request;
      return next.handle(authReq).pipe(
        catchError((error: HttpErrorResponse) => {
          if (
            error.status === 401 &&
            error.error?.message?.includes('Token has expired')
          ) {
            return this.authService.refeshToken().pipe(
              switchMap((res: any) => {
                localStorage.setItem('token', res.data.accessToken);
                localStorage.setItem('refreshToken', res.data.refreshToken);
                const retryReq = request.clone({
                  setHeaders: { Authorization: `Bearer ${res.data.accessToken}` },
                });
  
                return next.handle(retryReq);
              }),
              catchError((refreshErr) => {
                this.authService.logout();
                localStorage.clear();
                this._router.navigate(['/auth']);
                return throwError(() => refreshErr);
              })
            );
          }
          return throwError(() => error);
        })
      );
  }
}
