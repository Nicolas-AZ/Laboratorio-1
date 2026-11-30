import { type ValidationType, AppError, ZERO } from '../../../../core';
import { type CoreDto } from '../../../shared';

const ALLOWED_VALUES = ['true', 'false'];

export class FilterTodosDto implements CoreDto<FilterTodosDto> {
	private constructor(
		private readonly rawCompleted?: unknown,
		public readonly completed?: boolean
	) {
		this.validate(this);
	}

	public validate(dto: FilterTodosDto): void {
		const errors: ValidationType[] = [];
		const { rawCompleted } = dto;

		const isValid =
			rawCompleted === undefined || typeof rawCompleted === 'boolean' || ALLOWED_VALUES.includes(String(rawCompleted));

		if (!isValid) {
			errors.push({ fields: ['completed'], constraint: 'completed must be a valid value (true or false)' });
		}

		if (errors.length > ZERO) throw AppError.badRequest('Error validating todos filter', errors);
	}

	/**
	 * This method creates a new instance of this DTO class with the given
	 * properties from body or query parameters.
	 * @param object
	 * @returns A new instance of this DTO
	 */
	public static create(object: Record<string, unknown>): FilterTodosDto {
		const { completed } = object;
		let parsed: boolean | undefined;
		if (completed === true || completed === 'true') parsed = true;
		if (completed === false || completed === 'false') parsed = false;
		return new FilterTodosDto(completed, parsed);
	}
}
