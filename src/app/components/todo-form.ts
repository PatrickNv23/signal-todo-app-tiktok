import { Component, computed, inject, signal, WritableSignal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TodoApi } from '../services/todo-api';

@Component({
  selector: 'app-todo-form',
  imports: [FormsModule],
  template: `
    <form (submit)="addTask(); $event.preventDefault()">
      <input
      type="text"
      placeholder="Ingrese la nueva tarea"
      [(ngModel)]="newTaskTitle"
      name="newTask"
    />
    <button
      type="submit"
      [disabled]="isDisabled()"
    >
      Agregar
    </button>
    </form>
  `,
  styles: ``,
})
export class TodoForm {
  public todoApi: TodoApi = inject(TodoApi);
  public newTaskTitle: WritableSignal<string> = signal<string>('');
  public isDisabled = computed(() => this.newTaskTitle().trim().length === 0);

  addTask() {
    if (this.isDisabled()) return;
    this.todoApi.addTask(this.newTaskTitle());
    this.newTaskTitle.set('');
  }
}
