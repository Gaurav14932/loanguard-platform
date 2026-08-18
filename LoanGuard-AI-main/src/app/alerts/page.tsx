"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Bell,
  AlertTriangle,
  AlertOctagon,
  ShieldAlert,
  CheckCircle2,
  Filter,
  Search,
  ArrowRight,
  Eye,
  FileCheck2,
  Check,
  X,
  Sparkles,
} from "lucide-react";
import { useApp } from "@/context/AppContext";
import { AppLayout } from "@/components/layout/AppLayout";
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";

export default function AlertsPage() {
  const router = useRouter();
  const { alerts, acknowledgeAlert, resolveAlert, dismissAlert, selectApplicationById } = useApp();

  const [selectedSeverity, setSelectedSeverity] = useState<string>("ALL");
  const [selectedCategory, setSelectedCategory] = useState<string>("ALL");
  const [selectedStatus, setSelectedStatus] = useState<string>("ALL");
  const [search, setSearch] = useState<string>("");

  const filteredAlerts = useMemo(() => {
    return alerts.filter((alert) => {
      const severityMatch = selectedSeverity === "ALL" || alert.severity === selectedSeverity;
      const categoryMatch = selectedCategory === "ALL" || alert.category === selectedCategory;
      const statusMatch = selectedStatus === "ALL" || alert.status === selectedStatus;
      const searchMatch =
        search.trim() === "" ||
        alert.title.toLowerCase().includes(search.toLowerCase()) ||
        alert.description.toLowerCase().includes(search.toLowerCase()) ||
        alert.applicantName.toLowerCase().includes(search.toLowerCase()) ||
        alert.applicationId.toLowerCase().includes(search.toLowerCase());

      return severityMatch && categoryMatch && statusMatch && searchMatch;
    });
  }, [alerts, selectedSeverity, selectedCategory, selectedStatus, search]);

  const criticalCount = alerts.filter((a) => a.severity === "CRITICAL" && a.status === "Open").length;
  const highCount = alerts.filter((a) => a.severity === "HIGH" && a.status === "Open").length;

  return (
    <AppLayout>
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold text-slate-900 tracking-tight flex items-center gap-2">
            <ShieldAlert className="w-5 h-5 text-rose-600" />
            Fraud & Forensic Diligence Alert Center
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Real-time anomaly monitoring for document tampering, round-trip transactions, and identity discrepancies
          </p>
        </div>

        {/* Severity counters */}
        <div className="flex items-center gap-2">
          {criticalCount > 0 && (
            <Badge variant="critical" size="md">
              <AlertOctagon className="w-3.5 h-3.5" />
              {criticalCount} Critical Forgeries
            </Badge>
          )}
          {highCount > 0 && (
            <Badge variant="danger" size="md">
              <AlertTriangle className="w-3.5 h-3.5" />
              {highCount} High Risk Flags
            </Badge>
          )}
        </div>
      </div>

      {/* Filter and Search Bar */}
      <Card>
        <CardContent className="p-4 space-y-3">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {/* Search Input */}
            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                placeholder="Search alert title, applicant, case ID..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-9 pr-3 py-2 text-xs rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
              />
            </div>

            {/* Severity Filter */}
            <div>
              <select
                value={selectedSeverity}
                onChange={(e) => setSelectedSeverity(e.target.value)}
                className="w-full px-3 py-2 text-xs rounded-lg border border-slate-200 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 text-slate-700"
              >
                <option value="ALL">All Severity Levels</option>
                <option value="CRITICAL">CRITICAL (Direct Forgery)</option>
                <option value="HIGH">HIGH (Severe Discrepancy)</option>
                <option value="MEDIUM">MEDIUM (Information Gap)</option>
                <option value="LOW">LOW (Informational / Resolved)</option>
              </select>
            </div>

            {/* Category Filter */}
            <div>
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="w-full px-3 py-2 text-xs rounded-lg border border-slate-200 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 text-slate-700"
              >
                <option value="ALL">All Categories</option>
                <option value="Fraud">Fraud & Forensics</option>
                <option value="Financial">Financial & Cash Flow</option>
                <option value="Document">Document Mismatch</option>
                <option value="Identity">Identity & KYC</option>
                <option value="Compliance">Compliance</option>
              </select>
            </div>

            {/* Status Filter */}
            <div>
              <select
                value={selectedStatus}
                onChange={(e) => setSelectedStatus(e.target.value)}
                className="w-full px-3 py-2 text-xs rounded-lg border border-slate-200 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 text-slate-700"
              >
                <option value="ALL">All Statuses</option>
                <option value="Open">Open (Pending Underwriter)</option>
                <option value="Acknowledged">Acknowledged</option>
                <option value="Resolved">Resolved</option>
                <option value="Dismissed">Dismissed</option>
              </select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Alerts Feed */}
      <div className="space-y-3">
        {filteredAlerts.length === 0 ? (
          <Card>
            <CardContent className="p-12 text-center text-slate-500">
              <CheckCircle2 className="w-10 h-10 text-emerald-500 mx-auto mb-2" />
              <h3 className="font-bold text-slate-900 text-sm">No Alerts Found</h3>
              <p className="text-xs text-slate-400 mt-1">No security or diligence flags match your active filters.</p>
            </CardContent>
          </Card>
        ) : (
          filteredAlerts.map((alert) => (
            <Card
              key={alert.id}
              className={`transition-all ${
                alert.severity === "CRITICAL"
                  ? "border-rose-300 bg-rose-50/20"
                  : alert.severity === "HIGH"
                  ? "border-amber-300 bg-amber-50/20"
                  : "border-slate-200"
              }`}
            >
              <CardContent className="p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="flex items-start gap-4">
                  <div
                    className={`p-2.5 rounded-xl shrink-0 shadow-sm ${
                      alert.severity === "CRITICAL"
                        ? "bg-rose-600 text-white"
                        : alert.severity === "HIGH"
                        ? "bg-amber-500 text-white"
                        : "bg-blue-100 text-blue-800"
                    }`}
                  >
                    {alert.severity === "CRITICAL" ? (
                      <AlertOctagon className="w-5 h-5" />
                    ) : (
                      <AlertTriangle className="w-5 h-5" />
                    )}
                  </div>

                  <div>
                    <div className="flex flex-wrap items-center gap-2 mb-1">
                      <Badge
                        variant={
                          alert.severity === "CRITICAL"
                            ? "critical"
                            : alert.severity === "HIGH"
                            ? "danger"
                            : alert.severity === "MEDIUM"
                            ? "warning"
                            : "primary"
                        }
                        size="sm"
                      >
                        {alert.severity}
                      </Badge>
                      <Badge variant="outline" size="sm">
                        {alert.category}
                      </Badge>
                      <span className="text-[10px] text-slate-400 font-mono">• {alert.timestamp}</span>
                    </div>

                    <h3 className="text-sm font-bold text-slate-900 leading-snug">{alert.title}</h3>
                    <p className="text-xs text-slate-600 mt-1 leading-relaxed max-w-3xl">
                      {alert.description}
                    </p>

                    <div className="mt-2.5 flex items-center gap-3 text-xs text-slate-500">
                      <span>Case ID: <strong className="text-blue-700 font-mono">{alert.applicationId}</strong></span>
                      <span>•</span>
                      <span>Applicant: <strong className="text-slate-800">{alert.applicantName}</strong></span>
                      <span>•</span>
                      <span>Status: <strong className="text-slate-700">{alert.status}</strong></span>
                    </div>
                  </div>
                </div>

                {/* Resolution Action Buttons */}
                <div className="flex items-center gap-2 shrink-0 pt-3 md:pt-0 border-t md:border-t-0 border-slate-100">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => {
                      selectApplicationById(alert.applicationId);
                      router.push(`/applications/${alert.applicationId}`);
                    }}
                    leftIcon={<Eye className="w-3.5 h-3.5" />}
                  >
                    Inspect Case
                  </Button>

                  {alert.status === "Open" && (
                    <Button
                      variant="secondary"
                      size="sm"
                      onClick={() => acknowledgeAlert(alert.id)}
                    >
                      Acknowledge
                    </Button>
                  )}

                  {alert.status !== "Resolved" && (
                    <Button
                      variant="success"
                      size="sm"
                      onClick={() => resolveAlert(alert.id)}
                      leftIcon={<Check className="w-3.5 h-3.5" />}
                    >
                      Resolve
                    </Button>
                  )}

                  {alert.status !== "Dismissed" && (
                    <button
                      onClick={() => dismissAlert(alert.id)}
                      className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-lg text-xs"
                      title="Dismiss false positive"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </CardContent>
            </Card>
          ))
        )}
      </div>
    </AppLayout>
  );
}
