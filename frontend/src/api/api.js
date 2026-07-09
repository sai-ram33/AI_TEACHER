const BASE_URL = 'http://127.0.0.1:5000/api';

let refreshPromise = null;

function buildUrl(path) {
  return `${BASE_URL}${path.startsWith('/') ? path : `/${path}`}`;
}

async function parseResponse(response) {
  const contentType = response.headers.get('content-type') || '';
  const data = contentType.includes('application/json') ? await response.json() : await response.text();

  if (!response.ok) {
    const message = data?.message || response.statusText || 'Unexpected API error';
    throw {
      success: false,
      message,
      error: data?.error || message || 'request_failed',
      status: response.status,
    };
  }

  return { data };
}

async function request(path, options = {}) {
  const headers = new Headers(options.headers || {});
  if (!headers.has('Content-Type') && !(options.body instanceof FormData)) {
    headers.set('Content-Type', 'application/json');
  }

  const token = window.localStorage.getItem('accessToken');
  if (token) {
    headers.set('Authorization', `Bearer ${token}`);
  }

  const response = await fetch(buildUrl(path), {
    ...options,
    headers,
  });

  if (response.status === 401 && !options._retry) {
    const refreshToken = window.localStorage.getItem('refreshToken');
    if (refreshToken) {
      if (!refreshPromise) {
        refreshPromise = fetch(buildUrl('/auth/refresh'), {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${refreshToken}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({}),
        })
          .then(async (refreshResponse) => {
            const refreshData = await parseResponse(refreshResponse);
            return refreshData.data?.data?.tokens;
          })
          .finally(() => {
            refreshPromise = null;
          });
      }

      const tokens = await refreshPromise;
      if (tokens?.accessToken) {
        window.localStorage.setItem('accessToken', tokens.accessToken);
        if (tokens.refreshToken) {
          window.localStorage.setItem('refreshToken', tokens.refreshToken);
        }

        return request(path, {
          ...options,
          _retry: true,
          headers: {
            ...(options.headers || {}),
            Authorization: `Bearer ${tokens.accessToken}`,
          },
        });
      }
    }
  }

  return parseResponse(response);
}

const api = {
  get: (path, options) => request(path, { ...options, method: 'GET' }),
  post: (path, body, options = {}) =>
    request(path, {
      ...options,
      method: 'POST',
      body: body instanceof FormData ? body : JSON.stringify(body ?? {}),
    }),
  put: (path, body, options = {}) =>
    request(path, {
      ...options,
      method: 'PUT',
      body: body instanceof FormData ? body : JSON.stringify(body ?? {}),
    }),
  delete: (path, body, options = {}) =>
    request(path, {
      ...options,
      method: 'DELETE',
      body: body ? JSON.stringify(body) : undefined,
    }),
};

export default api;
