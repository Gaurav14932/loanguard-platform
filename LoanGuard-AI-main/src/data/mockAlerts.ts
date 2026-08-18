import { AlertItem } from "@/types";

export const MOCK_ALERTS: AlertItem[] = [
  {
    id: "ALT-901",
    applicationId: "LG-1008",
    applicantName: "Mohammed Tariq (FastTrack Auto)",
    title: "Critical PDF Metadata Tampering & Hex Alteration",
    description: "Bank statement PDF for Canara Bank was edited using Adobe Acrobat Pro desktop tool. Balance lines were artificially spliced.",
    severity: "CRITICAL",
    timestamp: "10 mins ago",
    category: "Fraud",
    status: "Open"
  },
  {
    id: "ALT-902",
    applicationId: "LG-1004",
    applicantName: "Rajesh Kumar (Nova Tech Electro)",
    title: "GST vs Bank Turnover Mismatch (54.1%)",
    description: "Reported GSTR-3B turnover of ₹3.1 Cr diverges drastically from ₹1.42 Cr total annual banking credits. High probability of circular invoicing.",
    severity: "HIGH",
    timestamp: "42 mins ago",
    category: "Financial",
    status: "Open"
  },
  {
    id: "ALT-903",
    applicationId: "LG-1004",
    applicantName: "Rajesh Kumar (Nova Tech Electro)",
    title: "Circular Fund Flow & High Bounce Rate (7 Bounces)",
    description: "Detected 7 outward ECS return entries and ₹18.4 Lakhs rotating between 3 sister entities within 48-hour cycles.",
    severity: "HIGH",
    timestamp: "2 hours ago",
    category: "Fraud",
    status: "Acknowledged"
  },
  {
    id: "ALT-904",
    applicationId: "LG-1006",
    applicantName: "Amit Verma (Verma Logistics)",
    title: "Missing Official E-Verified ITR-V Acknowledgment",
    description: "Uploaded ITR document is an unverified draft copy without TRACES digital token or IT department acknowledgement number.",
    severity: "MEDIUM",
    timestamp: "5 hours ago",
    category: "Document",
    status: "Open"
  },
  {
    id: "ALT-905",
    applicationId: "LG-1001",
    applicantName: "Rahul Sharma (Apex Industrial)",
    title: "Minor Name Formats on PAN vs Aadhaar",
    description: "Aadhaar contains middle name 'Rahul Kumar Sharma' whereas PAN displays 'Rahul Sharma'. Passed automated fuzzy similarity score (94.2%).",
    severity: "LOW",
    timestamp: "1 day ago",
    category: "Identity",
    status: "Resolved"
  },
  {
    id: "ALT-906",
    applicationId: "LG-1002",
    applicantName: "Priya Patel (Shreeji Textiles)",
    title: "Export Order Letter of Credit Verified",
    description: "Automated Swift MT700 confirmation received for ₹65 Lakhs textile export order from Dubai buyer.",
    severity: "LOW",
    timestamp: "1 day ago",
    category: "Compliance",
    status: "Resolved"
  }
];
