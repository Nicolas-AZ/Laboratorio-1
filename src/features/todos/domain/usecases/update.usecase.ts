import { GetTodoByIdDto, type UpdateTodoDto } from '../dtos';
import { type TodoEntity } from '../entities';
import { type TodoRepository } from '../repositories/respository';
import { type TodoCompletionObserver } from '../observers';

export interface UpdateTodoUseCase {
  execute: (data: UpdateTodoDto) => Promise<TodoEntity>;
}

export class UpdateTodo implements UpdateTodoUseCase {
  constructor(
    private readonly repository: TodoRepository,
    private readonly observers: TodoCompletionObserver[] = []
  ) {}

  async execute(data: UpdateTodoDto): Promise<TodoEntity> {
   const currentTodo = await this.repository.getById(
  GetTodoByIdDto.create({ id: data.id })
);
    const updatedTodo = await this.repository.update(data);

    const wasCompleted = currentTodo.isCompleted;
    const isNowCompleted = updatedTodo.isCompleted;

    if (!wasCompleted && isNowCompleted) {
      await Promise.all(
        this.observers.map((observer) => observer.onCompleted(updatedTodo))
      );
    }

    return updatedTodo;
  }
}