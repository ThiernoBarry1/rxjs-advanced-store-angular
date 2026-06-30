import { TodoAction, TodoActions } from '../actions/todo.actions';
import { TodoState } from '../state/todo.state';

export function todoReducer(state: TodoState, action: TodoAction): TodoState {
  switch (action.type) {
    case TodoActions.loadTodos.type:
      return {
        ...state,
        loading: true,
        error: null
      };

    case TodoActions.loadTodosSuccess.type:
      return {
        ...state,
        loading: false,
        todos: action.todos
      };

    case TodoActions.loadTodosFailure.type:
      return {
        ...state,
        loading: false,
        error: action.error
      };

    case TodoActions.addTodo.type:
      return {
        ...state,
        loading: true,
        error: null
      };

    case TodoActions.addTodoSuccess.type:
      return {
        ...state,
        loading: false,
        todos: [action.todo, ...state.todos]
      };

    case TodoActions.addTodoFailure.type:
      return {
        ...state,
        loading: false,
        error: action.error
      };

    case TodoActions.toggleTodo.type:
      return {
        ...state,
        todos: state.todos.map(todo =>
          todo.id === action.id ? { ...todo, completed: !todo.completed } : todo
        )
      };

    case TodoActions.deleteTodo.type:
      return {
        ...state,
        todos: state.todos.filter(todo => todo.id !== action.id)
      };

    case TodoActions.clearCompleted.type:
      return {
        ...state,
        todos: state.todos.filter(todo => !todo.completed)
      };

    case TodoActions.setFilter.type:
      return {
        ...state,
        filter: action.filter
      };

    default:
      return state;
  }
}
