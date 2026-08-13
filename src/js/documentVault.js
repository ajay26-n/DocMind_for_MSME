/**
 * DocMind AI - Document Vault View & Management Component
 */

class DocumentVault {
    constructor(app) {
        this.app = app;
        this.currentViewMode = 'grid'; // 'grid' or 'table'
        this.initEventListeners();
    }

    initEventListeners() {
        // Vault Filters
        const searchInput = document.getElementById('vault-search-input');
        const categorySelect = document.getElementById('vault-category-select');
        const statusSelect = document.getElementById('vault-status-select');

        if (searchInput) searchInput.addEventListener('input', () => this.renderVault());
        if (categorySelect) categorySelect.addEventListener('change', () => this.renderVault());
        if (statusSelect) statusSelect.addEventListener('change', () => this.renderVault());

        // Grid / Table View Switcher Buttons
        const gridBtn = document.getElementById('view-grid-btn');
        const listBtn = document.getElementById('view-list-btn');

        if (gridBtn) {
            gridBtn.addEventListener('click', () => {
                this.currentViewMode = 'grid';
                gridBtn.classList.add('active');
                listBtn.classList.remove('active');
                this.renderVault();
            });
        }

        if (listBtn) {
            listBtn.addEventListener('click', () => {
                this.currentViewMode = 'table';
                listBtn.classList.add('active');
                gridBtn.classList.remove('active');
                this.renderVault();
            });
        }
    }

    renderVault(filteredDocs = null) {
        const container = document.getElementById('vault-grid-container');
        if (!container) return;

        let docs = filteredDocs || StorageManager.getDocuments();

        // Apply Search & Dropdown Filters if not pre-filtered
        if (!filteredDocs) {
            const searchTerm = document.getElementById('vault-search-input')?.value.toLowerCase().trim() || '';
            const categoryFilter = document.getElementById('vault-category-select')?.value || 'all';
            const statusFilter = document.getElementById('vault-status-select')?.value || 'all';

            docs = docs.filter(doc => {
                const matchesSearch = !searchTerm || 
                    doc.title.toLowerCase().includes(searchTerm) ||
                    doc.vendorName.toLowerCase().includes(searchTerm) ||
                    doc.documentNumber.toLowerCase().includes(searchTerm) ||
                    doc.tags.some(t => t.toLowerCase().includes(searchTerm));

                const matchesCategory = categoryFilter === 'all' || doc.category === categoryFilter;
                const matchesStatus = statusFilter === 'all' || doc.status === statusFilter;

                return matchesSearch && matchesCategory && matchesStatus;
            });
        }

        if (docs.length === 0) {
            container.innerHTML = `
                <div class="empty-state" style="grid-column: 1 / -1; text-align: center; padding: 3rem 1rem;">
                    <div style="font-size: 3rem; color: var(--text-muted); margin-bottom: 1rem;">
                        <i class="fa-solid fa-folder-open"></i>
                    </div>
                    <h3>No MSME Documents Found</h3>
                    <p style="color: var(--text-secondary); max-width: 400px; margin: 0.5rem auto 1.5rem auto;">
                        No documents matched your current search filters. Try clearing search or upload a new file.
                    </p>
                    <button class="btn btn-primary btn-sm" onclick="document.getElementById('open-upload-modal-btn').click()">
                        <i class="fa-solid fa-plus"></i> Upload First Document
                    </button>
                </div>
            `;
            return;
        }

        if (this.currentViewMode === 'grid') {
            container.className = 'vault-grid';
            container.innerHTML = docs.map(doc => this.createDocGridCardHtml(doc)).join('');
        } else {
            container.className = 'vault-table-container';
            container.innerHTML = `
                <div class="table-responsive">
                    <table class="data-table">
                        <thead>
                            <tr>
                                <th>Document Name</th>
                                <th>Category</th>
                                <th>Document / GSTIN</th>
                                <th>Vendor / Issuer</th>
                                <th>Parsed Value</th>
                                <th>Status</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${docs.map(doc => this.createDocTableRowHtml(doc)).join('')}
                        </tbody>
                    </table>
                </div>
            `;
        }

        // Attach Card Action Listeners
        this.attachCardActionListeners();
    }

    createDocGridCardHtml(doc) {
        const iconClass = this.getCategoryIcon(doc.category);
        const statusBadge = this.getStatusBadgeHtml(doc.status, doc.expiryDate);

        return `
            <div class="doc-card" data-doc-id="${doc.id}">
                <div class="doc-card-top">
                    <div class="doc-type-icon">
                        <i class="${iconClass}"></i>
                    </div>
                    ${statusBadge}
                </div>

                <div>
                    <h4 class="doc-card-title">${this.escapeHtml(doc.title)}</h4>
                    <p class="doc-card-vendor"><i class="fa-solid fa-building-user"></i> ${this.escapeHtml(doc.vendorName)}</p>

                    <div class="doc-extracted-box">
                        <div class="doc-extracted-field">
                            <span>Doc / GSTIN:</span>
                            <span>${this.escapeHtml(doc.documentNumber || 'N/A')}</span>
                        </div>
                        <div class="doc-extracted-field">
                            <span>Extracted Value:</span>
                            <span>${doc.amount ? '₹' + doc.amount.toLocaleString('en-IN') : 'N/A'}</span>
                        </div>
                    </div>

                    <div style="display: flex; gap: 0.3rem; flex-wrap: wrap; margin-bottom: 0.75rem;">
                        ${doc.tags.slice(0, 3).map(tag => `<span class="badge badge-info" style="font-size:0.68rem; padding: 0.1rem 0.4rem;">${tag}</span>`).join('')}
                    </div>
                </div>

                <div class="doc-card-footer">
                    <button class="btn btn-sm btn-ghost view-doc-btn" data-doc-id="${doc.id}">
                        <i class="fa-solid fa-eye"></i> View AI Data
                    </button>
                    <button class="icon-btn delete-doc-btn" data-doc-id="${doc.id}" title="Delete Document" style="width:30px; height:30px;">
                        <i class="fa-solid fa-trash-can text-danger" style="font-size:0.8rem;"></i>
                    </button>
                </div>
            </div>
        `;
    }

    createDocTableRowHtml(doc) {
        const statusBadge = this.getStatusBadgeHtml(doc.status, doc.expiryDate);
        return `
            <tr data-doc-id="${doc.id}">
                <td>
                    <strong style="color:var(--text-primary);">${this.escapeHtml(doc.title)}</strong>
                    <div style="font-size:0.75rem; color:var(--text-muted);">${doc.fileName || 'PDF Document'}</div>
                </td>
                <td><span class="badge badge-info">${doc.category}</span></td>
                <td><code>${this.escapeHtml(doc.documentNumber || 'N/A')}</code></td>
                <td>${this.escapeHtml(doc.vendorName)}</td>
                <td><strong>${doc.amount ? '₹' + doc.amount.toLocaleString('en-IN') : 'N/A'}</strong></td>
                <td>${statusBadge}</td>
                <td>
                    <button class="btn btn-sm btn-outline view-doc-btn" data-doc-id="${doc.id}">
                        <i class="fa-solid fa-sparkles"></i> AI Data
                    </button>
                </td>
            </tr>
        `;
    }

    attachCardActionListeners() {
        document.querySelectorAll('.view-doc-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const id = e.currentTarget.getAttribute('data-doc-id');
                this.showDocDetailModal(id);
            });
        });

        document.querySelectorAll('.delete-doc-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const id = e.currentTarget.getAttribute('data-doc-id');
                if (confirm("Are you sure you want to remove this document from vault?")) {
                    StorageManager.deleteDocument(id);
                    this.app.refreshAllViews();
                    this.app.showToast("Document removed from MSME vault.");
                }
            });
        });
    }

    showDocDetailModal(docId) {
        const docs = StorageManager.getDocuments();
        const doc = docs.find(d => d.id === docId);
        if (!doc) return;

        const modal = document.getElementById('doc-detail-modal');
        const modalBody = document.getElementById('detail-modal-body');
        const modalTitle = document.getElementById('detail-modal-title');

        modalTitle.innerHTML = `<i class="fa-solid fa-file-contract text-primary"></i> ${this.escapeHtml(doc.title)}`;

        let metadataHtml = '';
        if (doc.extractedMetadata) {
            metadataHtml = Object.entries(doc.extractedMetadata).map(([key, val]) => `
                <div style="display:flex; justify-content:space-between; padding:0.5rem 0; border-bottom:1px solid var(--border-subtle);">
                    <span style="color:var(--text-muted); font-size:0.85rem;">${key}:</span>
                    <strong style="color:var(--text-primary); font-size:0.88rem;">${val}</strong>
                </div>
            `).join('');
        }

        modalBody.innerHTML = `
            <div style="display:grid; grid-template-columns: 1fr 1fr; gap: 1.5rem;">
                <div>
                    <h4 style="margin-bottom:0.75rem; color:var(--brand-primary);"><i class="fa-solid fa-microchip"></i> AI Extracted Entities</h4>
                    <div style="background:var(--bg-surface-elevated); padding:1.25rem; border-radius:14px; border:1px solid var(--border-subtle);">
                        <div style="display:flex; justify-content:space-between; padding-bottom:0.5rem; border-bottom:1px solid var(--border-subtle); margin-bottom:0.5rem;">
                            <span style="color:var(--text-muted);">Category:</span>
                            <span class="badge badge-info">${doc.category}</span>
                        </div>
                        <div style="display:flex; justify-content:space-between; padding-bottom:0.5rem; border-bottom:1px solid var(--border-subtle); margin-bottom:0.5rem;">
                            <span style="color:var(--text-muted);">Doc / GSTIN:</span>
                            <strong>${doc.documentNumber || 'N/A'}</strong>
                        </div>
                        <div style="display:flex; justify-content:space-between; padding-bottom:0.5rem; border-bottom:1px solid var(--border-subtle); margin-bottom:0.5rem;">
                            <span style="color:var(--text-muted);">Vendor / Issuer:</span>
                            <strong>${doc.vendorName}</strong>
                        </div>
                        <div style="display:flex; justify-content:space-between; padding-bottom:0.5rem; border-bottom:1px solid var(--border-subtle); margin-bottom:0.5rem;">
                            <span style="color:var(--text-muted);">Issue Date:</span>
                            <strong>${doc.issueDate || 'N/A'}</strong>
                        </div>
                        <div style="display:flex; justify-content:space-between; padding-bottom:0.5rem; border-bottom:1px solid var(--border-subtle); margin-bottom:0.5rem;">
                            <span style="color:var(--text-muted);">Expiry Date:</span>
                            <strong style="color:${doc.status === 'expiring' ? 'var(--color-warning)' : 'inherit'}">${doc.expiryDate || 'N/A'}</strong>
                        </div>
                        <div style="display:flex; justify-content:space-between;">
                            <span style="color:var(--text-muted);">Parsed Value:</span>
                            <strong style="color:var(--color-success); font-size:1.1rem;">${doc.amount ? '₹' + doc.amount.toLocaleString('en-IN') : 'N/A'}</strong>
                        </div>
                    </div>
                </div>

                <div>
                    <h4 style="margin-bottom:0.75rem; color:var(--brand-primary);"><i class="fa-solid fa-list-check"></i> OCR Field Schema</h4>
                    <div style="background:var(--bg-surface-elevated); padding:1.25rem; border-radius:14px; border:1px solid var(--border-subtle);">
                        ${metadataHtml || '<p style="color:var(--text-muted);">No custom key fields extracted.</p>'}
                    </div>

                    <div style="margin-top: 1rem; display:flex; gap:0.75rem;">
                        <button class="btn btn-primary btn-block btn-sm" onclick="alert('Simulated file download for ${doc.fileName || doc.title}');">
                            <i class="fa-solid fa-download"></i> Download Original File
                        </button>
                    </div>
                </div>
            </div>
        `;

        modal.classList.remove('hidden');
    }

    getCategoryIcon(category) {
        switch (category) {
            case 'Invoices & POs': return 'fa-solid fa-file-invoice-dollar';
            case 'Tax & Financials': return 'fa-solid fa-chart-line';
            case 'Licenses & Compliance': return 'fa-solid fa-certificate';
            case 'Contracts & Legal': return 'fa-solid fa-file-contract';
            case 'Identity & HR': return 'fa-solid fa-id-card';
            default: return 'fa-solid fa-file-lines';
        }
    }

    getStatusBadgeHtml(status, expiryDate) {
        if (status === 'expiring') {
            return `<span class="badge badge-warning"><i class="fa-solid fa-clock"></i> Expiring Soon</span>`;
        } else if (status === 'expired') {
            return `<span class="badge badge-danger"><i class="fa-solid fa-triangle-exclamation"></i> Expired</span>`;
        } else {
            return `<span class="badge badge-success"><i class="fa-solid fa-circle-check"></i> Verified</span>`;
        }
    }

    escapeHtml(str) {
        if (!str) return '';
        return String(str).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
    }
}
