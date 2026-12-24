const BASE_URL = import.meta.env.VITE_API_BASE_URL || '/api';

// Kept in memory only; a page refresh logs the user out.
let accessToken = null;
let unauthorizedHandler = null;

export const setToken = (token) => {
  accessToken = token;
};

export const setUnauthorizedHandler = (handler) => {
  unauthorizedHandler = handler;
};

export class ApiError extends Error {
  constructor(message, status, errors = {}) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.errors = errors;
  }
}

export async function request(path, { method = 'GET', body, signal } = {}) {
  const hadToken = Boolean(accessToken);
  const headers = { Accept: 'application/json' };
  if (body !== undefined) headers['Content-Type'] = 'application/json';
  if (hadToken) headers.Authorization = `Bearer ${accessToken}`;

  let response;
  try {
    response = await fetch(`${BASE_URL}${path}`, {
      method,
      headers,
      body: body !== undefined ? JSON.stringify(body) : undefined,
      signal,
    });
  } catch (err) {
    if (err.name === 'AbortError') throw err;
    throw new ApiError('Unable to reach the server. Please try again.', 0);
  }

  const data = await response.json().catch(() => null);

  if (!response.ok) {
    if (response.status === 401 && hadToken) unauthorizedHandler?.();

    // 5xx bodies can carry debug details, so only show the generic text.
    const message =
      response.status < 500 && data?.message
        ? data.message
        : 'Something went wrong. Please try again.';
    throw new ApiError(message, response.status, data?.errors ?? {});
  }

  if (data === null && response.status !== 204) {
    throw new ApiError('Unexpected server response.', response.status);
  }

  return data;
}
