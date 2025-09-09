import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { AuhtService } from '../../services/auht.service';
import { ToastrService } from 'ngx-toastr';
import { Router } from '@angular/router';
import { NgxSpinnerService } from 'ngx-spinner';
import { error } from 'jquery';

@Component({
  selector: 'app-register',
  standalone: false,
  templateUrl: './register.component.html',
  styleUrl: './register.component.css',
})
export class RegisterComponent implements OnInit {
  registerForm!: FormGroup;
  constructor(private _fb: FormBuilder,private _auhtService: AuhtService,
    private _toastr: ToastrService,
    private _router: Router,
    private _spinner: NgxSpinnerService) {}

  ngOnInit(): void {
    this.createForm();
  }

  createForm() {
    this.registerForm = this._fb.group({
      fullName: ['', Validators.required],
      email: ['', Validators.required, Validators.email],
      password: [
        '',
        [
          Validators.required,
          Validators.minLength(3),
          Validators.maxLength(20),

        ],
      ],
      role: ['user'],
    });
  }


  register():void{
   const formData=new FormData();
   formData.append('fullName',this.registerForm.value.fullName);
   formData.append('email',this.registerForm.value.fullName);
   formData.append('password',this.registerForm.value.password);
   formData.append('role',this.registerForm.value.role)
   this._auhtService.registe(formData).subscribe({
    next:(res)=> this.handleLoginSuccess(res),
    error:(error)=>this.handleLoginError(error)
   });

  
  }

  private handleLoginSuccess(response: any) {
   
    this._toastr.success(response.message);
    this._router.navigate(['/login']);
    this._spinner.hide();
    // Navigate to the desired route after successful login
  }

  private handleLoginError(error: any) {
    this._toastr.error(
      error.error.message || 'regisyer failed. Please try again.'
    );  
    this.registerForm.reset();
    this._spinner.hide();
  }

}
