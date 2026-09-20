import { type TodoEntity } from '../domain';
import { type TaskObserver } from './TaskObserver';

export class TaskCompletedObserver implements TaskObserver {
	onTaskCompleted(todo: TodoEntity): void {
		console.log(`Tarea completada: ${todo.id} - ${todo.text}`);
	}
}