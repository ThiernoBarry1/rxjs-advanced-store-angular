import { Injectable, OnDestroy, inject } from '@angular/core';
import { BehaviorSubject, Observable, Subject, distinctUntilChanged, filter, map, takeUntil } from 'rxjs';
import { TodoAction } from './actions/todo.actions';
import { initialTodoState, TodoState } from './state/todo.state';
import { todoReducer } from './reducers/todo.reducer';
import { TodoEffects } from './effects/todo.effects';

@Injectable({ providedIn: 'root' })
export class Store implements OnDestroy {
  private readonly todoEffects = inject(TodoEffects);

  private readonly destroy$ = new Subject<void>();
  private readonly stateSubject = new BehaviorSubject<TodoState>(initialTodoState);
  private readonly actionsSubject = new Subject<TodoAction>();

  readonly state$ = this.stateSubject.asObservable();
  readonly actions$ = this.actionsSubject.asObservable();

  constructor() {
    this.todoEffects.register(this.actions$, action => this.dispatch(action), this.destroy$);
  }

  dispatch(action: TodoAction): void {
    const nextState = todoReducer(this.stateSubject.value, action);
    this.stateSubject.next(nextState);
    this.actionsSubject.next(action);
  }

  select<TResult>(selector: (state: TodoState) => TResult): Observable<TResult> {
    return this.state$.pipe(
      map(selector),
      distinctUntilChanged()
    );
  }

  actionsOfType<TAction extends TodoAction>(...types: readonly TAction['type'][]): Observable<TAction> {
    return this.actions$.pipe(
      filter((action): action is TAction => types.includes(action.type))
    );
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }
}
