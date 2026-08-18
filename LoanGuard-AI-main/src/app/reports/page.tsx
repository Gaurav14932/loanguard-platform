"use client";

import React, { useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import {
  FileBarChart2,
  Download,
  Printer,
  Share2,
  CheckCircle2,
  Sparkles,
  ShieldCheck,
  Building,
  User,
  CreditCard,
  AlertTriangle,
  FileCheck2,
  Building2,
  Stamp,
  Loader2,
} from "lucide-react";
import { useApp } from "@/context/AppContext";
import { AppLayout } from "@/components/layout/AppLayout";
import { Card, CardHeader, CardTitle, CardContent, CardDescription, CardFooter } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";

function ReportContent() {
  const searchParams = useSearchParams();
  const urlAppId = searchParams.get("id");
  const { applications, selectedApplication, addToast } = useApp();

  const [selectedAppId, setSelectedAppId] = useState<string>(
    urlAppId || selectedApplication?.id || applications[0].id
  );

  const app = applications.find((a) => a.id === selectedAppId) || applications[0];

  const handleDownloadPDF = () => {
    window.print();
  };

  const handleShareReport = () => {
    addToast({
      type: "success",
      title: "Report Shared with Credit Committee",
      message: `Due-Diligence Dossier for Case ${app.id} dispatched to Zonal Sanctioning Committee.`,
    });
  };

  const handleRegenerate = () => {
    addToast({
      type: "info",
      title: "Report Regenerated",
      message: `Synced latest OCR forensics and bureau telemetry for ${app.id}.`,
    });
  };

  return (
    <>
      {/* Top Controls (Hidden during print) */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 no-print">
        <div>
          <h1 className="text-xl font-bold text-slate-900 tracking-tight flex items-center gap-2">
            <FileBarChart2 className="w-5 h-5 text-blue-600" />
            Credit Committee Due-Diligence Dossier
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Formal bank credit evaluation memorandum with forensic OCR audits and explainable AI intelligence
          </p>
        </div>

        {/* Case Switcher & Action Buttons */}
        <div className="flex flex-wrap items-center gap-2.5">
          <select
            value={selectedAppId}
            onChange={(e) => setSelectedAppId(e.target.value)}
            className="px-3 py-2 text-xs font-semibold rounded-lg border border-slate-300 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 shadow-sm text-slate-900"
          >
            {applications.map((item) => (
              <option key={item.id} value={item.id}>
                {item.id} - {item.applicant.name} ({item.riskAnalysis.riskCategory} Risk)
              </option>
            ))}
          </select>

          <Button
            variant="outline"
            size="sm"
            onClick={handleRegenerate}
            leftIcon={<Sparkles className="w-3.5 h-3.5 text-blue-600" />}
          >
            Generate Report
          </Button>

          <Button
            variant="outline"
            size="sm"
            onClick={handleShareReport}
            leftIcon={<Share2 className="w-3.5 h-3.5" />}
          >
            Share Committee
          </Button>

          <Button
            variant="navy"
            size="sm"
            onClick={handleDownloadPDF}
            leftIcon={<Download className="w-3.5 h-3.5" />}
          >
            Download / Print PDF
          </Button>
        </div>
      </div>

      {/* Printable Report Dossier Card */}
      <div className="bg-white rounded-2xl border border-slate-300 shadow-lg p-8 sm:p-10 text-slate-900 max-w-4xl mx-auto print:border-none print:shadow-none print:p-0 print:m-0">
        {/* Formal Bank Report Header */}
        <div className="border-b-2 border-slate-900 pb-5 mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-blue-900 text-white flex items-center justify-center font-bold text-xl shadow-sm">
              SBI
            </div>
            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-slate-500">
                STATE BANK OF INDIA • COMMERCIAL SME CREDIT DIVISION
              </div>
              <h2 className="text-lg sm:text-xl font-extrabold text-slate-900">
                LOAN DUE-DILIGENCE & UNDERWRITING MEMO
              </h2>
              <div className="text-[11px] text-slate-500 font-medium">
                System: LoanGuard AI Due-Diligence Engine v4.2 • Smart India Hackathon 2026
              </div>
            </div>
          </div>

          <div className="text-right sm:border-l sm:pl-4 border-slate-200 text-xs">
            <div className="font-mono font-bold text-blue-800 text-sm">CASE: {app.id}</div>
            <div className="text-slate-500 text-[11px]">Date: {new Date().toLocaleDateString("en-IN")}</div>
            <Badge
              variant={
                app.riskAnalysis.riskCategory === "LOW"
                  ? "success"
                  : app.riskAnalysis.riskCategory === "MEDIUM"
                  ? "warning"
                  : "critical"
              }
              size="sm"
              className="mt-1"
            >
              {app.riskAnalysis.riskCategory} RISK ({app.riskAnalysis.overallScore}/100)
            </Badge>
          </div>
        </div>

        {/* Section 1: Executive Summary & AI Underwriter Recommendation */}
        <div className="mb-6 p-4 bg-slate-50 rounded-xl border border-slate-200">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5 flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-blue-600" />
            1. Executive AI Credit Recommendation
          </h3>
          <p className="text-xs font-medium text-slate-900 leading-relaxed">
            &ldquo;{app.riskAnalysis.aiRecommendation}&rdquo;
          </p>
          <p className="text-[11px] text-slate-600 mt-2 leading-relaxed">
            {app.riskAnalysis.executiveSummary}
          </p>
        </div>

        {/* Section 2: Borrower & Facility Summary Grid */}
        <div className="mb-6">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700 mb-3 border-b pb-1">
            2. Borrower & Credit Facility Summary
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs">
            <div>
              <span className="text-slate-400 block text-[11px]">Primary Applicant</span>
              <span className="font-bold text-slate-900">{app.applicant.name}</span>
            </div>
            <div>
              <span className="text-slate-400 block text-[11px]">PAN / Aadhaar</span>
              <span className="font-mono text-slate-800">{app.applicant.panNumber} • {app.applicant.aadhaarMasked}</span>
            </div>
            <div>
              <span className="text-slate-400 block text-[11px]">CIBIL Bureau Score</span>
              <span className="font-bold text-blue-700">{app.applicant.cibilScore} / 900</span>
            </div>
            <div>
              <span className="text-slate-400 block text-[11px]">Requested Principal</span>
              <span className="font-extrabold text-slate-900">₹{app.loan.requestedAmount.toLocaleString("en-IN")}</span>
            </div>

            <div>
              <span className="text-slate-400 block text-[11px]">Facility Type</span>
              <span className="font-semibold text-slate-800">{app.loan.type}</span>
            </div>
            <div>
              <span className="text-slate-400 block text-[11px]">Proposed ROI & Tenor</span>
              <span className="text-slate-800">{app.loan.interestRate}% p.a. • {app.loan.tenureMonths} Months</span>
            </div>
            <div>
              <span className="text-slate-400 block text-[11px]">Collateral Security</span>
              <span className="text-slate-800">{app.loan.collateralType || "Unsecured"}</span>
            </div>
            <div>
              <span className="text-slate-400 block text-[11px]">Collateral Valuation</span>
              <span className="font-bold text-slate-800">
                {app.loan.collateralValue ? `₹${app.loan.collateralValue.toLocaleString("en-IN")}` : "N/A"}
              </span>
            </div>
          </div>
        </div>

        {/* Section 3: Five Cs of Credit Matrix */}
        <div className="mb-6 print-break-inside-avoid">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700 mb-3 border-b pb-1">
            3. Five Cs of Credit Assessment Matrix
          </h3>
          <div className="grid grid-cols-5 gap-2 text-xs text-center">
            {Object.entries(app.riskAnalysis.fiveCs).map(([key, item]) => (
              <div key={key} className="p-2.5 bg-slate-50 rounded-lg border border-slate-200">
                <span className="font-bold uppercase text-[10px] text-slate-500">{key}</span>
                <div className="text-lg font-black text-blue-700 my-0.5">{item.score}</div>
                <p className="text-[10px] text-slate-600 leading-tight text-left">{item.summary}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Section 4: 7-Point Verification Audit Matrix */}
        <div className="mb-6 print-break-inside-avoid">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700 mb-3 border-b pb-1">
            4. 7-Stage Forensic Due-Diligence Audit Results
          </h3>
          <div className="border border-slate-200 rounded-lg overflow-hidden text-xs">
            <table className="w-full text-left">
              <thead className="bg-slate-100 text-slate-700 uppercase text-[10px] font-bold">
                <tr>
                  <th className="p-2.5">Verification Stage</th>
                  <th className="p-2.5">Finding & Audit Check</th>
                  <th className="p-2.5 text-right">Result</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {app.dueDiligenceWorkflow.map((step) => (
                  <tr key={step.id}>
                    <td className="p-2.5 font-bold text-slate-900">{step.title}</td>
                    <td className="p-2.5 text-slate-600 text-[11px]">{step.result}</td>
                    <td className="p-2.5 text-right">
                      <Badge
                        variant={
                          step.status === "completed"
                            ? "success"
                            : step.status === "flagged"
                            ? "critical"
                            : "warning"
                        }
                        size="sm"
                      >
                        {step.status.toUpperCase()}
                      </Badge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Section 5: Fraud & Anomaly Checklist */}
        <div className="mb-6 print-break-inside-avoid">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700 mb-3 border-b pb-1">
            5. Forensic Fraud & Anomaly Inspection
          </h3>
          {app.riskAnalysis.fraudFlags && app.riskAnalysis.fraudFlags.length > 0 ? (
            <div className="space-y-2 text-xs">
              {app.riskAnalysis.fraudFlags.map((flag, idx) => (
                <div key={idx} className="p-3 bg-rose-50 rounded-lg border border-rose-200 text-rose-950">
                  <div className="flex items-center justify-between font-bold">
                    <span>FLAG #{idx + 1}: {flag.title}</span>
                    <Badge variant="critical" size="sm">{flag.severity}</Badge>
                  </div>
                  <p className="text-[11px] mt-1 text-rose-800">{flag.description}</p>
                </div>
              ))}
            </div>
          ) : (
            <div className="p-3 bg-emerald-50 text-emerald-800 rounded-lg border border-emerald-200 text-xs flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>Zero forensic tampering, ghost shell companies, or circular transaction anomalies detected.</span>
            </div>
          )}
        </div>

        {/* Section 6: Officer Sign-off Block */}
        <div className="pt-6 border-t-2 border-slate-900 grid grid-cols-2 gap-8 text-xs print-break-inside-avoid">
          <div>
            <span className="text-slate-400 block text-[10px] uppercase font-bold tracking-wider">
              Underwriting Officer Sign-Off
            </span>
            <div className="font-bold text-slate-900 mt-2 text-sm">{app.assignedOfficer.name}</div>
            <div className="text-slate-500 text-[11px]">{app.assignedOfficer.role}</div>
            <div className="text-[10px] text-blue-700 font-mono mt-1">
              DIGITALLY APPROVED • TOKEN ID: 0x99A814B
            </div>
          </div>

          <div className="text-right">
            <span className="text-slate-400 block text-[10px] uppercase font-bold tracking-wider">
              Credit Committee Sanction Status
            </span>
            <div className="font-extrabold text-slate-900 mt-2 text-sm">
              Status: {app.applicationStatus.toUpperCase()}
            </div>
            <div className="text-slate-500 text-[11px]">
              Branch: {app.assignedOfficer.branch}
            </div>
            <div className="text-[10px] text-slate-400 font-mono mt-1">
              Ref: LOANGUARD-SIH-2026-FINAL
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default function ReportsPage() {
  return (
    <AppLayout>
      <Suspense
        fallback={
          <div className="py-20 text-center flex flex-col items-center justify-center">
            <Loader2 className="w-8 h-8 text-blue-600 animate-spin mb-2" />
            <span className="text-xs text-slate-500 font-semibold">Loading Due-Diligence Dossier...</span>
          </div>
        }
      >
        <ReportContent />
      </Suspense>
    </AppLayout>
  );
}
