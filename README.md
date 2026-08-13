# DocMind AI - Intelligent Digital Identity & Document Assistant for MSMEs

> **Transforming static business document storage into an interactive, context-aware AI assistant tailored for Micro, Small, and Medium Enterprises (MSMEs).**

---

## Overview

DocMind AI goes beyond traditional cloud storage platforms. Instead of manually navigating nested folders, MSME owners, accountants, and procurement leads can interact with their business documents in plain natural language—such as *"Prepare documents for a bank loan"*, *"Collect all GST-related documents"*, or *"Which licenses are expiring soon?"*.

The platform automatically classifies business records, parses key metadata (GSTIN, dates, amounts, renewal deadlines), alerts about regulatory expirations, and compiles verified task-specific document packages (e.g., Bank Loan bundles, GST Audit packs, Vendor Onboarding bundles).

---

## Key Features

### 1. AI Natural Language Copilot & Intent Engine
- **Conversational Queries**: Responds directly to commands like *"Prepare documents for a bank loan"*, *"Collect GST returns"*, *"Show licenses expiring soon"*, and *"Show invoices from last month"*.
- **Quick Prompt Chips**: One-click execution for high-frequency commands.
- **Dynamic Response Cards**: Generates real-time action widgets, document checklists, readiness scores, and instant action triggers.

### 2. MSME Document Vault & Automated Classification
- **Categorized Management**:
  - **Invoices & POs**: Tax Invoices, Purchase Bills, E-way Bills, Supplier POs.
  - **Tax & Financials**: GSTR-3B, GSTR-1, Audited Balance Sheets, CA Audit Reports, Bank Statements.
  - **Licenses & Compliance**: Udyam Registration, Municipal Trade License, FSSAI, ISO Clearance.
  - **Contracts & Legal**: Property Lease Agreements, Vendor MoUs, Partnership Deeds.
  - **Identity & HR**: Director PAN/Aadhaar, Incorporation Certificates, Staff Payroll.
- **AI Metadata Extraction**: Extracts GSTINs, issue/expiry dates, parsed invoice amounts, tax components, and verification status.

### 3. Task-Specific AI Document Bundling
- Preset compilation workflows for MSME operational milestones:
  - **Bank Business Loan Package** (Udyam + 6-mo Bank Statements + ITR + CA Audit Report + GST Cert)
  - **Annual GST Audit & Tax Credit Pack** (Sales/Purchase Invoices + GSTR-3B filings)
  - **Enterprise Vendor Onboarding Pack** (GST Registration + PAN + Cancelled Cheque + Udyam)
  - **Municipal & Safety License Renewal Pack** (Trade License + FSSAI + Property Lease)
- **Readiness Scoring**: Real-time completion progress indicator (e.g. 100% Ready vs 75% Action Needed).
- **Package Export**: One-click export simulation for verified `.ZIP` bundles.

### 4. Compliance Expiry & Renewal Reminder Center
- **Timeline Alert Board**: Categorizes upcoming expirations into Urgent (<15 Days) and Upcoming (<60 Days).
- **Automated Dispatch**: Simulates dispatching reminder alerts via WhatsApp and Email directly to Chartered Accountants or Compliance Officers.

---

## File Structure

```
DocMind/
├── index.html                  # HTML5 Entry point with responsive layout & web fonts
├── package.json                # Dependencies & backend start scripts
├── .env.example                # Environment configuration template
├── README.md                   # Documentation & feature usage guide
├── server/                     # Node.js Express Backend Service
│   ├── index.js                # Express app entry point & port configuration
│   ├── routes/
│   │   └── reminderRoutes.js   # REST endpoints for WhatsApp, Email & Cron triggers
│   └── services/
│       ├── whatsappService.js  # Twilio WhatsApp API & wa.me fallback generator
│       ├── emailService.js     # Nodemailer email alert dispatcher
│       └── cronScheduler.js    # Automated daily document expiry audit scanner
└── src/
    ├── css/
    │   └── main.css            # Custom CSS design system: Variables, glassmorphism, animations
    └── js/
        ├── app.js              # Main application controller & event coordinator
        ├── aiEngine.js         # Natural Language Intent Parser & AI Response Generator
        ├── bundleManager.js    # Task-specific document bundle engine & completion calculator
        ├── documentVault.js    # Vault grid/table renderer, search filters & OCR inspector modal
        ├── mockData.js         # Initial realistic MSME documents & bundle templates
        ├── reminderCenter.js   # Expiry timeline calculator & notification dispatcher
        └── storage.js          # LocalStorage persistence manager
```

---

## How to Run

### 1. Launch Front-End UI
Open `index.html` directly in any web browser, or serve statically:
```bash
npx serve .
```

### 2. Launch Node.js Backend Server (Optional)
To enable server-managed WhatsApp/Email alert dispatches and automated cron audits:
```bash
npm install
npm run start
```
* The backend server runs on `http://localhost:5000`.
* API Health Check: `http://localhost:5000/api/health`
* Reminder Engine Status: `http://localhost:5000/api/reminders/status`

