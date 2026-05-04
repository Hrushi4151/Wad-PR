import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class App {

  task = "";
  tasks: string[] = [];

  // Add task
  addTask() {
    if (this.task.trim() !== "") {
      this.tasks.push(this.task);
      this.task = "";
    }
  }

  // Delete task
  deleteTask(i: number) {
    this.tasks.splice(i, 1);
  }

  // Edit task
  editTask(i: number) {
    let updated = prompt("Edit task", this.tasks[i]);
    if (updated !== null && updated.trim() !== "") {
      this.tasks[i] = updated;
    }
  }
}