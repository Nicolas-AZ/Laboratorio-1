// src\routes.ts

import { Router } from 'express';

import { TodoRoutes } from './features/todos';
import { AuthDatasourceImpl, AuthMiddleware, AuthRepositoryImpl, AuthRoutes } from './features/auth';

export class AppRoutes {
	static get routes(): Router {
		const router = Router();

		// * Authentication middleware (applied at parent-router level to decouple Todos from Auth)
		const authDatasource = new AuthDatasourceImpl();
		const authRepository = new AuthRepositoryImpl(authDatasource);
		const authMiddleware = new AuthMiddleware(authRepository);

		router.use('/auth', AuthRoutes.routes);

		// * Protect POST /todos with JWT validation before entering TodoRoutes subrouter
		router.post('/todos', authMiddleware.validateJWT);
		router.use('/todos', TodoRoutes.routes);

		// rest of routes
		// ...

		return router;
	}
}
