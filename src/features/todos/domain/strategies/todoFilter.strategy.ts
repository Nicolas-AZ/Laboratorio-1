// src/features/todos/domain/strategies/todoFilter.strategy.ts

import { type TodoEntity } from '../entities';

/**
 * Strategy pattern: each implementation encapsulates one way of filtering todos.
 * New filters can be added without modifying the datasource (Open/Closed Principle).
 */
export interface TodoFilterStrategy {
	apply: (todos: TodoEntity[]) => TodoEntity[];
}

/** Returns every todo (default behaviour, keeps the endpoint backwards compatible). */
export class AllTodosFilterStrategy implements TodoFilterStrategy {
	public apply(todos: TodoEntity[]): TodoEntity[] {
		return todos;
	}
}

/** Returns only the completed todos (?completed=true). */
export class CompletedTodosFilterStrategy implements TodoFilterStrategy {
	public apply(todos: TodoEntity[]): TodoEntity[] {
		return todos.filter((todo) => todo.isCompleted);
	}
}

/** Returns only the pending todos (?completed=false). */
export class PendingTodosFilterStrategy implements TodoFilterStrategy {
	public apply(todos: TodoEntity[]): TodoEntity[] {
		return todos.filter((todo) => !todo.isCompleted);
	}
}
