import { Component } from '@angular/core';
import { Auth } from '../services/auth';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-login',
  imports: [FormsModule, CommonModule, RouterLink],
  templateUrl: './login.html',
  styleUrl: './login.css',
  standalone: true
})
export class Login {
  user={
    username:'',
    password:''
  };

  constructor(private authService:Auth,private router:Router){}

  login(){
    this.authService.login(this.user).subscribe({
      next:(res:any)=>{
        this.authService.saveToken(res.token);
        this.router.navigate(['/employees']);
      },
      error:()=> {
        alert('Login failed');
      }

    });
  }

}
