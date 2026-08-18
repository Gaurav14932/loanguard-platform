"use client";

import React, { useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import {
  ArrowLeft,
  User,
  Building,
  CreditCard,
  FileText,
  ShieldCheck,
  AlertTriangle,
  FileCheck2,
  TrendingUp,
  Download,
  Printer,
  Sparkles,
  CheckCircle2,
  XCircle,
  Clock,
  Send,
  Eye,
  DollarSign,
  AlertOctagon,
  Calendar,
  Phone,
  Mail,
  MapPin,
  FileSpreadsheet,
} from "lucide-react";
import { useApp } from "@/context/AppContext";
import { AppLayout } from "@/components/layout/AppLayout";
import { Card, CardHeader, CardTitle, CardContent, CardDescription, CardFooter } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { RiskScoreGauge } from "@/components/ui/RiskScoreGauge";
import { DocumentPreviewModal } from "@/components/ui/DocumentPreviewModal";
import { RunAnalysisModal } from "@/components/ui/RunAnalysisModal";
import { DocumentInfo, ApplicationStatus } from "@/types";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
} from "recharts";

export default function ApplicationDetailsPage() {
  const params = useParams();
  const router = useRouter();
  const appId = (params?.id as string) || "LG-1001";

  const {
    applications,
    updateApplicationStatus,
    runAIAnalysisForApp,
    addToast,
    selectApplicationById,
  } = useApp();

  const app = applications.find((a) => a.id === appId) || applications[0];

  const [activeDoc, setActiveDoc] = useState<DocumentInfo | null>(null);
  const [isAnalysisModalOpen, setIsAnalysisModalOpen] = useState<boolean>(false);
  const [officerNoteText, setOfficerNoteText] = useState<string>("");
  const [activeTab, setActiveTab] = useState<
    "overview" | "financials" | "documents" | "due-diligence" | "risk-analysis" | "audit"
  >("overview");

  const handleStatusChange = (newStatus: ApplicationStatus) => {
    updateApplicationStatus(app.id, newStatus, officerNoteText.trim() || undefined);
    setOfficerNoteText("");
  };

  const handleAddNote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!officerNoteText.trim()) return;
    updateApplicationStatus(app.id, app.applicationStatus, officerNoteText.trim());
    setOfficerNoteText("");
  };

  return (
    <AppLayout>
      {/* Top Header & Breadcrumb */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <Link
            href="/applications"
            className="p-2 rounded-xl bg-white border border-slate-200 hover:bg-slate-50 text-slate-600 transition-colors shadow-sm"
          >
            <ArrowLeft className="w-4 h-4" />
          </Link>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-mono font-bold text-blue-700 text-sm">
                {app.id}
              </span>
              <span className="text-slate-300">•</span>
              <h1 className="text-xl font-bold text-slate-900 tracking-tight">
                {app.applicant.name}
              </h1>
              <Badge
                variant={
                  app.applicationStatus === "Approved"
                    ? "success"
                    : app.applicationStatus === "Under Review"
                    ? "primary"
                    : app.applicationStatus === "Escalated"
                    ? "danger"
                    : app.applicationStatus === "Rejected"
                    ? "critical"
                    : "warning"
                }
              >
                {app.applicationStatus}
              </Badge>
            </div>
            <p className="text-xs text-slate-500 mt-0.5">
              {app.loan.type} • Requested ₹{app.loan.requestedAmount.toLocaleString("en-IN")} • Intake: {app.loan.applicationDate}
            </p>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => router.push(`/reports?id=${app.id}`)}
            leftIcon={<Printer className="w-3.5 h-3.5" />}
          >
            Generate Credit Dossier
          </Button>

          <Button
            variant="primary"
            size="sm"
            onClick={() => setIsAnalysisModalOpen(true)}
            leftIcon={<Sparkles className="w-3.5 h-3.5" />}
          >
            Re-Run AI Diligence
          </Button>
        </div>
      </div>

      {/* Prominent Risk Score Hero Banner */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-1">
          <RiskScoreGauge
            score={app.riskAnalysis.overallScore}
            riskCategory={app.riskAnalysis.riskCategory}
            confidenceScore={app.riskAnalysis.confidenceScore}
            size="lg"
          />
        </div>

        {/* AI Executive Recommendation Summary Card */}
        <Card className="lg:col-span-2 bg-gradient-to-br from-blue-50/70 via-white to-indigo-50/40 border-blue-200/80">
          <CardContent className="p-5 flex flex-col justify-between h-full">
            <div>
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <div className="p-1 rounded bg-blue-600 text-white">
                    <Sparkles className="w-3.5 h-3.5" />
                  </div>
                  <span className="text-xs font-bold uppercase tracking-wider text-blue-900">
                    AI Underwriter Executive Finding
                  </span>
                </div>
                <span className="text-[10px] font-mono text-slate-500">
                  Model v4.2 • Updated {app.lastUpdated}
                </span>
              </div>

              <p className="text-xs font-medium text-slate-800 leading-relaxed">
                &ldquo;{app.riskAnalysis.aiRecommendation}&rdquo;
              </p>

              <div className="mt-3 p-2.5 bg-white rounded-lg border border-blue-100 text-[11px] text-slate-600 flex items-center justify-between">
                <span>
                  Collateral Coverage: <strong>{((app.loan.collateralValue || 0) / app.loan.requestedAmount * 100).toFixed(0)}%</strong>
                </span>
                <span>•</span>
                <span>
                  DSCR / Repayment Capacity: <strong>2.14x</strong>
                </span>
                <span>•</span>
                <span>
                  CIBIL Bureau Score: <strong>{app.applicant.cibilScore}</strong>
                </span>
              </div>
            </div>

            {/* Quick Underwriter Decision Buttons */}
            <div className="pt-3 mt-3 border-t border-blue-100 flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs text-slate-500 font-medium">Quick Underwriter Action:</span>
              <div className="flex items-center gap-2">
                <Button
                  variant="danger"
                  size="sm"
                  onClick={() => handleStatusChange("Rejected")}
                  leftIcon={<XCircle className="w-3.5 h-3.5" />}
                >
                  Reject Loan
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handleStatusChange("Requires Documentation")}
                  leftIcon={<Clock className="w-3.5 h-3.5" />}
                >
                  Request Docs
                </Button>
                <Button
                  variant="success"
                  size="sm"
                  onClick={() => handleStatusChange("Approved")}
                  leftIcon={<CheckCircle2 className="w-3.5 h-3.5" />}
                >
                  Approve Facility
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Tabs Navigation Bar */}
      <div className="border-b border-slate-200">
        <nav className="flex space-x-6">
          {[
            { id: "overview", label: "Profile & Loan Overview", icon: User },
            { id: "financials", label: "Financial Analysis & Cashflow", icon: TrendingUp },
            { id: "documents", label: `Documents & OCR (${app.documents.length})`, icon: FileCheck2 },
            { id: "due-diligence", label: "Due Diligence Audit Steps", icon: ShieldCheck },
            { id: "risk-analysis", label: "AI Five-Cs & Fraud Flags", icon: AlertTriangle },
          ].map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`pb-3 text-xs font-semibold tracking-wide border-b-2 flex items-center gap-2 transition-colors ${
                  isActive
                    ? "border-blue-600 text-blue-600 font-bold"
                    : "border-transparent text-slate-500 hover:text-slate-800"
                }`}
              >
                <Icon className="w-4 h-4" />
                {tab.label}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Tab Content 1: Overview */}
      {activeTab === "overview" && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Column 1 & 2: Applicant & Business Details */}
          <div className="lg:col-span-2 space-y-6">
            {/* Applicant Profile */}
            <Card>
              <CardHeader>
                <CardTitle className="text-sm">
                  <User className="w-4 h-4 text-blue-600" />
                  Primary Applicant Information
                </CardTitle>
                <Badge variant="success" size="sm">e-KYC Completed</Badge>
              </CardHeader>
              <CardContent className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                <div>
                  <span className="text-slate-400 block text-[11px]">Full Legal Name</span>
                  <span className="font-bold text-slate-900">{app.applicant.name}</span>
                </div>
                <div>
                  <span className="text-slate-400 block text-[11px]">Date of Birth & Gender</span>
                  <span className="font-semibold text-slate-800">
                    {app.applicant.dateOfBirth} ({app.applicant.gender})
                  </span>
                </div>
                <div>
                  <span className="text-slate-400 block text-[11px]">PAN Card Number</span>
                  <span className="font-mono font-bold text-slate-900">{app.applicant.panNumber}</span>
                </div>
                <div>
                  <span className="text-slate-400 block text-[11px]">Aadhaar Masked</span>
                  <span className="font-mono font-bold text-slate-900">{app.applicant.aadhaarMasked}</span>
                </div>
                <div>
                  <span className="text-slate-400 block text-[11px]">Contact Details</span>
                  <span className="text-slate-800">{app.applicant.phone} • {app.applicant.email}</span>
                </div>
                <div>
                  <span className="text-slate-400 block text-[11px]">Registered Address</span>
                  <span className="text-slate-800">
                    {app.applicant.currentAddress}, {app.applicant.city}, {app.applicant.state} - {app.applicant.pincode}
                  </span>
                </div>
              </CardContent>
            </Card>

            {/* Business or Employment Profile */}
            {app.business && (
              <Card>
                <CardHeader>
                  <CardTitle className="text-sm">
                    <Building className="w-4 h-4 text-indigo-600" />
                    Business & Commercial Enterprise Profile
                  </CardTitle>
                  <Badge variant="primary" size="sm">{app.business.constitution}</Badge>
                </CardHeader>
                <CardContent className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
                  <div className="sm:col-span-2">
                    <span className="text-slate-400 block text-[11px]">Enterprise Legal Name</span>
                    <span className="font-bold text-slate-900 text-sm">{app.business.entityName}</span>
                  </div>
                  <div>
                    <span className="text-slate-400 block text-[11px]">Operating Vintage</span>
                    <span className="font-bold text-slate-800">{app.business.vintageYears} Years in Business</span>
                  </div>
                  <div>
                    <span className="text-slate-400 block text-[11px]">GSTIN Number</span>
                    <span className="font-mono font-bold text-blue-700">{app.business.gstin}</span>
                  </div>
                  <div>
                    <span className="text-slate-400 block text-[11px]">MSME Udyam Registration</span>
                    <span className="font-mono text-slate-800">{app.business.udyamNumber}</span>
                  </div>
                  <div>
                    <span className="text-slate-400 block text-[11px]">Annual Declared Turnover</span>
                    <span className="font-bold text-emerald-700">₹{(app.business.annualTurnover / 100000).toFixed(1)} Lakhs</span>
                  </div>
                </CardContent>
              </Card>
            )}

            {app.employment && (
              <Card>
                <CardHeader>
                  <CardTitle className="text-sm">
                    <Building className="w-4 h-4 text-blue-600" />
                    Employment & Corporate Payroll Profile
                  </CardTitle>
                  <Badge variant="success" size="sm">EPFO Verified</Badge>
                </CardHeader>
                <CardContent className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
                  <div className="sm:col-span-2">
                    <span className="text-slate-400 block text-[11px]">Employer Name</span>
                    <span className="font-bold text-slate-900">{app.employment.employerName}</span>
                  </div>
                  <div>
                    <span className="text-slate-400 block text-[11px]">Designation</span>
                    <span className="font-semibold text-slate-800">{app.employment.designation}</span>
                  </div>
                  <div>
                    <span className="text-slate-400 block text-[11px]">Monthly Net Take-Home</span>
                    <span className="font-bold text-emerald-700">₹{app.employment.monthlySalary.toLocaleString("en-IN")}</span>
                  </div>
                  <div>
                    <span className="text-slate-400 block text-[11px]">Experience</span>
                    <span className="text-slate-800">{app.employment.workExperienceYears} Years Total</span>
                  </div>
                  <div>
                    <span className="text-slate-400 block text-[11px]">EPFO Payroll Status</span>
                    <span className="text-emerald-700 font-semibold">{app.employment.epfoStatus}</span>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Loan Facility Details */}
            <Card>
              <CardHeader>
                <CardTitle className="text-sm">
                  <CreditCard className="w-4 h-4 text-emerald-600" />
                  Loan Facility & Collateral Terms
                </CardTitle>
              </CardHeader>
              <CardContent className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
                <div>
                  <span className="text-slate-400 block text-[11px]">Requested Principal</span>
                  <span className="font-bold text-slate-900 text-sm">₹{app.loan.requestedAmount.toLocaleString("en-IN")}</span>
                </div>
                <div>
                  <span className="text-slate-400 block text-[11px]">Tenure & Interest Rate</span>
                  <span className="font-semibold text-slate-800">{app.loan.tenureMonths} Months @ {app.loan.interestRate}% p.a.</span>
                </div>
                <div>
                  <span className="text-slate-400 block text-[11px]">Target Disbursement</span>
                  <span className="font-mono text-slate-700">{app.loan.targetDisbursementDate}</span>
                </div>
                <div className="sm:col-span-2">
                  <span className="text-slate-400 block text-[11px]">Loan Purpose</span>
                  <span className="text-slate-800">{app.loan.purpose}</span>
                </div>
                <div>
                  <span className="text-slate-400 block text-[11px]">Collateral Valuation</span>
                  <span className="font-bold text-slate-800">
                    {app.loan.collateralValue ? `₹${app.loan.collateralValue.toLocaleString("en-IN")}` : "Unsecured"}
                  </span>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Column 3: Officer Notes & Audit Log */}
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-sm">Assigned Credit Officer</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 text-xs">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-blue-100 text-blue-800 font-bold flex items-center justify-center text-xs">
                    VA
                  </div>
                  <div>
                    <div className="font-bold text-slate-900">{app.assignedOfficer.name}</div>
                    <div className="text-[11px] text-slate-500">{app.assignedOfficer.role}</div>
                    <div className="text-[10px] text-blue-600">{app.assignedOfficer.branch}</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Officer Audit Notes */}
            <Card>
              <CardHeader>
                <CardTitle className="text-sm">Underwriting Audit Log</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="space-y-2 max-h-48 overflow-y-auto text-xs">
                  {app.officerNotes && app.officerNotes.length > 0 ? (
                    app.officerNotes.map((note, idx) => (
                      <div key={idx} className="p-2.5 bg-slate-50 rounded-lg border border-slate-200 text-slate-700 leading-relaxed text-[11px]">
                        {note}
                      </div>
                    ))
                  ) : (
                    <div className="text-slate-400 text-xs py-2">No notes added yet.</div>
                  )}
                </div>

                {/* Add Note Form */}
                <form onSubmit={handleAddNote} className="space-y-2 pt-2 border-t border-slate-100">
                  <textarea
                    rows={2}
                    placeholder="Add underwriter remark or condition..."
                    value={officerNoteText}
                    onChange={(e) => setOfficerNoteText(e.target.value)}
                    className="w-full p-2 text-xs rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 resize-none"
                  ></textarea>
                  <Button
                    type="submit"
                    variant="navy"
                    size="sm"
                    className="w-full justify-center"
                    leftIcon={<Send className="w-3.5 h-3.5" />}
                  >
                    Append Audit Note
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      )}

      {/* Tab Content 2: Financial Analysis */}
      {activeTab === "financials" && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
            <Card>
              <CardContent className="p-4">
                <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block">Average Monthly Balance</span>
                <div className="text-xl font-black text-slate-900 mt-1">₹{app.riskAnalysis.financialMetrics.averageMonthlyBalance.toLocaleString("en-IN")}</div>
                <span className="text-[10px] text-emerald-600 font-semibold">Healthy buffer</span>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-4">
                <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block">FOIR (Debt-to-Income)</span>
                <div className="text-xl font-black text-slate-900 mt-1">{app.riskAnalysis.financialMetrics.foir}%</div>
                <span className="text-[10px] text-emerald-600 font-semibold">Under 50% Benchmark</span>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-4">
                <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block">Cheque / ECS Bounces</span>
                <div className="text-xl font-black text-slate-900 mt-1">{app.riskAnalysis.financialMetrics.bouncedChequesLast6Months}</div>
                <span className="text-[10px] text-slate-500">Across last 180 days</span>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-4">
                <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block">GST vs Bank Turnover Variance</span>
                <div className="text-xl font-black text-slate-900 mt-1">{app.riskAnalysis.financialMetrics.gstMismatchPercentage}%</div>
                <span className="text-[10px] text-emerald-600 font-semibold">Within 10% tolerance</span>
              </CardContent>
            </Card>
          </div>

          {/* Cashflow Inflow vs Outflow Chart */}
          <Card>
            <CardHeader>
              <div>
                <CardTitle>6-Month Banking Cash Flow Inflows vs Outflows</CardTitle>
                <CardDescription>Automated transaction aggregation from current/savings account statement</CardDescription>
              </div>
            </CardHeader>
            <CardContent>
              <div className="h-64 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={app.riskAnalysis.monthlyCashflows} margin={{ top: 10, right: 20, left: 10, bottom: 0 }}>
                    <XAxis dataKey="month" tick={{ fontSize: 11 }} />
                    <YAxis tick={{ fontSize: 11 }} tickFormatter={(v) => `₹${(v / 100000).toFixed(1)}L`} />
                    <Tooltip
                      formatter={(value: any) => [`₹${Number(value).toLocaleString("en-IN")}`, "Amount"]}
                      contentStyle={{ borderRadius: "10px", fontSize: "12px" }}
                    />
                    <Legend />
                    <Bar dataKey="inflow" name="Credit Inflow" fill="#2563eb" radius={[4, 4, 0, 0]} />
                    <Bar dataKey="outflow" name="Debit Outflow" fill="#94a3b8" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Tab Content 3: Uploaded Documents */}
      {activeTab === "documents" && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-700 uppercase tracking-wider">
              Forensically Inspected Application Documents ({app.documents.length})
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {app.documents.map((doc) => (
              <Card key={doc.id} hover className="border-slate-200">
                <CardContent className="p-4 flex flex-col justify-between h-full">
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <Badge
                        variant={
                          doc.status === "Verified"
                            ? "success"
                            : doc.status === "Pending"
                            ? "warning"
                            : "critical"
                        }
                        size="sm"
                      >
                        {doc.status}
                      </Badge>
                      <span className="text-[10px] font-mono text-slate-400">{doc.fileSize}</span>
                    </div>

                    <h4 className="text-xs font-bold text-slate-900 mt-1">{doc.name}</h4>
                    <p className="text-[11px] text-slate-500 font-mono mt-0.5 truncate">{doc.fileName}</p>

                    <div className="mt-3 p-2 bg-slate-50 rounded-lg text-xs space-y-1">
                      <div className="flex justify-between text-[11px]">
                        <span className="text-slate-500">OCR Accuracy:</span>
                        <span className="font-bold text-slate-800">{doc.ocrConfidence}%</span>
                      </div>
                      <div className="flex justify-between text-[11px]">
                        <span className="text-slate-500">Tamper Risk:</span>
                        <span className="font-semibold text-emerald-700">{doc.tamperRisk}</span>
                      </div>
                    </div>
                  </div>

                  <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between">
                    <span className="text-[10px] text-slate-400 font-mono">Uploaded: {doc.uploadDate}</span>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setActiveDoc(doc)}
                      leftIcon={<Eye className="w-3.5 h-3.5" />}
                    >
                      Preview & OCR
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      )}

      {/* Tab Content 4: Due Diligence Workflow Pipeline */}
      {activeTab === "due-diligence" && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-700 uppercase tracking-wider">
              7-Stage Due-Diligence Lifecycle
            </span>
          </div>

          <div className="space-y-3">
            {app.dueDiligenceWorkflow.map((step) => (
              <Card key={step.id}>
                <CardContent className="p-4">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div className="flex items-start gap-3">
                      <div
                        className={`w-7 h-7 rounded-full flex items-center justify-center font-bold text-xs shrink-0 ${
                          step.status === "completed"
                            ? "bg-emerald-100 text-emerald-800"
                            : step.status === "in_progress"
                            ? "bg-blue-100 text-blue-800 animate-pulse"
                            : step.status === "flagged"
                            ? "bg-rose-100 text-rose-800"
                            : "bg-slate-100 text-slate-600"
                        }`}
                      >
                        {step.id}
                      </div>
                      <div>
                        <div className="font-bold text-xs text-slate-900">{step.title}</div>
                        <p className="text-[11px] text-slate-500 mt-0.5">{step.description}</p>
                        <div className="text-xs font-semibold text-emerald-700 mt-1">{step.result}</div>
                      </div>
                    </div>

                    <div className="text-right shrink-0">
                      <Badge
                        variant={
                          step.status === "completed"
                            ? "success"
                            : step.status === "in_progress"
                            ? "primary"
                            : step.status === "flagged"
                            ? "critical"
                            : "neutral"
                        }
                        size="sm"
                      >
                        {step.status.toUpperCase()}
                      </Badge>
                      <div className="text-[10px] text-slate-400 mt-1 font-mono">{step.timestamp}</div>
                    </div>
                  </div>

                  {/* Sub-checks list */}
                  {step.details && step.details.length > 0 && (
                    <div className="mt-3 pt-3 border-t border-slate-100 grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                      {step.details.map((check, idx) => (
                        <div key={idx} className="flex items-start gap-2 bg-slate-50 p-2 rounded border border-slate-100">
                          {check.status === "pass" ? (
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                          ) : check.status === "fail" ? (
                            <XCircle className="w-3.5 h-3.5 text-rose-600 shrink-0 mt-0.5" />
                          ) : (
                            <Clock className="w-3.5 h-3.5 text-amber-500 shrink-0 mt-0.5" />
                          )}
                          <div className="min-w-0">
                            <span className="font-bold text-slate-800 text-[11px] block">{check.checkName}</span>
                            <span className="text-[10px] text-slate-500">{check.notes}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      )}

      {/* Tab Content 5: Risk Analysis & Five Cs */}
      {activeTab === "risk-analysis" && (
        <div className="space-y-6">
          {/* Positive vs Negative Indicators */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card className="border-emerald-200/80 bg-emerald-50/20">
              <CardHeader>
                <CardTitle className="text-sm text-emerald-900 flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  Positive Risk Indicators ({app.riskAnalysis.positiveIndicators.length})
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-2 text-xs">
                {app.riskAnalysis.positiveIndicators.map((ind, i) => (
                  <div key={i} className="flex items-start gap-2 p-2 rounded bg-white border border-emerald-100 text-slate-800">
                    <span className="text-emerald-600 font-bold">•</span>
                    <span>{ind}</span>
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card className="border-amber-200/80 bg-amber-50/20">
              <CardHeader>
                <CardTitle className="text-sm text-amber-900 flex items-center gap-2">
                  <AlertTriangle className="w-4 h-4 text-amber-600" />
                  Risk Warnings & Conditions ({app.riskAnalysis.riskIndicators.length})
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-2 text-xs">
                {app.riskAnalysis.riskIndicators.length > 0 ? (
                  app.riskAnalysis.riskIndicators.map((ind, i) => (
                    <div key={i} className="flex items-start gap-2 p-2 rounded bg-white border border-amber-100 text-slate-800">
                      <span className="text-amber-600 font-bold">•</span>
                      <span>{ind}</span>
                    </div>
                  ))
                ) : (
                  <div className="text-slate-400 text-xs py-2">No material risk flags detected.</div>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Five Cs of Credit Assessment */}
          <Card>
            <CardHeader>
              <CardTitle className="text-sm">Five Cs of Credit Assessment Matrix</CardTitle>
            </CardHeader>
            <CardContent className="grid grid-cols-1 sm:grid-cols-5 gap-3 text-xs">
              {Object.entries(app.riskAnalysis.fiveCs).map(([key, item]) => (
                <div key={key} className="p-3 bg-slate-50 rounded-xl border border-slate-200 text-center">
                  <span className="font-bold uppercase text-[10px] text-slate-500 tracking-wider block">
                    {key}
                  </span>
                  <div className="text-xl font-extrabold text-blue-700 my-1">{item.score}/100</div>
                  <p className="text-[11px] text-slate-600 text-left leading-tight">{item.summary}</p>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      )}

      {/* Document Inspector Modal */}
      {activeDoc && (
        <DocumentPreviewModal
          isOpen={!!activeDoc}
          onClose={() => setActiveDoc(null)}
          document={activeDoc}
          applicantName={app.applicant.name}
        />
      )}

      {/* AI Run Analysis Modal */}
      {isAnalysisModalOpen && (
        <RunAnalysisModal
          isOpen={isAnalysisModalOpen}
          onClose={() => setIsAnalysisModalOpen(false)}
          application={app}
          onComplete={() => {
            addToast({
              type: "success",
              title: "Due-Diligence Updated",
              message: "Recalculated scores and refreshed fraud matrix for " + app.id,
            });
          }}
        />
      )}
    </AppLayout>
  );
}
