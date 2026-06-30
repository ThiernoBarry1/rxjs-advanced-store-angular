import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { TodoActions } from './actions/todo.actions';
import { selectActiveTodos, selectCompletedTodos, selectError, selectFilteredTodos, selectLoading, selectStats, selectVm } from './selectors/todo.selectors';
import { Todo } from './models/todo.model';
import { TodoFilter } from './state/todo.state';
import { Store } from './store';

@Injectable({ providedIn: 'root' })
export class TodoFacade {
  private readonly store = inject(Store);

  readonly vm$ = this.store.select(selectVm);
  readonly todos$: Observable<readonly Todo[]> = this.store.select(selectFilteredTodos);
  readonly activeTodos$: Observable<readonly Todo[]> = this.store.select(selectActiveTodos);
  readonly completedTodos$: Observable<readonly Todo[]> = this.store.select(selectCompletedTodos);
  readonly loading$ = this.store.select(selectLoading);
  readonly error$ = this.store.select(selectError);
  readonly stats$ = this.store.select(selectStats);

  loadTodos(): void {
    this.store.dispatch(TodoActions.loadTodos());
  }

  addTodo(title: string): void {
    this.store.dispatch(TodoActions.addTodo({ title }));
  }

  toggleTodo(id: number): void {
    this.store.dispatch(TodoActions.toggleTodo({ id }));
  }

  deleteTodo(id: number): void {
    this.store.dispatch(TodoActions.deleteTodo({ id }));
  }

  clearCompleted(): void {
    this.store.dispatch(TodoActions.clearCompleted());
  }

  setFilter(filter: TodoFilter): void {
    this.store.dispatch(TodoActions.setFilter({ filter }));
  }
}
