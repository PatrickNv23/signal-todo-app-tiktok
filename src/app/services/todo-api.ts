import { httpResource } from '@angular/common/http';
import { computed, effect, Injectable, signal } from '@angular/core';
import { Task } from '../models/task';
import { FilterType, FilterValue } from '../types/types';

@Injectable({
  providedIn: 'root',
})
export class TodoApi {
  public tasksResource = httpResource<Task[]>(() => ({
    url: 'https://jsonplaceholder.typicode.com/todos?_limit=7',
    method: 'GET'
  }))

  private tasks = signal<Task[]>([]);
  public filter = signal<FilterType>(FilterValue.All);

  constructor() {
    effect(() => {
      if (!this.tasksResource.hasValue()) return;
      if (this.tasks().length > 0) return;

      const resource = this.tasksResource.value() ?? [];
      const mapped = resource?.map(task => ({
        ...task,
        id: self.crypto.randomUUID(),
        userId: self.crypto.randomUUID()
      }));
      this.tasks.set(mapped);
    });
  }

  public loading = computed(() => this.tasksResource.status() === 'loading');
  public error = computed(() => this.tasksResource.status() === 'error');
  public errorMessage = computed(() => this.tasksResource.error()?.message || 'Error with unknown cause');

  public setFilter(newFilter: FilterType) {
    this.filter.set(newFilter);
  }

  public filteredTasks = computed(() => {
    const tasks = this.tasks();
    const currentFilter = this.filter();

    switch (currentFilter) {
      case FilterValue.Pending:
        return tasks.filter(task => !task.completed);
      case FilterValue.Completed:
        return tasks.filter(task => task.completed);
      default:
        return tasks;
    }
  });

  public addTask(title: string) {
    const newTask: Task = {
      id: self.crypto.randomUUID(),
      userId: self.crypto.randomUUID(),
      title,
      completed: false
    };
    this.tasks.update(currentTasks => [newTask, ...currentTasks]);
  }

  public removeTask(id: string) {
    this.tasks.update(currentTasks => currentTasks.filter(task => task.id !== id));
  }

  public toggleCompleted(id: string) {
    const newTasks = this.tasks().map(task => task.id === id ? { ...task, completed: !task.completed } : task);
    this.tasks.set(newTasks);
  }

  public pendingCount = computed(() => this.tasks().filter(task => !task.completed).length);

  public completedCount = computed(() => this.tasks().filter(task => task.completed).length);
}
