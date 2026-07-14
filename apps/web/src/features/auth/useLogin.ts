import { useMutation, useQueryClient } from '@tanstack/react-query';
import { api } from '../../lib/api';
import { setToken } from './token';
import { authKeys } from './queryKeys';
import type { AuthResponse } from './types';

interface LoginCredentials {
    email: string;
    password: string;
}

export function useLogin() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (credentials: LoginCredentials) =>
            api<AuthResponse>('/api/auth/login', { method: 'POST', body: credentials }),
    onSuccess: (data) => {
        setToken(data.token);
        queryClient.setQueryData(authKeys.user, data.user);
    },
    });
}