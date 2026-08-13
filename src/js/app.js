/**
 * DocMind AI - Main Application Controller
 */

class DocMindApp {
    constructor() {
        this.aiEngine = new AIEngine();
        this.vault = new DocumentVault(this);
        this.bundles = new BundleManager(this);
        this.reminders = new ReminderCenter(this);
        
        this.initTheme();
        this.initNavigation();
        this.initAIHandlers();
        this.initUploadModalHandlers();
        this.initDropZones();
        
        this.refreshAllViews();
    }

    /* ----------------------------------------------------------------------
       1. Theme Initialization & Management
       ---------------------------------------------------------------------- */
    initTheme() {
        const savedTheme = StorageManager.getTheme();
        document.documentElement.setAttribute('data-theme', savedTheme);
        this.updateThemeIcon(savedTheme);

        const themeBtn = document.getElementById('theme-toggle-btn');
        if (themeBtn) {
            themeBtn.addEventListener('click', () => {
                const current = document.documentElement.getAttribute('data-theme');
                const next = current === 'dark' ? 'light' : 'dark';
                document.documentElement.setAttribute('data-theme', next);
                StorageManager.setTheme(next);
                this.updateThemeIcon(next);
            });
        }
    }

    updateThemeIcon(theme) {
        const btn = document.getElementById('theme-toggle-btn');
        if (btn) {
            btn.innerHTML = theme === 'dark' ? '<i class="fa-solid fa-sun"></i>' : '<i class="fa-solid fa-moon"></i>';
        }
    }

    /* ----------------------------------------------------------------------
       2. Navigation & View Switcher
       ---------------------------------------------------------------------- */
    initNavigation() {
        document.querySelectorAll('.nav-item').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const targetView = e.currentTarget.getAttribute('data-view');
                this.switchView(targetView);
            });
        });

        // Quick Preset Sidebar Buttons
        document.querySelectorAll('.nav-preset-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const preset = e.currentTarget.getAttribute('data-preset');
                this.switchView('bundles');
                setTimeout(() => {
                    this.bundles.highlightPresetBundle(preset);
                }, 100);
            });
        });

        // Mobile Menu Toggle
        const menuBtn = document.getElementById('mobile-menu-toggle');
        if (menuBtn) {
            menuBtn.addEventListener('click', () => {
                document.querySelector('.sidebar').classList.toggle('mobile-open');
            });
        }
    }

    switchView(viewName) {
        // Update Sidebar active state
        document.querySelectorAll('.nav-item').forEach(btn => {
            if (btn.getAttribute('data-view') === viewName) {
                btn.classList.add('active');
            } else {
                btn.classList.remove('active');
            }
        });

        // Update View Panels
        document.querySelectorAll('.view-panel').forEach(panel => panel.classList.remove('active'));
        
        const targetPanel = document.getElementById(`view-${viewName}`);
        if (targetPanel) {
            targetPanel.classList.add('active');
        }

        // Update Page Title
        const titleMap = {
            'dashboard': 'Dashboard & AI Copilot',
            'vault': 'MSME Document Vault',
            'bundles': 'Task-Specific AI Document Bundler',
            'reminders': 'Compliance & Expiry Reminder Timeline'
        };
        const titleElem = document.getElementById('page-title');
        if (titleElem) titleElem.textContent = titleMap[viewName] || 'DocMind AI';

        // Refresh views
        if (viewName === 'vault') this.vault.renderVault();
        if (viewName === 'bundles') this.bundles.renderBundles();
        if (viewName === 'reminders') this.reminders.renderReminders();
    }

    /* ----------------------------------------------------------------------
       3. AI Query Engine & Prompt Handler
       ---------------------------------------------------------------------- */
    initAIHandlers() {
        const input = document.getElementById('ai-query-input');
        const submitBtn = document.getElementById('ai-submit-btn');

        const runAI = () => {
            const query = input?.value.trim();
            if (!query) return;

            const docs = StorageManager.getDocuments();
            const bundles = StorageManager.getBundles();

            const result = this.aiEngine.processQuery(query, docs, bundles);
            this.renderAIResponse(result);
        };

        if (submitBtn) submitBtn.addEventListener('click', runAI);
        if (input) {
            input.addEventListener('keyup', (e) => {
                if (e.key === 'Enter') runAI();
            });
        }

        // Prompt Chips Click Listener
        document.querySelectorAll('.prompt-chip').forEach(chip => {
            chip.addEventListener('click', (e) => {
                const prompt = e.currentTarget.getAttribute('data-prompt');
                if (input) input.value = prompt;
                runAI();
            });
        });
    }

    renderAIResponse(result) {
        const responseArea = document.getElementById('ai-response-area');
        if (!responseArea) return;

        let docsListHtml = '';
        if (result.matchedDocuments && result.matchedDocuments.length > 0) {
            docsListHtml = `
                <div style="margin-top: 1rem; background: var(--bg-surface-elevated); padding: 1rem; border-radius: 12px;">
                    <h5 style="font-size: 0.82rem; color: var(--text-muted); margin-bottom: 0.5rem; text-transform: uppercase;">
                        <i class="fa-solid fa-paperclip"></i> Relevant Vault Records (${result.matchedDocuments.length}):
                    </h5>
                    <div style="display: flex; gap: 0.5rem; flex-wrap: wrap;">
                        ${result.matchedDocuments.slice(0, 4).map(d => `
                            <span class="badge badge-info" style="font-size: 0.8rem; padding: 0.3rem 0.65rem;">
                                <i class="fa-solid fa-file"></i> ${d.title}
                            </span>
                        `).join('')}
                    </div>
                </div>
            `;
        }

        let checklistHtml = '';
        if (result.checklist) {
            checklistHtml = `
                <div style="margin-top: 1rem;">
                    <ul class="bundle-checklist">
                        ${result.checklist.map(item => `
                            <li class="bundle-check-item ready">
                                <span><i class="fa-solid fa-circle-check text-success"></i> ${item.name}</span>
                                <span class="badge badge-success" style="font-size:0.7rem;">${item.info}</span>
                            </li>
                        `).join('')}
                    </ul>
                </div>
            `;
        }

        responseArea.innerHTML = `
            <div class="ai-response-header">
                <div class="ai-title">
                    <i class="fa-solid fa-brain"></i> ${result.title}
                </div>
                <span class="badge ${result.badgeClass}">${result.badgeText}</span>
            </div>
            
            <p style="font-size: 0.95rem; color: var(--text-primary); line-height: 1.6;">
                ${result.markdownText}
            </p>

            ${checklistHtml}
            ${docsListHtml}

            <div style="margin-top: 1.25rem; display: flex; gap: 0.75rem; align-items: center;">
                <button class="btn btn-primary btn-sm" id="ai-action-btn">
                    ${result.actionButtonText}
                </button>
                <button class="btn btn-ghost btn-sm" onclick="document.getElementById('ai-response-area').classList.add('hidden')">
                    Dismiss Response
                </button>
            </div>
        `;

        responseArea.classList.remove('hidden');

        // Attach action button handler
        const actionBtn = document.getElementById('ai-action-btn');
        if (actionBtn) {
            actionBtn.addEventListener('click', () => {
                if (result.actionType === 'download_bundle') {
                    this.showToast("Downloading verified Bank Loan Bundle...");
                } else if (result.actionType === 'filter_vault') {
                    this.switchView('vault');
                    if (result.filterCategory) {
                        const select = document.getElementById('vault-category-select');
                        if (select) select.value = result.filterCategory;
                        this.vault.renderVault();
                    }
                } else if (result.actionType === 'open_reminders') {
                    this.switchView('reminders');
                } else if (result.actionType === 'open_bundles') {
                    this.switchView('bundles');
                }
            });
        }
    }

    /* ----------------------------------------------------------------------
       4. Upload Modal & File Dropper Handlers
       ---------------------------------------------------------------------- */
    initUploadModalHandlers() {
        const openBtn = document.getElementById('open-upload-modal-btn');
        const modal = document.getElementById('upload-modal');
        const form = document.getElementById('upload-doc-form');

        if (openBtn) {
            openBtn.addEventListener('click', () => {
                modal.classList.remove('hidden');
            });
        }

        document.querySelectorAll('[data-close-modal]').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const targetId = e.currentTarget.getAttribute('data-close-modal');
                document.getElementById(targetId)?.classList.add('hidden');
            });
        });

        if (form) {
            form.addEventListener('submit', (e) => {
                e.preventDefault();
                this.handleDocSubmit();
            });
        }
    }

    initDropZones() {
        const quickZone = document.getElementById('quick-drop-zone');
        const modalZone = document.getElementById('modal-drop-zone');
        const quickInput = document.getElementById('quick-file-input');
        const modalInput = document.getElementById('modal-file-input');

        const setupZone = (zone, input) => {
            if (!zone) return;
            zone.addEventListener('dragover', (e) => {
                e.preventDefault();
                zone.classList.add('dragover');
            });
            zone.addEventListener('dragleave', () => zone.classList.remove('dragover'));
            zone.addEventListener('drop', (e) => {
                e.preventDefault();
                zone.classList.remove('dragover');
                if (e.dataTransfer.files.length > 0) {
                    this.simulateAiFileParse(e.dataTransfer.files[0]);
                }
            });
            if (input) {
                input.addEventListener('change', () => {
                    if (input.files.length > 0) {
                        this.simulateAiFileParse(input.files[0]);
                    }
                });
            }
        };

        setupZone(quickZone, quickInput);
        setupZone(modalZone, modalInput);
    }

    simulateAiFileParse(file) {
        this.showToast(`AI Engine parsing document "${file.name}"...`);
        
        const fileName = file.name.toLowerCase();
        
        // Intelligent Document Field Extractor Heuristics
        let category = "Invoices & POs";
        let docNumber = "DOC-2026-" + Math.floor(1000 + Math.random() * 9000);
        let vendor = "Extracted Enterprise Ltd";
        let issueDate = "2026-07-15";
        let expiryDate = "Permanent";
        let amount = 0;
        let tags = ["AI Extracted", "MSME"];

        if (fileName.includes("gstr") || fileName.includes("gst")) {
            category = "Tax & Financials";
            docNumber = "27AAACA0000A1Z5-2026-06";
            vendor = "Goods & Services Tax Network (GSTN)";
            issueDate = "2026-07-20";
            expiryDate = "2026-08-20";
            amount = 142500;
            tags = ["GST", "GSTR-3B", "Tax Return", "Q1", "Compliance"];
        } else if (fileName.includes("udyam") || fileName.includes("msme")) {
            category = "Licenses & Compliance";
            docNumber = "UDYAM-MH-12-0098412";
            vendor = "Ministry of MSME, Govt of India";
            issueDate = "2022-04-10";
            expiryDate = "Permanent";
            amount = 0;
            tags = ["Udyam", "MSME Certificate", "Government", "Enterprise"];
        } else if (fileName.includes("trade") || fileName.includes("license") || fileName.includes("bmc")) {
            category = "Licenses & Compliance";
            docNumber = "BMC-TL-2025-9941";
            vendor = "Brihanmumbai Municipal Corporation";
            issueDate = "2025-09-01";
            expiryDate = "2026-08-31"; // Expiring soon
            amount = 12500;
            tags = ["Trade License", "BMC", "Municipal", "Compliance"];
        } else if (fileName.includes("invoice") || fileName.includes("inv") || fileName.includes("bill")) {
            category = "Invoices & POs";
            docNumber = "INV-2026-0894";
            vendor = "Precision Auto Components Ltd";
            issueDate = "2026-07-18";
            expiryDate = "2026-08-18";
            amount = 384000;
            tags = ["Invoice", "Sales", "GST Invoice"];
        } else if (fileName.includes("bank") || fileName.includes("statement") || fileName.includes("hdfc")) {
            category = "Tax & Financials";
            docNumber = "HDFC-CA-50200088914";
            vendor = "HDFC Bank Ltd";
            issueDate = "2026-07-01";
            expiryDate = "Permanent";
            amount = 9840000;
            tags = ["Bank Statement", "HDFC", "Current Account", "Bank Loan"];
        } else if (fileName.includes("pan") || fileName.includes("aadhaar") || fileName.includes("kyc")) {
            category = "Identity & HR";
            docNumber = "ABCDE1234F / XXXX-XXXX-1098";
            vendor = "Income Tax Dept / UIDAI";
            issueDate = "2018-01-01";
            expiryDate = "Permanent";
            amount = 0;
            tags = ["Director KYC", "PAN", "Aadhaar", "Identity"];
        }

        setTimeout(() => {
            const titleInput = document.getElementById('doc-title-input');
            const categorySelect = document.getElementById('doc-category-input');
            const numInput = document.getElementById('doc-num-input');
            const vendorInput = document.getElementById('doc-vendor-input');
            const issueInput = document.getElementById('doc-issue-input');
            const expiryInput = document.getElementById('doc-expiry-input');
            const amountInput = document.getElementById('doc-amount-input');
            const tagsInput = document.getElementById('doc-tags-input');

            if (titleInput) titleInput.value = file.name.replace(/\.[^/.]+$/, "");
            if (categorySelect) categorySelect.value = category;
            if (numInput) numInput.value = docNumber;
            if (vendorInput) vendorInput.value = vendor;
            if (issueInput) issueInput.value = issueDate;
            if (expiryInput && expiryDate !== "Permanent") expiryInput.value = expiryDate;
            if (amountInput) amountInput.value = amount;
            if (tagsInput) tagsInput.value = tags.join(", ");

            document.getElementById('upload-modal')?.classList.remove('hidden');
            this.showToast("AI Field extraction completed! Review data before saving to vault.");
        }, 600);
    }

    handleDocSubmit() {
        const title = document.getElementById('doc-title-input').value;
        const category = document.getElementById('doc-category-input').value;
        const docNum = document.getElementById('doc-num-input').value;
        const vendor = document.getElementById('doc-vendor-input').value || "Self / Authority";
        const issueDate = document.getElementById('doc-issue-input').value || "2026-08-01";
        const expiryDate = document.getElementById('doc-expiry-input').value || "Permanent";
        const amount = parseFloat(document.getElementById('doc-amount-input').value) || 0;
        const tagsStr = document.getElementById('doc-tags-input').value || "MSME, AI";

        const newDoc = {
            id: 'doc-' + Date.now(),
            title: title,
            category: category,
            subCategory: category,
            documentNumber: docNum,
            vendorName: vendor,
            issueDate: issueDate,
            expiryDate: expiryDate,
            amount: amount,
            status: "active",
            verificationStatus: "Verified by DocMind AI",
            tags: tagsStr.split(',').map(t => t.trim()),
            fileType: "pdf",
            fileName: title.toLowerCase().replace(/\s+/g, '_') + '.pdf',
            extractedMetadata: {
                "Document No": docNum,
                "Vendor": vendor,
                "Parsed Amount": "₹" + amount.toLocaleString('en-IN')
            }
        };

        StorageManager.addDocument(newDoc);
        document.getElementById('upload-modal').classList.add('hidden');
        document.getElementById('upload-doc-form').reset();
        
        this.refreshAllViews();
        this.showToast(`Document "${title}" saved to MSME vault.`);
    }

    /* ----------------------------------------------------------------------
       5. Stats Calculation & Views Refresh
       ---------------------------------------------------------------------- */
    refreshAllViews() {
        const documents = StorageManager.getDocuments();

        // Update Nav Count Badges
        const docCountElem = document.getElementById('nav-doc-count');
        if (docCountElem) docCountElem.textContent = documents.length;

        const expiringCount = documents.filter(d => d.status === 'expiring').length;
        const expiringElem = document.getElementById('expiring-count');
        if (expiringElem) expiringElem.textContent = `${expiringCount} Docs`;

        // Update Dashboard Stats
        const totalDocsElem = document.getElementById('stat-total-docs');
        if (totalDocsElem) totalDocsElem.textContent = documents.length;

        const totalInvoiceVal = documents.reduce((acc, curr) => acc + (curr.amount || 0), 0);
        const invoiceValElem = document.getElementById('stat-invoice-val');
        if (invoiceValElem) invoiceValElem.textContent = `₹${totalInvoiceVal.toLocaleString('en-IN')}`;

        const totalTaxVal = documents.reduce((acc, curr) => acc + (curr.taxPaid || 0), 0);
        const taxValElem = document.getElementById('stat-tax-val');
        if (taxValElem) taxValElem.textContent = `Tax Component: ₹${totalTaxVal.toLocaleString('en-IN')}`;

        const expiringStatElem = document.getElementById('stat-expiring');
        if (expiringStatElem) expiringStatElem.textContent = expiringCount;

        // Render Recent Docs Table on Dashboard
        this.renderRecentDocsTable(documents);

        // Refresh Active Views
        this.vault.renderVault();
    }

    renderRecentDocsTable(documents) {
        const tbody = document.getElementById('recent-docs-tbody');
        if (!tbody) return;

        const recent = documents.slice(0, 5);

        tbody.innerHTML = recent.map(doc => `
            <tr>
                <td>
                    <strong style="color:var(--text-primary);">${this.escapeHtml(doc.title)}</strong>
                    <div style="font-size:0.75rem; color:var(--text-muted);">${doc.fileName || 'Document PDF'}</div>
                </td>
                <td><span class="badge badge-info">${doc.category}</span></td>
                <td><code>${this.escapeHtml(doc.documentNumber || 'N/A')}</code></td>
                <td>
                    ${doc.status === 'expiring' 
                        ? `<span class="badge badge-warning"><i class="fa-solid fa-clock"></i> Expiring Soon</span>`
                        : `<span class="badge badge-success"><i class="fa-solid fa-check"></i> Verified</span>`}
                </td>
                <td>
                    <button class="btn btn-sm btn-ghost view-doc-btn" data-doc-id="${doc.id}">
                        <i class="fa-solid fa-eye"></i> View AI
                    </button>
                </td>
            </tr>
        `).join('');

        // Attach listeners
        tbody.querySelectorAll('.view-doc-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const id = e.currentTarget.getAttribute('data-doc-id');
                this.vault.showDocDetailModal(id);
            });
        });
    }

    showToast(message) {
        const container = document.getElementById('toast-container');
        if (!container) return;

        const toast = document.createElement('div');
        toast.className = 'toast';
        toast.innerHTML = `<i class="fa-solid fa-circle-check text-primary"></i> <span>${message}</span>`;
        
        container.appendChild(toast);

        setTimeout(() => {
            toast.remove();
        }, 3000);
    }

    escapeHtml(str) {
        if (!str) return '';
        return String(str).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
    }
}

// Initialize application on DOM content loaded
document.addEventListener('DOMContentLoaded', () => {
    window.app = new DocMindApp();
});
