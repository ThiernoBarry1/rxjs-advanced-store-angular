import { Injectable, inject } from '@angular/core';
import { Observable, Subject, catchError, filter, map, mergeMap, of, switchMap, takeUntil } from 'rxjs';
import { TodoAction, TodoActions } from '../actions/todo.actions';
import { TodoApiService } from './todo-api.service';

@Injectable({ providedIn: 'root' })
export class TodoEffects {
  private readonly api = inject(TodoApiService);

  register(
    actions$: Observable<TodoAction>,
    dispatch: (action: TodoAction) => void,
    destroy$: Subject<void>
  ): void {
    actions$
      .pipe(
        filter(action => action.type === TodoActions.loadTodos.type),
        switchMap(() =>
          this.api.getTodos().pipe(
            map(todos => TodoActions.loadTodosSuccess({ todos })),
            catchError((error: unknown) => of(TodoActions.loadTodosFailure({ error: this.getErrorMessage(error) })))
          )
        ),
        takeUntil(destroy$)
      )
      .subscribe(dispatch);

    actions$
      .pipe(
        filter(action => action.type === TodoActions.addTodo.type),
        mergeMap(action =>
          this.api.createTodo({ title: action.title }).pipe(
            map(todo => TodoActions.addTodoSuccess({ todo })),
            catchError((error: unknown) => of(TodoActions.addTodoFailure({ error: this.getErrorMessage(error) })))
          )
        ),
        takeUntil(destroy$)
      )
      .subscribe(dispatch);
  }

  private getErrorMessage(error: unknown): string {
    return error instanceof Error ? error.message : 'Erreur inconnue';
  }
}
