import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LoginComponent } from './components/login/login.component';
import { ReactiveFormsModule } from '@angular/forms'; // Import ReactiveFormsModule if needed
import { HttpClientModule } from '@angular/common/http';
import { LoginService } from './services/login.service';


@NgModule({
  declarations: [LoginComponent],
  imports: [
    CommonModule,
    ReactiveFormsModule,
    HttpClientModule // Assuming you need ReactiveFormsModule for the login form,
  
  ],
  exports: [LoginComponent],
  providers: [LoginService]
})
export class AuthModule { }
