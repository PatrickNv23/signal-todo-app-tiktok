import { Component, inject } from '@angular/core';
import { TodoApi } from '../services/todo-api';
import { TodoItem } from './todo-item';

@Component({
  selector: 'app-todo-list',
  imports: [TodoItem],
  template: `
<div class="mt-4 bg-white rounded-md shadow-sm overflow-hidden">
  @switch (true) {
    @case (todoApi.loading()) {
      <p class="p-4 text-center text-gray-500">Cargando tareas...</p>
    }
    
    @case (todoApi.error()) {
      <p class="p-4 text-center text-red-600">
        <strong>Error al cargar:</strong> {{ todoApi.errorMessage() }}
      </p>
    }

    @default {
      @for (task of todoApi.filteredTasks(); track task.id) {
        <app-todo-item
          [task]="task"
          (toggle)="todoApi.toggleCompleted($event)"
          (remove)="todoApi.removeTask($event)"
        />

      } @empty {
        <p class="p-4 text-center text-gray-500">
          No hay tareas en esta vista.
        </p>
      }
    }
  }
</div>
  `,
  styles: ``,
})
export class TodoList {
  public todoApi: TodoApi = inject(TodoApi);
}
