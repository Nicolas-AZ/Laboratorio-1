import { FilterTodosDto } from '../dtos';
import { TodoEntity } from '../entities';
import {
	AllTodosFilterStrategy,
	CompletedTodosFilterStrategy,
	PendingTodosFilterStrategy,
	TodoFilterStrategyFactory
} from './index';

describe('tests in todoFilter.strategy.ts', () => {
	const todos = [new TodoEntity(1, 'Done', true), new TodoEntity(2, 'Pending', false), new TodoEntity(3, 'Done 2', true)];

	test('AllTodosFilterStrategy should return every todo', () => {
		expect(new AllTodosFilterStrategy().apply(todos)).toEqual(todos);
	});

	test('CompletedTodosFilterStrategy should return only completed todos', () => {
		const result = new CompletedTodosFilterStrategy().apply(todos);
		expect(result.map((t) => t.id)).toEqual([1, 3]);
	});

	test('PendingTodosFilterStrategy should return only pending todos', () => {
		const result = new PendingTodosFilterStrategy().apply(todos);
		expect(result.map((t) => t.id)).toEqual([2]);
	});

	test('strategies should not mutate the original array', () => {
		const copy = [...todos];
		new CompletedTodosFilterStrategy().apply(todos);
		expect(todos).toEqual(copy);
	});
});

describe('tests in todoFilter.factory.ts', () => {
	test('should return CompletedTodosFilterStrategy when completed=true', () => {
		const dto = FilterTodosDto.create({ completed: 'true' });
		expect(TodoFilterStrategyFactory.create(dto)).toBeInstanceOf(CompletedTodosFilterStrategy);
	});

	test('should return PendingTodosFilterStrategy when completed=false', () => {
		const dto = FilterTodosDto.create({ completed: 'false' });
		expect(TodoFilterStrategyFactory.create(dto)).toBeInstanceOf(PendingTodosFilterStrategy);
	});

	test('should return AllTodosFilterStrategy when no filter is provided', () => {
		expect(TodoFilterStrategyFactory.create(FilterTodosDto.create({}))).toBeInstanceOf(AllTodosFilterStrategy);
		expect(TodoFilterStrategyFactory.create()).toBeInstanceOf(AllTodosFilterStrategy);
	});
});
