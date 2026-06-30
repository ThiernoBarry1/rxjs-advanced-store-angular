import { Todo } from '../models/todo.model';

export interface TodoState {
  readonly todos: readonly Todo[];
  readonly loading: boolean;
  readonly error: string | null;
  readonly filter: TodoFilter;
}

export type TodoFilter = 'all' | 'active' | 'completed';

export const initialTodoState: TodoState = {
  todos: [],
  loading: false,
  error: null,
  filter: 'all'
};
