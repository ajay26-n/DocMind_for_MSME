/**
 * DocMind AI - Natural Language Intent Parser & Conversational Copilot Engine
 */

class AIEngine {
    constructor() {
        this.intents = [
            {
                id: 'bank_loan',
                triggers: ['bank loan', 'loan', 'loan application', 'credit application', 'sidbi loan', 'bank bundle', 'prepare documents for a bank loan'],
                handler: this.handleBankLoanIntent.bind(this)
            },
            {
                id: 'gst_documents',
                triggers: ['gst', 'gstr-3b', 'gstr', 'tax', 'tax filings', 'gst returns', 'collect all gst-related documents', 'gst audit'],
                handler: this.handleGSTIntent.bind(this)
            },
            {
                id: 'expiring_licenses',
                triggers: ['expiring', 'licenses', 'expiry', 'renew', 'renewal', 'show licenses expiring soon', 'expired', 'compliance alert'],
                handler: this.handleExpiringLicensesIntent.bind(this)
            },
            {
                id: 'invoices_summary',
                triggers: ['invoice', 'invoices', 'sales', 'purchase order', 'show invoices from last month', 'bills', 'billing'],
                handler: this.handleInvoicesIntent.bind(this)
            },
            {
                id: 'vendor_onboard',
                triggers: ['vendor', 'onboarding', 'vendor onboarding', 'prepare vendor onboarding pack', 'supplier registration'],
                handler: this.handleVendorIntent.bind(this)
            }
        ];
    }

    /**
     * Parse natural language prompt and execute intent handler
     */
    processQuery(queryText, documents, bundles) {
        const cleanedQuery = queryText.toLowerCase().trim();
        
        // Find matching intent
        for (const intent of this.intents) {
            if (intent.triggers.some(trigger => cleanedQuery.includes(trigger))) {
                return intent.handler(queryText, documents, bundles);
            }
        }

        // Fallback to Fuzzy Deep Search
        return this.handleSearchFallback(queryText, documents);
    }

    /**
     * INTENT 1: Bank Loan Application Package Intent
     */
    handleBankLoanIntent(queryText, documents, bundles) {
        const loanBundle = bundles.find(b => b.id === 'bundle-loan') || bundles[0];
        
        // Match documents present in vault
        const matchingDocs = documents.filter(d => 
            d.tags.includes('Bank Loan') || 
            d.category === 'Tax & Financials' || 
            d.category === 'Licenses & Compliance'
        );

        return {
            intentId: 'bank_loan',
            title: 'AI Bank Loan Package Assistant',
            badgeText: 'Task Bundle Prepared',
            badgeClass: 'badge-success',
            markdownText: `I have analyzed your MSME repository and compiled the **Bank Business Loan Application Bundle** for commercial credit submission (e.g. SBI, HDFC, SIDBI).`,
            progressPercent: 100,
            checklist: [
                { name: "Udyam Registration Certificate", status: "ready", info: "UDYAM-MH-12-0098412" },
                { name: "6-Month Current Account Bank Statement", status: "ready", info: "HDFC Acc #50200088914" },
                { name: "Audited Balance Sheet & P&L (FY 2025-26)", status: "ready", info: "UDIN Verified CA Audit" },
                { name: "GSTR-3B Tax Return Filings", status: "ready", info: "Q1 FY 2026-27 Filed" },
                { name: "Director Identity & KYC (PAN/Aadhaar)", status: "ready", info: "e-KYC Verified" }
            ],
            matchedDocuments: matchingDocs,
            actionButtonText: "Download Loan Zip Bundle",
            actionType: "download_bundle",
            bundleId: "bundle-loan"
        };
    }

    /**
     * INTENT 2: GST & Tax Documents Intent
     */
    handleGSTIntent(queryText, documents, bundles) {
        const gstDocs = documents.filter(d => 
            d.tags.some(t => t.toLowerCase().includes('gst')) || 
            d.category === 'Tax & Financials' ||
            (d.extractedMetadata && d.extractedMetadata['GSTIN'])
        );

        const totalTaxPaid = gstDocs.reduce((acc, curr) => acc + (curr.taxPaid || 0), 0);
        const totalTaxable = gstDocs.reduce((acc, curr) => acc + (curr.amount || 0), 0);

        return {
            intentId: 'gst_documents',
            title: 'AI GST & Tax Document Collector',
            badgeText: `${gstDocs.length} Records Found`,
            badgeClass: 'badge-info',
            markdownText: `Collected all **GST-related filings, tax invoices, and returns**. Extracted total GST tax component of **₹${totalTaxPaid.toLocaleString('en-IN')}** across taxable value of **₹${totalTaxable.toLocaleString('en-IN')}**.`,
            summaryStats: [
                { label: 'GST Filings', value: `${gstDocs.length} Records` },
                { label: 'Total Tax Paid', value: `₹${totalTaxPaid.toLocaleString('en-IN')}` },
                { label: 'Primary GSTIN', value: '27AAACA0000A1Z5' }
            ],
            matchedDocuments: gstDocs,
            actionButtonText: "Open Filtered Vault View",
            actionType: "filter_vault",
            filterCategory: "Tax & Financials"
        };
    }

    /**
     * INTENT 3: Expiring Licenses Intent
     */
    handleExpiringLicensesIntent(queryText, documents, bundles) {
        const expiringDocs = documents.filter(d => 
            d.status === 'expiring' || d.status === 'expired' || 
            (d.expiryDate && d.expiryDate !== 'Permanent' && this.getDaysUntilExpiry(d.expiryDate) < 60)
        );

        return {
            intentId: 'expiring_licenses',
            title: 'AI Compliance & License Expiry Alert',
            badgeText: `${expiringDocs.length} Urgent Reminders`,
            badgeClass: 'badge-warning',
            markdownText: `Scanned regulatory certificates. Found **${expiringDocs.length} critical licenses** expiring soon:`,
            checklist: expiringDocs.map(d => ({
                name: d.title,
                status: d.status === 'expiring' ? 'warning' : 'danger',
                info: `Expires: ${d.expiryDate} (${this.getDaysUntilExpiry(d.expiryDate)} days left)`
            })),
            matchedDocuments: expiringDocs,
            actionButtonText: "Dispatch Renewal Reminder to CA",
            actionType: "open_reminders"
        };
    }

    /**
     * INTENT 4: Invoices Summary Intent
     */
    handleInvoicesIntent(queryText, documents, bundles) {
        const invoiceDocs = documents.filter(d => 
            d.category === 'Invoices & POs' || 
            d.tags.includes('Invoice') || 
            d.tags.includes('PO')
        );

        const totalValue = invoiceDocs.reduce((acc, curr) => acc + (curr.amount || 0), 0);

        return {
            intentId: 'invoices_summary',
            title: 'AI Invoices & Purchase Orders Summary',
            badgeText: `Total Value: ₹${totalValue.toLocaleString('en-IN')}`,
            badgeClass: 'badge-success',
            markdownText: `Retrieved **${invoiceDocs.length} Sales Invoices & Purchase Orders** from recent operations. Extracted total trade volume of **₹${totalValue.toLocaleString('en-IN')}**.`,
            matchedDocuments: invoiceDocs,
            actionButtonText: "View Invoice Line Items",
            actionType: "filter_vault",
            filterCategory: "Invoices & POs"
        };
    }

    /**
     * INTENT 5: Vendor Onboarding Intent
     */
    handleVendorIntent(queryText, documents, bundles) {
        const vendorDocs = documents.filter(d => 
            d.tags.includes('Udyam') || 
            d.tags.includes('Trade License') || 
            d.tags.includes('PAN') || 
            d.tags.includes('Bank Statement')
        );

        return {
            intentId: 'vendor_onboard',
            title: 'Enterprise Vendor Onboarding Assistant',
            badgeText: 'Package 75% Complete',
            badgeClass: 'badge-warning',
            markdownText: `Compiled **Vendor Registration Pack** for PSU and Corporate client onboarding. Note: BMC Trade License requires renewal before client submission.`,
            matchedDocuments: vendorDocs,
            actionButtonText: "View Vendor Bundle",
            actionType: "open_bundles"
        };
    }

    /**
     * Fallback Search Query Handler
     */
    handleSearchFallback(queryText, documents) {
        const q = queryText.toLowerCase();
        const results = documents.filter(d => 
            d.title.toLowerCase().includes(q) ||
            d.vendorName.toLowerCase().includes(q) ||
            d.category.toLowerCase().includes(q) ||
            d.documentNumber.toLowerCase().includes(q) ||
            d.tags.some(t => t.toLowerCase().includes(q))
        );

        return {
            intentId: 'search_fallback',
            title: `DocMind Search Results for "${queryText}"`,
            badgeText: `${results.length} Matches Found`,
            badgeClass: results.length > 0 ? 'badge-primary' : 'badge-danger',
            markdownText: results.length > 0 
                ? `Found **${results.length} documents** matching your natural language query in the MSME vault.`
                : `No exact document matched "${queryText}". Try asking for *"Bank Loan Bundle"*, *"GST documents"*, or *"Expiring licenses"*!`,
            matchedDocuments: results,
            actionButtonText: "View in Vault",
            actionType: "filter_vault"
        };
    }

    /**
     * Helper to compute days until expiry
     */
    getDaysUntilExpiry(expiryDateStr) {
        if (!expiryDateStr || expiryDateStr === 'Permanent') return 999;
        const now = new Date('2026-08-13'); // Fixed current app date
        const exp = new Date(expiryDateStr);
        const diffTime = exp - now;
        return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    }
}
