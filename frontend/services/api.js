const API_BASE_URL = '/api';

window.ApiService = {
    getHeaders() {
        // Prepare headers. (In the future, auth token will be added here)
        return {
            'Content-Type': 'application/json'
        };
    },

    async fetchItems(filter = 'all') {
        const qs = filter === 'all' ? '' : `?purchased=${filter === '1'}`;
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
        return await res.json();
    }
};
