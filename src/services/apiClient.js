import axios from 'axios';
import { env } from '@/config/env';
import { storageService } from './storageService';
import { loggerService } from './loggerService';

const apiClient = axios.create({
  baseURL: env.apiBaseUrl,
  timeout: env.apiTimeoutMs,
  headers: { 'Content-Type': 'application/json' },
});

apiClient.interceptors.request.use((config) => {
  const token = storageService.get('access_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

apiClient.interceptors.response.use(
  (response) => response.data,
  (error) => {
    const status = error.response?.status;
    loggerService.error(`API request failed (${status ?? 'NETWORK'})`, error);

    if (status === 401) {
      storageService.remove('access_token');
      storageService.remove('current_user');
    }

    const message =
      error.response?.data?.message || error.message || 'Something went wrong';
    return Promise.reject(new Error(message));
  }
);

export default apiClient;