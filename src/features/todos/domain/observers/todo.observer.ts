// src/features/todos/domain/observers/todo.observer.ts

import { type TodoEntity } from '../entities';

export interface TodoCompletedEvent {
	todo: TodoEntity;
	completedAt: Date;
}

export interface TodoObserver {
	onTodoCompleted: (event: TodoCompletedEvent) => Promise<void> | void;
}

export interface TodoSubject {
	subscribe: (observer: TodoObserver) => void;
	unsubscribe: (observer: TodoObserver) => void;
	notifyCompleted: (todo: TodoEntity) => Promise<void>;
}

/**
 * In-memory subject that manages subscribers and dispatches TodoCompletedEvent notifications.
 */
export class TodoEventPublisher implements TodoSubject {
	private observers: TodoObserver[] = [];

	constructor(initialObservers: TodoObserver[] = []) {
		this.observers = [...initialObservers];
	}

	public subscribe(observer: TodoObserver): void {
		if (!this.observers.includes(observer)) {
			this.observers.push(observer);
		}
	}

	public unsubscribe(observer: TodoObserver): void {
		this.observers = this.observers.filter((registered) => registered !== observer);
	}

	public async notifyCompleted(todo: TodoEntity): Promise<void> {
		const event: TodoCompletedEvent = {
			todo,
			completedAt: new Date()
		};
		await Promise.all(
			this.observers.map(async (observer) => {
				await observer.onTodoCompleted(event);
			})
		);
	}
}
