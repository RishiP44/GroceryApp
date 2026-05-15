// frontend/app.js

document.addEventListener('DOMContentLoaded', () => {
    document.body.style.visibility = 'hidden';

    // Elements
    const viewAuth = document.getElementById('view-auth');
    const viewEmpty = document.getElementById('view-empty');
    const viewMain = document.getElementById('view-main');

    // Auth elements
    const authStatus = document.getElementById('auth-status');
    const authTabs = document.querySelectorAll('.auth-tab');
    const loginForm = document.getElementById('login-form');
    const registerForm = document.getElementById('register-form');
    const btnLogout = document.getElementById('btn-logout');
    const authUserChip = document.getElementById('auth-user-chip');
    
    // Main view elements
    const listContainer = document.getElementById('shopping-list');
    const statProduce = document.getElementById('stat-produce');
    const statDairy = document.getElementById('stat-dairy');
    const statBakery = document.getElementById('stat-bakery');
    const countTotal = document.getElementById('count-total');
    
    // Modal Elements
    const modalOverlay = document.getElementById('item-modal');
    const addForm = document.getElementById('add-form');
    const nameInput = document.getElementById('name-input');
    const qtyInput = document.getElementById('qty-input');
    const catSelect = document.getElementById('cat-select');
    const btnCancelModal = document.getElementById('btn-cancel-modal');
    
    // Quick adds (from Empty State bento grid)
    const btnAddEggs = document.getElementById('btn-add-eggs');
    const btnAddKale = document.getElementById('btn-add-kale');
    const btnAddSourdough = document.getElementById('btn-add-sourdough');

    // Controls
    const fabButton = document.getElementById('fab-add');
    const bottomNav = document.querySelector('.bottom-nav');
    const filterButtons = document.querySelectorAll('.nav-tab');

    let currentFilter = 'all';
    let editingItemId = null;
    let currentUser = null;
    const AUTH_LOGIN_HASH = '#auth/login';
    const AUTH_REGISTER_HASH = '#auth/register';
    const APP_HASH = '#app';
    

    // State management
    async function init() {
        setupEventListeners();
        await bootstrapAuthState();
    }

    function setRoute(hash) {
        if (window.location.hash !== hash) {
            window.location.hash = hash;
        }
    }

    function getAuthModeFromHash() {
        return window.location.hash === AUTH_REGISTER_HASH ? 'register' : 'login';
    }

    async function bootstrapAuthState() {
        if (!window.ApiService.isAuthenticated()) {
            showAuthState();
            document.body.style.visibility = '';
            return;
        }

        try {
            const payload = await window.ApiService.fetchMe();
            completeAuth(payload.user);
            await loadItems();
        } catch {
            window.ApiService.clearToken();
            showAuthState();
        }

        document.body.style.visibility = '';
    }

    function completeAuth(user) {
        currentUser = user;
        authUserChip.textContent = user.name;
        authUserChip.classList.remove('hidden');
        btnLogout.classList.remove('hidden');
        authStatus.textContent = '';
        setRoute(APP_HASH);
        hideAuthState();
    }

    function showAuthState() {
        currentUser = null;
        authUserChip.classList.add('hidden');
        btnLogout.classList.add('hidden');
        setRoute(getAuthModeFromHash() === 'register' ? AUTH_REGISTER_HASH : AUTH_LOGIN_HASH);

        viewAuth.classList.add('active');
        viewEmpty.classList.remove('active');
        viewMain.classList.remove('active');
        fabButton.classList.add('hidden');
        bottomNav.classList.add('hidden');
    }

    function hideAuthState() {
        viewAuth.classList.remove('active');
        fabButton.classList.remove('hidden');
        bottomNav.classList.remove('hidden');
    }

    function switchAuthTab(mode) {
        authTabs.forEach((tab) => {
            tab.classList.toggle('active', tab.dataset.authTab === mode);
        });
        loginForm.classList.toggle('hidden', mode !== 'login');
        registerForm.classList.toggle('hidden', mode !== 'register');
        authStatus.textContent = '';
    }

    function resetAuthForms() {
        if (loginForm) loginForm.reset();
        if (registerForm) registerForm.reset();
        authStatus.textContent = '';
        authStatus.classList.remove('error');
    }

    function showAuthError(message) {
        authStatus.textContent = message;
        authStatus.classList.add('error');
    }

    async function loadItems() {
        if (!currentUser) return;
        try {
            let result = await window.ApiService.fetchItems(currentFilter);
            let items = Array.isArray(result) ? result : (result.data || []);
            
            if (items.length === 0 && currentFilter === 'all') {
                showEmptyState();
            } else {
                showMainState(items);
            }
        } catch (error) {
            console.error('Error loading items:', error);
            if (String(error.message || '').toLowerCase().includes('token')) {
                window.ApiService.clearToken();
                showAuthState();
            }
        }
    }

    function showEmptyState() {
        viewEmpty.classList.add('active');
        viewMain.classList.remove('active');
    }

    function showMainState(items) {
        viewEmpty.classList.remove('active');
        viewMain.classList.add('active');
        renderItems(items);
    }
    
    // Modal Management
    function openModal() {
        modalOverlay.classList.add('open');
        nameInput.focus();
    }
            
            function closeModal() {
            modalOverlay.classList.remove('open');
            addForm.reset();
            qtyInput.value = 1;
            editingItemId = null;
            document.querySelector('.modal-title').textContent = 'Add to Ledger';
        }

    function renderItems(items) {
        listContainer.innerHTML = '';
        
        // Calculate category counts
        const produceCount = items.filter(i => (i.category || '').toLowerCase() === 'produce').length;
        const dairyCount = items.filter(i => (i.category || '').toLowerCase() === 'dairy').length;
        const bakeryCount = items.filter(i => (i.category || '').toLowerCase() === 'bakery').length;

        if (statProduce) statProduce.textContent = `${produceCount} Item${produceCount !== 1 ? 's' : ''}`;
        if (statDairy) statDairy.textContent = `${dairyCount} Item${dairyCount !== 1 ? 's' : ''}`;
        if (statBakery) statBakery.textContent = `${bakeryCount} Item${bakeryCount !== 1 ? 's' : ''}`;
        if (countTotal) countTotal.textContent = items.length;

        items.forEach(item => {
            const isPurchased = item.purchased || item.purchased === 1 || item.purchased === 'true';
            
            const wrapper = document.createElement('div');
            wrapper.className = `list-item-wrapper ${isPurchased ? 'purchased' : ''}`;
                        wrapper.innerHTML = `
                    <div class="list-item">
                        <button class="checkbox-btn" aria-label="Toggle purchased">
                            <span class="material-symbols-outlined">${isPurchased ? 'check_circle' : 'check'}</span>
                        </button>

                        <div class="item-details">
                            <div class="item-row-top">
                                <span class="item-name">${escapeHTML(item.name)}</span>
                                <span class="item-cat">${escapeHTML(item.category || 'Other')}</span>
                            </div>
                            <div class="item-meta">
                                ${item.quantity} Unit${item.quantity > 1 ? 's' : ''}
                            </div>
                        </div>

                        <div class="item-actions">
                            <button class="icon-btn btn-edit" aria-label="Edit item">
                                <span class="material-symbols-outlined">edit</span>
                            </button>

                            <button class="icon-btn danger btn-del" aria-label="Delete item">
                                <span class="material-symbols-outlined">delete</span>
                            </button>
                        </div>
                    </div>
                `;

            const toggleBtn = wrapper.querySelector('.checkbox-btn');
            toggleBtn.addEventListener('click', async () => {
                await window.ApiService.toggleItem(item.id || item._id);
                loadItems();
            });

            const delBtn = wrapper.querySelector('.btn-del');
            delBtn.addEventListener('click', async () => {
                if(confirm(`Delete "${item.name}"?`)) {
                    await window.ApiService.deleteItem(item.id || item._id);
                    loadItems();
                }
            });
            const editBtn = wrapper.querySelector('.btn-edit');

            editBtn.addEventListener('click', () => {
                        console.log("EDIT CLICKED"); // debug

                        editingItemId = item.id || item._id;

                        // Fill modal
                        nameInput.value = item.name;
                        qtyInput.value = item.quantity;
                        catSelect.value = item.category || 'Other';

                        // Change title
                        document.querySelector('.modal-title').textContent = 'Edit Item';

                        openModal();
                    });

            listContainer.appendChild(wrapper);
        });

        const footer = document.createElement('div');
        footer.className = 'list-footer-editorial';
        footer.innerHTML = `
            <span class="material-symbols-outlined">restaurant</span>
            <p>Selection complete for <br>Sunday Prep.</p>
        `;
        listContainer.appendChild(footer);
    }

    function setupEventListeners() {
        if (btnLogout) {
            btnLogout.addEventListener('click', () => {
                window.ApiService.clearToken();
                resetAuthForms();
                showAuthState();
            });
        }

        window.addEventListener('hashchange', () => {
            if (window.location.hash === APP_HASH && currentUser) {
                hideAuthState();
                return;
            }
            if (window.location.hash.startsWith('#auth')) {
                showAuthState();
                switchAuthTab(getAuthModeFromHash());
            }
        });

        authTabs.forEach((tab) => {
            tab.addEventListener('click', () => {
                const mode = tab.dataset.authTab;
                switchAuthTab(mode);
                setRoute(mode === 'register' ? AUTH_REGISTER_HASH : AUTH_LOGIN_HASH);
            });
        });

        if (loginForm) {
            loginForm.addEventListener('submit', async (e) => {
                e.preventDefault();
                authStatus.classList.remove('error');
                const email = document.getElementById('login-email').value.trim();
                const password = document.getElementById('login-password').value;

                try {
                    const payload = await window.ApiService.login({ email, password });
                    completeAuth(payload.user);
                    await loadItems();
                } catch (error) {
                    showAuthError(error.message || 'Login failed');
                }
            });
        }

        if (registerForm) {
            registerForm.addEventListener('submit', async (e) => {
                e.preventDefault();
                authStatus.classList.remove('error');

                const name = document.getElementById('register-name').value.trim();
                const email = document.getElementById('register-email').value.trim();
                const password = document.getElementById('register-password').value;

                try {
                    const payload = await window.ApiService.register({ name, email, password });
                    completeAuth(payload.user);
                    await loadItems();
                } catch (error) {
                    showAuthError(error.message || 'Registration failed');
                }
            });
        }

        // Form Submit via Modal
        if (addForm) {
            addForm.addEventListener('submit', async (e) => {
                e.preventDefault();
                const name = nameInput.value.trim();
                const quantity = Number(qtyInput.value) || 1;
                const category = catSelect.value;
                if (!name) return;

                if (editingItemId) {
                    await window.ApiService.updateItem(editingItemId, {
                        name,
                        quantity,
                        category
                    });
                } else {
                    await window.ApiService.addItem({ name, quantity, category });
                }
                closeModal();
                editingItemId = null;
                document.querySelector('.modal-title').textContent = 'Add to Ledger';
                loadItems();
            });
        }
        
        // Modal Handlers
        if (btnCancelModal) btnCancelModal.addEventListener('click', closeModal);
        if (fabButton) fabButton.addEventListener('click', openModal);
        
        // Close modal if clicked outside content
        if (modalOverlay) {
            modalOverlay.addEventListener('click', (e) => {
                if(e.target === modalOverlay) closeModal();
            });
        }

        // Filters
        filterButtons.forEach(btn => {
            btn.addEventListener('click', () => {
                filterButtons.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                currentFilter = btn.dataset.filter;
                loadItems();
            });
        });

        // Quick add buttons
        const handleQuickAdd = async (name, category) => {
            if (!currentUser) {
                showAuthState();
                return;
            }
            await window.ApiService.addItem({ name, quantity: 1, category });
            loadItems();
        };

        if (btnAddEggs) btnAddEggs.addEventListener('click', () => handleQuickAdd('Farm Eggs', 'Dairy'));
        if (btnAddKale) btnAddKale.addEventListener('click', () => handleQuickAdd('Fresh Kale', 'Produce'));
        if (btnAddSourdough) btnAddSourdough.addEventListener('click', () => handleQuickAdd('Sourdough Loaf', 'Bakery'));
    }

    // Helper HTML escaper
    function escapeHTML(str) {
        if (!str) return '';
        const div = document.createElement('div');
        div.textContent = str;
        return div.innerHTML;
    }

    // Start
    init();
    if (window.location.hash === AUTH_REGISTER_HASH) {
        switchAuthTab('register');
    } else {
        switchAuthTab('login');
        if (!window.location.hash.startsWith('#auth') && !window.ApiService.isAuthenticated()) {
            setRoute(AUTH_LOGIN_HASH);
        }
    }
});
