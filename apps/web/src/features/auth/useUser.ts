import { useQuery } from '@tanstack/react-query';
import { api } from '../../lib/api';
import { getToken } from './token';
import { authKeys } from './queryKeys';
import type { User } from './types';

export function useUser() {
    return useQuery({
        queryKey: authKeys.user,
        queryFn: () => api<User>('/api/auth/me'),
        enabled: getToken() !== null,
        retry: false,
        staleTime: 5 * 60 * 1000,
    });
}