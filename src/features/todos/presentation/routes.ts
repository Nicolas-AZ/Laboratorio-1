// src\features\todos\presentation\routes.ts

import { Router } from 'express';

import {
	TodoCompletedLoggerObserver,
	TodoCompletedNotificationObserver,
	TodoDatasourceImpl,
	TodoRepositoryImpl
} from '../infraestructure';
import { TodoEventPublisher } from '../domain';
import { TodoController } from './controller';
import { AuthDatasourceImpl, AuthMiddleware, AuthRepositoryImpl } from '../../auth';

export class TodoRoutes {
	static get routes(): Router {
		const router = Router();

		//* This datasource can be change
		const datasource = new TodoDatasourceImpl();
		const repository = new TodoRepositoryImpl(datasource);
		const eventPublisher = new TodoEventPublisher([
			new TodoCompletedLoggerObserver(),
			new TodoCompletedNotificationObserver()
		]);
		const controller = new TodoController(repository, eventPublisher);

		// * Authentication middleware
		const authDatasource = new AuthDatasourceImpl();
		const authRepository = new AuthRepositoryImpl(authDatasource);
		const authMiddleware = new AuthMiddleware(authRepository);

		router.get('/', controller.getAll);
		router.get('/:id', controller.getById);
		router.post('/', [authMiddleware.validateJWT], controller.create);
		router.put('/:id', controller.update);
		router.delete('/:id', controller.delete);

		// rest of operations
		// ...

		return router;
	}
}
