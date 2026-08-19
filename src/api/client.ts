import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://127.0.0.1:8000/api/v1';

const apiClient = axios.create({
    baseURL: API_BASE_URL,
    headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
    },
    withCredentials: true,
});

// Fetch CSRF cookie before POST/PUT/PATCH requests
apiClient.interceptors.request.use(async (config) => {
    // Skip CSRF for GET requests
    if (config.method === 'get') return config;

    try {
        await axios.get('http://127.0.0.1:8000/sanctum/csrf-cookie', {
            withCredentials: true,
        });
    } catch (error) {
        // Ignore errors - CSRF might already be set
    }
    return config;
});

export default apiClient;