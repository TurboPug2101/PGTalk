/**
 * API Configuration
 * Central place to manage API settings
 */

const getAPIBaseURL = () => {
  if (import.meta.env.VITE_API_URL) {
    return import.meta.env.VITE_API_URL;
  }

  // Default based on environment
  if (import.meta.env.DEV) {
    return 'http://localhost:8000';
  }

  // In production, use the same origin as the app
  return window.location.origin;
};

export const API_CONFIG = {
  baseURL: getAPIBaseURL(),
  timeout: 30000,
  defaultHeaders: {
    'Content-Type': 'application/json',
  },
};

export default API_CONFIG;
