const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000';

class ApiClient {
  private token: string | null = null;

  setToken(token: string | null) {
    this.token = token;
    if (typeof window !== 'undefined') {
      if (token) {
        localStorage.setItem('auth_token', token);
      } else {
        localStorage.removeItem('auth_token');
      }
    }
  }

  getToken(): string | null {
    if (this.token) return this.token;
    if (typeof window !== 'undefined') {
      return localStorage.getItem('auth_token');
    }
    return null;
  }

  private async request<T>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<T> {
    const token = this.getToken();
    const headers: HeadersInit = {
      'Content-Type': 'application/json',
      ...options.headers,
    };

    if (token) {
      (headers as Record<string, string>)['Authorization'] = `Bearer ${token}`;
    }

    const response = await fetch(`${API_URL}${endpoint}`, {
      ...options,
      headers,
    });

    if (!response.ok) {
      const error = await response.json().catch(() => ({ error: 'Request failed' }));
      throw new ApiError(error.error || 'Request failed', response.status);
    }

    if (response.status === 204) {
      return {} as T;
    }

    return response.json();
  }

  async get<T>(endpoint: string): Promise<T> {
    return this.request<T>(endpoint, { method: 'GET' });
  }

  async post<T>(endpoint: string, data?: unknown): Promise<T> {
    return this.request<T>(endpoint, {
      method: 'POST',
      body: data ? JSON.stringify(data) : undefined,
    });
  }

  async patch<T>(endpoint: string, data?: unknown): Promise<T> {
    return this.request<T>(endpoint, {
      method: 'PATCH',
      body: data ? JSON.stringify(data) : undefined,
    });
  }

  async put<T>(endpoint: string, data?: unknown): Promise<T> {
    return this.request<T>(endpoint, {
      method: 'PUT',
      body: data ? JSON.stringify(data) : undefined,
    });
  }

  async delete<T>(endpoint: string): Promise<T> {
    return this.request<T>(endpoint, { method: 'DELETE' });
  }
}

export class ApiError extends Error {
  constructor(
    message: string,
    public status: number
  ) {
    super(message);
    this.name = 'ApiError';
  }
}

export const api = new ApiClient();

export const projectsApi = {
  list: (params?: Record<string, string>) => {
    const search = new URLSearchParams(params).toString();
    return api.get<{ projects: any[]; pagination: any }>(`/projects${search ? `?${search}` : ''}`);
  },
  featured: () => api.get<{ projects: any[] }>('/projects/featured'),
  categories: () => api.get<{ categories: any[] }>('/projects/categories'),
  techStack: () => api.get<{ techStack: [string, number][] }>('/projects/tech-stack'),
  get: (slug: string) => api.get<{ project: any }>(`/projects/${slug}`),
  create: (data: any) => api.post<{ project: any }>('/projects', data),
  update: (id: string, data: any) => api.patch<{ project: any }>(`/projects/${id}`, data),
  delete: (id: string) => api.delete(`/projects/${id}`),
};

export const postsApi = {
  list: (params?: Record<string, string>) => {
    const search = new URLSearchParams(params).toString();
    return api.get<{ posts: any[]; pagination: any }>(`/posts${search ? `?${search}` : ''}`);
  },
  tags: () => api.get<{ tags: any[] }>('/posts/tags'),
  get: (slug: string) => api.get<{ post: any }>(`/posts/${slug}`),
  create: (data: any) => api.post<{ post: any }>('/posts', data),
  update: (id: string, data: any) => api.patch<{ post: any }>(`/posts/${id}`, data),
  delete: (id: string) => api.delete(`/posts/${id}`),
};

export const contactApi = {
  send: (data: any) => api.post<{ message: any }>('/contact', data),
  list: (params?: Record<string, string>) => {
    const search = new URLSearchParams(params).toString();
    return api.get<{ messages: any[]; pagination: any }>(`/contact${search ? `?${search}` : ''}`);
  },
  markRead: (id: string) => api.patch<{ message: any }>(`/contact/${id}/read`),
  delete: (id: string) => api.delete(`/contact/${id}`),
};

export const authApi = {
  login: (email: string, password: string) =>
    api.post<{ user: any; token: string }>('/auth/login', { email, password }),
  register: (email: string, password: string, name?: string) =>
    api.post<{ user: any; token: string }>('/auth/register', { email, password, name }),
  me: () => api.get<{ user: any }>('/auth/me'),
};

export const adminApi = {
  stats: () => api.get<{ stats: any }>('/admin/stats'),
  users: (params?: Record<string, string>) => {
    const search = new URLSearchParams(params).toString();
    return api.get<{ users: any[]; pagination: any }>(`/admin/users${search ? `?${search}` : ''}`);
  },
  updateUserRole: (id: string, role: string) => api.patch<{ user: any }>(`/admin/users/${id}/role`, { role }),
  deleteUser: (id: string) => api.delete(`/admin/users/${id}`),
  activity: (params?: Record<string, string>) => {
    const search = new URLSearchParams(params).toString();
    return api.get<{ activity: any[] }>(`/admin/activity${search ? `?${search}` : ''}`);
  },
};