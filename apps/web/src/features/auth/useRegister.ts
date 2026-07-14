import { useMutation } from '@tanstack/react-query';
import { api } from '../../lib/api';
import type { User } from './types';

interface RegisterInput {
    email: string;
    password: string;
    name?: string;
}

export function useRegister() {
    return useMutation({
        mutationFn: (input: RegisterInput) =>
            api<User>('/api/auth/register', { method: 'POST', body: input }),
    });
}