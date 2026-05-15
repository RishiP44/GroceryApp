import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { jest } from '@jest/globals';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const html = fs.readFileSync(path.resolve(__dirname, '../index.html'), 'utf8');

describe('App UI (app.js)', () => {
    let originalConsoleError;

    beforeEach(() => {
        // Suppress console.error in tests
        originalConsoleError = console.error;
        console.error = jest.fn();

        // Setup DOM
        document.documentElement.innerHTML = html.toString();

        // Mock window.ApiService
        window.ApiService = {
            isAuthenticated: jest.fn(),
            fetchMe: jest.fn(),
            fetchItems: jest.fn(),
            addItem: jest.fn(),
            updateItem: jest.fn(),
            toggleItem: jest.fn(),
            deleteItem: jest.fn(),
            clearToken: jest.fn(),
            setToken: jest.fn(),
            login: jest.fn(),
            register: jest.fn()
        };

        // Reset location hash
        window.location.hash = '';
    });

    afterEach(() => {
        console.error = originalConsoleError;
        jest.clearAllMocks();
    });

    /**
     * Helper to load app.js and dispatch DOMContentLoaded
     */
    async function loadApp() {
        const appJsCode = fs.readFileSync(path.resolve(__dirname, '../app.js'), 'utf8');
        eval(appJsCode);
        document.dispatchEvent(new Event('DOMContentLoaded'));
        // Wait for async promises to resolve (e.g. initial loads)
        await new Promise(process.nextTick); 
    }

    describe('Initialization & Routing', () => {
        it('should show Auth view when not authenticated', async () => {
            window.ApiService.isAuthenticated.mockReturnValue(false);
            
            await loadApp();
            
            const viewAuth = document.getElementById('view-auth');
            expect(viewAuth.classList.contains('active')).toBe(true);
            expect(window.location.hash).toBe('#auth/login');
        });

        it('should show Main view and fetch items when authenticated', async () => {
            window.ApiService.isAuthenticated.mockReturnValue(true);
            window.ApiService.fetchMe.mockResolvedValue({ user: { name: 'Test User' } });
            window.ApiService.fetchItems.mockResolvedValue([{ id: 1, name: 'Eggs', quantity: 1, purchased: false }]);
            
            await loadApp();
            // Wait another tick for loads
            await new Promise(process.nextTick);

            const viewMain = document.getElementById('view-main');
            expect(viewMain.classList.contains('active')).toBe(true);
            expect(document.getElementById('auth-user-chip').textContent).toBe('Test User');
            
            const listItems = document.querySelectorAll('.list-item-wrapper');
            expect(listItems.length).toBe(1);
        });

        it('should show Empty view when authenticated but no items', async () => {
             window.ApiService.isAuthenticated.mockReturnValue(true);
             window.ApiService.fetchMe.mockResolvedValue({ user: { name: 'Test User' } });
             window.ApiService.fetchItems.mockResolvedValue([]);
             
             await loadApp();
             await new Promise(process.nextTick);
 
             const viewEmpty = document.getElementById('view-empty');
             expect(viewEmpty.classList.contains('active')).toBe(true);
        });
    });

    describe('Interactions', () => {
        beforeEach(async () => {
            window.ApiService.isAuthenticated.mockReturnValue(true);
            window.ApiService.fetchMe.mockResolvedValue({ user: { name: 'Test User' } });
            window.ApiService.fetchItems.mockResolvedValue([]);
            await loadApp();
            await new Promise(process.nextTick);
        });

        it('should format requests for addItem correctly', async () => {
            // Setup addItem mock to trigger a refresh via fetchItems mock
            window.ApiService.addItem.mockResolvedValue({ id: 2, name: 'Bread' });
            window.ApiService.fetchItems.mockResolvedValue([{ id: 2, name: 'Bread', quantity: 2, category: 'Bakery' }]);

            // Open modal
            document.getElementById('fab-add').click();
            expect(document.getElementById('item-modal').classList.contains('open')).toBe(true);

            // Fill form
            const nameInput = document.getElementById('name-input');
            const qtyInput = document.getElementById('qty-input');
            const catSelect = document.getElementById('cat-select');
            
            nameInput.value = 'Bread';
            qtyInput.value = '2';
            catSelect.value = 'Bakery';

            // Submit form
            const form = document.getElementById('add-form');
            form.dispatchEvent(new Event('submit', { cancelable: true }));
            
            await new Promise(process.nextTick);

            expect(window.ApiService.addItem).toHaveBeenCalledWith({
                name: 'Bread',
                quantity: 2,
                category: 'Bakery'
            });

            // Re-render items should cause wrapper length to be 1
            const listItems = document.querySelectorAll('.list-item-wrapper');
            expect(listItems.length).toBe(1);
        });

        it('should log out user properly', async () => {
            const btnLogout = document.getElementById('btn-logout');
            btnLogout.click();
            
            expect(window.ApiService.clearToken).toHaveBeenCalled();
            expect(document.getElementById('view-auth').classList.contains('active')).toBe(true);
        });

        it('should call toggleItem when checkbox is clicked', async () => {
            window.ApiService.fetchItems.mockResolvedValue([{ id: 99, name: 'Milk', purchased: false }]);
            await loadApp();
            await new Promise(process.nextTick);

            const listItems = document.querySelectorAll('.list-item-wrapper');
            expect(listItems.length).toBe(1);
            
            const checkboxBtn = document.querySelector('.checkbox-btn');
            checkboxBtn.click();
            await new Promise(process.nextTick);

            expect(window.ApiService.toggleItem).toHaveBeenCalledWith(99);
        });
    });
});
