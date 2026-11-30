// src/features/todos/domain/strategies/todoFilter.factory.ts

import { type FilterTodosDto } from '../dtos';
import {
	AllTodosFilterStrategy,
	CompletedTodosFilterStrategy,
	PendingTodosFilterStrategy,
	type TodoFilterStrategy
} from './todoFilter.strategy';

/**
 * Factory that chooses the right filtering strategy from a validated DTO.
 * The controller does not need to know which concrete strategy exists.
 */
export class TodoFilterStrategyFactory {
	public static create(filter?: FilterTodosDto): TodoFilterStrategy {
		if (filter?.completed === true) return new CompletedTodosFilterStrategy();
		if (filter?.completed === false) return new PendingTodosFilterStrategy();
		return new AllTodosFilterStrategy();
	}
}
