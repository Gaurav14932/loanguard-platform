"use client";

import React, { useState } from "react";
import { DocumentInfo } from "@/types";
import { Modal } from "./Modal";
import { Badge } from "./Badge";
import { Button } from "./Button";
import {
  FileText,
  ShieldCheck,
  AlertTriangle,
  FileCheck,
  Fingerprint,
  Building,
  CreditCard,
  Layers,
  ZoomIn,
  Download,
  CheckCircle2,
  XCircle,
  Clock,
  Sparkles,
} from "lucide-react";

interface DocumentPreviewModalProps {
  isOpen: boolean;
  onClose: () => void;
  document: DocumentInfo | null;
  applicantName?: string;
}

export function DocumentPreviewModal({
  isOpen,
  onClose,
  document,
  applicantName = "Applicant",
}: DocumentPreviewModalProps) {
  const [activeTab, setActiveTab] = useState<"preview" | "ocr" | "forensics">("preview");

  if (!document) return null;

  const getDocIcon = (type: DocumentInfo["type"]) => {
    switch (type) {
      case "Aadhaar":
        return <Fingerprint className="w-5 h-5 text-blue-600" />;
      case "PAN":
        return <CreditCard className="w-5 h-5 text-indigo-600" />;
      case "Bank Statement":
        return <Building className="w-5 h-5 text-emerald-600" />;
      case "Income Proof":
        return <FileCheck className="w-5 h-5 text-amber-600" />;
      case "GST Returns":
        return <Layers className="w-5 h-5 text-purple-600" />;
      default:
        return <FileText className="w-5 h-5 text-slate-600" />;
    }
  };

  const statusVariant = {
    Verified: "success" as const,
    Pending: "warning" as const,
    Flagged: "danger" as const,
    Failed: "critical" as const,
  }[document.status];

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      size="xl"
      title={
        <div className="flex items-center gap-3">
          <div className="p-2 bg-blue-50 rounded-lg border border-blue-100">
            {getDocIcon(document.type)}
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span>{document.name}</span>
              <Badge variant={statusVariant}>{document.status}</Badge>
            </div>
            <span className="text-xs font-normal text-slate-500">
              File: {document.fileName} • {document.fileSize} • Uploaded: {document.uploadDate}
            </span>
          </div>
        </div>
      }
      footer={
        <div className="w-full flex items-center justify-between">
          <div className="flex items-center gap-2 text-xs text-slate-500">
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
            <span>AI Forensic Verification: Cryptographically Inspected</span>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" onClick={onClose}>
              Close Preview
            </Button>
            <Button
              variant="navy"
              size="sm"
              leftIcon={<Download className="w-3.5 h-3.5" />}
              onClick={() => {
                alert(`Downloaded mock raw file: ${document.fileName}`);
              }}
            >
              Download Original
            </Button>
          </div>
        </div>
      }
    >
      <div className="space-y-4">
        {/* Navigation Sub-tabs */}
        <div className="flex border-b border-slate-200 gap-6">
          <button
            onClick={() => setActiveTab("preview")}
            className={`pb-2.5 text-xs font-semibold tracking-wide transition-colors border-b-2 flex items-center gap-1.5 ${
              activeTab === "preview"
                ? "border-blue-600 text-blue-600"
                : "border-transparent text-slate-500 hover:text-slate-800"
            }`}
          >
            <FileText className="w-3.5 h-3.5" />
            Document View
          </button>
          <button
            onClick={() => setActiveTab("ocr")}
            className={`pb-2.5 text-xs font-semibold tracking-wide transition-colors border-b-2 flex items-center gap-1.5 ${
              activeTab === "ocr"
                ? "border-blue-600 text-blue-600"
                : "border-transparent text-slate-500 hover:text-slate-800"
            }`}
          >
            <Sparkles className="w-3.5 h-3.5" />
            AI Extracted OCR Data ({Object.keys(document.extractedData || {}).length} fields)
          </button>
          <button
            onClick={() => setActiveTab("forensics")}
            className={`pb-2.5 text-xs font-semibold tracking-wide transition-colors border-b-2 flex items-center gap-1.5 ${
              activeTab === "forensics"
                ? "border-blue-600 text-blue-600"
                : "border-transparent text-slate-500 hover:text-slate-800"
            }`}
          >
            <ShieldCheck className="w-3.5 h-3.5" />
            Forensic Tamper Checks ({document.verificationChecks?.length || 0})
          </button>
        </div>

        {/* Tab 1: Realistic Document Mock View */}
        {activeTab === "preview" && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
            <div className="lg:col-span-2 bg-slate-900 rounded-xl p-4 flex flex-col items-center justify-center min-h-[380px] relative overflow-hidden border border-slate-800 shadow-inner">
              {/* Watermark / Background grid */}
              <div className="absolute inset-0 bg-[radial-gradient(#1e293b_1px,transparent_1px)] [background-size:16px_16px] opacity-40"></div>

              {/* Document Sheet Simulator */}
              <div className="relative w-full max-w-md bg-white rounded-lg p-6 shadow-2xl border border-slate-300 text-slate-900 select-none">
                {/* Header of doc */}
                <div className="flex items-center justify-between border-b pb-3 mb-4">
                  <div className="flex items-center gap-2">
                    <div className="w-7 h-7 rounded bg-blue-700 text-white font-bold flex items-center justify-center text-xs">
                      GOI
                    </div>
                    <div>
                      <div className="text-[10px] uppercase tracking-wider text-slate-500 font-bold">
                        {document.type === "Aadhaar" ? "Unique Identification Authority of India" : document.type === "PAN" ? "Income Tax Department (Govt of India)" : "Financial Document"}
                      </div>
                      <div className="text-xs font-extrabold text-slate-900">{document.name}</div>
                    </div>
                  </div>
                  <Badge variant={statusVariant} size="sm">{document.status}</Badge>
                </div>

                {/* Key mock attributes displayed */}
                <div className="space-y-3 py-2 text-xs">
                  {Object.entries(document.extractedData).map(([key, value]) => (
                    <div key={key} className="flex justify-between border-b border-dashed border-slate-100 pb-1.5">
                      <span className="text-slate-500 font-medium">{key}:</span>
                      <span className="font-bold text-slate-800 text-right">{value}</span>
                    </div>
                  ))}
                </div>

                {/* Digital Verification Stamp */}
                <div className="mt-4 pt-3 border-t flex items-center justify-between bg-slate-50 p-2 rounded">
                  <div className="flex items-center gap-1.5 text-[11px] text-slate-600">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                    <span>OCR Matched with Core Banking</span>
                  </div>
                  <div className="text-[10px] font-mono text-slate-400">
                    DIGITALLY SEALED
                  </div>
                </div>
              </div>

              <div className="absolute bottom-2 right-3 text-[10px] text-slate-400 font-mono">
                LoanGuard Secure DocViewer v2.1 • Forensic View
              </div>
            </div>

            {/* Quick Metadata Column */}
            <div className="space-y-3 text-xs">
              <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200">
                <span className="text-slate-500 block mb-1 font-semibold uppercase tracking-wider text-[10px]">
                  OCR Confidence Score
                </span>
                <div className="flex items-baseline gap-2">
                  <span className="text-2xl font-black text-slate-900">{document.ocrConfidence}%</span>
                  <span className="text-emerald-600 font-bold text-xs">High Accuracy</span>
                </div>
                <div className="w-full bg-slate-200 h-1.5 rounded-full mt-2 overflow-hidden">
                  <div
                    className="bg-blue-600 h-full rounded-full transition-all duration-500"
                    style={{ width: `${document.ocrConfidence}%` }}
                  ></div>
                </div>
              </div>

              <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200">
                <span className="text-slate-500 block mb-1 font-semibold uppercase tracking-wider text-[10px]">
                  Forensic Tamper Risk
                </span>
                <div className="flex items-center gap-2">
                  {document.tamperRisk === "None" ? (
                    <Badge variant="success" size="sm">Zero Tampering Detected</Badge>
                  ) : document.tamperRisk === "Low" ? (
                    <Badge variant="warning" size="sm">Low Risk - Flagged for Review</Badge>
                  ) : (
                    <Badge variant="critical" size="sm">High Tamper Risk / Alteration</Badge>
                  )}
                </div>
                <p className="text-[11px] text-slate-500 mt-2 leading-relaxed">
                  Pixel font density, boundary layer analysis, and PDF metadata streams inspected.
                </p>
              </div>

              <div className="p-3.5 bg-blue-50/60 rounded-xl border border-blue-200/80">
                <span className="text-blue-800 font-bold block mb-1 text-xs flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-blue-600" />
                  AI Diligence Summary
                </span>
                <p className="text-[11px] text-slate-700 leading-relaxed">
                  Extracted data matches {applicantName}&apos;s profile across central Aadhaar, PAN, and tax registries.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Tab 2: OCR Key Value Table */}
        {activeTab === "ocr" && (
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-slate-700">
                Extracted Attributes & Reconciliation with Application
              </span>
              <Badge variant="primary" size="sm">
                Confidence: {document.ocrConfidence}%
              </Badge>
            </div>
            <div className="border border-slate-200 rounded-xl overflow-hidden">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-50 border-b border-slate-200 text-slate-600 uppercase tracking-wider text-[10px] font-bold">
                  <tr>
                    <th className="p-3">Field Name</th>
                    <th className="p-3">Extracted Value</th>
                    <th className="p-3">Reconciliation Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 font-medium">
                  {Object.entries(document.extractedData).map(([key, val]) => (
                    <tr key={key} className="hover:bg-slate-50/70">
                      <td className="p-3 text-slate-500">{key}</td>
                      <td className="p-3 font-semibold text-slate-900">{val}</td>
                      <td className="p-3">
                        <span className="inline-flex items-center gap-1 text-emerald-700 font-semibold bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200 text-[11px]">
                          <CheckCircle2 className="w-3 h-3 text-emerald-600" /> Matched
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Tab 3: Forensics Checks List */}
        {activeTab === "forensics" && (
          <div className="space-y-3">
            <div className="text-xs font-semibold text-slate-700 mb-2">
              Automated Forensic & Cryptographic Verification Pipeline
            </div>
            <div className="space-y-2.5">
              {document.verificationChecks.map((check, idx) => (
                <div
                  key={idx}
                  className={`p-3 rounded-xl border flex items-start gap-3 text-xs ${
                    check.passed
                      ? "bg-emerald-50/40 border-emerald-200"
                      : "bg-rose-50/50 border-rose-200"
                  }`}
                >
                  {check.passed ? (
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  ) : (
                    <XCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                  )}
                  <div className="flex-1">
                    <div className="font-semibold text-slate-900">{check.name}</div>
                    <p className="text-slate-600 mt-0.5 text-[11px]">{check.details}</p>
                  </div>
                  <Badge variant={check.passed ? "success" : "danger"} size="sm">
                    {check.passed ? "PASSED" : "FAILED / FLAGGED"}
                  </Badge>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </Modal>
  );
}
