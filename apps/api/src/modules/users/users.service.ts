import { prisma } from '../../lib/prisma.js';
import type { CreateUserInput } from './users.schemas.js';

export const usersService = {
    async findAll() {
        return prisma.user.findMany({
            orderBy: { createdAt: 'desc' },
        });
    },

    async findById(id: string) {
        return prisma.user.findUnique({
            where: { id },
        });
    },

    async create(input: CreateUserInput) {
        return prisma.user.create({
            data: input,
        });
    },
};