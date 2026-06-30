import { Injectable } from '@angular/core';
import { Observable, delay, of, throwError } from 'rxjs';
import { CreateTodoDto, Todo } from '../models/todo.model';

@Injectable({ providedIn: 'root' })
export class TodoApiService {
  private todos: Todo[] = [
    {
      id: 1,
      title: 'Comprendre BehaviorSubject',
      completed: true,
      createdAt: new Date().toISOString()
    },
    {
      id: 2,
      title: 'Créer un store RxJS maison',
      completed: false,
      createdAt: new Date().toISOString()
    },
    {
      id: 3,
      title: 'Ajouter des actions, selectors et effects',
      completed: false,
      createdAt: new Date().toISOString()
    }
  ];

  getTodos(): Observable<readonly Todo[]> {
    return of([...this.todos]).pipe(delay(700));
  }

  createTodo(dto: CreateTodoDto): Observable<Todo> {
    if (dto.title.toLowerCase().includes('error')) {
      return throwError(() => new Error('Erreur simulée côté API')).pipe(delay(400));
    }

    const todo: Todo = {
      id: Date.now(),
      title: dto.title,
      completed: false,
      createdAt: new Date().toISOString()
    };

    this.todos = [todo, ...this.todos];
    return of(todo).pipe(delay(400));
  }
}
