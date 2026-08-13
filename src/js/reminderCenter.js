/**
 * DocMind AI - Expiry Timeline & Compliance Renewal Information Center
 * (Document Management & Compliance Preparation Prototype)
 */

class ReminderCenter {
    constructor(app) {
        this.app = app;
        this.currentFilter = 'all';
        this.initEventListeners();
    }

    initEventListeners() {
        // Reminder Filter Buttons
        document.querySelectorAll('[data-reminder-filter]').forEach(btn => {
            btn.addEventListener('click', (e) => {
                document.querySelectorAll('[data-reminder-filter]').forEach(b => b.classList.remove('active'));
                e.currentTarget.classList.add('active');
                this.currentFilter = e.currentTarget.getAttribute('data-reminder-filter');
                this.renderReminders();
            });
        });

        // Send Expiry Summary Alert Button
        const sendBtn = document.getElementById('send-reminder-btn');
        if (sendBtn) {
            sendBtn.addEventListener('click', () => this.handleDispatchReminder());
        }
    }

    renderReminders() {
        const timeline = document.getElementById('reminder-timeline');
        if (!timeline) return;

        const documents = StorageManager.getDocuments();
        
        // Filter documents that have expiration dates
        let expiringDocs = documents.filter(d => d.expiryDate && d.expiryDate !== 'Permanent');

        // Calculate days remaining
        const now = new Date('2026-08-13');
        expiringDocs = expiringDocs.map(doc => {
            const exp = new Date(doc.expiryDate);
            const diffTime = exp - now;
            const daysLeft = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
            return { ...doc, daysLeft };
        }).sort((a, b) => a.daysLeft - b.daysLeft);

        // Apply Filter
        if (this.currentFilter === 'critical') {
            expiringDocs = expiringDocs.filter(d => d.daysLeft <= 15);
        } else if (this.currentFilter === 'upcoming') {
            expiringDocs = expiringDocs.filter(d => d.daysLeft <= 60 && d.daysLeft > 15);
        }

        if (expiringDocs.length === 0) {
            timeline.innerHTML = `
                <div style="background:var(--bg-surface); padding:2.5rem; border-radius:16px; text-align:center; border:1px solid var(--border-subtle);">
                    <i class="fa-solid fa-circle-check text-success" style="font-size:2.5rem; margin-bottom:0.75rem;"></i>
                    <h4>All MSME Licenses Active & Compliant</h4>
                    <p style="color:var(--text-muted); font-size:0.88rem;">No documents match the current expiry filter threshold.</p>
                </div>
            `;
            return;
        }

        timeline.innerHTML = expiringDocs.map(doc => this.createTimelineCardHtml(doc)).join('');
        this.attachRenewalInfoListeners();
    }

    createTimelineCardHtml(doc) {
        const isUrgent = doc.daysLeft <= 15;
        const isWarning = doc.daysLeft <= 45 && !isUrgent;
        const cardClass = isUrgent ? 'urgent' : (isWarning ? 'warning' : '');

        return `
            <div class="timeline-card ${cardClass}" data-doc-id="${doc.id}">
                <div class="timeline-date-badge">
                    <span class="timeline-date-days ${isUrgent ? 'text-danger' : 'text-warning'}">${doc.daysLeft > 0 ? doc.daysLeft : 0}</span>
                    <span class="timeline-date-label">Days Left</span>
                </div>

                <div style="flex:1;">
                    <div style="display:flex; align-items:center; gap:0.5rem; margin-bottom:0.2rem;">
                        <h4 style="font-size:1rem; font-weight:700;">${doc.title}</h4>
                        <span class="badge ${isUrgent ? 'badge-danger' : 'badge-warning'}" style="font-size:0.68rem;">
                            ${isUrgent ? 'URGENT RENEWAL' : 'UPCOMING EXPIRY'}
                        </span>
                    </div>
                    <div style="font-size:0.8rem; color:var(--text-muted);">
                        <i class="fa-solid fa-building-flag"></i> ${doc.vendorName} &nbsp;|&nbsp; 
                        <i class="fa-solid fa-calendar-xmark"></i> Current Expiry: <strong>${doc.expiryDate}</strong>
                    </div>
                </div>

                <div>
                    <button class="btn btn-sm btn-outline view-renewal-info-btn" data-doc-id="${doc.id}">
                        <i class="fa-solid fa-circle-info"></i> Renewal Information
                    </button>
                </div>
            </div>
        `;
    }

    attachRenewalInfoListeners() {
        document.querySelectorAll('.view-renewal-info-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const id = e.currentTarget.getAttribute('data-doc-id');
                this.showRenewalInfoModal(id);
            });
        });
    }

    showRenewalInfoModal(docId) {
        const docs = StorageManager.getDocuments();
        const doc = docs.find(d => d.id === docId);
        if (!doc) return;

        const modal = document.getElementById('renewal-modal');
        const modalBody = document.getElementById('renewal-modal-body');
        const modalTitle = document.getElementById('renewal-modal-title');

        if (!modal || !modalBody) return;

        modalTitle.innerHTML = `<i class="fa-solid fa-circle-info text-primary"></i> Renewal Information & Preparation: ${doc.title}`;

        const feeAmount = doc.amount || 12500;

        modalBody.innerHTML = `
            <div style="display:grid; grid-template-columns:1.2fr 1fr; gap:1.5rem;">
                <div>
                    <div style="background:var(--brand-gradient-soft); padding:1.25rem; border-radius:14px; border:1px solid var(--border-focus); margin-bottom:1.25rem;">
                        <span class="badge badge-info" style="margin-bottom:0.5rem;"><i class="fa-solid fa-circle-info"></i> Compliance Guidance & Checklist</span>
                        <h4 style="font-size:1.1rem; font-weight:700; margin-bottom:0.25rem;">${doc.title}</h4>
                        <p style="font-size:0.85rem; color:var(--text-secondary);">Issuing Authority: <strong>${doc.vendorName}</strong></p>
                    </div>

                    <div style="background:var(--bg-surface-elevated); padding:1.25rem; border-radius:14px; border:1px solid var(--border-subtle); margin-bottom:1.25rem;">
                        <h5 style="font-size:0.85rem; color:var(--text-muted); margin-bottom:0.75rem; text-transform:uppercase;">
                            <i class="fa-solid fa-clock-rotate-left"></i> Current Expiry Status:
                        </h5>
                        <div style="display:flex; justify-content:space-between; padding:0.4rem 0; border-bottom:1px solid var(--border-subtle); font-size:0.88rem;">
                            <span style="color:var(--text-muted);">Current Expiry Date:</span>
                            <strong style="color:var(--color-danger);">${doc.expiryDate}</strong>
                        </div>
                        <div style="display:flex; justify-content:space-between; padding:0.4rem 0; font-size:0.88rem;">
                            <span style="color:var(--text-muted);">Recommended Lead Time:</span>
                            <strong>Submit 30 Days Prior to Avoid Late Fee</strong>
                        </div>
                    </div>

                    <div style="background:var(--bg-surface-elevated); padding:1.25rem; border-radius:14px; border:1px solid var(--border-subtle);">
                        <h5 style="font-size:0.85rem; color:var(--text-muted); margin-bottom:0.75rem; text-transform:uppercase;">
                            <i class="fa-solid fa-paperclip"></i> Auto-Compiled Vault Checklist for Filing:
                        </h5>
                        <ul style="list-style:none; font-size:0.85rem;">
                            <li style="padding:0.3rem 0; color:var(--text-primary);"><i class="fa-solid fa-circle-check text-success"></i> Existing License File (<code>${doc.documentNumber}</code>)</li>
                            <li style="padding:0.3rem 0; color:var(--text-primary);"><i class="fa-solid fa-circle-check text-success"></i> Udyam MSME Certificate</li>
                            <li style="padding:0.3rem 0; color:var(--text-primary);"><i class="fa-solid fa-circle-check text-success"></i> MIDC Property Lease / Electricity Bill</li>
                            <li style="padding:0.3rem 0; color:var(--text-primary);"><i class="fa-solid fa-circle-check text-success"></i> Director Identity (PAN / Aadhaar)</li>
                        </ul>
                    </div>
                </div>

                <div>
                    <h4 style="margin-bottom:0.75rem; color:var(--brand-primary);"><i class="fa-solid fa-building-flag"></i> Renewal Filing Guidance</h4>
                    <div style="background:var(--bg-surface-elevated); padding:1.25rem; border-radius:14px; border:1px solid var(--border-subtle); margin-bottom:1.5rem;">
                        <div style="display:flex; justify-content:space-between; padding:0.5rem 0; border-bottom:1px solid var(--border-subtle); font-size:0.85rem;">
                            <span style="color:var(--text-muted);">Authority Portal:</span>
                            <strong>${doc.vendorName}</strong>
                        </div>
                        <div style="display:flex; justify-content:space-between; padding:0.5rem 0; border-bottom:1px solid var(--border-subtle); font-size:0.85rem;">
                            <span style="color:var(--text-muted);">Estimated Renewal Fee:</span>
                            <strong>₹${feeAmount.toLocaleString('en-IN')} (+ Applicable Taxes)</strong>
                        </div>
                        <div style="display:flex; justify-content:space-between; padding:0.5rem 0; font-size:0.85rem;">
                            <span style="color:var(--text-muted);">Filing Method:</span>
                            <strong>Official Authority Portal / CA Submission</strong>
                        </div>
                    </div>

                    <div style="background:var(--color-info-soft); border:1px solid var(--color-info); border-radius:12px; padding:1rem; margin-bottom:1.25rem; font-size:0.82rem; color:var(--text-primary);">
                        <i class="fa-solid fa-circle-info text-info"></i> <strong>DocMind Prototype Notice:</strong> DocMind tracks document compliance deadlines and compiles submission checklists. Official filings and fee payments must be completed on the authority's designated portal.
                    </div>

                    <div style="margin-top:1.25rem; display:flex; flex-direction:column; gap:0.5rem;">
                        <button class="btn btn-outline btn-block" onclick="alert('Exporting Renewal Preparation Checklist for ${doc.title}...');">
                            <i class="fa-solid fa-file-pdf"></i> Export Requirement Checklist (.PDF)
                        </button>
                        <button class="btn btn-ghost btn-block btn-sm" onclick="document.getElementById('renewal-modal').classList.add('hidden')">
                            Close Information
                        </button>
                    </div>
                </div>
            </div>
        `;

        modal.classList.remove('hidden');
    }

    async handleDispatchReminder() {
        const rawRecipient = document.getElementById('reminder-recipient')?.value || '+91 98765 43210';
        const channelRadio = document.querySelector('input[name="channel"]:checked')?.value || 'whatsapp';

        const documents = StorageManager.getDocuments();
        const now = new Date('2026-08-13');
        const expiringDocs = documents.filter(d => d.expiryDate && d.expiryDate !== 'Permanent')
            .map(doc => {
                const exp = new Date(doc.expiryDate);
                const diffTime = exp - now;
                const daysLeft = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
                return { ...doc, daysLeft };
            })
            .filter(d => d.daysLeft <= 60)
            .sort((a, b) => a.daysLeft - b.daysLeft);

        let docListText = '';
        if (expiringDocs.length > 0) {
            docListText = expiringDocs.map(d => `• *${d.title}* (${d.vendorName}): Expires on ${d.expiryDate} (${d.daysLeft > 0 ? d.daysLeft + ' days left' : 'EXPIRED'})`).join('\n');
        } else {
            docListText = '• All registered MSME licenses are currently active and compliant.';
        }

        const messageText = `⚠️ *DocMind MSME Compliance Expiry Alert*\n\nHello, here is your compliance & license renewal update:\n\n*Upcoming Deadlines:*\n${docListText}\n\nPlease review requirement checklists in your DocMind Vault to submit filings before the deadline.\n\n_Sent via DocMind Intelligent Vault_`;

        if (channelRadio === 'whatsapp') {
            const phoneNumber = rawRecipient.replace(/\D/g, '');
            if (!phoneNumber || phoneNumber.length < 7) {
                this.app.showToast('Please enter a valid phone number with country code (e.g. +91 9876543210)', 'warning');
                return;
            }

            this.app.showToast(`Connecting to DocMind Server for +${phoneNumber}...`);

            try {
                const res = await fetch('http://localhost:5000/api/reminders/send-whatsapp', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ recipient: phoneNumber, messageText })
                });

                const data = await res.json();
                if (data.success) {
                    this.app.showToast(`Dispatch Ready [${data.mode}]! Opening WhatsApp...`, 'success');
                    const targetUrl = data.waLink || `https://wa.me/${phoneNumber}?text=${encodeURIComponent(messageText)}`;
                    setTimeout(() => window.open(targetUrl, '_blank'), 400);
                } else {
                    throw new Error(data.error || 'Server dispatch error');
                }
            } catch (err) {
                console.log('[ReminderCenter] Backend server offline or unavailable. Using browser direct dispatch fallback.');
                const fallbackUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(messageText)}`;
                this.app.showToast(`Opening WhatsApp for +${phoneNumber}...`);
                setTimeout(() => window.open(fallbackUrl, '_blank'), 400);
            }
        } else if (channelRadio === 'email') {
            const emailMatch = rawRecipient.match(/[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/);
            const emailAddr = emailMatch ? emailMatch[0] : 'compliance@enterprise.com';
            
            this.app.showToast(`Dispatching email alert to ${emailAddr}...`);

            try {
                const res = await fetch('http://localhost:5000/api/reminders/send-email', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ recipient: emailAddr, subject: 'DocMind Compliance Expiry Alert', messageText })
                });

                const data = await res.json();
                if (data.success) {
                    this.app.showToast(`Email dispatched successfully [${data.mode}]`, 'success');
                }
            } catch (err) {
                const subject = encodeURIComponent('DocMind Compliance Expiry & Renewal Summary');
                const body = encodeURIComponent(messageText.replace(/\*/g, ''));
                const mailtoUrl = `mailto:${emailAddr}?subject=${subject}&body=${body}`;
                setTimeout(() => window.open(mailtoUrl, '_blank'), 400);
            }
        }
    }
}


