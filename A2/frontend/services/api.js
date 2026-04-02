const API_BASE_URL = '/api';
const TOKEN_STORAGE_KEY = 'grocery_auth_token';

window.ApiService = {
    async extractError(res, fallbackMessage) {
        try {
            const payload = await res.json();
            if (payload && payload.error) return payload.error;
        } catch {
            // Ignore parse errors and return fallback.
        }
        return fallbackMessage;
    },

    getToken() {
        return localStorage.getItem(TOKEN_STORAGE_KEY);
    },

    setToken(token) {
        if (token) {
            localStorage.setItem(TOKEN_STORAGE_KEY, token);
        }
    },

    clearToken() {
        localStorage.removeItem(TOKEN_STORAGE_KEY);
    },

    isAuthenticated() {
        return Boolean(this.getToken());
    },

    getHeaders() {
        const headers = {
            'Content-Type': 'application/json'
        };
        const token = this.getToken();
        if (token) {
            headers.Authorization = `Bearer ${token}`;
        }
        return headers;
    },

    async register({ name, email, password }) {
        const res = await fetch(`${API_BASE_URL}/auth/register`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ name, email, password })
        });
        if (!res.ok) throw new Error(await this.extractError(res, 'Failed to register'));
        const payload = await res.json();
        this.setToken(payload.token);
        return payload;
    },

    async login({ email, password }) {
        const res = await fetch(`${API_BASE_URL}/auth/login`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ email, password })
        });
        if (!res.ok) throw new Error(await this.extractError(res, 'Failed to login'));
        const payload = await res.json();
        this.setToken(payload.token);
        return payload;
    },

    async fetchMe() {
        const res = await fetch(`${API_BASE_URL}/auth/me`, {
            headers: this.getHeaders()
        });
        if (!res.ok) throw new Error(await this.extractError(res, 'Failed to fetch current user'));
        return await res.json();
    },

    async fetchItems(filter = 'all') {
        const qs = filter === 'all' ? '' : `?purchased=${filter}`;
        const res = await fetch(`${API_BASE_URL}/items${qs}`, {
            headers: this.getHeaders()
        });
        if (!res.ok) throw new Error('Failed to fetch items');
        const payload = await res.json();
        return payload.data || payload; 
    },

    async addItem(item) {
        const res = await fetch(`${API_BASE_URL}/items`, {
            method: 'POST',
            headers: this.getHeaders(),
            body: JSON.stringify(item)
        });
        if (!res.ok) throw new Error('Failed to add item');
        return await res.json();
    },

    async updateItem(id, updates) {
        const res = await fetch(`${API_BASE_URL}/items/${id}`, {
            method: 'PUT',
            headers: this.getHeaders(),
            body: JSON.stringify(updates)
        });
        if (!res.ok) throw new Error('Failed to update item');
        return await res.json();
    },

    async toggleItem(id) {
        const res = await fetch(`${API_BASE_URL}/items/${id}/toggle`, {
            method: 'PATCH',
            headers: this.getHeaders()
        });
        if (!res.ok) throw new Error('Failed to toggle item');
        return await res.json();
    },

    async deleteItem(id) {
        const res = await fetch(`${API_BASE_URL}/items/${id}`, {
            method: 'DELETE',
            headers: this.getHeaders()
        });
        if (!res.ok) throw new Error('Failed to delete item');
        if (res.status === 204) return null;
        return await res.json();
    }
};
