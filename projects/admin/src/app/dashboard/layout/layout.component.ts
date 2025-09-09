import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { LoginService } from '../../auth/services/login.service';
import { NgxSpinnerService } from 'ngx-spinner';

@Component({
  selector: 'app-layout',
  standalone: false,
  templateUrl: './layout.component.html',
  styleUrl: './layout.component.css'
})
export class LayoutComponent {

constructor(
    private _toastr: ToastrService,
      private _router: Router,
       private _spinner: NgxSpinnerService,
     private _loginService:LoginService
) { }


  logout() {
    this._spinner.show();
    this._loginService.logout().subscribe({
      next:(res)=>{
        console.log('Logout clicked');
        localStorage.removeItem('token');
        localStorage.removeItem('refreshToken');
        this._toastr.success(res.message);
        this._router.navigate(['/login']);
        this._spinner.hide();
      },
      error:(error)=> {
        this._toastr.error(error.error.message);
        console.log('Logout clicked');
        this._spinner.hide();
      }
    });
  }


}
