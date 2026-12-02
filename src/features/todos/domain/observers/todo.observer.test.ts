import { TodoEntity } from '../entities';
import { TodoEventPublisher, type TodoObserver } from './todo.observer';

describe('tests in todo.observer.ts', () => {
	test('should subscribe and notify observers when a todo is completed', async () => {
		const observer: jest.Mocked<TodoObserver> = {
			onTodoCompleted: jest.fn()
		};
		const publisher = new TodoEventPublisher();
		const todo = new TodoEntity(1, 'Learn Observer', true);

		publisher.subscribe(observer);
		await publisher.notifyCompleted(todo);

		expect(observer.onTodoCompleted).toHaveBeenCalledTimes(1);
		expect(observer.onTodoCompleted).toHaveBeenCalledWith({
			todo,
			completedAt: expect.any(Date)
		});
	});

	test('should not duplicate the same observer subscription and should allow unsubscribe', async () => {
		const observer: jest.Mocked<TodoObserver> = {
			onTodoCompleted: jest.fn()
		};
		const publisher = new TodoEventPublisher([observer]);
		const todo = new TodoEntity(2, 'Verify unsubscribe', true);

		publisher.subscribe(observer);
		await publisher.notifyCompleted(todo);
		expect(observer.onTodoCompleted).toHaveBeenCalledTimes(1);

		publisher.unsubscribe(observer);
		await publisher.notifyCompleted(todo);
		expect(observer.onTodoCompleted).toHaveBeenCalledTimes(1);
	});
});
