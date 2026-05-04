import { Component } from '@angular/core';
import { RouterOutlet, RouterLink } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink],
  template: `
    <h2>Angular Auth App</h2>

    <nav>
      <a routerLink="/register">Register</a> |
      <a routerLink="/login">Login</a> |
      <a routerLink="/profile">Profile</a>
    </nav>

    <router-outlet></router-outlet>
  `
})
export class App {}