import { Component, EventEmitter, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-task-input',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './task-input.html',
  styleUrls: ['./task-input.css']
})
export class TaskInputComponent {
  newTask: string = '';

  @Output() taskAdded = new EventEmitter<string>();

  addTask() {
    const value = this.newTask?.trim();
    if (!value) return;
    this.taskAdded.emit(value);
    this.newTask = '';
  }

  // permitir enviar con Enter
  onKeyEnter(ev: KeyboardEvent) {
    if (ev.key === 'Enter') this.addTask();
  }
}

