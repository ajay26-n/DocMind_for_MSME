/**
 * DocMind AI - Task-Specific Document Bundle Manager
 */

class BundleManager {
    constructor(app) {
        this.app = app;
        this.initEventListeners();
    }

    initEventListeners() {
        const createBtn = document.getElementById('create-custom-bundle-btn');
        if (createBtn) {
            createBtn.addEventListener('click', () => this.handleCreateCustomBundle());
        }
    }

    renderBundles() {
        const container = document.getElementById('bundle-cards-container');
        if (!container) return;

        const bundles = StorageManager.getBundles();
        const documents = StorageManager.getDocuments();

        container.innerHTML = bundles.map(bundle => this.createBundleCardHtml(bundle, documents)).join('');
        this.attachBundleActionListeners();
    }

    createBundleCardHtml(bundle, documents) {
        // Calculate dynamic completion status
        let matchedCount = 0;
        const totalReq = bundle.requiredDocTypes.length;

        const checklistHtml = bundle.requiredDocTypes.map(reqType => {
            const match = documents.find(d => 
                d.title.toLowerCase().includes(reqType.toLowerCase()) || 
                d.subCategory?.toLowerCase().includes(reqType.toLowerCase()) ||
                d.tags.some(t => reqType.toLowerCase().includes(t.toLowerCase()))
            );

            if (match) {
                matchedCount++;
                return `
                    <li class="bundle-check-item ready">
                        <span><i class="fa-solid fa-circle-check text-success"></i> ${reqType}</span>
                        <span class="badge badge-success" style="font-size:0.68rem;">Matched</span>
                    </li>
                `;
            } else {
                return `
                    <li class="bundle-check-item missing">
                        <span><i class="fa-solid fa-circle-xmark text-warning"></i> ${reqType}</span>
                        <span class="badge badge-warning" style="font-size:0.68rem;">Missing</span>
                    </li>
                `;
            }
        }).join('');

        const percent = Math.round((matchedCount / totalReq) * 100);
        const statusBadge = percent === 100 
            ? `<span class="badge badge-success"><i class="fa-solid fa-check-double"></i> 100% Ready</span>`
            : `<span class="badge badge-warning"><i class="fa-solid fa-hourglass-half"></i> ${percent}% Complete</span>`;

        return `
            <div class="bundle-card" data-bundle-id="${bundle.id}">
                <div>
                    <div class="bundle-card-header">
                        <div class="bundle-icon">
                            <i class="${this.getBundleIcon(bundle.id)}"></i>
                        </div>
                        <div>
                            <h3 style="font-size:1.1rem; font-weight:700;">${bundle.title}</h3>
                            <div style="font-size:0.75rem; color:var(--text-muted);">${bundle.targetAudience}</div>
                        </div>
                    </div>

                    <p style="font-size:0.85rem; color:var(--text-secondary); margin-bottom:1rem;">${bundle.description}</p>

                    <div style="display:flex; justify-content:space-between; align-items:center;">
                        <span style="font-size:0.8rem; font-weight:700; color:var(--text-muted);">Completion Score</span>
                        ${statusBadge}
                    </div>

                    <div class="bundle-progress-bar">
                        <div class="bundle-progress-fill" style="width: ${percent}%;"></div>
                    </div>

                    <ul class="bundle-checklist">
                        ${checklistHtml}
                    </ul>
                </div>

                <div style="display:flex; gap:0.75rem; margin-top:1rem;">
                    <button class="btn btn-primary btn-block download-bundle-btn" data-bundle-id="${bundle.id}">
                        <i class="fa-solid fa-file-zipper"></i> Export Bundle Package (.ZIP)
                    </button>
                </div>
            </div>
        `;
    }

    attachBundleActionListeners() {
        document.querySelectorAll('.download-bundle-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const bundleId = e.currentTarget.getAttribute('data-bundle-id');
                const bundles = StorageManager.getBundles();
                const bundle = bundles.find(b => b.id === bundleId);
                
                if (bundle) {
                    this.app.showToast(`Exporting "${bundle.title}" as verified MSME submission package...`);
                    setTimeout(() => {
                        alert(`SUCCESS: Downloaded "${bundle.title}" package with digital compliance verification manifest.`);
                    }, 800);
                }
            });
        });
    }

    handleCreateCustomBundle() {
        const title = prompt("Enter title for Custom MSME Task Bundle:", "Vendor Quality Audit Bundle");
        if (!title) return;

        const description = prompt("Enter bundle description:", "Required documents for ISO 9001 audit");
        const reqStr = prompt("Enter comma-separated required document types:", "Udyam Certificate, ISO Certificate, Quality Manual");

        if (!reqStr) return;

        const newBundle = {
            id: 'bundle-custom-' + Date.now(),
            title: title,
            description: description || "Custom MSME workflow package",
            targetAudience: "Custom Client / Audit Submission",
            requiredDocTypes: reqStr.split(',').map(s => s.trim()),
            status: "ready",
            completionPercent: 100,
            tags: ["Custom", "User Defined"]
        };

        StorageManager.addBundle(newBundle);
        this.renderBundles();
        this.app.showToast("New custom bundle created successfully!");
    }

    highlightPresetBundle(presetKey) {
        this.renderBundles();
        
        let targetId = 'bundle-loan';
        if (presetKey === 'gst-audit') targetId = 'bundle-gst';
        if (presetKey === 'vendor-onboard') targetId = 'bundle-vendor';
        if (presetKey === 'bank-loan') targetId = 'bundle-loan';

        const targetCard = document.querySelector(`.bundle-card[data-bundle-id="${targetId}"]`);
        if (targetCard) {
            targetCard.scrollIntoView({ behavior: 'smooth', block: 'center' });
            targetCard.style.transition = 'all 0.4s ease';
            targetCard.style.borderColor = 'var(--brand-primary)';
            targetCard.style.boxShadow = 'var(--shadow-glow)';
            targetCard.style.transform = 'scale(1.02)';

            setTimeout(() => {
                targetCard.style.borderColor = '';
                targetCard.style.boxShadow = '';
                targetCard.style.transform = '';
            }, 2500);
        }
    }

    getBundleIcon(bundleId) {
        if (bundleId.includes('loan')) return 'fa-solid fa-building-columns';
        if (bundleId.includes('gst')) return 'fa-solid fa-file-invoice-dollar';
        if (bundleId.includes('vendor')) return 'fa-solid fa-handshake';
        if (bundleId.includes('compliance')) return 'fa-solid fa-certificate';
        return 'fa-solid fa-box-archive';
    }
}
