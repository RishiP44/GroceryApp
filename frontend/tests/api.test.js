import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { jest } from '@jest/globals';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Read the un-bundled api.js file and evaluate it (it just assigns window.ApiService)
const apiJsCode = fs.readFileSync(path.resolve(__dirname, '../services/api.js'), 'utf8');
eval(apiJsCode);

describe('ApiService', () => {
    let originalFetch;

    beforeEach(() => {
        // Clear tokens
        localStorage.clear();
        
        // Mock fetch
        originalFetch = global.fetch;
        global.fetch = jest.fn();
    });

    afterEach(() => {
        global.fetch = originalFetch;
        jest.clearAllMocks();
    });

    describe('Authentication state (localStorage)', () => {
        it('should return false for isAuthenticated initially', () => {
            expect(window.ApiService.isAuthenticated()).toBe(false);
        });

        it('should correctly store, retrieve, and clear token', () => {
            window.ApiService.setToken('test-token');
            expect(window.ApiService.getToken()).toBe('test-token');
            expect(window.ApiService.isAuthenticated()).toBe(true);
            
            window.ApiService.clearToken();
            expect(window.ApiService.getToken()).toBeNull();
            expect(window.ApiService.isAuthenticated()).toBe(false);
        });

        it('should construct headers correctly with and without token', () => {
            let headers = window.ApiService.getHeaders();
            expect(headers).toEqual({ 'Content-Type': 'application/json' });

            window.ApiService.setToken('test-token-123');
            headers = window.ApiService.getHeaders();
            expect(headers).toEqual({
                'Content-Type': 'application/json',
                'Authorization': 'Bearer test-token-123'
            });
        });
    });

    describe('API Requests', () => {
        it('fetchItems should make GET request and return payload data', async () => {
            global.fetch.mockResolvedValueOnce({
                ok: true,
                json: async () => ({ data: [{ id: 1, name: 'Apple' }] })
            });

            const result = await window.ApiService.fetchItems();
            expect(global.fetch).toHaveBeenCalledWith('/api/items', expect.any(Object));
            expect(global.fetch.mock.calls[0][1].headers).toBeDefined();
            expect(result).toEqual([{ id: 1, name: 'Apple' }]);
        });

        it('fetchItems should append filter to query string if filter is passedy', async () => {
             global.fetch.mockResolvedValueOnce({
                ok: true,
                json: async () => ([{ id: 2, name: 'Banana', purchased: true }])
            });

            const result = await window.ApiService.fetchItems('true');
            expect(global.fetch).toHaveBeenCalledWith('/api/items?purchased=true', expect.any(Object));
            expect(result.length).toBe(1);
        });

        it('addItem should POST payload and return JSON', async () => {
            global.fetch.mockResolvedValueOnce({
                ok: true,
                json: async () => ({ id: 5, name: 'Milk' })
            });

            const newItem = { name: 'Milk', quantity: 2, category: 'Dairy' };
            const result = await window.ApiService.addItem(newItem);

            expect(global.fetch).toHaveBeenCalledWith('/api/items', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(newItem)
            });
            expect(result.name).toBe('Milk');
        });

        it('deleteItem should DELETE and handle 204 No Content', async () => {
            global.fetch.mockResolvedValueOnce({
                ok: true,
                status: 204
            });

            const result = await window.ApiService.deleteItem(10);
            expect(global.fetch).toHaveBeenCalledWith('/api/items/10', {
                method: 'DELETE',
                headers: { 'Content-Type': 'application/json' }
            });
            expect(result).toBeNull();
        });

        it('should extract error payloads and throw them', async () => {
            global.fetch.mockResolvedValueOnce({
                ok: false,
                json: async () => ({ error: 'Invalid credentials' })
            });

            await expect(window.ApiService.login({ email: 'x', password: 'y' })).rejects.toThrow('Invalid credentials');
        });
    });
});
