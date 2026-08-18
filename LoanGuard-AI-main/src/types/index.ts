export type RiskLevel = 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';

export type LoanType = 
  | 'Business Loan' 
  | 'MSME Growth Credit' 
  | 'Home Loan' 
  | 'Personal Loan' 
  | 'Commercial Vehicle' 
  | 'Working Capital Facility';

export type VerificationStatus = 
  | 'Verified' 
  | 'Pending' 
  | 'Under Review' 
  | 'Flagged' 
  | 'Failed';

export type ApplicationStatus = 
  | 'Under Review' 
  | 'Verified' 
  | 'Approved' 
  | 'Rejected' 
  | 'Escalated' 
  | 'Requires Documentation';

export interface DocumentInfo {
  id: string;
  name: string;
  type: 'Aadhaar' | 'PAN' | 'Bank Statement' | 'Income Proof' | 'Business Registration' | 'Address Proof' | 'GST Returns';
  status: 'Verified' | 'Pending' | 'Flagged' | 'Failed';
  uploadDate: string;
  fileSize: string;
  fileName: string;
  ocrConfidence: number;
  tamperRisk: 'None' | 'Low' | 'Suspicious' | 'High';
  extractedData: Record<string, string>;
  verificationChecks: {
    name: string;
    passed: boolean;
    details: string;
  }[];
}

export interface DueDiligenceStep {
  id: number;
  title: string;
  description: string;
  status: 'completed' | 'in_progress' | 'pending' | 'flagged';
  progress: number;
  result: string;
  timestamp: string;
  details: {
    checkName: string;
    status: 'pass' | 'fail' | 'warning' | 'info';
    notes: string;
  }[];
}

export interface RiskAnalysisReport {
  overallScore: number; // 0 - 100 (Higher is safer, or risk score)
  riskCategory: RiskLevel;
  confidenceScore: number;
  aiRecommendation: string;
  executiveSummary: string;
  fiveCs: {
    character: { score: number; summary: string };
    capacity: { score: number; summary: string };
    capital: { score: number; summary: string };
    collateral: { score: number; summary: string };
    conditions: { score: number; summary: string };
  };
  positiveIndicators: string[];
  riskIndicators: string[];
  missingInformation: string[];
  fraudFlags: {
    title: string;
    severity: RiskLevel;
    description: string;
    impact: string;
  }[];
  financialMetrics: {
    averageMonthlyBalance: number;
    monthlyInflow: number;
    monthlyOutflow: number;
    foir: number; // Fixed Obligation to Income Ratio (%)
    ltv: number; // Loan to Value (%)
    cibilScore: number;
    bouncedChequesLast6Months: number;
    gstMismatchPercentage: number;
  };
  monthlyCashflows: {
    month: string;
    inflow: number;
    outflow: number;
    netBalance: number;
  }[];
}

export interface LoanApplication {
  id: string; // e.g. LG-1001
  applicant: {
    name: string;
    email: string;
    phone: string;
    dateOfBirth: string;
    gender: string;
    currentAddress: string;
    city: string;
    state: string;
    pincode: string;
    aadhaarMasked: string;
    panNumber: string;
    cibilScore: number;
    avatarUrl?: string;
  };
  loan: {
    type: LoanType;
    requestedAmount: number; // in INR
    approvedAmount?: number;
    tenureMonths: number;
    interestRate: number; // e.g. 10.5%
    purpose: string;
    collateralType?: string;
    collateralValue?: number;
    applicationDate: string;
    targetDisbursementDate: string;
  };
  business?: {
    entityName: string;
    constitution: 'Private Limited' | 'Partnership' | 'Proprietorship' | 'LLP' | 'Individual';
    gstin: string;
    udyamNumber: string;
    natureOfBusiness: string;
    vintageYears: number;
    annualTurnover: number;
    reportedProfit: number;
    registeredAddress: string;
    employeeCount: number;
  };
  employment?: {
    employerName: string;
    designation: string;
    employmentType: 'Permanent' | 'Contractual' | 'Self-Employed';
    workExperienceYears: number;
    monthlySalary: number;
    epfoStatus: 'Verified' | 'Unverified' | 'Mismatch';
  };
  documents: DocumentInfo[];
  dueDiligenceWorkflow: DueDiligenceStep[];
  riskAnalysis: RiskAnalysisReport;
  verificationStatus: VerificationStatus;
  applicationStatus: ApplicationStatus;
  assignedOfficer: {
    name: string;
    id: string;
    role: string;
    branch: string;
  };
  officerNotes?: string[];
  lastUpdated: string;
}

export interface AlertItem {
  id: string;
  applicationId: string;
  applicantName: string;
  title: string;
  description: string;
  severity: RiskLevel;
  timestamp: string;
  category: 'Document' | 'Financial' | 'Identity' | 'Fraud' | 'Compliance';
  status: 'Open' | 'Acknowledged' | 'Resolved' | 'Dismissed';
}

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  role: 'Senior Credit Underwriter' | 'Risk & Compliance Officer' | 'Branch Credit Manager' | 'Chief Risk Officer';
  bankBranch: string;
  employeeCode: string;
  avatar: string;
}
