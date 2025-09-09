// auth.interceptor.ts
import { Injectable } from '@angular/core';
import {
  HttpInterceptor,
  HttpRequest,
  HttpHandler,
  HttpEvent,
  HttpErrorResponse,
} from '@angular/common/http';
import { catchError, Observable, switchMap, throwError } from 'rxjs';
import { LoginService } from '../../auth/services/login.service';
import { Router } from '@angular/router';

@Injectable()
export class AuthInterceptor implements HttpInterceptor {
  constructor(private authService: LoginService, private _router: Router) {}
  intercept(
    req: HttpRequest<any>,
    next: HttpHandler
  ): Observable<HttpEvent<any>> {
    const token = localStorage.getItem('token');

    if (req.url.includes('/Auth/refresh') || req.url.includes('/Auth/login')) {
      return next.handle(req);
    }

    const authReq = token
      ? req.clone({
          setHeaders: { Authorization: `Bearer ${token}` },
        })
      : req;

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
              const retryReq = req.clone({
                setHeaders: { Authorization: `Bearer ${res.data.accessToken}` },
              });

              return next.handle(retryReq);
            }),
            catchError((refreshErr) => {
              this.authService.logout();
              localStorage.clear();
              this._router.navigate(['/login']);
              return throwError(() => refreshErr);
            })
          );
        }
        return throwError(() => error);
      })
    );
  }
}
