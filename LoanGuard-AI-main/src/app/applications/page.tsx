"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Search,
  Filter,
  Download,
  Eye,
  Sparkles,
  SlidersHorizontal,
  ChevronDown,
  ArrowUpDown,
  Building,
  CheckCircle2,
  AlertCircle,
  Plus,
  RefreshCw,
} from "lucide-react";
import { useApp } from "@/context/AppContext";
import { AppLayout } from "@/components/layout/AppLayout";
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { RunAnalysisModal } from "@/components/ui/RunAnalysisModal";
import { LoanType, ApplicationStatus, RiskLevel } from "@/types";

export default function ApplicationsPage() {
  const router = useRouter();
  const { applications, selectApplicationById, addToast } = useApp();

  const [search, setSearch] = useState("");
  const [selectedLoanType, setSelectedLoanType] = useState<string>("ALL");
  const [selectedStatus, setSelectedStatus] = useState<string>("ALL");
  const [selectedRisk, setSelectedRisk] = useState<string>("ALL");
  const [analysisApp, setAnalysisApp] = useState<any | null>(null);
  const [selectedRowIds, setSelectedRowIds] = useState<string[]>([]);

  // Filtered applications
  const filteredApps = useMemo(() => {
    return applications.filter((app) => {
      // Search
      const searchMatch =
        search.trim() === "" ||
        app.applicant.name.toLowerCase().includes(search.toLowerCase()) ||
        app.id.toLowerCase().includes(search.toLowerCase()) ||
        app.applicant.panNumber.toLowerCase().includes(search.toLowerCase()) ||
        (app.business?.entityName &&
          app.business.entityName.toLowerCase().includes(search.toLowerCase()));

      // Loan type filter
      const typeMatch =
        selectedLoanType === "ALL" || app.loan.type === selectedLoanType;

      // Status filter
      const statusMatch =
        selectedStatus === "ALL" || app.applicationStatus === selectedStatus;

      // Risk filter
      const riskMatch =
        selectedRisk === "ALL" || app.riskAnalysis.riskCategory === selectedRisk;

      return searchMatch && typeMatch && statusMatch && riskMatch;
    });
  }, [applications, search, selectedLoanType, selectedStatus, selectedRisk]);

  const toggleSelectAll = () => {
    if (selectedRowIds.length === filteredApps.length) {
      setSelectedRowIds([]);
    } else {
      setSelectedRowIds(filteredApps.map((a) => a.id));
    }
  };

  const toggleSelectRow = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setSelectedRowIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleExportCSV = () => {
    addToast({
      type: "success",
      title: "Export Completed",
      message: `Exported ${filteredApps.length} applications with OCR verification and risk scores to CSV.`,
    });
  };

  const handleBatchAnalyze = () => {
    addToast({
      type: "info",
      title: "Batch Diligence Started",
      message: `Queueing AI risk assessments for ${selectedRowIds.length || filteredApps.length} cases.`,
    });
  };

  return (
    <AppLayout>
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold text-slate-900 tracking-tight flex items-center gap-2">
            Loan Applications Directory
            <Badge variant="primary" size="sm">
              {filteredApps.length} Applications
            </Badge>
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Search, filter, and inspect credit intake applications across retail, MSME, and commercial banking
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <Button
            variant="outline"
            size="sm"
            onClick={handleExportCSV}
            leftIcon={<Download className="w-3.5 h-3.5" />}
          >
            Export Table (CSV)
          </Button>

          <Button
            variant="primary"
            size="sm"
            onClick={handleBatchAnalyze}
            leftIcon={<Sparkles className="w-3.5 h-3.5" />}
          >
            Run Batch Diligence
          </Button>
        </div>
      </div>

      {/* Filter and Search Bar Card */}
      <Card>
        <CardContent className="p-4 space-y-3">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {/* Search Input */}
            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                placeholder="Search name, LG-ID, PAN, Company..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-9 pr-3 py-2 text-xs rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
              />
            </div>

            {/* Loan Type Filter */}
            <div>
              <select
                value={selectedLoanType}
                onChange={(e) => setSelectedLoanType(e.target.value)}
                className="w-full px-3 py-2 text-xs rounded-lg border border-slate-200 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 text-slate-700"
              >
                <option value="ALL">All Loan Types</option>
                <option value="Business Loan">Business Loan</option>
                <option value="MSME Growth Credit">MSME Growth Credit</option>
                <option value="Home Loan">Home Loan</option>
                <option value="Personal Loan">Personal Loan</option>
                <option value="Commercial Vehicle">Commercial Vehicle</option>
                <option value="Working Capital Facility">Working Capital Facility</option>
              </select>
            </div>

            {/* Application Status Filter */}
            <div>
              <select
                value={selectedStatus}
                onChange={(e) => setSelectedStatus(e.target.value)}
                className="w-full px-3 py-2 text-xs rounded-lg border border-slate-200 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 text-slate-700"
              >
                <option value="ALL">All Application Statuses</option>
                <option value="Under Review">Under Review</option>
                <option value="Approved">Approved</option>
                <option value="Requires Documentation">Requires Documentation</option>
                <option value="Escalated">Escalated</option>
                <option value="Rejected">Rejected</option>
              </select>
            </div>

            {/* Risk Category Filter */}
            <div>
              <select
                value={selectedRisk}
                onChange={(e) => setSelectedRisk(e.target.value)}
                className="w-full px-3 py-2 text-xs rounded-lg border border-slate-200 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 text-slate-700"
              >
                <option value="ALL">All Risk Categories</option>
                <option value="LOW">Low Risk (75 - 100)</option>
                <option value="MEDIUM">Medium Risk (55 - 74)</option>
                <option value="HIGH">High Risk (35 - 54)</option>
                <option value="CRITICAL">Critical Risk / Fraud (0 - 34)</option>
              </select>
            </div>
          </div>

          {/* Active Filter summary & reset */}
          {(selectedLoanType !== "ALL" || selectedStatus !== "ALL" || selectedRisk !== "ALL" || search !== "") && (
            <div className="flex items-center justify-between text-xs pt-2 border-t border-slate-100">
              <span className="text-slate-500">
                Filtered: <strong>{filteredApps.length}</strong> of {applications.length} applications
              </span>
              <button
                onClick={() => {
                  setSearch("");
                  setSelectedLoanType("ALL");
                  setSelectedStatus("ALL");
                  setSelectedRisk("ALL");
                }}
                className="text-blue-600 hover:underline font-semibold"
              >
                Reset All Filters
              </button>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Main Applications Table */}
      <Card>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 border-b border-slate-200 text-slate-600 uppercase tracking-wider text-[10px] font-bold">
              <tr>
                <th className="p-3.5 pl-5 w-10">
                  <input
                    type="checkbox"
                    checked={
                      filteredApps.length > 0 &&
                      selectedRowIds.length === filteredApps.length
                    }
                    onChange={toggleSelectAll}
                    className="rounded border-slate-300 text-blue-600 focus:ring-blue-500"
                  />
                </th>
                <th className="p-3.5">Application ID</th>
                <th className="p-3.5">Applicant Name</th>
                <th className="p-3.5">Loan Type</th>
                <th className="p-3.5">Requested Amount</th>
                <th className="p-3.5">AI Risk Score</th>
                <th className="p-3.5">Verification</th>
                <th className="p-3.5">Application Status</th>
                <th className="p-3.5">Intake Date</th>
                <th className="p-3.5 pr-6 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-medium">
              {filteredApps.length === 0 ? (
                <tr>
                  <td colSpan={10} className="p-12 text-center text-slate-500">
                    <div className="flex flex-col items-center justify-center">
                      <Search className="w-8 h-8 text-slate-300 mb-2" />
                      <span className="font-semibold text-slate-700">No applications match your filter criteria</span>
                      <span className="text-xs text-slate-400 mt-1">Try broadening your search query or reset filters.</span>
                    </div>
                  </td>
                </tr>
              ) : (
                filteredApps.map((app) => {
                  const isSelected = selectedRowIds.includes(app.id);

                  return (
                    <tr
                      key={app.id}
                      onClick={() => {
                        selectApplicationById(app.id);
                        router.push(`/applications/${app.id}`);
                      }}
                      className={`hover:bg-blue-50/40 transition-colors cursor-pointer group ${
                        isSelected ? "bg-blue-50/60" : ""
                      }`}
                    >
                      <td className="p-3.5 pl-5" onClick={(e) => e.stopPropagation()}>
                        <input
                          type="checkbox"
                          checked={isSelected}
                          onChange={(e) => toggleSelectRow(app.id, e as any)}
                          className="rounded border-slate-300 text-blue-600 focus:ring-blue-500"
                        />
                      </td>

                      <td className="p-3.5 font-mono font-bold text-blue-700">
                        {app.id}
                      </td>

                      <td className="p-3.5">
                        <div className="font-bold text-slate-900 group-hover:text-blue-600 transition-colors">
                          {app.applicant.name}
                        </div>
                        <div className="text-[11px] text-slate-500">
                          {app.business?.entityName || app.employment?.employerName || "Individual"}
                        </div>
                      </td>

                      <td className="p-3.5">
                        <span className="font-semibold text-slate-800">{app.loan.type}</span>
                        <div className="text-[10px] text-slate-400">{app.loan.tenureMonths} Mo @ {app.loan.interestRate}%</div>
                      </td>

                      <td className="p-3.5 font-bold text-slate-900">
                        ₹{app.loan.requestedAmount.toLocaleString("en-IN")}
                      </td>

                      <td className="p-3.5">
                        <div className="flex items-center gap-2">
                          <span
                            className={`font-black text-xs ${
                              app.riskAnalysis.overallScore >= 75
                                ? "text-emerald-600"
                                : app.riskAnalysis.overallScore >= 55
                                ? "text-amber-600"
                                : "text-rose-600"
                            }`}
                          >
                            {app.riskAnalysis.overallScore}/100
                          </span>
                          <Badge
                            variant={
                              app.riskAnalysis.riskCategory === "LOW"
                                ? "success"
                                : app.riskAnalysis.riskCategory === "MEDIUM"
                                ? "warning"
                                : "critical"
                            }
                            size="sm"
                          >
                            {app.riskAnalysis.riskCategory}
                          </Badge>
                        </div>
                      </td>

                      <td className="p-3.5">
                        <Badge
                          variant={
                            app.verificationStatus === "Verified"
                              ? "success"
                              : app.verificationStatus === "Pending"
                              ? "warning"
                              : app.verificationStatus === "Flagged"
                              ? "danger"
                              : "critical"
                          }
                          size="sm"
                        >
                          {app.verificationStatus}
                        </Badge>
                      </td>

                      <td className="p-3.5">
                        <span
                          className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold ${
                            app.applicationStatus === "Approved"
                              ? "bg-emerald-100 text-emerald-800"
                              : app.applicationStatus === "Under Review"
                              ? "bg-blue-100 text-blue-800"
                              : app.applicationStatus === "Escalated"
                              ? "bg-rose-100 text-rose-800"
                              : app.applicationStatus === "Rejected"
                              ? "bg-slate-200 text-slate-700"
                              : "bg-amber-100 text-amber-800"
                          }`}
                        >
                          {app.applicationStatus}
                        </span>
                      </td>

                      <td className="p-3.5 text-slate-500 font-mono text-[11px]">
                        {app.loan.applicationDate}
                      </td>

                      <td className="p-3.5 pr-6 text-right" onClick={(e) => e.stopPropagation()}>
                        <div className="flex items-center justify-end gap-1.5">
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => {
                              selectApplicationById(app.id);
                              router.push(`/applications/${app.id}`);
                            }}
                            leftIcon={<Eye className="w-3.5 h-3.5" />}
                          >
                            View
                          </Button>
                          <Button
                            variant="navy"
                            size="sm"
                            onClick={() => setAnalysisApp(app)}
                            leftIcon={<Sparkles className="w-3.5 h-3.5 text-blue-400" />}
                          >
                            AI Scan
                          </Button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </Card>

      {/* AI Analysis Scan Modal */}
      {analysisApp && (
        <RunAnalysisModal
          isOpen={!!analysisApp}
          onClose={() => setAnalysisApp(null)}
          application={analysisApp}
          onComplete={() => {
            selectApplicationById(analysisApp.id);
            router.push(`/risk-analysis?id=${analysisApp.id}`);
          }}
        />
      )}
    </AppLayout>
  );
}
