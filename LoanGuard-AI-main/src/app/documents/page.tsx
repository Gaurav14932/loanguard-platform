"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  FileCheck2,
  UploadCloud,
  Search,
  Filter,
  Eye,
  FileText,
  CreditCard,
  Building,
  Fingerprint,
  FileCheck,
  Layers,
  Sparkles,
  CheckCircle2,
  AlertTriangle,
  XCircle,
  Clock,
  Download,
} from "lucide-react";
import { useApp } from "@/context/AppContext";
import { AppLayout } from "@/components/layout/AppLayout";
import { Card, CardHeader, CardTitle, CardContent, CardDescription, CardFooter } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { DocumentPreviewModal } from "@/components/ui/DocumentPreviewModal";
import { DocumentInfo } from "@/types";

export default function DocumentsPage() {
  const { applications, addToast } = useApp();

  const [selectedType, setSelectedType] = useState<string>("ALL");
  const [selectedStatus, setSelectedStatus] = useState<string>("ALL");
  const [search, setSearch] = useState<string>("");
  const [activeDoc, setActiveDoc] = useState<{ doc: DocumentInfo; applicantName: string } | null>(null);
  const [isUploading, setIsUploading] = useState<boolean>(false);

  // Flatten all documents across applications for the global repository
  const allDocs = applications.flatMap((app) =>
    app.documents.map((doc) => ({
      ...doc,
      appId: app.id,
      applicantName: app.applicant.name,
      loanType: app.loan.type,
    }))
  );

  const filteredDocs = allDocs.filter((doc) => {
    const typeMatch = selectedType === "ALL" || doc.type === selectedType;
    const statusMatch = selectedStatus === "ALL" || doc.status === selectedStatus;
    const searchMatch =
      search.trim() === "" ||
      doc.name.toLowerCase().includes(search.toLowerCase()) ||
      doc.applicantName.toLowerCase().includes(search.toLowerCase()) ||
      doc.appId.toLowerCase().includes(search.toLowerCase()) ||
      doc.fileName.toLowerCase().includes(search.toLowerCase());

    return typeMatch && statusMatch && searchMatch;
  });

  const handleSimulatedUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsUploading(true);
    addToast({
      type: "info",
      title: "Document Uploaded for Diligence",
      message: `Running Forensic OCR and metadata stream checks on ${file.name}...`,
    });

    setTimeout(() => {
      setIsUploading(false);
      addToast({
        type: "success",
        title: "OCR Extraction Complete",
        message: `Extracted 8 data fields with 99.1% accuracy. Verified against Government registries.`,
      });
    }, 1800);
  };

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

  return (
    <AppLayout>
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold text-slate-900 tracking-tight flex items-center gap-2">
            <FileCheck2 className="w-5 h-5 text-blue-600" />
            Document Verification & OCR Workspace
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Automated OCR extraction, PDF metadata forensics, and government e-KYC cross-verification
          </p>
        </div>

        {/* Upload Button */}
        <label className="cursor-pointer">
          <input
            type="file"
            className="hidden"
            accept=".pdf,.png,.jpg,.jpeg"
            onChange={handleSimulatedUpload}
          />
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-xs font-semibold shadow-sm transition-all">
            <UploadCloud className="w-4 h-4" />
            <span>Upload Document to Verify</span>
          </div>
        </label>
      </div>

      {/* Drag & Drop Simulation Dropzone Card */}
      <Card className="border-dashed border-2 border-slate-300 bg-slate-50/50 hover:bg-blue-50/20 transition-colors">
        <CardContent className="p-6 text-center">
          <div className="w-12 h-12 rounded-2xl bg-blue-100 text-blue-700 flex items-center justify-center mx-auto mb-3">
            <Sparkles className="w-6 h-6" />
          </div>
          <h3 className="text-sm font-bold text-slate-900">
            Drag & Drop Loan Document (Aadhaar, PAN, Bank Statement, ITR, GST)
          </h3>
          <p className="text-xs text-slate-500 max-w-md mx-auto mt-1">
            Supported formats: PDF, PNG, JPG. LoanGuard AI instantly detects pixel tampering, extracts key-values, and validates digital signatures.
          </p>
          <div className="mt-3">
            <span className="text-[11px] font-mono text-blue-600 font-semibold bg-blue-50 px-2.5 py-1 rounded-full border border-blue-200">
              Demo Mode: Select any file from your computer to test the instant forensic OCR parser
            </span>
          </div>
        </CardContent>
      </Card>

      {/* Filter and Search Bar */}
      <Card>
        <CardContent className="p-4 space-y-3">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {/* Search Input */}
            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                placeholder="Search document name, applicant, case ID..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-9 pr-3 py-2 text-xs rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
              />
            </div>

            {/* Document Type Filter */}
            <div>
              <select
                value={selectedType}
                onChange={(e) => setSelectedType(e.target.value)}
                className="w-full px-3 py-2 text-xs rounded-lg border border-slate-200 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 text-slate-700"
              >
                <option value="ALL">All Document Types</option>
                <option value="Aadhaar">Aadhaar Card (e-KYC)</option>
                <option value="PAN">PAN Card</option>
                <option value="Bank Statement">Bank Statement</option>
                <option value="Income Proof">Income Proof / ITR</option>
                <option value="GST Returns">GST Returns (GSTR-3B)</option>
                <option value="Business Registration">Business Registration / Udyam</option>
              </select>
            </div>

            {/* Verification Status Filter */}
            <div>
              <select
                value={selectedStatus}
                onChange={(e) => setSelectedStatus(e.target.value)}
                className="w-full px-3 py-2 text-xs rounded-lg border border-slate-200 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 text-slate-700"
              >
                <option value="ALL">All Verification Statuses</option>
                <option value="Verified">Verified (Genuine)</option>
                <option value="Pending">Pending Verification</option>
                <option value="Flagged">Flagged for Review</option>
                <option value="Failed">Failed / Forged</option>
              </select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Documents Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredDocs.map((doc, idx) => (
          <Card key={idx} hover className="border-slate-200/90 flex flex-col justify-between">
            <CardContent className="p-4 space-y-3">
              {/* Header */}
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <div className="p-2 rounded-xl bg-slate-100 text-slate-700 border border-slate-200">
                    {getDocIcon(doc.type)}
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-slate-900 leading-tight">{doc.name}</h4>
                    <span className="text-[10px] text-slate-500 font-mono block mt-0.5">{doc.fileName}</span>
                  </div>
                </div>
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
              </div>

              {/* Applicant & Case pill */}
              <div className="p-2 bg-slate-50 rounded-lg border border-slate-100 text-xs flex items-center justify-between">
                <div>
                  <span className="text-slate-400 text-[10px] block">Applicant Case</span>
                  <span className="font-bold text-slate-800">{doc.applicantName}</span>
                </div>
                <span className="font-mono font-bold text-blue-700 text-xs">{doc.appId}</span>
              </div>

              {/* OCR Score & Forensic metrics */}
              <div className="grid grid-cols-2 gap-2 text-xs">
                <div className="p-2 bg-slate-50 rounded-lg">
                  <span className="text-[10px] text-slate-400 block">OCR Confidence</span>
                  <span className="font-bold text-slate-900">{doc.ocrConfidence}%</span>
                </div>
                <div className="p-2 bg-slate-50 rounded-lg">
                  <span className="text-[10px] text-slate-400 block">Tamper Risk</span>
                  <span
                    className={`font-semibold ${
                      doc.tamperRisk === "None"
                        ? "text-emerald-700"
                        : doc.tamperRisk === "Low"
                        ? "text-amber-600"
                        : "text-rose-600"
                    }`}
                  >
                    {doc.tamperRisk}
                  </span>
                </div>
              </div>
            </CardContent>

            <CardFooter className="py-2.5 px-4 bg-slate-50/70 border-t border-slate-100 flex items-center justify-between">
              <span className="text-[10px] text-slate-400 font-mono">Size: {doc.fileSize}</span>
              <Button
                variant="primary"
                size="sm"
                onClick={() => setActiveDoc({ doc, applicantName: doc.applicantName })}
                leftIcon={<Eye className="w-3.5 h-3.5" />}
              >
                Inspect OCR
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>

      {/* Document Preview Modal */}
      {activeDoc && (
        <DocumentPreviewModal
          isOpen={!!activeDoc}
          onClose={() => setActiveDoc(null)}
          document={activeDoc.doc}
          applicantName={activeDoc.applicantName}
        />
      )}
    </AppLayout>
  );
}
