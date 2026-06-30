import type { Request, Response, NextFunction } from 'express';
import { authService } from './auth.service.js';
import { registerSchema, loginSchema } from './auth.schemas.js';

export const authController = {
    async register(req: Request, res: Response, next: NextFunction) {
        try {
            const input = registerSchema.parse(req.body);
            const user = await authService.register(input);
            res.status(201).json(user);
        } catch (error) {
            next(error);
        }
    },

    async login(req: Request, res: Response, next: NextFunction) {
        try {
            const input = loginSchema.parse(req.body);
            const result = await authService.login(input);
            res.json(result);
        } catch (error) {
            next(error);
        }
    },

    async me(req: Request, res: Response, next: NextFunction) {
        try {
            // Note: this expects req.userId to be set by auth middleware
            // Middleware will be added in next step — for now, this returns 401.
            const userId = (req as Request & { userId?: string }).userId;
            if (!userId) {
                return res.status(401).json({ message: 'Not authenticated' });
            }

            const user = await authService.getById(userId);
            if (!user) {
                return res.status(404).json({ message: 'User not found' });
            }

            res.json(user);
        } catch (error) {
            next(error);
        }
    },
};