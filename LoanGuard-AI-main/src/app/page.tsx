"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  FileSpreadsheet,
  Clock,
  ShieldAlert,
  CheckCircle2,
  TrendingUp,
  AlertTriangle,
  ArrowRight,
  Sparkles,
  Zap,
  FileCheck,
  Building,
  Users,
  Download,
  Filter,
  Eye,
  RefreshCw,
} from "lucide-react";
import { useApp } from "@/context/AppContext";
import { AppLayout } from "@/components/layout/AppLayout";
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { RunAnalysisModal } from "@/components/ui/RunAnalysisModal";
import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
} from "recharts";

export default function DashboardPage() {
  const router = useRouter();
  const { applications, alerts, selectApplicationById, acknowledgeAlert, addToast } = useApp();
  const [analysisApp, setAnalysisApp] = useState<any | null>(null);

  // Compute metrics
  const totalApps = applications.length;
  const pendingVerification = applications.filter(
    (a) => a.verificationStatus === "Pending" || a.applicationStatus === "Under Review"
  ).length;
  const highRiskApps = applications.filter(
    (a) => a.riskAnalysis.riskCategory === "HIGH" || a.riskAnalysis.riskCategory === "CRITICAL"
  ).length;
  const approvedApps = applications.filter((a) => a.applicationStatus === "Approved").length;

  // Chart data: Risk Distribution
  const riskDistributionData = [
    { name: "Low Risk", value: applications.filter((a) => a.riskAnalysis.riskCategory === "LOW").length, color: "#10b981" },
    { name: "Medium Risk", value: applications.filter((a) => a.riskAnalysis.riskCategory === "MEDIUM").length, color: "#f59e0b" },
    { name: "High Risk", value: applications.filter((a) => a.riskAnalysis.riskCategory === "HIGH").length, color: "#f43f5e" },
    { name: "Critical Risk", value: applications.filter((a) => a.riskAnalysis.riskCategory === "CRITICAL").length, color: "#b91c1c" },
  ];

  // Chart data: Status Pipeline
  const statusPipelineData = [
    { name: "Approved", count: approvedApps, fill: "#10b981" },
    { name: "Under Review", count: applications.filter((a) => a.applicationStatus === "Under Review").length, fill: "#3b82f6" },
    { name: "Requires Docs", count: applications.filter((a) => a.applicationStatus === "Requires Documentation").length, fill: "#f59e0b" },
    { name: "Escalated", count: applications.filter((a) => a.applicationStatus === "Escalated").length, fill: "#f43f5e" },
    { name: "Rejected", count: applications.filter((a) => a.applicationStatus === "Rejected").length, fill: "#64748b" },
  ];

  const handleExportSummary = () => {
    addToast({
      type: "success",
      title: "Due-Diligence Summary Exported",
      message: "Generated encrypted Excel (.xlsx) due-diligence report for branch audit.",
    });
  };

  const handleBatchScan = () => {
    addToast({
      type: "info",
      title: "Batch AI Due-Diligence Triggered",
      message: `Analyzing all ${totalApps} active pipeline applications across GST, MCA, and Bureau databases...`,
    });
  };

  return (
    <AppLayout>
      {/* Top Banner & Quick Action Buttons */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-gradient-to-r from-blue-900 via-slate-900 to-indigo-950 p-6 rounded-2xl text-white shadow-lg relative overflow-hidden">
        <div className="absolute right-0 top-0 bottom-0 w-1/3 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-blue-600/20 via-transparent to-transparent pointer-events-none"></div>

        <div className="relative z-10">
          <div className="flex items-center gap-2 mb-1.5">
            <span className="px-2.5 py-0.5 rounded-full bg-blue-500/20 text-blue-300 border border-blue-400/30 text-[10px] font-bold uppercase tracking-wider">
              AI Underwriter Live Hub
            </span>
            <span className="text-xs text-slate-400">• Pune SME Main Hub</span>
          </div>
          <h1 className="text-xl sm:text-2xl font-bold tracking-tight">
            Bank Loan Due-Diligence Overview
          </h1>
          <p className="text-xs text-slate-300 mt-1 max-w-xl">
            Real-time forensic document verification, GST cross-reconciliation, and algorithmic credit risk intelligence.
          </p>
        </div>

        <div className="relative z-10 flex flex-wrap items-center gap-2.5">
          <Button
            variant="outline"
            size="sm"
            onClick={handleExportSummary}
            className="bg-white/10 hover:bg-white/20 text-white border-white/20 text-xs"
            leftIcon={<Download className="w-3.5 h-3.5" />}
          >
            Export Summary
          </Button>

          <Button
            variant="primary"
            size="sm"
            onClick={handleBatchScan}
            className="bg-blue-600 hover:bg-blue-500 shadow-md shadow-blue-600/40 text-xs"
            leftIcon={<Sparkles className="w-3.5 h-3.5" />}
          >
            Batch AI Screen
          </Button>
        </div>
      </div>

      {/* 5 Core Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        {/* Card 1: Total Applications */}
        <Card hover borderAccent="blue">
          <CardContent className="p-4 flex items-center justify-between">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 block">
                Total Pipeline
              </span>
              <div className="text-2xl font-extrabold text-slate-900 mt-1">142</div>
              <div className="text-[11px] text-emerald-600 font-semibold mt-1 flex items-center gap-1">
                <TrendingUp className="w-3 h-3" /> +14% this month
              </div>
            </div>
            <div className="p-3 bg-blue-50 text-blue-600 rounded-xl border border-blue-100">
              <FileSpreadsheet className="w-5 h-5" />
            </div>
          </CardContent>
        </Card>

        {/* Card 2: Pending Verification */}
        <Card hover borderAccent="amber">
          <CardContent className="p-4 flex items-center justify-between">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 block">
                Pending Verification
              </span>
              <div className="text-2xl font-extrabold text-slate-900 mt-1">38</div>
              <div className="text-[11px] text-amber-600 font-semibold mt-1">
                {pendingVerification} active in batch
              </div>
            </div>
            <div className="p-3 bg-amber-50 text-amber-600 rounded-xl border border-amber-100">
              <Clock className="w-5 h-5" />
            </div>
          </CardContent>
        </Card>

        {/* Card 3: High Risk Applications */}
        <Card hover borderAccent="rose">
          <CardContent className="p-4 flex items-center justify-between">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 block">
                High Risk Flags
              </span>
              <div className="text-2xl font-extrabold text-rose-600 mt-1">14</div>
              <div className="text-[11px] text-rose-600 font-semibold mt-1 flex items-center gap-1">
                <AlertTriangle className="w-3 h-3" /> 3 Critical forgeries
              </div>
            </div>
            <div className="p-3 bg-rose-50 text-rose-600 rounded-xl border border-rose-100">
              <ShieldAlert className="w-5 h-5" />
            </div>
          </CardContent>
        </Card>

        {/* Card 4: Approved Applications */}
        <Card hover borderAccent="emerald">
          <CardContent className="p-4 flex items-center justify-between">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 block">
                Sanctioned
              </span>
              <div className="text-2xl font-extrabold text-slate-900 mt-1">86</div>
              <div className="text-[11px] text-emerald-600 font-semibold mt-1">
                ₹34.8 Cr Disbursed
              </div>
            </div>
            <div className="p-3 bg-emerald-50 text-emerald-600 rounded-xl border border-emerald-100">
              <CheckCircle2 className="w-5 h-5" />
            </div>
          </CardContent>
        </Card>

        {/* Card 5: Avg Processing Time */}
        <Card hover>
          <CardContent className="p-4 flex items-center justify-between">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 block">
                Avg AI Turnaround
              </span>
              <div className="text-2xl font-extrabold text-blue-600 mt-1">1.8 Days</div>
              <div className="text-[11px] text-slate-500 font-semibold mt-1">
                vs 7.2 Days Industry
              </div>
            </div>
            <div className="p-3 bg-indigo-50 text-indigo-600 rounded-xl border border-indigo-100">
              <Zap className="w-5 h-5" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Visual Analytics Charts: Risk Distribution & Pipeline Breakdown */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Risk Distribution Chart */}
        <Card className="lg:col-span-1">
          <CardHeader>
            <div>
              <CardTitle>AI Risk Tier Distribution</CardTitle>
              <CardDescription>Automated categorization based on 7-point due-diligence</CardDescription>
            </div>
          </CardHeader>
          <CardContent className="pt-2">
            <div className="h-56 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={riskDistributionData}
                    cx="50%"
                    cy="50%"
                    innerRadius={55}
                    outerRadius={80}
                    paddingAngle={4}
                    dataKey="value"
                  >
                    {riskDistributionData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip
                    formatter={(value: any) => [`${value} Applications`, "Count"]}
                    contentStyle={{ borderRadius: "10px", fontSize: "12px", border: "1px solid #e2e8f0" }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>

            {/* Legend Breakdown */}
            <div className="grid grid-cols-2 gap-2 text-xs pt-2 border-t border-slate-100">
              {riskDistributionData.map((item) => (
                <div key={item.name} className="flex items-center gap-2">
                  <span
                    className="w-2.5 h-2.5 rounded-full shrink-0"
                    style={{ backgroundColor: item.color }}
                  ></span>
                  <span className="text-slate-600 truncate">{item.name}:</span>
                  <span className="font-bold text-slate-900">{item.value}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Application Status Pipeline Chart */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <div className="flex items-center justify-between w-full">
              <div>
                <CardTitle>Application Processing Status</CardTitle>
                <CardDescription>Current workflow state across loan underwriting queue</CardDescription>
              </div>
              <Link href="/due-diligence" className="text-xs font-semibold text-blue-600 hover:underline flex items-center gap-1">
                View Workflow <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </CardHeader>
          <CardContent className="pt-2">
            <div className="h-56 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={statusPipelineData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <XAxis dataKey="name" tick={{ fontSize: 11, fill: "#64748b" }} axisLine={{ stroke: "#cbd5e1" }} />
                  <YAxis tick={{ fontSize: 11, fill: "#64748b" }} axisLine={{ stroke: "#cbd5e1" }} />
                  <Tooltip
                    formatter={(value: any) => [`${value} Cases`, "Applications"]}
                    contentStyle={{ borderRadius: "10px", fontSize: "12px", border: "1px solid #e2e8f0" }}
                  />
                  <Bar dataKey="count" radius={[6, 6, 0, 0]}>
                    {statusPipelineData.map((entry, index) => (
                      <Cell key={`bar-${index}`} fill={entry.fill} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>

            <div className="flex items-center justify-between text-xs text-slate-500 pt-2 border-t border-slate-100">
              <span>Fast-track auto-cleared: <strong className="text-emerald-700 font-semibold">62.5%</strong></span>
              <span>Pending manual committee sign-off: <strong className="text-blue-700 font-semibold">37.5%</strong></span>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Recent Loan Applications Table */}
      <Card>
        <CardHeader>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 w-full">
            <div>
              <CardTitle>Recent Loan Applications for Due Diligence</CardTitle>
              <CardDescription>Showing active cases requiring underwriter review or sign-off</CardDescription>
            </div>
            <div className="flex items-center gap-2">
              <Link href="/applications">
                <Button variant="outline" size="sm" rightIcon={<ArrowRight className="w-3.5 h-3.5" />}>
                  View All Directory ({applications.length})
                </Button>
              </Link>
            </div>
          </div>
        </CardHeader>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 border-b border-slate-200 text-slate-600 uppercase tracking-wider text-[10px] font-bold">
              <tr>
                <th className="p-3.5 pl-6">Case ID</th>
                <th className="p-3.5">Applicant & Business</th>
                <th className="p-3.5">Loan Facility</th>
                <th className="p-3.5">Amount (INR)</th>
                <th className="p-3.5">AI Risk Score</th>
                <th className="p-3.5">Verification</th>
                <th className="p-3.5">Status</th>
                <th className="p-3.5 pr-6 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-medium">
              {applications.slice(0, 5).map((app) => {
                const isHighRisk = app.riskAnalysis.riskCategory === "HIGH" || app.riskAnalysis.riskCategory === "CRITICAL";

                return (
                  <tr
                    key={app.id}
                    className="hover:bg-slate-50/80 transition-colors cursor-pointer group"
                    onClick={() => {
                      selectApplicationById(app.id);
                      router.push(`/applications/${app.id}`);
                    }}
                  >
                    <td className="p-3.5 pl-6 font-mono font-bold text-blue-700">
                      {app.id}
                    </td>

                    <td className="p-3.5">
                      <div className="font-bold text-slate-900 group-hover:text-blue-600 transition-colors">
                        {app.applicant.name}
                      </div>
                      <div className="text-[11px] text-slate-500 truncate max-w-[200px]">
                        {app.business?.entityName || app.employment?.employerName || "Individual"}
                      </div>
                    </td>

                    <td className="p-3.5">
                      <span className="font-semibold text-slate-700">{app.loan.type}</span>
                      <div className="text-[10px] text-slate-400">{app.loan.tenureMonths} Months @ {app.loan.interestRate}%</div>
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

                    <td className="p-3.5 pr-6 text-right" onClick={(e) => e.stopPropagation()}>
                      <div className="flex items-center justify-end gap-1.5">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => {
                            selectApplicationById(app.id);
                            router.push(`/applications/${app.id}`);
                          }}
                          leftIcon={<Eye className="w-3.5 h-3.5" />}
                        >
                          Inspect
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => setAnalysisApp(app)}
                          leftIcon={<Sparkles className="w-3.5 h-3.5 text-blue-600" />}
                        >
                          Scan AI
                        </Button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </Card>

      {/* Live Security & Fraud Alerts Section */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between w-full">
            <div className="flex items-center gap-2">
              <div className="p-1.5 rounded-lg bg-rose-50 text-rose-600 border border-rose-200">
                <ShieldAlert className="w-4 h-4" />
              </div>
              <div>
                <CardTitle>Live Fraud & Diligence Alert Stream</CardTitle>
                <CardDescription>Real-time anomaly flags detected by LoanGuard AI engines</CardDescription>
              </div>
            </div>
            <Link href="/alerts" className="text-xs font-semibold text-blue-600 hover:underline">
              View All Alerts ({alerts.length})
            </Link>
          </div>
        </CardHeader>

        <CardContent className="space-y-3">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {alerts.slice(0, 3).map((alert) => (
              <div
                key={alert.id}
                className={`p-4 rounded-xl border flex flex-col justify-between transition-all ${
                  alert.severity === "CRITICAL"
                    ? "bg-rose-50/50 border-rose-200"
                    : alert.severity === "HIGH"
                    ? "bg-amber-50/50 border-amber-200"
                    : "bg-slate-50 border-slate-200"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <Badge
                      variant={
                        alert.severity === "CRITICAL"
                          ? "critical"
                          : alert.severity === "HIGH"
                          ? "danger"
                          : "warning"
                      }
                      size="sm"
                    >
                      {alert.severity}
                    </Badge>
                    <span className="text-[10px] text-slate-400 font-mono">{alert.timestamp}</span>
                  </div>

                  <h4 className="text-xs font-bold text-slate-900 leading-snug">{alert.title}</h4>
                  <p className="text-[11px] text-slate-600 mt-1 line-clamp-2 leading-relaxed">
                    {alert.description}
                  </p>
                </div>

                <div className="mt-3 pt-2 border-t border-slate-200/60 flex items-center justify-between text-xs">
                  <span className="font-mono text-[10px] text-slate-500 font-semibold">
                    {alert.applicationId}
                  </span>
                  <button
                    onClick={() => acknowledgeAlert(alert.id)}
                    className="text-[11px] font-semibold text-blue-600 hover:underline"
                  >
                    Acknowledge
                  </button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Interactive Run AI Analysis Modal */}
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
