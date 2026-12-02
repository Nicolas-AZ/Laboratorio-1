import { UpdateTodoDto } from '../dtos';
import { TodoEntity } from '../entities';
import { type TodoSubject } from '../observers';
import { TodoRepository } from '../repositories/respository';
import { UpdateTodo, UpdateTodoUseCase } from './update.usecase';

describe('tests in update.usecase.ts', () => {
	let repository: jest.Mocked<TodoRepository>;
	let updateTodoUseCase: UpdateTodoUseCase;

	beforeEach(() => {
		repository = {
			create: jest.fn(),
			getAll: jest.fn(),
			getById: jest.fn(),
			update: jest.fn(),
			delete: jest.fn()
		} as jest.Mocked<TodoRepository>;

		updateTodoUseCase = new UpdateTodo(repository);
	});

	test('should update a todo item successfully', async () => {
		const updateData = UpdateTodoDto.create({ id: 1, text: 'Test Todo updated' });
		const updatedTodo: TodoEntity = { id: 1, text: 'Test Todo updated', isCompleted: false };

		repository.update.mockResolvedValue(updatedTodo);

		const result = await updateTodoUseCase.execute(updateData);

		expect(repository.update).toHaveBeenCalledWith(updateData);
		expect(result).toEqual(updatedTodo);
	});

	test('should throw an error if repository.update fails', async () => {
		const updateData = UpdateTodoDto.create({ id: 1, text: 'Test Todo updated' });
		const error = new Error('Repository update failed');

		repository.update.mockRejectedValue(error);

		await expect(updateTodoUseCase.execute(updateData)).rejects.toThrow(error);
	});

	test('should notify observers when a pending todo is marked as completed', async () => {
		const eventPublisher: jest.Mocked<TodoSubject> = {
			subscribe: jest.fn(),
			unsubscribe: jest.fn(),
			notifyCompleted: jest.fn().mockResolvedValue(undefined)
		};
		const useCaseWithObserver = new UpdateTodo(repository, eventPublisher);
		const updateData = UpdateTodoDto.create({ id: 1, isCompleted: true });
		const previousTodo = new TodoEntity(1, 'Pending Todo', false);
		const updatedTodo = new TodoEntity(1, 'Pending Todo', true);

		repository.getById.mockResolvedValue(previousTodo);
		repository.update.mockResolvedValue(updatedTodo);

		const result = await useCaseWithObserver.execute(updateData);

		expect(result).toEqual(updatedTodo);
		expect(eventPublisher.notifyCompleted).toHaveBeenCalledTimes(1);
		expect(eventPublisher.notifyCompleted).toHaveBeenCalledWith(updatedTodo);
	});

	test('should NOT notify observers if the todo was already completed', async () => {
		const eventPublisher: jest.Mocked<TodoSubject> = {
			subscribe: jest.fn(),
			unsubscribe: jest.fn(),
			notifyCompleted: jest.fn().mockResolvedValue(undefined)
		};
		const useCaseWithObserver = new UpdateTodo(repository, eventPublisher);
		const updateData = UpdateTodoDto.create({ id: 1, isCompleted: true });
		const alreadyCompletedTodo = new TodoEntity(1, 'Done Todo', true);

		repository.getById.mockResolvedValue(alreadyCompletedTodo);
		repository.update.mockResolvedValue(alreadyCompletedTodo);

		await useCaseWithObserver.execute(updateData);

		expect(eventPublisher.notifyCompleted).not.toHaveBeenCalled();
	});

	test('should NOT notify observers when isCompleted is false', async () => {
		const eventPublisher: jest.Mocked<TodoSubject> = {
			subscribe: jest.fn(),
			unsubscribe: jest.fn(),
			notifyCompleted: jest.fn().mockResolvedValue(undefined)
		};
		const useCaseWithObserver = new UpdateTodo(repository, eventPublisher);
		const updateData = UpdateTodoDto.create({ id: 1, isCompleted: false });
		const updatedTodo = new TodoEntity(1, 'Reopened Todo', false);

		repository.update.mockResolvedValue(updatedTodo);

		await useCaseWithObserver.execute(updateData);

		expect(repository.getById).not.toHaveBeenCalled();
		expect(eventPublisher.notifyCompleted).not.toHaveBeenCalled();
	});
});
