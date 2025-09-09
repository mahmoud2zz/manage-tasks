import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { AuhtService } from '../../services/auht.service';
import { ToastrService } from 'ngx-toastr';
import { NgxSpinnerService } from 'ngx-spinner';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: false,
  templateUrl: './login.component.html',
  styleUrl: './login.component.css',
})
export class LoginComponent implements OnInit {
  loginform!: FormGroup;
  constructor(
    private _fb: FormBuilder,
    private _auhtService: AuhtService,
    private _toastr: ToastrService,
    private _router: Router,
    private _spinner: NgxSpinnerService
  ) {}
  ngOnInit(): void {
    this.createLoginForm();
  }

  createLoginForm() {
    this.loginform = this._fb.group({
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
    const formData = new FormData();
    formData.append('email', this.loginform.value.email);
    formData.append('password', this.loginform.value.password);
    this._auhtService.login(formData).subscribe({
      next: (response) => this.handleLoginSuccess(response),
      error: (error) => this.handleLoginError(error),
    });
  }
  private handleLoginSuccess(response: any) {
    localStorage.setItem('token', response.data.accessToken);
    localStorage.setItem('refreshToken', response.data.refreshToken);
    this._toastr.success(response.message);
    this._router.navigate(['/layout']);
    this._spinner.hide();
    // Navigate to the desired route after successful login
  }

  private handleLoginError(error: any) {
    this._toastr.error(
      error.error.message || 'Login failed. Please try again.'
    );
    this._spinner.hide();
  }
}
