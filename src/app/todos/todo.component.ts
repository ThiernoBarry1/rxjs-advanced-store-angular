import { AsyncPipe, DatePipe, NgClass, NgFor, NgIf } from '@angular/common';
import { Component, OnInit, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TodoFacade, TodoFilter } from '../store';

@Component({
  selector: 'app-todos',
  standalone: true,
  imports: [AsyncPipe, DatePipe, FormsModule, NgClass, NgFor, NgIf],
  templateUrl: './todo.component.html',
  styleUrl: './todo.component.css'
})
export class TodoComponent implements OnInit {
  private readonly todoFacade = inject(TodoFacade);

  readonly vm$ = this.todoFacade.vm$;

  title = '';

  ngOnInit(): void {
    this.todoFacade.loadTodos();
  }

  addTodo(): void {
    const value = this.title.trim();

    if (!value) {
      return;
    }

    this.todoFacade.addTodo(value);
    this.title = '';
  }

  toggleTodo(id: number): void {
    this.todoFacade.toggleTodo(id);
  }

  deleteTodo(id: number): void {
    this.todoFacade.deleteTodo(id);
  }

  clearCompleted(): void {
    this.todoFacade.clearCompleted();
  }

  setFilter(filter: TodoFilter): void {
    this.todoFacade.setFilter(filter);
  }
}
