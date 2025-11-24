import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TaskInputComponent } from '../task-input/task-input';

@Component({
  selector: 'app-task-list',
  standalone: true,
  imports: [CommonModule, TaskInputComponent],
  templateUrl: './task-list.html',
  styleUrls: ['./task-list.css']
})
export class TaskListComponent {
  tasks: string[] = [];

  addNewTask(task: string) {
    this.tasks = [...this.tasks, task];
  }

  removeTask(index: number) {
    this.tasks = this.tasks.filter((_, i) => i !== index);
  }
}

