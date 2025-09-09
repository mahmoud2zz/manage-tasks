import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { LoginService } from '../../services/login.service';
import { LoginModel } from '../../models/login.model';
import { ToastrService } from 'ngx-toastr';
import { Router } from '@angular/router';
import { NgxSpinnerService } from 'ngx-spinner';
@Component({
  selector: 'app-login',
  standalone: false,
  templateUrl: './login.component.html',
  styleUrl: './login.component.css',
})
export class LoginComponent implements OnInit {
  loginForm!: FormGroup;

  constructor(
    private _fb: FormBuilder,
    private loginService: LoginService,
    private router: Router,
    private _toastr: ToastrService,
    private _spinner: NgxSpinnerService
  ) {}
  ngOnInit() {
    this.createLoginForm();
  }

  createLoginForm() {
    this.loginForm = this._fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: [
        '',
        [
          Validators.required,
          Validators.minLength(3),
          Validators.maxLength(20),
        ],
      ],
    });
  }

  login() {
    this._spinner.show();
    const model: LoginModel = {
      email: this.loginForm.value.email,
      password: this.loginForm.value.password,
    };
    const formData = new FormData();
    formData.append('Email', model.email);
    formData.append('Password', model.password);
    this.loginService.login(formData).subscribe({
      next: (response) => this.handleLoginSuccess(response),
      error: (error) => this.handleLoginError(error),
    });
  }

  private handleLoginSuccess(response: any) {
    localStorage.setItem('token', response.data.accessToken);
    localStorage.setItem('refreshToken', response.data.refreshToken);
    this._toastr.success(response.message);
    this.router.navigate(['/layout']);
    this._spinner.hide();
  }

  private handleLoginError(error: any) {
    const errorMessage =
      error?.error?.message || error.message || 'An unexpected error occurred';
    this._toastr.error(errorMessage);
    console.error('Login Error:', errorMessage);
    this._spinner.hide();
  }
}
