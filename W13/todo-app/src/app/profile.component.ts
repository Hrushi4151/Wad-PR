import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  standalone: true,
  imports: [CommonModule],
  template: `
    <h3>User Profile</h3>

    <div *ngIf="user">
      <p>Name: {{user.name}}</p>
      <p>Email: {{user.email}}</p>
    </div>
  `
})
export class ProfileComponent {

  user = JSON.parse(localStorage.getItem("currentUser") || "null");
}