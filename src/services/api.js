const BASE_URL = 'https://jsonplaceholder.typicode.com';

export class ApiError extends Error {
  constructor(message, status) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
  }
}

async function request(path, signal) {
  let response;
  try {
    response = await fetch(`${BASE_URL}${path}`, { signal });
  } catch (error) {
    if (error.name === 'AbortError') throw error;
    throw new ApiError('Network error. Check your connection and try again.');
  }

  // fetch only rejects on network failure, so HTTP errors are checked here.
  if (!response.ok) {
    throw new ApiError(`Request failed (${response.status}).`, response.status);
  }
  return response.json();
}

export const getUsers = (signal) => request('/users', signal);

export const getUser = (id, signal) => request(`/users/${encodeURIComponent(id)}`, signal);

export const getUserPosts = (id, signal) =>
  request(`/users/${encodeURIComponent(id)}/posts`, signal);
