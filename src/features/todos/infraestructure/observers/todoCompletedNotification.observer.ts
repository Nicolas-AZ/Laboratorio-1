// src/features/todos/infraestructure/observers/todoCompletedNotification.observer.ts

import { type TodoCompletedEvent, type TodoObserver } from '../../domain';

/**
 * Simulates dispatching an external notification when a todo is completed.
 */
export class TodoCompletedNotificationObserver implements TodoObserver {
	public onTodoCompleted(event: TodoCompletedEvent): void {
		console.log(
			`[NOTIFICATION] Simulated alert sent: Task "${event.todo.text}" (ID: ${event.todo.id}) has been completed.`
		);
	}
}
