// Centralized configuration using Vite environment variables
export const config = {
  /**
   * Base URL for the backend API endpoints.
   * - In local development: empty string (or http://localhost:3000) will use Vite proxy if relative paths are passed.
   * - In production: VITE_API_URL should be set to the deployed backend URL (e.g. https://arena-backend.onrender.com).
   */
  apiUrl: (import.meta.env.VITE_API_URL || '').replace(/\/+$/, ''),
};

export default config;
