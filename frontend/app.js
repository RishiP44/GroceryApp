// frontend/app.js

document.addEventListener('DOMContentLoaded', () => {
    // Elements
    const viewEmpty = document.getElementById('view-empty');
    const viewMain = document.getElementById('view-main');
    
    // Main view elements
    const listContainer = document.getElementById('shopping-list');
    const statTotal = document.getElementById('stat-total');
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
    const filterButtons = document.querySelectorAll('.nav-tab');

    let currentFilter = 'all';

    // State management
    async function init() {
        await loadItems();
        setupEventListeners();
    }

    async function loadItems() {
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
    }

    function renderItems(items) {
        listContainer.innerHTML = '';
        
        if (statTotal) statTotal.textContent = `${items.length} Items`;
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
                        <button class="icon-btn danger btn-del" aria-label="Delete item">
                            <span class="material-symbols-outlined">delete</span>
                        </button>
                    </div>
                </div>
            `;

            const toggleBtn = wrapper.querySelector('.checkbox-btn');
            toggleBtn.addEventListener('click', async () => {
                await window.ApiService.toggleItem(item.id);
                loadItems();
            });

            const delBtn = wrapper.querySelector('.btn-del');
            delBtn.addEventListener('click', async () => {
                if(confirm(`Delete "${item.name}"?`)) {
                    await window.ApiService.deleteItem(item.id);
                    loadItems();
                }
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
        // Form Submit via Modal
        if (addForm) {
            addForm.addEventListener('submit', async (e) => {
                e.preventDefault();
                const name = nameInput.value.trim();
                const quantity = Number(qtyInput.value) || 1;
                const category = catSelect.value;
                if (!name) return;

                await window.ApiService.addItem({ name, quantity, category });
                closeModal();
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
});
