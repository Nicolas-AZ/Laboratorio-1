import { type PaginationDto, type PaginationResponseEntity } from '../../../shared';
import { type TodoEntity } from '../entities';
import { type TodoRepository } from '../repositories/respository';
import { type TodoFilterStrategy } from '../strategies';

export interface GetTodosUseCase {
	execute: (pagination: PaginationDto, filter?: TodoFilterStrategy) => Promise<PaginationResponseEntity<TodoEntity[]>>;
}

export class GetTodos implements GetTodosUseCase {
	constructor(private readonly repository: TodoRepository) {}

	async execute(
		pagination: PaginationDto,
		filter?: TodoFilterStrategy
	): Promise<PaginationResponseEntity<TodoEntity[]>> {
		// Only forward the filter when present to keep the original contract untouched
		if (!filter) return await this.repository.getAll(pagination);
		return await this.repository.getAll(pagination, filter);
	}
}
