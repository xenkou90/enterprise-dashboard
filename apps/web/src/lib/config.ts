const apiUrl = import.meta.env.VITE_API_URL;

if (!apiUrl) {
    throw new Error('VITE_API_URL is not set. Copy .env.example to .env in apps/web.');
}

export const config = {
    apiUrl,
} as const;