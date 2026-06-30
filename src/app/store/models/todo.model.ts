export interface Todo {
  readonly id: number;
  readonly title: string;
  readonly completed: boolean;
  readonly createdAt: string;
}

export interface CreateTodoDto {
  readonly title: string;
}
