// Centralised fetch wrapper.
// Every API call goes through here so the Authorization header is never forgotten.

async function apiFetch(url: string, token: string, options: RequestInit = {}) {
  const res = await fetch(url, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`,
      ...options.headers,
    },
  });

  if (!res.ok) {
    const data = await res.json().catch(() => ({}));
    throw new Error(data.error || `Request failed: ${res.status}`);
  }

  return res.json();
}

// ─── Boards ───────────────────────────────────────────────────────────────────

export const getBoards = (token: string) =>
  apiFetch('/api/boards', token);

export const createBoard = (token: string, name: string) =>
  apiFetch('/api/boards', token, { method: 'POST', body: JSON.stringify({ name }) });

// ─── Tasks ────────────────────────────────────────────────────────────────────

export const getTasks = (token: string, boardId: string) =>
  apiFetch(`/api/boards/${boardId}/tasks`, token);

export const createTask = (token: string, taskData: object) =>
  apiFetch('/api/tasks', token, { method: 'POST', body: JSON.stringify(taskData) });

export const updateTask = (token: string, taskId: string, taskData: object) =>
  apiFetch(`/api/tasks/${taskId}`, token, { method: 'PUT', body: JSON.stringify(taskData) });

// ─── Comments & Activity ──────────────────────────────────────────────────────

export const addComment = (token: string, taskId: string, text: string) =>
  apiFetch(`/api/tasks/${taskId}/comments`, token, { method: 'POST', body: JSON.stringify({ text }) });

export const getActivity = (token: string, taskId: string) =>
  apiFetch(`/api/tasks/${taskId}/activity`, token);

// ─── Users ────────────────────────────────────────────────────────────────────

export const getUsers = (token: string) =>
  apiFetch('/api/users', token);

export const createUser = (token: string, userData: object) =>
  apiFetch('/api/admin/users', token, { method: 'POST', body: JSON.stringify(userData) });
