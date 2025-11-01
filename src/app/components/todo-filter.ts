import { Component, inject } from '@angular/core';
import { TodoApi } from '../services/todo-api';
import { FilterType, FilterValue } from '../types/types';

@Component({
  selector: 'app-todo-filter',
  imports: [],
  template: `
<div class="flex justify-between items-center mt-4 text-sm text-gray-600">
    
    <span>
      {{ pendingCount() }} tareas pendientes
      {{ completedCount() }} tareas completadas
    </span>

    <div class="flex gap-2">
      <button
        (click)="setFilter(allFilter)"
        [disabled]="filter() === allFilter"
        class="hover:text-blue-600 disabled:text-blue-600 disabled:font-bold"
      >
        Todas
      </button>
      <button
        (click)="setFilter(pendingFilter)"
        [disabled]="filter() === pendingFilter"
        class="hover:text-blue-600 disabled:text-blue-600 disabled:font-bold"
      >
        Pendientes
      </button>
      <button
        (click)="setFilter(completedFilter)"
        [disabled]="filter() === completedFilter"
        class="hover:text-blue-600 disabled:text-blue-600 disabled:font-bold"
      >
        Completadas
      </button>
    </div>
  </div>
  `,
  styles: ``,
})
export class TodoFilter {
  public todoApi: TodoApi = inject(TodoApi);
  public filter = this.todoApi.filter;

  public pendingCount = this.todoApi.pendingCount;
  public completedCount = this.todoApi.completedCount;

  allFilter: FilterType = FilterValue.All;
  pendingFilter: FilterType = FilterValue.Pending;
  completedFilter: FilterType = FilterValue.Completed;

  setFilter(newFilter: FilterType) {
    this.todoApi.setFilter(newFilter);
  }
}
