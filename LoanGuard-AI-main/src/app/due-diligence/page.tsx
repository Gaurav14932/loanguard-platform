"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Workflow,
  CheckCircle2,
  AlertTriangle,
  Clock,
  ChevronDown,
  ChevronUp,
  FileCheck2,
  ShieldCheck,
  Building,
  CreditCard,
  Sparkles,
  ArrowRight,
  RefreshCw,
  Eye,
  AlertOctagon,
  XCircle,
} from "lucide-react";
import { useApp } from "@/context/AppContext";
import { AppLayout } from "@/components/layout/AppLayout";
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { RunAnalysisModal } from "@/components/ui/RunAnalysisModal";

export default function DueDiligencePage() {
  const router = useRouter();
  const { applications, selectedApplication, setSelectedApplication, addToast } = useApp();

  const [currentAppId, setCurrentAppId] = useState<string>(
    selectedApplication?.id || applications[0].id
  );
  const [expandedSteps, setExpandedSteps] = useState<number[]>([1, 2, 3, 4, 5, 6, 7]);
  const [isAnalysisModalOpen, setIsAnalysisModalOpen] = useState(false);

  const currentApp = applications.find((a) => a.id === currentAppId) || applications[0];

  const toggleStep = (stepId: number) => {
    setExpandedSteps((prev) =>
      prev.includes(stepId) ? prev.filter((id) => id !== stepId) : [...prev, stepId]
    );
  };

  const handleSelectApp = (id: string) => {
    setCurrentAppId(id);
    const found = applications.find((a) => a.id === id);
    if (found) setSelectedApplication(found);
  };

  const handleStepReverify = (stepTitle: string) => {
    addToast({
      type: "info",
      title: "Step Re-Verification Triggered",
      message: `Running real-time sub-checks for "${stepTitle}"...`,
    });
  };

  return (
    <AppLayout>
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold text-slate-900 tracking-tight flex items-center gap-2">
            <Workflow className="w-5 h-5 text-blue-600" />
            Due-Diligence Verification Pipeline
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            End-to-end 7-stage automated due-diligence workflow tracking and forensic audit trail
          </p>
        </div>

        {/* Case Switcher Selector */}
        <div className="flex items-center gap-2">
          <label className="text-xs font-semibold text-slate-600">Select Case:</label>
          <select
            value={currentAppId}
            onChange={(e) => handleSelectApp(e.target.value)}
            className="px-3 py-1.5 text-xs font-semibold rounded-lg border border-slate-300 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 shadow-sm text-slate-900"
          >
            {applications.map((app) => (
              <option key={app.id} value={app.id}>
                {app.id} - {app.applicant.name} ({app.riskAnalysis.riskCategory} Risk)
              </option>
            ))}
          </select>

          <Button
            variant="navy"
            size="sm"
            onClick={() => setIsAnalysisModalOpen(true)}
            leftIcon={<Sparkles className="w-3.5 h-3.5 text-blue-400" />}
          >
            Run Pipeline Scan
          </Button>
        </div>
      </div>

      {/* Selected Application Pipeline Header Banner */}
      <div className="p-5 rounded-2xl bg-white border border-slate-200/90 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-blue-50 text-blue-600 border border-blue-100 flex items-center justify-center font-bold text-sm">
            {currentApp.id.replace("LG-", "")}
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-base font-bold text-slate-900">{currentApp.applicant.name}</h2>
              <Badge
                variant={
                  currentApp.riskAnalysis.riskCategory === "LOW"
                    ? "success"
                    : currentApp.riskAnalysis.riskCategory === "MEDIUM"
                    ? "warning"
                    : "critical"
                }
                size="sm"
              >
                {currentApp.riskAnalysis.riskCategory} Risk ({currentApp.riskAnalysis.overallScore}/100)
              </Badge>
            </div>
            <p className="text-xs text-slate-500 mt-0.5">
              {currentApp.loan.type} • Requested ₹{currentApp.loan.requestedAmount.toLocaleString("en-IN")} • Status: <strong>{currentApp.applicationStatus}</strong>
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <Button
            variant="outline"
            size="sm"
            onClick={() => router.push(`/applications/${currentApp.id}`)}
            leftIcon={<Eye className="w-3.5 h-3.5" />}
          >
            View Full 360° Profile
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => router.push(`/reports?id=${currentApp.id}`)}
            leftIcon={<FileCheck2 className="w-3.5 h-3.5" />}
          >
            Due Diligence Report
          </Button>
        </div>
      </div>

      {/* 7-Step Sequential Pipeline Display */}
      <div className="space-y-4">
        {currentApp.dueDiligenceWorkflow.map((step, idx) => {
          const isExpanded = expandedSteps.includes(step.id);
          const isCompleted = step.status === "completed";
          const isFlagged = step.status === "flagged";
          const isInProgress = step.status === "in_progress";

          return (
            <Card
              key={step.id}
              className={`transition-all ${
                isFlagged
                  ? "border-rose-300 bg-rose-50/20"
                  : isCompleted
                  ? "border-slate-200"
                  : "border-blue-200 bg-blue-50/10"
              }`}
            >
              <CardContent className="p-5">
                {/* Step Header */}
                <div
                  className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 cursor-pointer select-none"
                  onClick={() => toggleStep(step.id)}
                >
                  <div className="flex items-start gap-3.5">
                    <div
                      className={`w-9 h-9 rounded-xl flex items-center justify-center font-extrabold text-xs shrink-0 shadow-sm ${
                        isCompleted
                          ? "bg-emerald-600 text-white"
                          : isFlagged
                          ? "bg-rose-600 text-white"
                          : isInProgress
                          ? "bg-blue-600 text-white animate-pulse"
                          : "bg-slate-200 text-slate-700"
                      }`}
                    >
                      {step.id}
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <h3 className="text-sm font-bold text-slate-900">{step.title}</h3>
                        <Badge
                          variant={
                            isCompleted
                              ? "success"
                              : isFlagged
                              ? "critical"
                              : isInProgress
                              ? "primary"
                              : "neutral"
                          }
                          size="sm"
                        >
                          {step.status.toUpperCase()}
                        </Badge>
                      </div>
                      <p className="text-xs text-slate-500 mt-0.5">{step.description}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 shrink-0">
                    <div className="text-right">
                      <div className="text-xs font-semibold text-slate-800">
                        {step.progress}% Complete
                      </div>
                      <div className="text-[10px] text-slate-400 font-mono">{step.timestamp}</div>
                    </div>
                    <button className="p-1 rounded-lg hover:bg-slate-100 text-slate-400">
                      {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                {/* Step Result Banner */}
                <div className="mt-3.5 p-3 bg-slate-50 rounded-xl border border-slate-100 flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2">
                    {isCompleted ? (
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                    ) : isFlagged ? (
                      <AlertOctagon className="w-4 h-4 text-rose-600 shrink-0" />
                    ) : (
                      <Clock className="w-4 h-4 text-blue-600 shrink-0" />
                    )}
                    <span className="font-semibold text-slate-800">{step.result}</span>
                  </div>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleStepReverify(step.title);
                    }}
                    className="text-blue-600 hover:underline font-semibold flex items-center gap-1 text-[11px]"
                  >
                    <RefreshCw className="w-3 h-3" /> Re-Check
                  </button>
                </div>

                {/* Expandable Audit Details */}
                {isExpanded && step.details && step.details.length > 0 && (
                  <div className="mt-3.5 pt-3.5 border-t border-slate-100 space-y-2">
                    <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                      Verification Sub-Checks & Evidence Log
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                      {step.details.map((check, i) => (
                        <div
                          key={i}
                          className={`p-2.5 rounded-lg border text-xs flex items-start gap-2.5 ${
                            check.status === "pass"
                              ? "bg-emerald-50/40 border-emerald-200"
                              : check.status === "fail"
                              ? "bg-rose-50/60 border-rose-300"
                              : "bg-amber-50/40 border-amber-200"
                          }`}
                        >
                          {check.status === "pass" ? (
                            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                          ) : check.status === "fail" ? (
                            <XCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                          ) : (
                            <AlertTriangle className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                          )}
                          <div>
                            <span className="font-bold text-slate-900 block text-[11px]">
                              {check.checkName}
                            </span>
                            <span className="text-[11px] text-slate-600 leading-snug">
                              {check.notes}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* AI Run Analysis Modal */}
      {isAnalysisModalOpen && (
        <RunAnalysisModal
          isOpen={isAnalysisModalOpen}
          onClose={() => setIsAnalysisModalOpen(false)}
          application={currentApp}
          onComplete={() => {
            addToast({
              type: "success",
              title: "Due-Diligence Pipeline Refreshed",
              message: "All 7 stages verified and re-computed for " + currentApp.id,
            });
          }}
        />
      )}
    </AppLayout>
  );
}
