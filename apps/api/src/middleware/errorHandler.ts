import type { Request, Response, NextFunction } from 'express';
import { ZodError } from 'zod';
import { Prisma } from '@prisma/client';
import { env } from '../config/env.js';

export function errorHandler(
    err: Error,
    _req: Request,
    res: Response,
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    _next: NextFunction
) {
    console.error('[Error]', err);

    if (err instanceof ZodError) {
        return res.status(400).json({
            message: 'Validation failed',
            errors: err.flatten().fieldErrors,
        });
    }

    if (err instanceof Prisma.PrismaClientKnownRequestError) {
        if (err.code === 'P2002') {
            return res.status(409).json({
                message: 'A record with this value already exists',
            });
        }
    }

    return res.status(500).json({
        message: 'Internal server error',
        ...(env.NODE_ENV === 'development' && { error: err.message, stack: err.stack }),
    });
}