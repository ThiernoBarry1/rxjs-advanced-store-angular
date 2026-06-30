import { TodoState } from '../state/todo.state';
import { createSelector } from './create-selector';

export const selectTodos = createSelector((state: TodoState) => state.todos);
export const selectLoading = createSelector((state: TodoState) => state.loading);
export const selectError = createSelector((state: TodoState) => state.error);
export const selectFilter = createSelector((state: TodoState) => state.filter);

export const selectCompletedTodos = createSelector((state: TodoState) =>
  state.todos.filter(todo => todo.completed)
);

export const selectActiveTodos = createSelector((state: TodoState) =>
  state.todos.filter(todo => !todo.completed)
);

export const selectStats = createSelector((state: TodoState) => {
  const total = state.todos.length;
  const completed = state.todos.filter(todo => todo.completed).length;
  const active = total - completed;

  return { total, completed, active };
});

export const selectFilteredTodos = createSelector((state: TodoState) => {
  switch (state.filter) {
    case 'active':
      return state.todos.filter(todo => !todo.completed);
    case 'completed':
      return state.todos.filter(todo => todo.completed);
    default:
      return state.todos;
  }
});

export const selectVm = createSelector((state: TodoState) => ({
  todos: selectFilteredTodos(state),
  loading: selectLoading(state),
  error: selectError(state),
  filter: selectFilter(state),
  stats: selectStats(state)
}));
