/**
 * DocMind AI - MSME Enterprise Initial Documents & Workflow Mock Data
 */

const INITIAL_MSME_DOCUMENTS = [
    {
        id: "doc-101",
        title: "GST Return GSTR-3B (Q1 FY 2026-27)",
        category: "Tax & Financials",
        subCategory: "GST Returns",
        documentNumber: "27AAACA0000A1Z5-2026-06",
        vendorName: "Goods & Services Tax Network (GSTN)",
        issueDate: "2026-07-20",
        expiryDate: "2026-08-20", // Filing due date
        amount: 142500,
        taxPaid: 25650,
        status: "active",
        verificationStatus: "Verified by GST Portal",
        tags: ["GST", "GSTR-3B", "Tax Filing", "Q1", "Compliance"],
        fileType: "pdf",
        fileName: "GSTR3B_Q1_2026.pdf",
        fileSize: "1.4 MB",
        extractedMetadata: {
            "GSTIN": "27AAACA0000A1Z5",
            "ARN": "AA2707260192841",
            "Filing Date": "20-07-2026",
            "Total Taxable Value": "₹1,42,500.00",
            "CGST Paid": "₹12,825.00",
            "SGST Paid": "₹12,825.00",
            "Input Tax Credit Claimed": "₹18,400.00"
        }
    },
    {
        id: "doc-102",
        title: "Udyam MSME Registration Certificate",
        category: "Licenses & Compliance",
        subCategory: "Government Registration",
        documentNumber: "UDYAM-MH-12-0098412",
        vendorName: "Ministry of Micro, Small & Medium Enterprises",
        issueDate: "2022-04-10",
        expiryDate: "Permanent", // Lifetime validity
        amount: 0,
        status: "active",
        verificationStatus: "Active Udyam Verified",
        tags: ["Udyam", "MSME", "Government", "Registration", "Enterprise"],
        fileType: "pdf",
        fileName: "Udyam_Registration_Apex.pdf",
        fileSize: "840 KB",
        extractedMetadata: {
            "Udyam Reg No": "UDYAM-MH-12-0098412",
            "Enterprise Name": "Apex Metalworks Enterprise",
            "Enterprise Type": "Small Manufacturing",
            "Major Activity": "Fabricated Metal Products",
            "NIC Code": "25999",
            "Date of Incorporation": "15-03-2018"
        }
    },
    {
        id: "doc-103",
        title: "Municipal Trade License (BMC Maharashtra)",
        category: "Licenses & Compliance",
        subCategory: "Municipal License",
        documentNumber: "BMC-TL-2025-9941",
        vendorName: "Brihanmumbai Municipal Corporation",
        issueDate: "2025-09-01",
        expiryDate: "2026-08-31", // Expiring in 18 days!
        amount: 12500,
        status: "expiring",
        verificationStatus: "Expiring in 18 Days",
        tags: ["Trade License", "BMC", "Municipal", "Compliance", "License"],
        fileType: "pdf",
        fileName: "BMC_Trade_License_2025_26.pdf",
        fileSize: "2.1 MB",
        extractedMetadata: {
            "License Number": "BMC-TL-2025-9941",
            "Premises Address": "Plot 42, MIDC Industrial Area, Mumbai",
            "Fee Paid": "₹12,500.00",
            "Validity": "01-09-2025 to 31-08-2026",
            "Renewal Penalty": "₹2,500 if delayed beyond Aug 31"
        }
    },
    {
        id: "doc-104",
        title: "FSSAI Food Safety Manufacturing License",
        category: "Licenses & Compliance",
        subCategory: "Regulatory Clearance",
        documentNumber: "11521008000412",
        vendorName: "Food Safety and Standards Authority of India",
        issueDate: "2023-09-15",
        expiryDate: "2026-09-14", // Expiring in ~30 days
        amount: 7500,
        status: "expiring",
        verificationStatus: "Expiring in 32 Days",
        tags: ["FSSAI", "Food Safety", "License", "Compliance"],
        fileType: "pdf",
        fileName: "FSSAI_State_License_Apex.pdf",
        fileSize: "1.8 MB",
        extractedMetadata: {
            "License No": "11521008000412",
            "Category": "Food Product Packaging & Processing",
            "Issued Date": "15-09-2023",
            "Expiry Date": "14-09-2026"
        }
    },
    {
        id: "doc-105",
        title: "Audited Balance Sheet & Profit & Loss (FY 2025-26)",
        category: "Tax & Financials",
        subCategory: "Audit & Financials",
        documentNumber: "UDIN-26048123AB8841",
        vendorName: "Sharma & Associates Chartered Accountants",
        issueDate: "2026-06-15",
        expiryDate: "Permanent",
        amount: 14850000, // Revenue
        status: "active",
        verificationStatus: "UDIN Verified CA Audit",
        tags: ["Audit", "Balance Sheet", "P&L", "Financials", "CA", "Bank Loan"],
        fileType: "pdf",
        fileName: "Audited_Financials_FY2025_26.pdf",
        fileSize: "4.5 MB",
        extractedMetadata: {
            "UDIN": "26048123AB8841",
            "Gross Turnover": "₹1,48,50,000.00",
            "Net Profit": "₹21,40,000.00",
            "EBITDA Margin": "18.4%",
            "Auditor": "CA Rajiv Sharma (M.No 048123)"
        }
    },
    {
        id: "doc-106",
        title: "6-Month HDFC Business Current Account Statement",
        category: "Tax & Financials",
        subCategory: "Bank Statements",
        documentNumber: "HDFC-CA-50200088914",
        vendorName: "HDFC Bank Ltd",
        issueDate: "2026-07-01",
        expiryDate: "Permanent",
        amount: 9840000,
        status: "active",
        verificationStatus: "Bank Digital Stamp Verified",
        tags: ["Bank Statement", "HDFC", "Current Account", "Bank Loan", "Cash Flow"],
        fileType: "pdf",
        fileName: "HDFC_CurrentAcc_Statement_Jan_Jun_2026.pdf",
        fileSize: "3.2 MB",
        extractedMetadata: {
            "Account No": "50200088914",
            "Period": "01-01-2026 to 30-06-2026",
            "Total Inflow": "₹1,12,40,000.00",
            "Average Monthly Balance": "₹14,50,000.00",
            "Bounced Cheques": "0"
        }
    },
    {
        id: "doc-107",
        title: "Sales Tax Invoice - Precision Auto Components Ltd",
        category: "Invoices & POs",
        subCategory: "Tax Invoice",
        documentNumber: "INV-2026-0894",
        vendorName: "Precision Auto Components Ltd",
        issueDate: "2026-07-18",
        expiryDate: "2026-08-18",
        amount: 384000,
        taxPaid: 69120,
        status: "active",
        verificationStatus: "GST E-Way Bill Generated",
        tags: ["Invoice", "Sales", "GST Invoice", "Auto Components"],
        fileType: "pdf",
        fileName: "INV_2026_0894_Precision.pdf",
        fileSize: "650 KB",
        extractedMetadata: {
            "Invoice No": "INV-2026-0894",
            "Buyer GSTIN": "27BBBCB9999B1Z2",
            "HSN Code": "73269099",
            "Taxable Amount": "₹3,84,000.00",
            "IGST (18%)": "₹69,120.00",
            "Payment Due": "18-08-2026"
        }
    },
    {
        id: "doc-108",
        title: "Purchase Order - Raw Steel Sheets Supply",
        category: "Invoices & POs",
        subCategory: "Purchase Order",
        documentNumber: "PO-APEX-2026-042",
        vendorName: "Tata Steel Industrial Sales",
        issueDate: "2026-07-10",
        expiryDate: "2026-08-10",
        amount: 620000,
        status: "active",
        verificationStatus: "PO Accepted by Vendor",
        tags: ["Purchase Order", "PO", "Tata Steel", "Raw Materials"],
        fileType: "pdf",
        fileName: "PO_TataSteel_RawMaterials.pdf",
        fileSize: "920 KB",
        extractedMetadata: {
            "PO Number": "PO-APEX-2026-042",
            "Supplier GSTIN": "27AAAAC1234A1Z9",
            "Item": "Hot Rolled Coil 2.5mm",
            "Quantity": "10 Metric Tons",
            "Total PO Value": "₹6,20,000.00"
        }
    },
    {
        id: "doc-109",
        title: "Director PAN Card & Aadhaar Identity Doc",
        category: "Identity & HR",
        subCategory: "Director Identity",
        documentNumber: "ABCDE1234F / 9876-5432-1098",
        vendorName: "Income Tax Dept / UIDAI",
        issueDate: "2015-05-10",
        expiryDate: "Permanent",
        amount: 0,
        status: "active",
        verificationStatus: "e-KYC Verified",
        tags: ["Director", "PAN", "Aadhaar", "KYC", "Identity", "Bank Loan", "Vendor"],
        fileType: "pdf",
        fileName: "Director_KYC_PAN_Aadhaar.pdf",
        fileSize: "1.1 MB",
        extractedMetadata: {
            "Director Name": "Ajay Sharma",
            "Designation": "Managing Director",
            "PAN": "ABCDE1234F",
            "Aadhaar Number": "XXXX-XXXX-1098",
            "DIN": "08914120"
        }
    },
    {
        id: "doc-110",
        title: "MIDC Industrial Property Lease Agreement",
        category: "Contracts & Legal",
        subCategory: "Lease & Rent",
        documentNumber: "REG-MH-MUM-2023-8812",
        vendorName: "Maharashtra Industrial Development Corp (MIDC)",
        issueDate: "2023-01-01",
        expiryDate: "2028-12-31",
        amount: 45000, // Monthly Rent
        status: "active",
        verificationStatus: "Registered Lease Deed",
        tags: ["Lease", "Legal", "MIDC", "Property", "Agreement"],
        fileType: "pdf",
        fileName: "MIDC_Premises_LeaseDeed.pdf",
        fileSize: "5.4 MB",
        extractedMetadata: {
            "Lease Period": "5 Years (01-01-2023 to 31-12-2028)",
            "Monthly Rent": "₹45,000.00",
            "Security Deposit": "₹2,70,000.00",
            "Plot Size": "5,000 Sq. Ft."
        }
    }
];

const INITIAL_TASK_BUNDLES = [
    {
        id: "bundle-loan",
        title: "Bank Business Loan Application Package",
        description: "Standard MSME credit application package for SBI, HDFC, ICICI, or SIDBI business expansion loans.",
        targetAudience: "Commercial Banks & Financial Institutions",
        requiredDocTypes: [
            "Udyam MSME Registration Certificate",
            "Audited Balance Sheet & Profit & Loss (FY 2025-26)",
            "6-Month HDFC Business Current Account Statement",
            "GST Return GSTR-3B (Q1 FY 2026-27)",
            "Director PAN Card & Aadhaar Identity Doc"
        ],
        status: "ready",
        completionPercent: 100,
        tags: ["Bank Loan", "Credit", "SIDBI", "HDFC"]
    },
    {
        id: "bundle-gst",
        title: "Annual GST Audit & Input Tax Credit Pack",
        description: "Consolidated GST return filings, sales invoices, and tax credit claim proofs for statutory audit.",
        targetAudience: "Chartered Accountant & GST Inspector",
        requiredDocTypes: [
            "GST Return GSTR-3B (Q1 FY 2026-27)",
            "Sales Tax Invoice - Precision Auto Components Ltd",
            "Purchase Order - Raw Steel Sheets Supply",
            "Audited Balance Sheet & Profit & Loss (FY 2025-26)"
        ],
        status: "ready",
        completionPercent: 100,
        tags: ["GST Audit", "Tax Credit", "GSTR-3B", "CA"]
    },
    {
        id: "bundle-vendor",
        title: "Enterprise Vendor Onboarding Bundle",
        description: "Official compliance pack for registering as a vendor with corporate clients and PSUs.",
        targetAudience: "Corporate Procurement & PSU Vendors",
        requiredDocTypes: [
            "Udyam MSME Registration Certificate",
            "Municipal Trade License (BMC Maharashtra)",
            "Director PAN Card & Aadhaar Identity Doc",
            "6-Month HDFC Business Current Account Statement"
        ],
        status: "action_needed",
        completionPercent: 75,
        missingDoc: "Municipal Trade License (Expiring in 18 days)",
        tags: ["Vendor", "Onboarding", "PSU", "Procurement"]
    },
    {
        id: "bundle-compliance",
        title: "Annual Municipal & Safety License Renewal Pack",
        description: "Local body clearances, food safety, fire safety, and pollution control certificate updates.",
        targetAudience: "Municipal Authority & Regulatory Boards",
        requiredDocTypes: [
            "Municipal Trade License (BMC Maharashtra)",
            "FSSAI Food Safety Manufacturing License",
            "MIDC Industrial Property Lease Agreement"
        ],
        status: "action_needed",
        completionPercent: 66,
        missingDoc: "Updated Fire Safety NOC 2026",
        tags: ["Compliance", "Trade License", "FSSAI", "BMC"]
    }
];
