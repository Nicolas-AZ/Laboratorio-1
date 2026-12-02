// src/features/todos/infraestructure/observers/todoCompletedLogger.observer.ts

import { type TodoCompletedEvent, type TodoObserver } from '../../domain';

/**
 * Logs a structured message whenever a todo transitions to completed.
 */
export class TodoCompletedLoggerObserver implements TodoObserver {
	public onTodoCompleted(event: TodoCompletedEvent): void {
		console.log(
			`[TODO_COMPLETED_LOG] Todo #${event.todo.id} ("${event.todo.text}") marked as completed at ${event.completedAt.toISOString()}`
		);
	}
}
