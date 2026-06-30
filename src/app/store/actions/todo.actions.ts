import { createAction } from './action';
import { Todo } from '../models/todo.model';
import { TodoFilter } from '../state/todo.state';

export const TodoActions = {
  loadTodos: createAction('[Todo] Load Todos'),
  loadTodosSuccess: createAction<'[Todo API] Load Todos Success', { todos: readonly Todo[] }>('[Todo API] Load Todos Success'),
  loadTodosFailure: createAction<'[Todo API] Load Todos Failure', { error: string }>('[Todo API] Load Todos Failure'),

  addTodo: createAction<'[Todo] Add Todo', { title: string }>('[Todo] Add Todo'),
  addTodoSuccess: createAction<'[Todo API] Add Todo Success', { todo: Todo }>('[Todo API] Add Todo Success'),
  addTodoFailure: createAction<'[Todo API] Add Todo Failure', { error: string }>('[Todo API] Add Todo Failure'),

  toggleTodo: createAction<'[Todo] Toggle Todo', { id: number }>('[Todo] Toggle Todo'),
  deleteTodo: createAction<'[Todo] Delete Todo', { id: number }>('[Todo] Delete Todo'),
  clearCompleted: createAction('[Todo] Clear Completed'),
  setFilter: createAction<'[Todo] Set Filter', { filter: TodoFilter }>('[Todo] Set Filter')
} as const;

export type TodoAction = ReturnType<(typeof TodoActions)[keyof typeof TodoActions]>;
