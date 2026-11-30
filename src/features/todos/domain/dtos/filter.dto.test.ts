import { AppError } from '../../../../core';
import { FilterTodosDto } from './filter.dto';

describe('tests in filter.dto.ts', () => {
	test('should parse "true" and "false" strings as booleans', () => {
		expect(FilterTodosDto.create({ completed: 'true' }).completed).toBe(true);
		expect(FilterTodosDto.create({ completed: 'false' }).completed).toBe(false);
	});

	test('should accept boolean values', () => {
		expect(FilterTodosDto.create({ completed: true }).completed).toBe(true);
		expect(FilterTodosDto.create({ completed: false }).completed).toBe(false);
	});

	test('should leave completed undefined when it is not provided', () => {
		expect(FilterTodosDto.create({}).completed).toBeUndefined();
	});

	test('should throw a validation error for invalid values', () => {
		expect(() => FilterTodosDto.create({ completed: 'yes' })).toThrow(AppError);
		expect(() => FilterTodosDto.create({ completed: '1' })).toThrow(AppError);
	});

	test('should throw the correct validation message', () => {
		try {
			FilterTodosDto.create({ completed: 'abc' });
		} catch (error) {
			expect(error).toBeInstanceOf(AppError);
			expect((error as AppError).message).toBe('Error validating todos filter');
			expect((error as AppError).validationErrors).toEqual([
				{ fields: ['completed'], constraint: 'completed must be a valid value (true or false)' }
			]);
		}
	});
});
