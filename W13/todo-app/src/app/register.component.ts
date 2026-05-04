import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  standalone: true,
  imports: [FormsModule],
  template: `
    <h3>Register</h3>

    <input [(ngModel)]="user.name" placeholder="Name"><br>
    <input [(ngModel)]="user.email" placeholder="Email"><br>
    <input [(ngModel)]="user.password" type="password" placeholder="Password"><br>

    <button (click)="register()">Register</button>
  `
})
export class RegisterComponent {

  user: any = {};

  register() {
    let users = JSON.parse(localStorage.getItem("users") || "[]");
    users.push(this.user);
    localStorage.setItem("users", JSON.stringify(users));
    alert("Registered!");
  }
}