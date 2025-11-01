import { Component, computed, inject, signal, WritableSignal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TodoApi } from '../services/todo-api';

@Component({
  selector: 'app-todo-form',
  imports: [FormsModule],
  template: `
    <form (submit)="addTask(); $event.preventDefault()" class="flex gap-2">
      <input
      type="text"
      placeholder="Ingrese la nueva tarea"
      class="grow p-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
      [(ngModel)]="newTaskTitle"
      name="newTask"
    />
    <button
      type="submit"
      class="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:bg-gray-400"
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
