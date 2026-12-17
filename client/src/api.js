const API_BASE =
  process.env.NODE_ENV === 'production'
    ? 'https://smart-waste-management-i9vo.onrender.com/api'
    : 'http://127.0.0.1:5000/api';

export async function apiRequest(path, { token, ...options } = {}) {
  const headers = {
    ...(options.headers || {}),
  };

  if (options.body && !(options.body instanceof FormData)) {
    headers['Content-Type'] = 'application/json';
  }

  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  let response;

  try {
    response = await fetch(`${API_BASE}${path}`, {
      ...options,
      headers,
    });
  } catch (error) {
    throw new Error(
      'Cannot connect to backend. Please check whether server is running.'
    );
  }

  const contentType = response.headers.get('content-type') || '';

  if (!contentType.includes('application/json')) {
    throw new Error(
      `Backend returned an unexpected response. Status: ${response.status}`
    );
  }

  const result = await response.json();

  if (!response.ok) {
    throw new Error(
      result.message || `Request failed with status ${response.status}`
    );
  }

  return result;
}

export function jsonBody(value) {
  return JSON.stringify(value);
}