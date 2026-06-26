import type { Request, Response, NextFunction } from 'express';
import { usersService } from './users.service.js';
import { createUserSchema } from './users.schemas.js';

export const usersController = {
    async getAll(_req: Request, res: Response, next: NextFunction) {
        try {
            const users = await usersService.findAll();
            res.json(users);
        } catch (error) {
            next(error);
        }
    },

    async getOne(req: Request<{ id: string }>, res: Response, next: NextFunction) {
        try {
            const user = await usersService.findById(req.params.id);
            if (!user) {
                return res.status(404).json({ message: 'User not found' });
            }
            res.json(user);
        } catch (error) {
            next(error);
        }
    },

    async create(req: Request, res: Response, next: NextFunction) {
        try {
            const input = createUserSchema.parse(req.body);
            const user = await usersService.create(input);
            res.status(201).json(user);
        } catch (error) {
            next(error);
        }
    },
};