import { type TodoEntity } from '../domain';

export interface TaskObserver {
	onTaskCompleted(todo: TodoEntity): void;
}