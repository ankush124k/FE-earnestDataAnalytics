const API_BASE = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000';

function getAccessToken() {
  if (typeof window === 'undefined') return null;
  return localStorage.getItem('accessToken');
}

function setAccessToken(token) {
  if (typeof window === 'undefined') return;
  localStorage.setItem('accessToken', token);
}

function clearAccessToken() {
  if (typeof window === 'undefined') return;
  localStorage.removeItem('accessToken');
}

async function refreshToken() {
  const response = await fetch(`${API_BASE}/auth/refresh`, {
    method: 'POST',
    credentials: 'include',
    headers: { 'Content-Type': 'application/json' },
  });

  if (!response.ok) {
    clearAccessToken();
    return null;
  }

  const data = await response.json();
  setAccessToken(data.accessToken);
  return data.accessToken;
}

async function request(path, options = {}, retry = true) {
  const token = getAccessToken();
  const headers = {
    'Content-Type': 'application/json',
    ...(options.headers || {}),
  };

  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const response = await fetch(`${API_BASE}${path}`, {
    credentials: 'include',
    ...options,
    headers,
  });

  if (response.status === 401 && retry) {
    const refreshed = await refreshToken();
    if (refreshed) {
      return request(path, options, false);
    }
  }

  if (!response.ok) {
    const errorData = await response.json().catch(() => null);
    const message = errorData?.message || 'Request failed';
    throw new Error(message);
  }

  if (response.status === 204) {
    return null;
  }

  return response.json();
}

export async function login(payload) {
  return request('/auth/login', { method: 'POST', body: JSON.stringify(payload) }, false);
}

export async function register(payload) {
  return request('/auth/register', { method: 'POST', body: JSON.stringify(payload) }, false);
}

export async function logout() {
  await request('/auth/logout', { method: 'POST' });
  clearAccessToken();
}

export async function getTasks({ page = 1, limit = 10, status, search }) {
  const query = new URLSearchParams({ page: String(page), limit: String(limit) });
  if (status !== undefined && status !== null) query.set('status', String(status));
  if (search) query.set('search', search);
  return request(`/tasks?${query.toString()}`);
}

export async function createTask(payload) {
  return request('/tasks', { method: 'POST', body: JSON.stringify(payload) });
}

export async function updateTask(id, payload) {
  return request(`/tasks/${id}`, { method: 'PATCH', body: JSON.stringify(payload) });
}

export async function deleteTask(id) {
  return request(`/tasks/${id}`, { method: 'DELETE' });
}

export async function toggleTask(id) {
  return request(`/tasks/${id}/toggle`, { method: 'POST' });
}
