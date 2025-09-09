import { Component, OnInit } from '@angular/core';
import { UsersService } from '../services/users.service';
import { Task } from '../../tasks-admin/models/task';
import { User } from '../../tasks-admin/models/user';
import { TasksService } from '../../tasks-admin/services/tasks.service';
import { ToastrService } from 'ngx-toastr';
import { NgxSpinnerService } from 'ngx-spinner';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-users',
  standalone: false,
  templateUrl: './users.component.html',
  styleUrl: './users.component.css'
})
export class UsersComponent implements OnInit {
  UserForm!: FormGroup;
  users:User[] =[ ]
  constructor(private _usersService:UsersService, private _toastr: ToastrService,  private _spinner: NgxSpinnerService,  private fb: FormBuilder,) { }

  ngOnInit(): void {
    this.createForm();
    this.getUsers();
  
  }


  createForm() {
    this.UserForm = this.fb.group({
      title: [Validators.required,''],
    });

  }


  getUsers(){
    this._usersService.getUsers().subscribe({
      next:(res)=>{
        this.users = res.data;
    
        console.log(this.users);
      },
      error:(err)=>{
     
        console.log(err);
      }
    })
  }

  removeUser(id:string){
    this._spinner.show();
    this._usersService.removeUser(id).subscribe({
      next:(res)=>{
        console.log(res);
       this.users= this.users.filter(user=>user.id !== id)
       this._toastr.success(res.message, 'Success');
        this._spinner.hide();
      },
      error:(err)=>{
        console.log(err);
        this._toastr.error(err.err.manage, 'Error');
        this._spinner.hide();
      }
    })
  }

  filter(){
    this._spinner.show();
    const title = this.UserForm.value.title;
    this._usersService.filter(title).subscribe({
      next:(res)=>{
        this.users = res.data;
        console.log(this.users);
        this._spinner.hide();
      },
      error:(err)=>{
        console.log(err);
        this._spinner.hide();
      }
    })
  }

}
