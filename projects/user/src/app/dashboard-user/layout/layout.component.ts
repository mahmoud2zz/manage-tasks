import { Component } from '@angular/core';
import { AuhtService } from '../../auth-user/services/auht.service';
import { ToastrService } from 'ngx-toastr';
import { NgxSpinnerService } from 'ngx-spinner';
import { Router } from '@angular/router';

@Component({
  selector: 'app-layout',
  standalone: false,
  templateUrl: './layout.component.html',
  styleUrl: './layout.component.css'
})
export class LayoutComponent {

constructor(private _auhtService:AuhtService,private _toastr: ToastrService,
      private _spinner: NgxSpinnerService,private _router:Router){

}

logout():void{
  this._spinner.show();
  this._auhtService.logout().subscribe({
    next:(res)=>{
    localStorage.removeItem('token');
    localStorage.removeItem('refeshToken');
    this._toastr.success(res.message);
    this._router.navigate(['/login']);
    this._spinner.hide();
    },
    error:(err)=> {
      this._toastr.error(err.error.message || 'Login failed. Please try again.');
      this._spinner.hide();
    },
  })
}

}
