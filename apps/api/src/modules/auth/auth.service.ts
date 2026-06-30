import bcrypt from 'bcrypt';
import { prisma } from '../../lib/prisma.js';
import { signToken } from '../../lib/jwt.js';
import type { RegisterInput, LoginInput } from './auth.schemas.js';

const BCRYPT_ROUNDS = 10;

export class InvalidCredentialsError extends Error {
    constructor() {
        super('Invalid email or password');
        this.name = 'InvalidCredentialsError';
    }
}

export const authService = {
    async register(input: RegisterInput) {
        const passwordHash = await bcrypt.hash(input.password, BCRYPT_ROUNDS);

        const user = await prisma.user.create({
            data: {
                email: input.email,
                name: input.name,
                password: passwordHash,
            },
            select: {
                id: true,
                email: true,
                name: true,
                createdAt: true,
            },
        });

        return user;
    },

    async login(input: LoginInput) {
        const user = await prisma.user.findUnique({
            where: { email: input.email },
        });

        if (!user) {
            throw new InvalidCredentialsError();
        }

        const passwordMatches = await bcrypt.compare(input.password, user.password);

        if (!passwordMatches) {
            throw new InvalidCredentialsError();
        }

        const token = signToken({
            userId: user.id,
            email: user.email,
        });

        return {
            token,
            user: {
                id: user.id,
                email: user.email,
                name: user.name,
            },
        };
    },

    async getById(userId: string) {
        return prisma.user.findUnique({
            where: { id: userId },
            select: {
                id: true,
                email: true,
                name: true,
                createdAt: true,
            },
        });
    },
};