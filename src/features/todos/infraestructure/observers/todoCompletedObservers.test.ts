import { TodoEntity } from '../../domain';
import { TodoCompletedLoggerObserver } from './todoCompletedLogger.observer';
import { TodoCompletedNotificationObserver } from './todoCompletedNotification.observer';

describe('tests in todoCompletedObservers', () => {
	afterEach(() => {
		jest.restoreAllMocks();
	});

	test('TodoCompletedLoggerObserver should log structured completion message', () => {
		const logSpy = jest.spyOn(console, 'log').mockImplementation();
		const observer = new TodoCompletedLoggerObserver();
		const completedAt = new Date('2026-12-02T17:00:00.000Z');
		const todo = new TodoEntity(1, 'Audit API', true);

		observer.onTodoCompleted({ todo, completedAt });

		expect(logSpy).toHaveBeenCalledWith(
			'[TODO_COMPLETED_LOG] Todo #1 ("Audit API") marked as completed at 2026-12-02T17:00:00.000Z'
		);
	});

	test('TodoCompletedNotificationObserver should log simulated notification message', () => {
		const logSpy = jest.spyOn(console, 'log').mockImplementation();
		const observer = new TodoCompletedNotificationObserver();
		const completedAt = new Date('2026-12-02T17:00:00.000Z');
		const todo = new TodoEntity(1, 'Audit API', true);

		observer.onTodoCompleted({ todo, completedAt });

		expect(logSpy).toHaveBeenCalledWith(
			'[NOTIFICATION] Simulated alert sent: Task "Audit API" (ID: 1) has been completed.'
		);
	});
});
