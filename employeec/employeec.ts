import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { EmployeeService, Employee } from '../services/employeeService';
import { Auth } from '../services/auth';
import { Router } from '@angular/router';
import { Chat } from '../services/chat';

@Component({
  selector: 'app-employeec',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './employeec.html',
  styleUrls: ['./employeec.css'],
  providers: [EmployeeService]
})
export class Employeec implements OnInit {
  isEditMode: boolean = false;
editEmployeeId: number = 0;

  employees: Employee[] = [];

  newEmployee: Employee = {
    id: 0,
    name: '',
    department: '',
    salary: 0
  };

  constructor(private employeeService: EmployeeService ,
     private authService: Auth,
      private router: Router,
    private chatService: Chat) {}

  ngOnInit(): void {
    this.loadEmployees();
  }

  loadEmployees() {
    this.employeeService.getEmployees().subscribe(data => {
      this.employees = data;
    });
  }

  addEmployee() {
    this.employeeService.addEmployee(this.newEmployee).subscribe(() => {
      this.loadEmployees();
      this.newEmployee = {
        id: 0,
        name: '',
        department: '',
        salary: 0
      };
    });
  }

  deleteEmployee(id: number) {
    this.employeeService.deleteEmployee(id).subscribe(() => {
      this.loadEmployees();
    });
  }
  editEmployee(emp: Employee) {
  this.newEmployee = { ...emp }; // fill form
  this.isEditMode = true;
  this.editEmployeeId = emp.id;
}

saveEmployee() {
  if (this.isEditMode) {
    this.employeeService.updateEmployee(this.editEmployeeId, this.newEmployee)
      .subscribe(() => {
        this.loadEmployees();
        this.resetForm();
      });
  } else {
    this.employeeService.addEmployee(this.newEmployee)
      .subscribe(() => {
        this.loadEmployees();
        this.resetForm();
      });
  }
}
resetForm() {
  this.newEmployee = {
    id: 0,
    name: '',
    department: '',
    salary: 0
  };
  this.isEditMode = false;
  this.editEmployeeId = 0;
}

logout() {
  this.authService.logout();   // remove token
  this.router.navigate(['/login']); // redirect
}
messages: any[] = [];
userInput: string = '';
// sendMessage() {
//   if (!this.userInput.trim()) return;

//   // user message
//   this.messages.push({ sender: 'user', text: this.userInput });

//   this.chatService.sendMessage(this.userInput).subscribe((res: any) => {
//     this.messages.push({ sender: 'bot', text: res });
//   });

//   this.userInput = '';
// }
sendMessage() {
  if (!this.userInput.trim()) return;

  this.messages.push({ sender: 'user', text: this.userInput });

  this.chatService.sendMessage(this.userInput).subscribe({
    next: (res: any) => {
      console.log("API RESPONSE:", res);

      let botReply = '';

      // 🔥 YOUR CASE
      if (res.reply) {
        botReply = res.reply;
      } else {
        botReply = JSON.stringify(res);
      }

      this.messages.push({
        sender: 'bot',
        text: botReply
      });
    },
    error: () => {
      this.messages.push({
        sender: 'bot',
        text: 'Error from server'
      });
    }
  });

  this.userInput = '';
}
}