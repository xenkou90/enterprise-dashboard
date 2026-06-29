import jwt from 'jsonwebtoken';
import { env } from '../config/env.js';

export interface JWTPayload {
    userId: string;
    email: string;
}

export function signToken(payload: JWTPayload): string {
    return jwt.sign(payload, env.JWT_SECRET, {
        expiresIn: env.JWT_EXPIRES_IN as jwt.SignOptions['expiresIn'],
    });
}

export function verifyToken(token: string): JWTPayload {
    const decoded = jwt.verify(token, env.JWT_SECRET);
    if (typeof decoded !== 'object' || decoded === null) {
        throw new Error('Invalid token payload');
    }
    return decoded as JWTPayload;
}