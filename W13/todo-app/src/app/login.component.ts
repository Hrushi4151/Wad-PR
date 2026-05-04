import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  standalone: true,
  imports: [FormsModule],
  template: `
    <h3>Login</h3>

    <input [(ngModel)]="email" placeholder="Email"><br>
    <input [(ngModel)]="password" type="password" placeholder="Password"><br>

    <button (click)="login()">Login</button>
  `
})
export class LoginComponent {

  email = "";
  password = "";

  constructor(private router: Router) {}

  login() {
    let users = JSON.parse(localStorage.getItem("users") || "[]");

    let found = users.find((u: any) =>
      u.email === this.email && u.password === this.password
    );

    if (found) {
      localStorage.setItem("currentUser", JSON.stringify(found));
      this.router.navigate(['/profile']);
    } else {
      alert("Invalid login");
    }
  }
}