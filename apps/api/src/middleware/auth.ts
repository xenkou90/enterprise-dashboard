import type { Request, Response, NextFunction } from 'express';
import { verifyToken } from '../lib/jwt.js';

export function authenticate(req: Request, res: Response, next: NextFunction) {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
        return res.status(401).json({ message: 'Missing or invalid Authorization header' });
    }

    const token = authHeader.slice(7); // Remove "Bearer " prefix

    try {
        const payload = verifyToken(token);
        req.userId = payload.userId;
        req.userEmail = payload.email;
        next();
    } catch (error) {
        return res.status(401).json({ message: 'Invalid or expired token' });
    }
}