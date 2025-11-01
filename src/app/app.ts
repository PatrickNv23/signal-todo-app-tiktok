import { Component } from '@angular/core';
import { TodoForm } from './components/todo-form';
import { TodoList } from './components/todo-list';
import { TodoFilter } from './components/todo-filter';

@Component({
  selector: 'app-root',
  imports: [TodoForm, TodoList, TodoFilter],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title: string = 'Signal To-Do List';
}
