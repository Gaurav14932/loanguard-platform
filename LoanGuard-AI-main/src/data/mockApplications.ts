import { LoanApplication } from "@/types";

export const MOCK_APPLICATIONS: LoanApplication[] = [
  {
    id: "LG-1001",
    applicant: {
      name: "Rahul Sharma",
      email: "rahul.sharma@apexindustrial.in",
      phone: "+91 98201 44521",
      dateOfBirth: "1988-06-14",
      gender: "Male",
      currentAddress: "Flat 402, Royal Palms Residency, Aundh",
      city: "Pune",
      state: "Maharashtra",
      pincode: "411007",
      aadhaarMasked: "XXXX-XXXX-8921",
      panNumber: "ABCPS8412K",
      cibilScore: 782,
    },
    loan: {
      type: "Business Loan",
      requestedAmount: 850000,
      approvedAmount: 850000,
      tenureMonths: 36,
      interestRate: 11.25,
      purpose: "Expansion of CNC machinery workshop and inventory procurement",
      collateralType: "Commercial Machinery & Hypothecation of Stock",
      collateralValue: 1400000,
      applicationDate: "2026-08-12",
      targetDisbursementDate: "2026-08-22",
    },
    business: {
      entityName: "Apex Industrial Precision Solutions",
      constitution: "Proprietorship",
      gstin: "27ABCPS8412K1Z8",
      udyamNumber: "UDYAM-MH-26-0048192",
      natureOfBusiness: "Precision Tooling & Auto Component Manufacturing",
      vintageYears: 6.5,
      annualTurnover: 4850000,
      reportedProfit: 720000,
      registeredAddress: "Plot No. 45, MIDC Bhosari, Pune - 411026",
      employeeCount: 14,
    },
    verificationStatus: "Verified",
    applicationStatus: "Under Review",
    assignedOfficer: {
      name: "Vikram Adani",
      id: "OFF-5502",
      role: "Sr. Credit Underwriter",
      branch: "Pune Main SME Hub (SBI)",
    },
    documents: [
      {
        id: "DOC-101",
        name: "Aadhaar Card (e-KYC Verified)",
        type: "Aadhaar",
        status: "Verified",
        uploadDate: "2026-08-12",
        fileSize: "1.4 MB",
        fileName: "rahul_sharma_aadhaar_ekyc.pdf",
        ocrConfidence: 99.4,
        tamperRisk: "None",
        extractedData: {
          "Full Name": "Rahul Sharma",
          "Date of Birth": "14/06/1988",
          "Gender": "Male",
          "Address": "Flat 402, Royal Palms Residency, Aundh, Pune 411007",
          "UIDAI Timestamp": "2026-08-12 10:14:22 IST"
        },
        verificationChecks: [
          { name: "UIDAI XML Signature Validation", passed: true, details: "Digitally signed by UIDAI CA" },
          { name: "Face Match Confidence", passed: true, details: "96.8% match with live selfie capture" },
          { name: "Address Pin Code match", passed: true, details: "Exact match with branch serviceable zone" }
        ]
      },
      {
        id: "DOC-102",
        name: "Permanent Account Number (PAN)",
        type: "PAN",
        status: "Verified",
        uploadDate: "2026-08-12",
        fileSize: "880 KB",
        fileName: "pan_card_rahul.pdf",
        ocrConfidence: 98.9,
        tamperRisk: "None",
        extractedData: {
          "PAN Number": "ABCPS8412K",
          "Name": "RAHUL SHARMA",
          "Father's Name": "SURESH SHARMA",
          "Date of Birth": "14/06/1988"
        },
        verificationChecks: [
          { name: "NSDL / Income Tax Database Query", passed: true, details: "Status: OPERATIVE & Aadhaar seeded" },
          { name: "Name Consistency check", passed: true, details: "100% string match with Application" }
        ]
      },
      {
        id: "DOC-103",
        name: "Current Account Bank Statement (6 Months)",
        type: "Bank Statement",
        status: "Verified",
        uploadDate: "2026-08-12",
        fileSize: "4.2 MB",
        fileName: "hdfc_current_account_stmt_6m.pdf",
        ocrConfidence: 97.5,
        tamperRisk: "None",
        extractedData: {
          "Bank": "HDFC Bank Ltd",
          "Account Number": "XXXXXX449012",
          "Account Type": "Current Account",
          "Avg Monthly Credit": "₹4,12,000",
          "Avg Monthly Balance (AMB)": "₹1,85,400",
          "Total Inward Cheque Bounces": "0",
          "Total Outward Cheque Bounces": "0"
        },
        verificationChecks: [
          { name: "PDF Digital Signatures & Font Embedding", passed: true, details: "Original HDFC Bank statement generator" },
          { name: "E-Mandate / NACH Eligibility", passed: true, details: "Sufficient buffer balance maintained" },
          { name: "Counterparty Circular Trading Check", passed: true, details: "No circular transfers detected across 148 entries" }
        ]
      },
      {
        id: "DOC-104",
        name: "ITR-V Acknowledgement (AY 2024-25 & 2025-26)",
        type: "Income Proof",
        status: "Verified",
        uploadDate: "2026-08-12",
        fileSize: "2.1 MB",
        fileName: "itr_v_acknowledgement_2years.pdf",
        ocrConfidence: 98.2,
        tamperRisk: "None",
        extractedData: {
          "Gross Total Income (AY 25-26)": "₹7,20,450",
          "Gross Total Income (AY 24-25)": "₹6,40,120",
          "Tax Paid Status": "Fully Paid - No outstanding demand",
          "Filing Date": "2025-07-28"
        },
        verificationChecks: [
          { name: "IT Portal 26AS Cross-Verification", passed: true, details: "TDS matches with form 26AS data" },
          { name: "Year-over-Year Revenue Growth", passed: true, details: "+12.5% healthy business expansion" }
        ]
      },
      {
        id: "DOC-105",
        name: "GST Returns (GSTR-3B & GSTR-1)",
        type: "GST Returns",
        status: "Verified",
        uploadDate: "2026-08-13",
        fileSize: "3.5 MB",
        fileName: "gstr_filings_12months.pdf",
        ocrConfidence: 99.1,
        tamperRisk: "None",
        extractedData: {
          "GSTIN": "27ABCPS8412K1Z8",
          "Filing Frequency": "Monthly (Regular)",
          "12M Aggregate Turnover": "₹48,50,000",
          "Filing Track Record": "100% Timely (Zero defaults)"
        },
        verificationChecks: [
          { name: "GST Portal API Verification", passed: true, details: "Active GSTIN with zero compliance notices" },
          { name: "Bank Turnover vs GST Turnover Variance", passed: true, details: "Variance is only 2.1% (Well within 10% tolerance)" }
        ]
      },
      {
        id: "DOC-106",
        name: "Udyam MSME Registration Certificate",
        type: "Business Registration",
        status: "Verified",
        uploadDate: "2026-08-12",
        fileSize: "1.1 MB",
        fileName: "udyam_registration_apex.pdf",
        ocrConfidence: 99.0,
        tamperRisk: "None",
        extractedData: {
          "Udyam No": "UDYAM-MH-26-0048192",
          "Enterprise Type": "Micro Enterprise (Manufacturing)",
          "Major Activity": "Manufacture of fabricated metal products"
        },
        verificationChecks: [
          { name: "Udyam Portal QR Code Verification", passed: true, details: "Valid QR Signature decoded successfully" }
        ]
      }
    ],
    dueDiligenceWorkflow: [
      {
        id: 1,
        title: "Application Received & Intake Check",
        description: "Initial data validation, deduplication check, and loan eligibility screening.",
        status: "completed",
        progress: 100,
        result: "Passed - Clear of past defaults and dedupe clean",
        timestamp: "2026-08-12 09:30 AM",
        details: [
          { checkName: "Dedupe against internal CBS", status: "pass", notes: "No existing default loans in bank database" },
          { checkName: "RBI Defaulters / Wilful Defaulters list", status: "pass", notes: "Clear check on CIBIL Defaulter list" },
          { checkName: "Sanctions & PEP (Politically Exposed Person)", status: "pass", notes: "Negative match on AML watchlists" }
        ]
      },
      {
        id: 2,
        title: "Document Verification & OCR Extraction",
        description: "AI-assisted OCR text extraction, forensic pixel tampering analysis, and metadata validation.",
        status: "completed",
        progress: 100,
        result: "Passed - All 6 documents verified with 98.8% avg OCR confidence",
        timestamp: "2026-08-12 10:15 AM",
        details: [
          { checkName: "Forensic PDF Metadata Inspection", status: "pass", notes: "No PDF editor or Photoshop signatures detected" },
          { checkName: "Font & Glyph Consistency", status: "pass", notes: "Zero text layering or numerical splicing observed" },
          { checkName: "QR Code Integrity", status: "pass", notes: "UIDAI and Udyam cryptographic signatures valid" }
        ]
      },
      {
        id: 3,
        title: "Identity & KYC Verification",
        description: "Government database verification via NSDL, UIDAI e-KYC, and facial biometrics comparison.",
        status: "completed",
        progress: 100,
        result: "Passed - 100% Identity validation match",
        timestamp: "2026-08-12 11:00 AM",
        details: [
          { checkName: "PAN-Aadhaar Linking Check", status: "pass", notes: "Confirmed linked and active in ITD database" },
          { checkName: "Name matching across ID proofs", status: "pass", notes: "Exact match across PAN, Aadhaar, and GSTIN" },
          { checkName: "Geo-fencing & Address verification", status: "pass", notes: "Registered address within Pune branch coverage area" }
        ]
      },
      {
        id: 4,
        title: "Financial & Cash Flow Verification",
        description: "Bank statement transaction categorization, average monthly balance analysis, and GST reconciliation.",
        status: "completed",
        progress: 100,
        result: "Passed - Consistent monthly revenue of ₹4.1L with 0 cheque bounces",
        timestamp: "2026-08-12 02:20 PM",
        details: [
          { checkName: "GSTR-3B vs Bank Deposit Reconciliation", status: "pass", notes: "Bank credit: ₹49.4L vs GST declared: ₹48.5L (2.1% variance)" },
          { checkName: "Cheque bounce / ECS mandate return rate", status: "pass", notes: "0 outward returns across 180 days" },
          { checkName: "Debt Servicing Capability (DSCR)", status: "pass", notes: "DSCR computed at 2.14x (Threshold > 1.30x)" }
        ]
      },
      {
        id: 5,
        title: "Credit Assessment & Bureau Analysis",
        description: "CIBIL commercial & individual score pull, past repayment track, credit card utilization.",
        status: "completed",
        progress: 100,
        result: "Passed - CIBIL Score 782 (Prime Borrower Profile)",
        timestamp: "2026-08-13 10:00 AM",
        details: [
          { checkName: "CIBIL Score Verification", status: "pass", notes: "Score 782 with 7 years of clean repayment history" },
          { checkName: "Enquiry velocity check", status: "pass", notes: "Only 1 loan enquiry in last 90 days" },
          { checkName: "Existing EMI Obligations", status: "pass", notes: "Current EMI: ₹14,200/mo (Auto loan maturing in 4 months)" }
        ]
      },
      {
        id: 6,
        title: "AI Risk & Anomaly Engine",
        description: "Machine learning anomaly detection, shell company cross-checks, and risk vector calculation.",
        status: "completed",
        progress: 100,
        result: "Low Risk (82/100) - AI Underwriter recommends approval",
        timestamp: "2026-08-13 11:30 AM",
        details: [
          { checkName: "Shell entity / MCA check", status: "pass", notes: "Active physical unit confirmed via Geo-tagged photos" },
          { checkName: "Circular fund routing check", status: "pass", notes: "Diverse customer base across 22 distinct corporate clients" },
          { checkName: "FOIR (Fixed Obligation Ratio)", status: "pass", notes: "Proposed FOIR: 32.4% (Comfortably under 50% cap)" }
        ]
      },
      {
        id: 7,
        title: "Final Recommendation & Committee Sign-Off",
        description: "Synthesis of due-diligence report and automated sanction letter parameter preparation.",
        status: "in_progress",
        progress: 85,
        result: "Ready for Loan Officer Approval",
        timestamp: "2026-08-13 01:00 PM",
        details: [
          { checkName: "Sanction Conditions Formulated", status: "pass", notes: "Tenure: 36M @ 11.25% with primary stock hypothecation" },
          { checkName: "Credit Committee Approval", status: "info", notes: "Awaiting Senior Underwriter sign-off click" }
        ]
      }
    ],
    riskAnalysis: {
      overallScore: 82,
      riskCategory: "LOW",
      confidenceScore: 94.6,
      aiRecommendation: "RECOMMENDED FOR APPROVAL. Applicant shows strong financial discipline, robust debt service coverage (2.14x), zero historical cheque defaults, and 98% concordance across GST, ITR, and Bank records. Collateral value provides 164% coverage on requested facility.",
      executiveSummary: "Rahul Sharma, operating Apex Industrial Precision Solutions for 6.5 years in MIDC Pune, has demonstrated consistent growth (+12.5% YoY) with healthy average monthly bank balances of ₹1.85L. AI forensic document analysis reveals zero tampering and high cryptographic integrity across e-KYC and GST portals. Overall risk score is 82/100 (Low Risk Tier).",
      fiveCs: {
        character: { score: 92, summary: "CIBIL 782, prompt tax compliance for 6+ years, spotless bureau record." },
        capacity: { score: 84, summary: "Monthly operating cash inflow ₹4.12L easily covers proposed ₹27,800 EMI (FOIR 32.4%)." },
        capital: { score: 78, summary: "Net tangible assets of ₹38L with reinvested business equity." },
        collateral: { score: 86, summary: "Machinery and stock valuation ₹14L against ₹8.5L loan (LTV 60.7%)." },
        conditions: { score: 80, summary: "High demand in Pune auto component cluster; low cyclicality risk." }
      },
      positiveIndicators: [
        "Consistent monthly bank turnover of ~₹4.12 Lakhs with zero debit bounces in 180 days.",
        "Low FOIR of 32.4% inclusive of the proposed new monthly installment.",
        "Strong CIBIL Score of 782 with unbroken 7-year credit history.",
        "GST-to-Bank credit reconciliation variance is remarkably low at 2.1%.",
        "Physical manufacturing facility verified with Udyam and MIDC lease agreement.",
        "Collateral cover of 1.64x over requested loan amount."
      ],
      riskIndicators: [
        "Proprietorship structure limits separation of personal and business liabilities.",
        "Concentration of 38% revenue among top 3 OEM auto clients."
      ],
      missingInformation: [
        "Latest quarterly balance sheet provisional copy for current ongoing FY."
      ],
      fraudFlags: [],
      financialMetrics: {
        averageMonthlyBalance: 185400,
        monthlyInflow: 412000,
        monthlyOutflow: 326000,
        foir: 32.4,
        ltv: 60.7,
        cibilScore: 782,
        bouncedChequesLast6Months: 0,
        gstMismatchPercentage: 2.1
      },
      monthlyCashflows: [
        { month: "Mar '26", inflow: 395000, outflow: 310000, netBalance: 85000 },
        { month: "Apr '26", inflow: 420000, outflow: 335000, netBalance: 85000 },
        { month: "May '26", inflow: 405000, outflow: 318000, netBalance: 87000 },
        { month: "Jun '26", inflow: 440000, outflow: 342000, netBalance: 98000 },
        { month: "Jul '26", inflow: 415000, outflow: 330000, netBalance: 85000 },
        { month: "Aug '26", inflow: 397000, outflow: 321000, netBalance: 76000 }
      ]
    },
    officerNotes: [
      "2026-08-12: Field verification officer conducted on-site plant visit at MIDC Bhosari. Machines in working condition with 12 workers on floor.",
      "2026-08-13: Cross-verified GST filings on official GST portal. Turnover reconciled."
    ],
    lastUpdated: "2026-08-13 01:15 PM"
  },
  {
    id: "LG-1002",
    applicant: {
      name: "Priya Patel",
      email: "priya@shreejitextiles.com",
      phone: "+91 97245 11980",
      dateOfBirth: "1984-11-20",
      gender: "Female",
      currentAddress: "12, Shanti Niketan Society, Ring Road",
      city: "Surat",
      state: "Gujarat",
      pincode: "395002",
      aadhaarMasked: "XXXX-XXXX-4109",
      panNumber: "AALPP5501B",
      cibilScore: 814,
    },
    loan: {
      type: "MSME Growth Credit",
      requestedAmount: 2400000,
      approvedAmount: 2400000,
      tenureMonths: 48,
      interestRate: 10.75,
      purpose: "Procurement of high-speed Jacquard textile looms for export orders",
      collateralType: "Industrial Unit Land & Building",
      collateralValue: 4200000,
      applicationDate: "2026-08-10",
      targetDisbursementDate: "2026-08-18",
    },
    business: {
      entityName: "Shreeji Textiles & Weaving Mills LLP",
      constitution: "LLP",
      gstin: "24AALPP5501B1ZT",
      udyamNumber: "UDYAM-GJ-22-0091823",
      natureOfBusiness: "Textile Weaving, Synthetic Fabrics & Garment Exports",
      vintageYears: 9.0,
      annualTurnover: 18400000,
      reportedProfit: 2850000,
      registeredAddress: "Plot 88-90, Sachin GIDC Industrial Area, Surat - 394230",
      employeeCount: 38,
    },
    verificationStatus: "Verified",
    applicationStatus: "Approved",
    assignedOfficer: {
      name: "Vikram Adani",
      id: "OFF-5502",
      role: "Sr. Credit Underwriter",
      branch: "Surat Commercial Branch (SBI)",
    },
    documents: [
      {
        id: "DOC-201",
        name: "Aadhaar Card (e-KYC)",
        type: "Aadhaar",
        status: "Verified",
        uploadDate: "2026-08-10",
        fileSize: "1.2 MB",
        fileName: "priya_patel_aadhaar.pdf",
        ocrConfidence: 99.8,
        tamperRisk: "None",
        extractedData: { "Full Name": "Priya Patel", "City": "Surat" },
        verificationChecks: [{ name: "UIDAI eKYC", passed: true, details: "Verified" }]
      },
      {
        id: "DOC-202",
        name: "PAN Card",
        type: "PAN",
        status: "Verified",
        uploadDate: "2026-08-10",
        fileSize: "920 KB",
        fileName: "pan_shreeji_partner.pdf",
        ocrConfidence: 99.2,
        tamperRisk: "None",
        extractedData: { "PAN": "AALPP5501B", "Name": "PRIYA PATEL" },
        verificationChecks: [{ name: "NSDL Check", passed: true, details: "Active" }]
      },
      {
        id: "DOC-203",
        name: "Bank Statements (12 Months)",
        type: "Bank Statement",
        status: "Verified",
        uploadDate: "2026-08-10",
        fileSize: "6.8 MB",
        fileName: "axis_bank_shreeji_12m.pdf",
        ocrConfidence: 98.9,
        tamperRisk: "None",
        extractedData: { "AMB": "₹7,40,000", "Bounces": "0" },
        verificationChecks: [{ name: "Cashflow Audit", passed: true, details: "Healthy cashflow" }]
      }
    ],
    dueDiligenceWorkflow: [
      {
        id: 1,
        title: "Application Received & Intake Check",
        description: "Initial data intake & dedupe",
        status: "completed",
        progress: 100,
        result: "Passed - Clean records",
        timestamp: "2026-08-10 10:00 AM",
        details: [{ checkName: "Dedupe", status: "pass", notes: "Clean" }]
      },
      {
        id: 2,
        title: "Document Verification & OCR Extraction",
        description: "Forensic document verification",
        status: "completed",
        progress: 100,
        result: "Passed - 99.3% OCR Confidence",
        timestamp: "2026-08-10 11:30 AM",
        details: [{ checkName: "Tamper analysis", status: "pass", notes: "Original PDF signed by Axis Bank" }]
      },
      {
        id: 3,
        title: "Identity & KYC Verification",
        description: "Partner KYC & Biometrics",
        status: "completed",
        progress: 100,
        result: "Passed",
        timestamp: "2026-08-10 02:00 PM",
        details: [{ checkName: "MCA DIN Verification", status: "pass", notes: "Active Designated Partner" }]
      },
      {
        id: 4,
        title: "Financial & Cash Flow Verification",
        description: "GST vs Bank Turnover reconciliation",
        status: "completed",
        progress: 100,
        result: "Passed - ₹1.84 Cr annual turnover",
        timestamp: "2026-08-11 11:00 AM",
        details: [{ checkName: "DSCR", status: "pass", notes: "2.85x DSCR" }]
      },
      {
        id: 5,
        title: "Credit Assessment & Bureau Analysis",
        description: "Commercial bureau score check",
        status: "completed",
        progress: 100,
        result: "Passed - CMR 2 (High Credit Quality), Personal CIBIL 814",
        timestamp: "2026-08-11 03:00 PM",
        details: [{ checkName: "CIBIL CMR", status: "pass", notes: "CMR-2 rated business" }]
      },
      {
        id: 6,
        title: "AI Risk & Anomaly Engine",
        description: "Algorithmic risk evaluation",
        status: "completed",
        progress: 100,
        result: "Very Low Risk (88/100)",
        timestamp: "2026-08-12 10:00 AM",
        details: [{ checkName: "Export order backcheck", status: "pass", notes: "Valid LC confirmed from Dubai buyer" }]
      },
      {
        id: 7,
        title: "Final Recommendation & Committee Sign-Off",
        description: "Sanction letter release",
        status: "completed",
        progress: 100,
        result: "Sanctioned at ₹24,00,000 @ 10.75% ROI",
        timestamp: "2026-08-12 04:30 PM",
        details: [{ checkName: "Sanction Memo", status: "pass", notes: "Signed by Credit Committee" }]
      }
    ],
    riskAnalysis: {
      overallScore: 88,
      riskCategory: "LOW",
      confidenceScore: 97.2,
      aiRecommendation: "EXCELLENT BORROWER PROFILE. Sanction recommended without additional covenant conditions. 9 years vintage with proven export orders and solid DSCR of 2.85x.",
      executiveSummary: "Shreeji Textiles has been a high-performing enterprise in Surat's textile hub. Excellent banking history across 12 months with ₹7.4L average monthly balance. Collateral security provides 175% cover.",
      fiveCs: {
        character: { score: 95, summary: "CIBIL 814, zero defaults over 9-year operating history." },
        capacity: { score: 90, summary: "Export receivables provide strong cashflow; DSCR 2.85x." },
        capital: { score: 85, summary: "Strong net worth of ₹1.4 Cr in audited balance sheets." },
        collateral: { score: 92, summary: "Industrial plot in Sachin GIDC valued at ₹42 Lakhs." },
        conditions: { score: 82, summary: "Textile export subsidies and stable cotton prices." }
      },
      positiveIndicators: [
        "Exceptional CIBIL score of 814.",
        "9 years of profitable operations in Surat GIDC.",
        "High collateral coverage of 175% (LTV 57%).",
        "Confirmed export purchase order backlog of ₹65 Lakhs."
      ],
      riskIndicators: [
        "Foreign exchange fluctuation risk on overseas exports."
      ],
      missingInformation: [],
      fraudFlags: [],
      financialMetrics: {
        averageMonthlyBalance: 740000,
        monthlyInflow: 1530000,
        monthlyOutflow: 1210000,
        foir: 24.5,
        ltv: 57.1,
        cibilScore: 814,
        bouncedChequesLast6Months: 0,
        gstMismatchPercentage: 0.8
      },
      monthlyCashflows: [
        { month: "Mar '26", inflow: 1480000, outflow: 1180000, netBalance: 300000 },
        { month: "Apr '26", inflow: 1520000, outflow: 1200000, netBalance: 320000 },
        { month: "May '26", inflow: 1580000, outflow: 1250000, netBalance: 330000 },
        { month: "Jun '26", inflow: 1610000, outflow: 1280000, netBalance: 330000 },
        { month: "Jul '26", inflow: 1490000, outflow: 1160000, netBalance: 330000 },
        { month: "Aug '26", inflow: 1550000, outflow: 1220000, netBalance: 330000 }
      ]
    },
    officerNotes: ["2026-08-12: Full collateral legal title clearance received from bank empanelled advocate."],
    lastUpdated: "2026-08-12 04:30 PM"
  },
  {
    id: "LG-1003",
    applicant: {
      name: "Vikram Malhotra",
      email: "vikram.m@tcs.com",
      phone: "+91 99801 32490",
      dateOfBirth: "1990-03-15",
      gender: "Male",
      currentAddress: "Tower 4, 1802, Prestige Lakeside Habitat, Whitefield",
      city: "Bengaluru",
      state: "Karnataka",
      pincode: "560087",
      aadhaarMasked: "XXXX-XXXX-9932",
      panNumber: "BQWPM3910R",
      cibilScore: 795,
    },
    loan: {
      type: "Home Loan",
      requestedAmount: 6500000,
      approvedAmount: 6500000,
      tenureMonths: 240,
      interestRate: 8.40,
      purpose: "Purchase of 3 BHK Ready-to-move apartment at Sobha Dream Acres, Bengaluru",
      collateralType: "Residential Real Estate (Mortgage)",
      collateralValue: 8800000,
      applicationDate: "2026-08-14",
      targetDisbursementDate: "2026-08-25",
    },
    employment: {
      employerName: "Tata Consultancy Services Ltd (Category A Tier-1 Corporate)",
      designation: "Lead Enterprise Architect",
      employmentType: "Permanent",
      workExperienceYears: 12.0,
      monthlySalary: 235000,
      epfoStatus: "Verified",
    },
    verificationStatus: "Verified",
    applicationStatus: "Approved",
    assignedOfficer: {
      name: "Sneha Raman",
      id: "OFF-3310",
      role: "Mortgage Credit Specialist",
      branch: "Bengaluru Whitefield Hub",
    },
    documents: [
      {
        id: "DOC-301",
        name: "e-Aadhaar & Digilocker KYC",
        type: "Aadhaar",
        status: "Verified",
        uploadDate: "2026-08-14",
        fileSize: "1.1 MB",
        fileName: "vikram_aadhaar_digilocker.xml",
        ocrConfidence: 100,
        tamperRisk: "None",
        extractedData: { "Name": "Vikram Malhotra", "DOB": "15/03/1990" },
        verificationChecks: [{ name: "Digilocker Cert", passed: true, details: "Direct Govt API pull" }]
      },
      {
        id: "DOC-302",
        name: "Salary Slips (3 Months) & Form 16",
        type: "Income Proof",
        status: "Verified",
        uploadDate: "2026-08-14",
        fileSize: "3.2 MB",
        fileName: "tcs_salary_slips_form16.pdf",
        ocrConfidence: 99.6,
        tamperRisk: "None",
        extractedData: { "Net Monthly Pay": "₹2,35,400", "Form 16 Part A": "TDS ₹3,80,000" },
        verificationChecks: [{ name: "Corporate Email & EPFO Match", passed: true, details: "EPFO monthly contribution verified" }]
      },
      {
        id: "DOC-303",
        name: "Salary Account Statement (6 Months)",
        type: "Bank Statement",
        status: "Verified",
        uploadDate: "2026-08-14",
        fileSize: "2.8 MB",
        fileName: "icici_salary_account_6m.pdf",
        ocrConfidence: 99.5,
        tamperRisk: "None",
        extractedData: { "Monthly Salary Credit": "₹2,35,400", "Bounces": "0" },
        verificationChecks: [{ name: "Salary Credit Date", passed: true, details: "Consistent 30th/31st credit from TCS Ltd" }]
      }
    ],
    dueDiligenceWorkflow: [
      {
        id: 1,
        title: "Application Received & Intake Check",
        description: "Salary loan eligibility intake",
        status: "completed",
        progress: 100,
        result: "Passed",
        timestamp: "2026-08-14 09:00 AM",
        details: [{ checkName: "Employer Category Check", status: "pass", notes: "TCS is Super Cat-A corporate" }]
      },
      {
        id: 2,
        title: "Document Verification & OCR Extraction",
        description: "Salary slip & Form 16 forensic check",
        status: "completed",
        progress: 100,
        result: "Passed - 100% genuine digital seals",
        timestamp: "2026-08-14 10:30 AM",
        details: [{ checkName: "Form 16 TRACES validation", status: "pass", notes: "Certificate verified on TRACES portal" }]
      },
      {
        id: 3,
        title: "Identity & KYC Verification",
        description: "Aadhaar e-KYC & Biometrics",
        status: "completed",
        progress: 100,
        result: "Passed",
        timestamp: "2026-08-14 11:30 AM",
        details: [{ checkName: "PAN Status", status: "pass", notes: "Active" }]
      },
      {
        id: 4,
        title: "Financial Verification & FOIR Calculation",
        description: "Debt to income calculation",
        status: "completed",
        progress: 100,
        result: "Passed - FOIR at 28.5%",
        timestamp: "2026-08-14 02:00 PM",
        details: [{ checkName: "Proposed EMI", status: "pass", notes: "₹56,012/mo vs Net salary ₹2,35,400/mo" }]
      },
      {
        id: 5,
        title: "Credit Assessment & Bureau Analysis",
        description: "CIBIL Score 795",
        status: "completed",
        progress: 100,
        result: "Passed - Prime retail borrower",
        timestamp: "2026-08-14 04:00 PM",
        details: [{ checkName: "Credit history", status: "pass", notes: "Prior car loan closed with zero late payments" }]
      },
      {
        id: 6,
        title: "AI Risk & Anomaly Engine",
        description: "Property valuation & mortgage risk",
        status: "completed",
        progress: 100,
        result: "Low Risk (91/100)",
        timestamp: "2026-08-15 10:00 AM",
        details: [{ checkName: "RERA Registration Check", status: "pass", notes: "Sobha project RERA approved with OC" }]
      },
      {
        id: 7,
        title: "Final Recommendation & Committee Sign-Off",
        description: "Sanction letter approved",
        status: "completed",
        progress: 100,
        result: "Sanctioned at 8.40% Floating ROI",
        timestamp: "2026-08-15 02:30 PM",
        details: [{ checkName: "Sanction Memo Issued", status: "pass", notes: "Ready for agreement execution" }]
      }
    ],
    riskAnalysis: {
      overallScore: 91,
      riskCategory: "LOW",
      confidenceScore: 98.4,
      aiRecommendation: "FAST-TRACK APPROVAL RECOMMENDED. Salaried professional in Fortune 500 equivalent IT major with 12 years stability. FOIR is well within safe limits at 28.5%. RERA certified ready-to-move collateral.",
      executiveSummary: "Vikram Malhotra earns ₹2.35 Lakhs net monthly with a 12-year unbroken tenure at TCS. CIBIL score is 795. Property LTV is 73.8% against Sobha ready-possession flat with Occupancy Certificate.",
      fiveCs: {
        character: { score: 96, summary: "CIBIL 795, exemplary repayment history across previous auto loan." },
        capacity: { score: 94, summary: "High disposable income; proposed EMI is only 23.8% of net monthly take-home." },
        capital: { score: 88, summary: "26% personal down payment equity contributed." },
        collateral: { score: 92, summary: "Grade A builder apartment in prime Whitefield corridor." },
        conditions: { score: 85, summary: "Stable IT sector employment in senior enterprise architecture role." }
      },
      positiveIndicators: [
        "Category A corporate employer (TCS) with verified EPFO payroll records.",
        "Low FOIR of 28.5% leaves high disposable surplus each month.",
        "Excellent CIBIL score of 795.",
        "Clean property title with Occupancy Certificate (OC) in place."
      ],
      riskIndicators: [],
      missingInformation: [],
      fraudFlags: [],
      financialMetrics: {
        averageMonthlyBalance: 245000,
        monthlyInflow: 235400,
        monthlyOutflow: 85000,
        foir: 28.5,
        ltv: 73.8,
        cibilScore: 795,
        bouncedChequesLast6Months: 0,
        gstMismatchPercentage: 0
      },
      monthlyCashflows: [
        { month: "Mar '26", inflow: 235400, outflow: 82000, netBalance: 153400 },
        { month: "Apr '26", inflow: 235400, outflow: 85000, netBalance: 150400 },
        { month: "May '26", inflow: 235400, outflow: 91000, netBalance: 144400 },
        { month: "Jun '26", inflow: 235400, outflow: 84000, netBalance: 151400 },
        { month: "Jul '26", inflow: 235400, outflow: 86000, netBalance: 149400 },
        { month: "Aug '26", inflow: 235400, outflow: 83000, netBalance: 152400 }
      ]
    },
    officerNotes: ["2026-08-15: Legal search report for last 30 years completed with non-encumbrance certificate."],
    lastUpdated: "2026-08-15 02:30 PM"
  },
  {
    id: "LG-1004",
    applicant: {
      name: "Rajesh Kumar",
      email: "rajesh.novatech@gmail.com",
      phone: "+91 98112 88401",
      dateOfBirth: "1982-09-04",
      gender: "Male",
      currentAddress: "Shop 14, 2nd Floor, Electronics Complex, Okhla Phase 3",
      city: "New Delhi",
      state: "Delhi",
      pincode: "110020",
      aadhaarMasked: "XXXX-XXXX-3341",
      panNumber: "AAHFN9923D",
      cibilScore: 642,
    },
    loan: {
      type: "Working Capital Facility",
      requestedAmount: 3500000,
      approvedAmount: 0,
      tenureMonths: 12,
      interestRate: 14.50,
      purpose: "Working capital credit line for electronic components wholesale trading",
      collateralType: "Hypothecation of Book Debts & Stock",
      collateralValue: 1800000,
      applicationDate: "2026-08-13",
      targetDisbursementDate: "2026-08-28",
    },
    business: {
      entityName: "Nova Tech Electro Components LLP",
      constitution: "LLP",
      gstin: "07AAHFN9923D1ZX",
      udyamNumber: "UDYAM-DL-08-0012948",
      natureOfBusiness: "Import & Distribution of Consumer Electronics",
      vintageYears: 2.1,
      annualTurnover: 31000000,
      reportedProfit: 410000,
      registeredAddress: "F-41, Okhla Industrial Area Phase 1, New Delhi - 110020",
      employeeCount: 4,
    },
    verificationStatus: "Flagged",
    applicationStatus: "Escalated",
    assignedOfficer: {
      name: "Vikram Adani",
      id: "OFF-5502",
      role: "Sr. Credit Underwriter",
      branch: "New Delhi Corporate SME Center",
    },
    documents: [
      {
        id: "DOC-401",
        name: "PAN Card",
        type: "PAN",
        status: "Verified",
        uploadDate: "2026-08-13",
        fileSize: "750 KB",
        fileName: "pan_rajesh_kumar.pdf",
        ocrConfidence: 97.0,
        tamperRisk: "None",
        extractedData: { "PAN": "AAHFN9923D", "Name": "RAJESH KUMAR" },
        verificationChecks: [{ name: "NSDL Query", passed: true, details: "Valid PAN" }]
      },
      {
        id: "DOC-402",
        name: "Bank Statement (6 Months - Bank of Baroda)",
        type: "Bank Statement",
        status: "Flagged",
        uploadDate: "2026-08-13",
        fileSize: "5.1 MB",
        fileName: "bob_statement_novatech.pdf",
        ocrConfidence: 86.4,
        tamperRisk: "Suspicious",
        extractedData: { "AMB": "₹28,500", "Bounces": "7" },
        verificationChecks: [
          { name: "Circular Transactions", passed: false, details: "FLAG: 64% funds routed in loop within 24 hours between 3 sister entities" },
          { name: "Month-End Window Dressing", passed: false, details: "Deposits spiked 800% only on 28th-30th of each month" }
        ]
      },
      {
        id: "DOC-403",
        name: "GST Returns (GSTR-3B vs GSTR-1)",
        type: "GST Returns",
        status: "Flagged",
        uploadDate: "2026-08-13",
        fileSize: "2.9 MB",
        fileName: "gst_returns_nova.pdf",
        ocrConfidence: 94.0,
        tamperRisk: "Low",
        extractedData: { "Declared GST Turnover": "₹3,10,00,000", "Bank Credited Turnover": "₹1,42,00,000" },
        verificationChecks: [
          { name: "Turnover Discrepancy", passed: false, details: "Over 54.1% mismatch between GST filings and actual bank credits" }
        ]
      }
    ],
    dueDiligenceWorkflow: [
      {
        id: 1,
        title: "Application Received & Intake Check",
        description: "Intake verification",
        status: "completed",
        progress: 100,
        result: "Passed intake",
        timestamp: "2026-08-13 11:00 AM",
        details: [{ checkName: "Dedupe check", status: "pass", notes: "No direct loan write-off in CBS" }]
      },
      {
        id: 2,
        title: "Document Verification & OCR Extraction",
        description: "OCR & Forensics",
        status: "flagged",
        progress: 75,
        result: "FLAGGED - Potential font mismatch & round-trip deposits",
        timestamp: "2026-08-13 01:30 PM",
        details: [
          { checkName: "Bank Statement Forensic Check", status: "fail", notes: "Suspicious repeating transaction batches detected" }
        ]
      },
      {
        id: 3,
        title: "Identity & KYC Verification",
        description: "Identity & Director check",
        status: "completed",
        progress: 100,
        result: "Passed with Caution",
        timestamp: "2026-08-13 03:00 PM",
        details: [{ checkName: "MCA Entity Status", status: "warning", notes: "Entity incorporated only 2 years ago with multiple registered office changes" }]
      },
      {
        id: 4,
        title: "Financial & Cash Flow Verification",
        description: "Turnover & DSCR analysis",
        status: "flagged",
        progress: 60,
        result: "FAILED - Severe GST vs Bank turnover divergence (54.1%)",
        timestamp: "2026-08-14 10:00 AM",
        details: [
          { checkName: "GST Reconciliation", status: "fail", notes: "GST turnover ₹3.1 Cr vs Bank deposits ₹1.42 Cr" },
          { checkName: "Cheque Bounces", status: "fail", notes: "7 outward ECS return entries in last 6 months" }
        ]
      },
      {
        id: 5,
        title: "Credit Assessment & Bureau Analysis",
        description: "Bureau score evaluation",
        status: "flagged",
        progress: 100,
        result: "HIGH RISK - CIBIL 642 with recent 60-day delinquency",
        timestamp: "2026-08-14 02:00 PM",
        details: [{ checkName: "Delinquency check", status: "fail", notes: "Unsecured business loan overdue by 62 days with NBFC" }]
      },
      {
        id: 6,
        title: "AI Risk & Anomaly Engine",
        description: "Fraud network screening",
        status: "flagged",
        progress: 100,
        result: "HIGH RISK (Score: 38/100) - 3 Anomaly Flags Active",
        timestamp: "2026-08-14 04:30 PM",
        details: [
          { checkName: "Circular fund routing", status: "fail", notes: "Transfers detected between Nova Tech, Zenith Impex, and Apex Global" }
        ]
      },
      {
        id: 7,
        title: "Final Recommendation & Committee Sign-Off",
        description: "Escalation to Special Investigation Unit (SIU)",
        status: "flagged",
        progress: 90,
        result: "Escalated to Risk Committee for Rejection / Forensics",
        timestamp: "2026-08-15 11:00 AM",
        details: [{ checkName: "SIU Escalation", status: "warning", notes: "Assigned to Fraud Investigation Unit" }]
      }
    ],
    riskAnalysis: {
      overallScore: 38,
      riskCategory: "HIGH",
      confidenceScore: 92.1,
      aiRecommendation: "REJECTION OR STRICT AUDIT RECOMMENDED. Critical anomalies found: 54% turnover inflation in GST returns compared to actual banking deposits, 7 cheque bounces in 6 months, and suspicious round-tripping of funds with non-operational entities.",
      executiveSummary: "Nova Tech Electro Components exhibits high credit risk. CIBIL score is depressed at 642 with an active 62-day past due on an NBFC facility. Bank statement cash flows indicate window-dressing at month ends and rapid circular routing to related parties.",
      fiveCs: {
        character: { score: 40, summary: "CIBIL 642, 60+ DPD overdue on existing NBFC loan, 7 cheque bounces." },
        capacity: { score: 35, summary: "Volatile cashflows, low AMB (₹28.5k), insufficient to service ₹35L facility." },
        capital: { score: 45, summary: "Low equity cushion; negative working capital cycle." },
        collateral: { score: 42, summary: "Hypothecated electronics stock prone to rapid obsolescence and overvaluation." },
        conditions: { score: 50, summary: "Fierce competition and thin margins in imported electronics." }
      },
      positiveIndicators: [
        "Valid Udyam and GST registration."
      ],
      riskIndicators: [
        "CIBIL score of 642 with active 62-day delinquency.",
        "7 cheque / ECS returns in the past 180 days.",
        "Low average monthly balance of ₹28,500 against ₹35L loan request.",
        "54.1% turnover discrepancy between GST filings and bank credits.",
        "Collateral coverage ratio is deficient at 51.4% (LTV 194%)."
      ],
      missingInformation: [
        "Audited balance sheet with CA signature verification.",
        "Proof of actual import custom duties paid for claimed shipments."
      ],
      fraudFlags: [
        {
          title: "Circular Fund Flow Detection",
          severity: "HIGH",
          description: "AI detected ₹18.4 Lakhs rotating circularly between applicant's account and 2 linked proprietorships within 24-48 hours.",
          impact: "Artificial inflation of bank turnover figures without genuine underlying business sales."
        },
        {
          title: "GST vs Bank Turnover Discrepancy",
          severity: "HIGH",
          description: "Declared GST sales of ₹3.1 Cr vastly exceed total annual bank credits of ₹1.42 Cr.",
          impact: "Possible fake GST invoicing (circular billing) to artificially boost credit eligibility."
        },
        {
          title: "Frequent ECS/Cheque Bounces",
          severity: "MEDIUM",
          description: "7 ECS return instances for insufficient funds in the last 6 statement cycles.",
          impact: "High probability of immediate default on proposed EMI repayment."
        }
      ],
      financialMetrics: {
        averageMonthlyBalance: 28500,
        monthlyInflow: 1180000,
        monthlyOutflow: 1175000,
        foir: 74.2,
        ltv: 194.4,
        cibilScore: 642,
        bouncedChequesLast6Months: 7,
        gstMismatchPercentage: 54.1
      },
      monthlyCashflows: [
        { month: "Mar '26", inflow: 1150000, outflow: 1145000, netBalance: 5000 },
        { month: "Apr '26", inflow: 1420000, outflow: 1410000, netBalance: 10000 },
        { month: "May '26", inflow: 980000, outflow: 985000, netBalance: -5000 },
        { month: "Jun '26", inflow: 1350000, outflow: 1342000, netBalance: 8000 },
        { month: "Jul '26", inflow: 1020000, outflow: 1030000, netBalance: -10000 },
        { month: "Aug '26", inflow: 1160000, outflow: 1139000, netBalance: 21000 }
      ]
    },
    officerNotes: [
      "2026-08-14: Physical address verification at Okhla Phase 1 found the premises locked with no signboard.",
      "2026-08-15: Case escalated to Chief Risk Officer (CRO) for review."
    ],
    lastUpdated: "2026-08-15 11:00 AM"
  },
  {
    id: "LG-1005",
    applicant: {
      name: "Sneha Reddy",
      email: "sneha.reddy@infosys.com",
      phone: "+91 98490 22176",
      dateOfBirth: "1994-07-22",
      gender: "Female",
      currentAddress: "B-304, Cyber Heights, Gachibowli",
      city: "Hyderabad",
      state: "Telangana",
      pincode: "500032",
      aadhaarMasked: "XXXX-XXXX-6612",
      panNumber: "CKRPR4902L",
      cibilScore: 770,
    },
    loan: {
      type: "Personal Loan",
      requestedAmount: 450000,
      approvedAmount: 450000,
      tenureMonths: 24,
      interestRate: 11.50,
      purpose: "Medical emergency and home renovation",
      collateralType: "Unsecured Personal Credit",
      collateralValue: 0,
      applicationDate: "2026-08-16",
      targetDisbursementDate: "2026-08-20",
    },
    employment: {
      employerName: "Infosys Limited",
      designation: "Senior Lead Product Specialist",
      employmentType: "Permanent",
      workExperienceYears: 6.5,
      monthlySalary: 145000,
      epfoStatus: "Verified",
    },
    verificationStatus: "Verified",
    applicationStatus: "Under Review",
    assignedOfficer: {
      name: "Vikram Adani",
      id: "OFF-5502",
      role: "Sr. Credit Underwriter",
      branch: "Hyderabad Financial District Hub",
    },
    documents: [
      {
        id: "DOC-501",
        name: "Digilocker Aadhaar e-KYC",
        type: "Aadhaar",
        status: "Verified",
        uploadDate: "2026-08-16",
        fileSize: "980 KB",
        fileName: "sneha_aadhaar.pdf",
        ocrConfidence: 99.7,
        tamperRisk: "None",
        extractedData: { "Name": "Sneha Reddy", "DOB": "22/07/1994" },
        verificationChecks: [{ name: "UIDAI OTP", passed: true, details: "Verified" }]
      },
      {
        id: "DOC-502",
        name: "Salary Slips (3 Months)",
        type: "Income Proof",
        status: "Verified",
        uploadDate: "2026-08-16",
        fileSize: "1.8 MB",
        fileName: "infosys_salary_june_july_aug.pdf",
        ocrConfidence: 99.1,
        tamperRisk: "None",
        extractedData: { "Net Pay": "₹1,45,200", "Company": "Infosys Ltd" },
        verificationChecks: [{ name: "Corporate Domain Verification", passed: true, details: "Official email otp authenticated" }]
      },
      {
        id: "DOC-503",
        name: "Salary Bank Statement (3 Months)",
        type: "Bank Statement",
        status: "Verified",
        uploadDate: "2026-08-16",
        fileSize: "2.1 MB",
        fileName: "sbi_salary_statement.pdf",
        ocrConfidence: 99.4,
        tamperRisk: "None",
        extractedData: { "Salary Credits": "₹1,45,200", "Bounces": "0" },
        verificationChecks: [{ name: "Direct Salary Credit", passed: true, details: "Confirmed Infosys Ltd direct payroll" }]
      }
    ],
    dueDiligenceWorkflow: [
      {
        id: 1,
        title: "Application Received & Intake Check",
        description: "Intake verification",
        status: "completed",
        progress: 100,
        result: "Passed",
        timestamp: "2026-08-16 11:00 AM",
        details: [{ checkName: "Dedupe check", status: "pass", notes: "Clean" }]
      },
      {
        id: 2,
        title: "Document Verification & OCR Extraction",
        description: "Forensic document verification",
        status: "completed",
        progress: 100,
        result: "Passed - 99.4% OCR Confidence",
        timestamp: "2026-08-16 11:45 AM",
        details: [{ checkName: "Salary slip verification", status: "pass", notes: "Original PDF from Infosys payroll system" }]
      },
      {
        id: 3,
        title: "Identity & KYC Verification",
        description: "Aadhaar e-KYC & Biometrics",
        status: "completed",
        progress: 100,
        result: "Passed",
        timestamp: "2026-08-16 12:30 PM",
        details: [{ checkName: "PAN Match", status: "pass", notes: "Exact match" }]
      },
      {
        id: 4,
        title: "Financial & Cash Flow Verification",
        description: "FOIR calculation",
        status: "completed",
        progress: 100,
        result: "Passed - FOIR at 19.8%",
        timestamp: "2026-08-16 02:00 PM",
        details: [{ checkName: "Monthly EMI to Salary", status: "pass", notes: "Proposed EMI: ₹21,080 / Net Pay: ₹1.45L" }]
      },
      {
        id: 5,
        title: "Credit Assessment & Bureau Analysis",
        description: "CIBIL 770",
        status: "completed",
        progress: 100,
        result: "Passed",
        timestamp: "2026-08-16 03:30 PM",
        details: [{ checkName: "Credit Card Utilization", status: "pass", notes: "Utilization below 18%" }]
      },
      {
        id: 6,
        title: "AI Risk & Anomaly Engine",
        description: "Instant risk scoring",
        status: "completed",
        progress: 100,
        result: "Low Risk (85/100)",
        timestamp: "2026-08-16 04:30 PM",
        details: [{ checkName: "Unsecured debt load", status: "pass", notes: "No other active personal loans" }]
      },
      {
        id: 7,
        title: "Final Recommendation & Committee Sign-Off",
        description: "Underwriter approval",
        status: "in_progress",
        progress: 90,
        result: "Recommended for instant disbursement",
        timestamp: "2026-08-17 10:00 AM",
        details: [{ checkName: "Final Sanction Memo", status: "pass", notes: "Awaiting single-click release" }]
      }
    ],
    riskAnalysis: {
      overallScore: 85,
      riskCategory: "LOW",
      confidenceScore: 96.0,
      aiRecommendation: "RECOMMENDED FOR INSTANT APPROVAL. Strong salaried profile with ₹1.45L monthly salary, Tier-1 employer, CIBIL 770, and conservative FOIR of 19.8%.",
      executiveSummary: "Sneha Reddy is a Senior Product Specialist at Infosys Hyderabad with 6.5 years experience. Zero active unsecured loans, excellent credit card payment discipline, and fast repayment turnaround.",
      fiveCs: {
        character: { score: 90, summary: "CIBIL 770, zero late payments across 4 years." },
        capacity: { score: 88, summary: "Very low debt obligation; proposed EMI is only 14.5% of net salary." },
        capital: { score: 80, summary: "Healthy savings balance and mutual fund investments." },
        collateral: { score: 70, summary: "Unsecured personal loan facility backed by salaried covenant." },
        conditions: { score: 85, summary: "High job security in Tier-1 IT services leader." }
      },
      positiveIndicators: [
        "Tier-1 IT major employee (Infosys) with 6.5 years stability.",
        "Low FOIR of 19.8%.",
        "Clean CIBIL score of 770.",
        "Zero cheque bounces or delayed credit card payments."
      ],
      riskIndicators: [
        "Unsecured loan with no physical collateral."
      ],
      missingInformation: [],
      fraudFlags: [],
      financialMetrics: {
        averageMonthlyBalance: 98000,
        monthlyInflow: 145200,
        monthlyOutflow: 58000,
        foir: 19.8,
        ltv: 0,
        cibilScore: 770,
        bouncedChequesLast6Months: 0,
        gstMismatchPercentage: 0
      },
      monthlyCashflows: [
        { month: "Mar '26", inflow: 145200, outflow: 56000, netBalance: 89200 },
        { month: "Apr '26", inflow: 145200, outflow: 60000, netBalance: 85200 },
        { month: "May '26", inflow: 145200, outflow: 54000, netBalance: 91200 },
        { month: "Jun '26", inflow: 145200, outflow: 58000, netBalance: 87200 },
        { month: "Jul '26", inflow: 145200, outflow: 62000, netBalance: 83200 },
        { month: "Aug '26", inflow: 145200, outflow: 57000, netBalance: 88200 }
      ]
    },
    officerNotes: ["2026-08-16: Automated instant e-Sign link prepared for borrower."],
    lastUpdated: "2026-08-17 10:00 AM"
  },
  {
    id: "LG-1006",
    applicant: {
      name: "Amit Verma",
      email: "amit@vermalogistics.in",
      phone: "+91 94150 99234",
      dateOfBirth: "1979-05-18",
      gender: "Male",
      currentAddress: "Plot 19, Transport Nagar, Kanpur Road",
      city: "Lucknow",
      state: "Uttar Pradesh",
      pincode: "226012",
      aadhaarMasked: "XXXX-XXXX-1904",
      panNumber: "ANBPV7710M",
      cibilScore: 710,
    },
    loan: {
      type: "Commercial Vehicle",
      requestedAmount: 1800000,
      approvedAmount: 1500000,
      tenureMonths: 48,
      interestRate: 12.00,
      purpose: "Purchase of 2 Tata Signa Heavy Multi-Axle Commercial Trucks",
      collateralType: "Hypothecation of Commercial Vehicles",
      collateralValue: 2200000,
      applicationDate: "2026-08-11",
      targetDisbursementDate: "2026-08-26",
    },
    business: {
      entityName: "Verma Freight & Logistics Carriers",
      constitution: "Proprietorship",
      gstin: "09ANBPV7710M1ZU",
      udyamNumber: "UDYAM-UP-50-0034189",
      natureOfBusiness: "Interstate Freight Transport & Logistics Services",
      vintageYears: 5.0,
      annualTurnover: 8400000,
      reportedProfit: 980000,
      registeredAddress: "Transport Nagar, Kanpur Road, Lucknow - 226012",
      employeeCount: 9,
    },
    verificationStatus: "Pending",
    applicationStatus: "Requires Documentation",
    assignedOfficer: {
      name: "Vikram Adani",
      id: "OFF-5502",
      role: "Sr. Credit Underwriter",
      branch: "Lucknow Commercial Hub",
    },
    documents: [
      {
        id: "DOC-601",
        name: "Aadhaar Card",
        type: "Aadhaar",
        status: "Verified",
        uploadDate: "2026-08-11",
        fileSize: "1.3 MB",
        fileName: "amit_verma_aadhaar.pdf",
        ocrConfidence: 98.6,
        tamperRisk: "None",
        extractedData: { "Name": "Amit Verma", "Address": "Lucknow, UP" },
        verificationChecks: [{ name: "eKYC", passed: true, details: "Verified" }]
      },
      {
        id: "DOC-602",
        name: "PAN Card",
        type: "PAN",
        status: "Verified",
        uploadDate: "2026-08-11",
        fileSize: "820 KB",
        fileName: "pan_verma.pdf",
        ocrConfidence: 99.0,
        tamperRisk: "None",
        extractedData: { "PAN": "ANBPV7710M", "Name": "AMIT VERMA" },
        verificationChecks: [{ name: "NSDL", passed: true, details: "Active" }]
      },
      {
        id: "DOC-603",
        name: "Bank Statements (6 Months)",
        type: "Bank Statement",
        status: "Verified",
        uploadDate: "2026-08-11",
        fileSize: "3.9 MB",
        fileName: "pnb_current_account.pdf",
        ocrConfidence: 96.5,
        tamperRisk: "None",
        extractedData: { "AMB": "₹1,12,000", "Bounces": "1" },
        verificationChecks: [{ name: "Transaction verification", passed: true, details: "Fuel & toll payments consistent" }]
      },
      {
        id: "DOC-604",
        name: "ITR AY 2025-26 (Pending Acknowledgment)",
        type: "Income Proof",
        status: "Pending",
        uploadDate: "2026-08-11",
        fileSize: "1.2 MB",
        fileName: "itr_unverified_draft.pdf",
        ocrConfidence: 89.0,
        tamperRisk: "Low",
        extractedData: { "Status": "Draft Copy - E-verification pending" },
        verificationChecks: [{ name: "TRACES Acknowledgement", passed: false, details: "Missing final signed e-verification acknowledgement" }]
      }
    ],
    dueDiligenceWorkflow: [
      {
        id: 1,
        title: "Application Received & Intake Check",
        description: "Intake checks",
        status: "completed",
        progress: 100,
        result: "Passed",
        timestamp: "2026-08-11 10:00 AM",
        details: [{ checkName: "Intake", status: "pass", notes: "Eligible" }]
      },
      {
        id: 2,
        title: "Document Verification & OCR Extraction",
        description: "Forensic document verification",
        status: "in_progress",
        progress: 70,
        result: "Action Required: Missing signed ITR-V copy",
        timestamp: "2026-08-11 12:00 PM",
        details: [
          { checkName: "Aadhaar & PAN", status: "pass", notes: "Verified" },
          { checkName: "ITR Acknowledgement", status: "warning", notes: "Draft uploaded without e-filing acknowledgement" }
        ]
      },
      {
        id: 3,
        title: "Identity & KYC Verification",
        description: "KYC validation",
        status: "completed",
        progress: 100,
        result: "Passed",
        timestamp: "2026-08-11 02:00 PM",
        details: [{ checkName: "KYC", status: "pass", notes: "Match" }]
      },
      {
        id: 4,
        title: "Financial & Cash Flow Verification",
        description: "Bank Statement Cashflow analysis",
        status: "completed",
        progress: 100,
        result: "Passed - Fuel & toll expenditures match freight turnover",
        timestamp: "2026-08-12 11:00 AM",
        details: [{ checkName: "Cashflow", status: "pass", notes: "Steady ₹7L/mo gross freight inflows" }]
      },
      {
        id: 5,
        title: "Credit Assessment & Bureau Analysis",
        description: "CIBIL score 710",
        status: "completed",
        progress: 100,
        result: "Moderate Credit Quality (CIBIL 710)",
        timestamp: "2026-08-12 03:00 PM",
        details: [{ checkName: "Bureau check", status: "pass", notes: "1 technical bounce in 2024 (cleared within 3 days)" }]
      },
      {
        id: 6,
        title: "AI Risk & Anomaly Engine",
        description: "Commercial asset risk model",
        status: "completed",
        progress: 100,
        result: "Moderate Risk (64/100)",
        timestamp: "2026-08-13 10:00 AM",
        details: [{ checkName: "Fleet asset valuation", status: "pass", notes: "Tata dealer pro-forma invoice validated" }]
      },
      {
        id: 7,
        title: "Final Recommendation & Committee Sign-Off",
        description: "Sanction conditional on ITR-V",
        status: "pending",
        progress: 50,
        result: "Pending Applicant Response for ITR-V",
        timestamp: "2026-08-13 01:00 PM",
        details: [{ checkName: "Sanction terms", status: "info", notes: "Approved in-principle at ₹15L subject to ITR submission" }]
      }
    ],
    riskAnalysis: {
      overallScore: 64,
      riskCategory: "MEDIUM",
      confidenceScore: 88.0,
      aiRecommendation: "CONDITIONAL APPROVAL RECOMMENDED. Recommend sanction of ₹15,00,000 (reduced from ₹18,00,000 to maintain 70% LTV) upon submission of official e-verified ITR-V acknowledgment.",
      executiveSummary: "Verma Logistics operates a fleet of 6 trucks with steady interstate transport contracts. Good operational cashflow, but loan sanction is blocked awaiting official ITR-V e-filing acknowledgment from Income Tax portal.",
      fiveCs: {
        character: { score: 72, summary: "CIBIL 710, satisfactory business vintage of 5 years." },
        capacity: { score: 68, summary: "Steady freight contracts cover vehicle EMI; FOIR is 44.2%." },
        capital: { score: 60, summary: "Adequate margin money (25% down payment deposited)." },
        collateral: { score: 78, summary: "First charge / hypothecation on 2 brand-new Tata commercial vehicles." },
        conditions: { score: 65, summary: "Diesel price sensitivity and highway freight demand fluctuations." }
      },
      positiveIndicators: [
        "5 years in transport business with established freight client relationships.",
        "Primary hypothecation charge on newly purchased vehicles.",
        "Satisfactory average monthly balance of ₹1.12 Lakhs."
      ],
      riskIndicators: [
        "Missing e-verified ITR-V acknowledgement for recent financial year.",
        "Single technical cheque bounce noted in historical records (settled in 48h).",
        "Higher diesel operational cost exposure."
      ],
      missingInformation: [
        "ITR-V signed acknowledgement for AY 2025-26.",
        "Fastag 6-month toll deduction statement."
      ],
      fraudFlags: [],
      financialMetrics: {
        averageMonthlyBalance: 112000,
        monthlyInflow: 710000,
        monthlyOutflow: 615000,
        foir: 44.2,
        ltv: 68.1,
        cibilScore: 710,
        bouncedChequesLast6Months: 1,
        gstMismatchPercentage: 6.4
      },
      monthlyCashflows: [
        { month: "Mar '26", inflow: 680000, outflow: 590000, netBalance: 90000 },
        { month: "Apr '26", inflow: 730000, outflow: 630000, netBalance: 100000 },
        { month: "May '26", inflow: 690000, outflow: 605000, netBalance: 85000 },
        { month: "Jun '26", inflow: 740000, outflow: 640000, netBalance: 100000 },
        { month: "Jul '26", inflow: 700000, outflow: 610000, netBalance: 90000 },
        { month: "Aug '26", inflow: 720000, outflow: 615000, netBalance: 105000 }
      ]
    },
    officerNotes: ["2026-08-13: SMS and Email notification sent to borrower requesting ITR-V e-filing receipt."],
    lastUpdated: "2026-08-13 01:00 PM"
  },
  {
    id: "LG-1007",
    applicant: {
      name: "Ananya Iyer",
      email: "ananya@greenleafagro.in",
      phone: "+91 94441 82901",
      dateOfBirth: "1991-10-08",
      gender: "Female",
      currentAddress: "14, Karpagam Avenue, R.A. Puram",
      city: "Chennai",
      state: "Tamil Nadu",
      pincode: "600028",
      aadhaarMasked: "XXXX-XXXX-5521",
      panNumber: "AAGPI3312Q",
      cibilScore: 765,
    },
    loan: {
      type: "MSME Growth Credit",
      requestedAmount: 1200000,
      approvedAmount: 1200000,
      tenureMonths: 36,
      interestRate: 11.00,
      purpose: "Cold storage facility setup & organic food packaging machinery",
      collateralType: "Commercial Cold Storage Property",
      collateralValue: 2100000,
      applicationDate: "2026-08-15",
      targetDisbursementDate: "2026-08-24",
    },
    business: {
      entityName: "GreenLeaf Agro Food Products",
      constitution: "Proprietorship",
      gstin: "33AAGPI3312Q1ZR",
      udyamNumber: "UDYAM-TN-02-0056194",
      natureOfBusiness: "Organic Food Processing, Cold Chain & Retail Distribution",
      vintageYears: 4.2,
      annualTurnover: 6200000,
      reportedProfit: 890000,
      registeredAddress: "SIDCO Industrial Estate, Guindy, Chennai - 600032",
      employeeCount: 11,
    },
    verificationStatus: "Verified",
    applicationStatus: "Under Review",
    assignedOfficer: {
      name: "Sneha Raman",
      id: "OFF-3310",
      role: "MSME Underwriting Specialist",
      branch: "Chennai Guindy SME Center",
    },
    documents: [
      {
        id: "DOC-701",
        name: "Aadhaar e-KYC",
        type: "Aadhaar",
        status: "Verified",
        uploadDate: "2026-08-15",
        fileSize: "1.1 MB",
        fileName: "ananya_aadhaar.pdf",
        ocrConfidence: 99.5,
        tamperRisk: "None",
        extractedData: { "Name": "Ananya Iyer", "City": "Chennai" },
        verificationChecks: [{ name: "UIDAI OTP", passed: true, details: "Verified" }]
      },
      {
        id: "DOC-702",
        name: "PAN Card",
        type: "PAN",
        status: "Verified",
        uploadDate: "2026-08-15",
        fileSize: "790 KB",
        fileName: "pan_ananya.pdf",
        ocrConfidence: 98.8,
        tamperRisk: "None",
        extractedData: { "PAN": "AAGPI3312Q", "Name": "ANANYA IYER" },
        verificationChecks: [{ name: "NSDL", passed: true, details: "Active" }]
      },
      {
        id: "DOC-703",
        name: "Bank Statements (6 Months - Canara Bank)",
        type: "Bank Statement",
        status: "Verified",
        uploadDate: "2026-08-15",
        fileSize: "3.6 MB",
        fileName: "canara_bank_statement.pdf",
        ocrConfidence: 98.1,
        tamperRisk: "None",
        extractedData: { "AMB": "₹1,48,000", "Bounces": "0" },
        verificationChecks: [{ name: "Cashflow checks", passed: true, details: "Healthy retail transactions" }]
      }
    ],
    dueDiligenceWorkflow: [
      {
        id: 1,
        title: "Application Received & Intake Check",
        description: "MSME intake",
        status: "completed",
        progress: 100,
        result: "Passed",
        timestamp: "2026-08-15 10:00 AM",
        details: [{ checkName: "Dedupe check", status: "pass", notes: "Clean" }]
      },
      {
        id: 2,
        title: "Document Verification & OCR Extraction",
        description: "Forensic document verification",
        status: "completed",
        progress: 100,
        result: "Passed - 98.8% OCR Confidence",
        timestamp: "2026-08-15 11:30 AM",
        details: [{ checkName: "FSSAI License check", status: "pass", notes: "FSSAI food processing license active" }]
      },
      {
        id: 3,
        title: "Identity & KYC Verification",
        description: "Biometrics & Aadhaar",
        status: "completed",
        progress: 100,
        result: "Passed",
        timestamp: "2026-08-15 01:00 PM",
        details: [{ checkName: "KYC", status: "pass", notes: "Match" }]
      },
      {
        id: 4,
        title: "Financial & Cash Flow Verification",
        description: "Reconciliation",
        status: "completed",
        progress: 100,
        result: "Passed - Turnover ₹62 Lakhs",
        timestamp: "2026-08-16 10:00 AM",
        details: [{ checkName: "DSCR", status: "pass", notes: "2.05x" }]
      },
      {
        id: 5,
        title: "Credit Assessment & Bureau Analysis",
        description: "CIBIL 765",
        status: "completed",
        progress: 100,
        result: "Passed",
        timestamp: "2026-08-16 02:00 PM",
        details: [{ checkName: "Bureau", status: "pass", notes: "Good" }]
      },
      {
        id: 6,
        title: "AI Risk & Anomaly Engine",
        description: "MSME risk model",
        status: "completed",
        progress: 100,
        result: "Low Risk (79/100)",
        timestamp: "2026-08-16 04:30 PM",
        details: [{ checkName: "Collateral LTV", status: "pass", notes: "LTV 57.1% on cold storage premises" }]
      },
      {
        id: 7,
        title: "Final Recommendation & Committee Sign-Off",
        description: "Approval stage",
        status: "in_progress",
        progress: 80,
        result: "Ready for Underwriter Approval",
        timestamp: "2026-08-17 09:30 AM",
        details: [{ checkName: "Sanction review", status: "pass", notes: "Ready for sanction" }]
      }
    ],
    riskAnalysis: {
      overallScore: 79,
      riskCategory: "LOW",
      confidenceScore: 93.5,
      aiRecommendation: "RECOMMENDED FOR APPROVAL. Business operates in high-growth organic food sector with verified FSSAI compliance and healthy DSCR of 2.05x.",
      executiveSummary: "GreenLeaf Agro Food Products exhibits solid fundamentals with ₹62L annual turnover and ₹1.48L average bank balance. Collateral in Guindy SIDCO provides 175% cover.",
      fiveCs: {
        character: { score: 86, summary: "CIBIL 765, strong entrepreneurial record in Chennai retail." },
        capacity: { score: 80, summary: "Operating cashflows cover proposed ₹39,200 EMI comfortably." },
        capital: { score: 75, summary: "Steady reinvestment into cold storage infrastructure." },
        collateral: { score: 82, summary: "SIDCO Guindy commercial unit valued at ₹21 Lakhs." },
        conditions: { score: 85, summary: "Favorable consumer demand shift toward packaged organic foods." }
      },
      positiveIndicators: [
        "Verified FSSAI central license and Udyam certification.",
        "Zero cheque bounces across past 12 months.",
        "Strong collateral coverage of 1.75x (LTV 57.1%).",
        "Consistent turnover growth of 18% YoY."
      ],
      riskIndicators: [
        "Perishable inventory risk (mitigated by new cold storage investment)."
      ],
      missingInformation: [],
      fraudFlags: [],
      financialMetrics: {
        averageMonthlyBalance: 148000,
        monthlyInflow: 520000,
        monthlyOutflow: 430000,
        foir: 34.0,
        ltv: 57.1,
        cibilScore: 765,
        bouncedChequesLast6Months: 0,
        gstMismatchPercentage: 3.1
      },
      monthlyCashflows: [
        { month: "Mar '26", inflow: 490000, outflow: 410000, netBalance: 80000 },
        { month: "Apr '26", inflow: 510000, outflow: 420000, netBalance: 90000 },
        { month: "May '26", inflow: 540000, outflow: 445000, netBalance: 95000 },
        { month: "Jun '26", inflow: 530000, outflow: 435000, netBalance: 95000 },
        { month: "Jul '26", inflow: 515000, outflow: 425000, netBalance: 90000 },
        { month: "Aug '26", inflow: 535000, outflow: 445000, netBalance: 90000 }
      ]
    },
    officerNotes: ["2026-08-16: Site inspection completed at Guindy SIDCO estate."],
    lastUpdated: "2026-08-17 09:30 AM"
  },
  {
    id: "LG-1008",
    applicant: {
      name: "Mohammed Tariq",
      email: "tariq.fasttrack@rediffmail.com",
      phone: "+91 98450 77123",
      dateOfBirth: "1987-12-03",
      gender: "Male",
      currentAddress: "Shop 8, Broadway Market, Shivajinagar",
      city: "Bengaluru",
      state: "Karnataka",
      pincode: "560051",
      aadhaarMasked: "XXXX-XXXX-7701",
      panNumber: "AAQPT1904E",
      cibilScore: 590,
    },
    loan: {
      type: "Business Loan",
      requestedAmount: 1500000,
      approvedAmount: 0,
      tenureMonths: 36,
      interestRate: 15.00,
      purpose: "Wholesale automobile spare parts inventory purchase",
      collateralType: "Third Party Guarantee & Stock",
      collateralValue: 800000,
      applicationDate: "2026-08-14",
      targetDisbursementDate: "2026-08-25",
    },
    business: {
      entityName: "FastTrack Auto Spares & Accessories",
      constitution: "Proprietorship",
      gstin: "29AAQPT1904E1Z4",
      udyamNumber: "UDYAM-KR-03-0099412",
      natureOfBusiness: "Automobile Spare Parts Trading",
      vintageYears: 1.5,
      annualTurnover: 12000000,
      reportedProfit: 190000,
      registeredAddress: "Broadway Market, Shivajinagar, Bengaluru - 560051",
      employeeCount: 3,
    },
    verificationStatus: "Failed",
    applicationStatus: "Rejected",
    assignedOfficer: {
      name: "Sneha Raman",
      id: "OFF-3310",
      role: "Sr. Credit Underwriter",
      branch: "Bengaluru Commercial Hub",
    },
    documents: [
      {
        id: "DOC-801",
        name: "Aadhaar Card",
        type: "Aadhaar",
        status: "Flagged",
        uploadDate: "2026-08-14",
        fileSize: "1.1 MB",
        fileName: "tariq_aadhaar.pdf",
        ocrConfidence: 74.0,
        tamperRisk: "High",
        extractedData: { "Name": "Mohammed Tariq", "DOB Mismatch": "12/03/1987 vs 03/12/1985" },
        verificationChecks: [
          { name: "UIDAI Database Match", passed: false, details: "Name and DOB discrepancy with official UIDAI registry" }
        ]
      },
      {
        id: "DOC-802",
        name: "Bank Statement (Canara Bank)",
        type: "Bank Statement",
        status: "Failed",
        uploadDate: "2026-08-14",
        fileSize: "2.4 MB",
        fileName: "canara_bank_tariq.pdf",
        ocrConfidence: 62.5,
        tamperRisk: "High",
        extractedData: { "Software Detected": "Adobe Acrobat Pro PDF Editor (Edited On: 2026-08-13)" },
        verificationChecks: [
          { name: "Forensic PDF Metadata Check", passed: false, details: "CRITICAL: PDF created using desktop editor. Hex inspection shows modified font bounding boxes and spliced balance lines." },
          { name: "Balance Calculation Check", passed: false, details: "Running balance mathematical summation does not tally across 14 transactions" }
        ]
      }
    ],
    dueDiligenceWorkflow: [
      {
        id: 1,
        title: "Application Received & Intake Check",
        description: "Intake checks",
        status: "completed",
        progress: 100,
        result: "Intake completed",
        timestamp: "2026-08-14 11:00 AM",
        details: [{ checkName: "Intake", status: "pass", notes: "Received" }]
      },
      {
        id: 2,
        title: "Document Verification & OCR Extraction",
        description: "Forensic document verification",
        status: "flagged",
        progress: 100,
        result: "CRITICAL FRAUD: PDF Document Tampering Detected",
        timestamp: "2026-08-14 01:00 PM",
        details: [
          { checkName: "PDF Metadata Forensics", status: "fail", notes: "Bank statement modified via Adobe Acrobat Pro on 2026-08-13" },
          { checkName: "Math checksum audit", status: "fail", notes: "14 debit entries show fake closing balance calculations" }
        ]
      },
      {
        id: 3,
        title: "Identity & KYC Verification",
        description: "Government database verification",
        status: "flagged",
        progress: 100,
        result: "FAILED - Name & DOB mismatch with NSDL/UIDAI",
        timestamp: "2026-08-14 02:30 PM",
        details: [{ checkName: "UIDAI eKYC", status: "fail", notes: "Aadhaar number registered to different DOB in central database" }]
      },
      {
        id: 4,
        title: "Financial & Cash Flow Verification",
        description: "Cashflow integrity audit",
        status: "flagged",
        progress: 100,
        result: "FAILED - Forged bank records",
        timestamp: "2026-08-14 03:30 PM",
        details: [{ checkName: "Bank verification", status: "fail", notes: "Branch confirmation: Account number does not exist at Canara Bank branch" }]
      },
      {
        id: 5,
        title: "Credit Assessment & Bureau Analysis",
        description: "Bureau score evaluation",
        status: "flagged",
        progress: 100,
        result: "FAILED - CIBIL 590 with 2 active write-offs",
        timestamp: "2026-08-14 04:30 PM",
        details: [{ checkName: "CIBIL Bureau", status: "fail", notes: "2 past personal loan accounts written off (Suit filed)" }]
      },
      {
        id: 6,
        title: "AI Risk & Anomaly Engine",
        description: "Fraud classification",
        status: "flagged",
        progress: 100,
        result: "CRITICAL RISK (Score: 24/100) - Forgery & Fraud Confirmed",
        timestamp: "2026-08-15 10:00 AM",
        details: [{ checkName: "Fraud Engine Flag", status: "fail", notes: "Categorized as High Fraud Risk - Blacklist recommendation" }]
      },
      {
        id: 7,
        title: "Final Recommendation & Committee Sign-Off",
        description: "Outright Rejection & Blacklist",
        status: "completed",
        progress: 100,
        result: "APPLICATION REJECTED & REPORTED TO INDIAN BANKING FRAUD REPOSITORY",
        timestamp: "2026-08-15 11:30 AM",
        details: [{ checkName: "Rejection Order", status: "fail", notes: "Formal rejection notice issued with fraud rationale" }]
      }
    ],
    riskAnalysis: {
      overallScore: 24,
      riskCategory: "CRITICAL",
      confidenceScore: 99.8,
      aiRecommendation: "IMMEDIATE REJECTION AND FRAUD REPOSITORY BLACKLISTING. Critical fraudulent submission: Forged PDF bank statement generated using Adobe Acrobat, non-existent Canara Bank account number, and CIBIL score of 590 with 2 suit-filed loan write-offs.",
      executiveSummary: "Application LG-1008 from FastTrack Auto Spares failed all primary integrity screens. AI forensic image and PDF stream analysis found clear metadata proof of document alteration. Account verification with Canara Bank confirmed fictitious records. CIBIL score is 590 with active default suits.",
      fiveCs: {
        character: { score: 10, summary: "CRITICAL: Forged financial documents, 2 active loan write-offs, CIBIL 590." },
        capacity: { score: 15, summary: "Fabricated turnover; actual capacity cannot be established." },
        capital: { score: 20, summary: "Distressed balance sheet with unverified claims." },
        collateral: { score: 25, summary: "Inadequate third-party guarantee with no tangible title deeds." },
        conditions: { score: 30, summary: "High delinquency rate in unorganized spare parts sector." }
      },
      positiveIndicators: [],
      riskIndicators: [
        "Document manipulation detected by AI Forensic Engine.",
        "Canara Bank confirmed account number is non-existent.",
        "CIBIL score is 590 with 2 loan write-offs (Suit Filed).",
        "UIDAI DOB does not match application submitted data."
      ],
      missingInformation: [],
      fraudFlags: [
        {
          title: "Forged Bank Statement PDF (Forensic Evidence)",
          severity: "CRITICAL",
          description: "AI metadata inspector detected Adobe Acrobat Pro metadata and spliced font glyphs on closing balance columns.",
          impact: "Direct criminal fraud attempt to forge banking records."
        },
        {
          title: "Non-Existent Bank Account Confirmation",
          severity: "CRITICAL",
          description: "Branch API lookup confirmed that Account #XXXXXX9901 does not exist in Canara Bank core banking database.",
          impact: "Fabricated financial institution identity."
        },
        {
          title: "Suit-Filed Default Records in CIBIL",
          severity: "HIGH",
          description: "Two previously written-off personal loan accounts with active recovery litigation.",
          impact: "Extreme probability of intentional default."
        }
      ],
      financialMetrics: {
        averageMonthlyBalance: 0,
        monthlyInflow: 0,
        monthlyOutflow: 0,
        foir: 99.0,
        ltv: 187.5,
        cibilScore: 590,
        bouncedChequesLast6Months: 12,
        gstMismatchPercentage: 88.0
      },
      monthlyCashflows: [
        { month: "Mar '26", inflow: 0, outflow: 0, netBalance: 0 },
        { month: "Apr '26", inflow: 0, outflow: 0, netBalance: 0 },
        { month: "May '26", inflow: 0, outflow: 0, netBalance: 0 },
        { month: "Jun '26", inflow: 0, outflow: 0, netBalance: 0 },
        { month: "Jul '26", inflow: 0, outflow: 0, netBalance: 0 },
        { month: "Aug '26", inflow: 0, outflow: 0, netBalance: 0 }
      ]
    },
    officerNotes: [
      "2026-08-14: Branch fraud alert sent to Zonal Vigilance Officer.",
      "2026-08-15: Rejection letter dispatched. PAN flagged in National Banking Negative Database."
    ],
    lastUpdated: "2026-08-15 11:30 AM"
  }
];
