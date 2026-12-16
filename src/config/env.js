export const env = {
    apiBaseUrl: import.meta.env.VITE_API_BASE_URL || 'https://jsonplaceholder.typicode.com',
    apiTimeoutMs: Number(import.meta.env.VITE_API_TIMEOUT_MS) || 10000,
    enableMockAuth: import.meta.env.VITE_ENABLE_MOCK_AUTH === 'true',
    isDev: import.meta.env.DEV
}