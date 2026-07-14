import { useQueryClient } from '@tanstack/react-query';
import { clearToken } from './token';

export function useLogout() {
    const queryClient = useQueryClient();

    return function logout() {
        clearToken();
        queryClient.clear();
    };
}