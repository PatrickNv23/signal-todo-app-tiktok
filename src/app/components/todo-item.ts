import { Component, computed, input, output } from '@angular/core';
import { Task } from '../models/task';

@Component({
  selector: 'app-todo-item',
  imports: [],
  template: `
    @if (task(); as task) {
      <div
        class="flex items-center justify-between p-3 bg-white border-b border-gray-200
              hover:bg-gray-50"
      >
        @let statusIcon = task.completed ? '✅' : '⏳';
        
        <div class="flex items-center gap-3">
          <span class="cursor-pointer" (click)="onToggle()">
            {{ statusIcon }}
          </span>
          <span [class.line-through]="task.completed" [class.text-gray-400]="task.completed">
            {{ taskTitle() }}
          </span>
        </div>

        <button (click)="onRemove()" class="text-red-500 hover:text-red-700">
          ❌
        </button>
      </div>
    }
  `,
  styles: ``,
})
export class TodoItem {
  public task = input.required<Task>();

  // Emit the toggle event with the task ID
  public toggle = output<string>();

  // Emit the remove event with the task ID
  public remove = output<string>();

  public taskTitle = computed(() => this.task()?.title || '');

  onToggle() {
    this.toggle.emit(this.task().id);
  }

  onRemove() {
    this.remove.emit(this.task().id);
  }
}
