// Centralized API configuration and helpers
// All backend URLs are derived from this single base URL.

export const API_BASE_URL = 'http://localhost/mro_sts/New%20folder/my-react-vite-tailwind-app/backend';

export const API_ROUTES = {
  api: `${API_BASE_URL}/src/routes/api.php`,
  sendEmail: `${API_BASE_URL}/services/send_email.php`,
};

/**
 * Fetch JSON from the API with standard error handling.
 * @param {string} url - Full URL or path appended to API_ROUTES.api
 * @param {RequestInit} [options] - Fetch options
 * @returns {Promise<any>} Parsed JSON response
 */
export async function fetchJson(url, options = {}) {
  const response = await fetch(url, options);
  if (!response.ok) {
    throw new Error(`HTTP ${response.status}: ${response.statusText}`);
  }
  return response.json();
}

/**
 * Build a URL with query parameters from the main API route.
 * @param {Record<string, string>} params - Query parameters
 * @returns {string} Full URL with query string
 */
export function buildApiUrl(params = {}) {
  const url = new URL(API_ROUTES.api);
  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null) {
      url.searchParams.set(key, value);
    }
  });
  return url.toString();
}
