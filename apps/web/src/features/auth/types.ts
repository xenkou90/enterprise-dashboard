export interface User {
    id: string;
    email: string;
    name: string | null;
    createdAt: string;
}

export interface AuthResponse {
    token: string;
    user: {
        id: string;
        email: string;
        name: string | null;
    };
}