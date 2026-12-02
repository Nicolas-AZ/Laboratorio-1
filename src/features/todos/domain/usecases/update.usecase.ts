import { type UpdateTodoDto } from '../dtos';
import { type TodoEntity } from '../entities';
import { type TodoSubject } from '../observers';
import { type TodoRepository } from '../repositories/respository';

export interface UpdateTodoUseCase {
	execute: (data: UpdateTodoDto) => Promise<TodoEntity>;
}

export class UpdateTodo implements UpdateTodoUseCase {
	constructor(
		private readonly repository: TodoRepository,
		private readonly eventPublisher?: TodoSubject
	) {}

	async execute(data: UpdateTodoDto): Promise<TodoEntity> {
		const isMarkingCompleted = data.isCompleted === true || String(data.isCompleted) === 'true';
		let wasAlreadyCompleted = false;

		if (this.eventPublisher && isMarkingCompleted) {
			const previousTodo = await this.repository.getById(data);
			wasAlreadyCompleted = previousTodo?.isCompleted === true;
		}

		const updatedTodo = await this.repository.update(data);
		const isCompletedNow = updatedTodo.isCompleted === true || String(updatedTodo.isCompleted) === 'true';

		if (this.eventPublisher && isMarkingCompleted && !wasAlreadyCompleted && isCompletedNow) {
			await this.eventPublisher.notifyCompleted(updatedTodo);
		}

		return updatedTodo;
	}
}
