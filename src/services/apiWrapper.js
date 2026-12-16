import apiClient from './apiClient';

async function request(method, url, { data, params, headers, signal } = {}) {
  try {
    const response = await apiClient.request({
      method,
      url,
      data,
      params,
      headers,
      signal,
    });
    return { data: response, error: null };
  } catch (err) {
    return {
      data: null,
      error: err.message || 'An unexpected error occurred',
    };
  }
}

export const apiWrapper = {
  get: (url, options) => request('GET', url, options),
  post: (url, data, options) => request('POST', url, { ...options, data }),
  put: (url, data, options) => request('PUT', url, { ...options, data }),
  patch: (url, data, options) => request('PATCH', url, { ...options, data }),
  delete: (url, options) => request('DELETE', url, options),
};