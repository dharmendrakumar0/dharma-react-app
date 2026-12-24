import { request } from './api';

export function login({ email, password }, signal) {
  return request('/authenticate', {
    method: 'POST',
    body: { email, password },
    signal,
  });
}

export function logout() {
  return request('/logout');
}
