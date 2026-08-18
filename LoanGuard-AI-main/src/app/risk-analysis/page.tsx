"use client";

import React, { useState, Suspense } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import {
  ShieldAlert,
  Sparkles,
  Zap,
  CheckCircle2,
  AlertTriangle,
  AlertOctagon,
  FileQuestion,
  TrendingUp,
  Brain,
  ShieldCheck,
  Building,
  RefreshCw,
  Eye,
  FileText,
  Sliders,
  Loader2,
} from "lucide-react";
import { useApp } from "@/context/AppContext";
import { AppLayout } from "@/components/layout/AppLayout";
import { Card, CardHeader, CardTitle, CardContent, CardDescription, CardFooter } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { RiskScoreGauge } from "@/components/ui/RiskScoreGauge";
import { RunAnalysisModal } from "@/components/ui/RunAnalysisModal";

function RiskAnalysisContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const urlAppId = searchParams.get("id");
  const { applications, selectedApplication, setSelectedApplication, addToast } = useApp();

  const [currentAppId, setCurrentAppId] = useState<string>(
    urlAppId || selectedApplication?.id || applications[0].id
  );
  const [isAnalysisModalOpen, setIsAnalysisModalOpen] = useState<boolean>(false);

  const currentApp = applications.find((a) => a.id === currentAppId) || applications[0];
  const { riskAnalysis } = currentApp;

  const handleSelectApp = (id: string) => {
    setCurrentAppId(id);
    const found = applications.find((a) => a.id === id);
    if (found) setSelectedApplication(found);
  };

  return (
    <>
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold text-slate-900 tracking-tight flex items-center gap-2">
            <Brain className="w-5 h-5 text-blue-600" />
            AI Risk & Anomaly Intelligence Engine
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Neural underwriting risk scoring, forensic fraud detection, and explainable credit recommendations
          </p>
        </div>

        {/* Case Switcher & Trigger Button */}
        <div className="flex items-center gap-2.5">
          <select
            value={currentAppId}
            onChange={(e) => handleSelectApp(e.target.value)}
            className="px-3 py-2 text-xs font-semibold rounded-lg border border-slate-300 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 shadow-sm text-slate-900"
          >
            {applications.map((app) => (
              <option key={app.id} value={app.id}>
                {app.id} - {app.applicant.name} ({app.riskAnalysis.riskCategory} Risk - {app.riskAnalysis.overallScore}/100)
              </option>
            ))}
          </select>

          <Button
            variant="primary"
            size="md"
            onClick={() => setIsAnalysisModalOpen(true)}
            leftIcon={<Sparkles className="w-4 h-4" />}
            className="shadow-md shadow-blue-600/30"
          >
            Run AI Analysis
          </Button>
        </div>
      </div>

      {/* Hero Overview Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Risk Gauge Card */}
        <div className="lg:col-span-1">
          <RiskScoreGauge
            score={riskAnalysis.overallScore}
            riskCategory={riskAnalysis.riskCategory}
            confidenceScore={riskAnalysis.confidenceScore}
            size="lg"
          />
        </div>

        {/* AI Explainable Underwriter Synthesis Card */}
        <Card className="lg:col-span-2 bg-gradient-to-br from-slate-900 to-blue-950 text-white border-slate-800">
          <CardContent className="p-6 flex flex-col justify-between h-full">
            <div>
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <div className="p-1.5 rounded-lg bg-blue-500/20 text-blue-400 border border-blue-400/30">
                    <Sparkles className="w-4 h-4" />
                  </div>
                  <span className="text-xs font-bold uppercase tracking-wider text-blue-300">
                    Explainable AI Credit Recommendation
                  </span>
                </div>
                <span className="text-[10px] font-mono bg-slate-800/80 px-2 py-0.5 rounded text-slate-400">
                  CONFIDENCE: {riskAnalysis.confidenceScore}%
                </span>
              </div>

              <p className="text-xs font-medium text-slate-200 leading-relaxed bg-white/5 p-3.5 rounded-xl border border-white/10">
                &ldquo;{riskAnalysis.aiRecommendation}&rdquo;
              </p>

              <p className="text-[11px] text-slate-400 mt-3 leading-relaxed">
                <strong>Executive Summary:</strong> {riskAnalysis.executiveSummary}
              </p>
            </div>

            <div className="pt-3 mt-3 border-t border-slate-800 flex items-center justify-between text-xs text-slate-400">
              <span>Applicant: <strong className="text-white">{currentApp.applicant.name}</strong></span>
              <span>Facility: <strong className="text-white">₹{currentApp.loan.requestedAmount.toLocaleString("en-IN")} ({currentApp.loan.type})</strong></span>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Fraud & Anomaly Flags Alert Section */}
      {riskAnalysis.fraudFlags && riskAnalysis.fraudFlags.length > 0 && (
        <Card className="border-rose-300 bg-rose-50/20">
          <CardHeader>
            <div className="flex items-center justify-between w-full">
              <div className="flex items-center gap-2">
                <div className="p-1.5 rounded-lg bg-rose-600 text-white">
                  <AlertOctagon className="w-4 h-4" />
                </div>
                <div>
                  <CardTitle className="text-rose-900 text-sm">
                    Fraud & High-Risk Anomaly Flags Detected ({riskAnalysis.fraudFlags.length})
                  </CardTitle>
                  <CardDescription className="text-rose-700">
                    Critical forensic indicators requiring immediate underwriter escalation or rejection
                  </CardDescription>
                </div>
              </div>
              <Badge variant="critical" size="sm">CRITICAL ATTENTION</Badge>
            </div>
          </CardHeader>
          <CardContent className="space-y-3">
            {riskAnalysis.fraudFlags.map((flag, idx) => (
              <div
                key={idx}
                className="p-3.5 bg-white rounded-xl border border-rose-200 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <Badge variant={flag.severity === "CRITICAL" ? "critical" : "danger"} size="sm">
                      {flag.severity}
                    </Badge>
                    <span className="font-bold text-slate-900 text-xs">{flag.title}</span>
                  </div>
                  <p className="text-slate-600 text-[11px] leading-relaxed">{flag.description}</p>
                  <div className="text-[10px] text-rose-700 font-semibold">
                    Impact: {flag.impact}
                  </div>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      )}

      {/* Positive Indicators vs Risk Indicators */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Positive Indicators */}
        <Card className="border-emerald-200/80 bg-emerald-50/20">
          <CardHeader>
            <CardTitle className="text-sm text-emerald-950 flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              Positive Credit Indicators ({riskAnalysis.positiveIndicators.length})
            </CardTitle>
            <CardDescription className="text-emerald-700">
              Verified underwriting strengths confirming borrower repayment capacity
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-2.5 text-xs">
            {riskAnalysis.positiveIndicators.length === 0 ? (
              <div className="text-slate-400 py-3 text-center">No positive indicators found.</div>
            ) : (
              riskAnalysis.positiveIndicators.map((item, idx) => (
                <div
                  key={idx}
                  className="p-3 rounded-xl bg-white border border-emerald-200 shadow-sm flex items-start gap-2.5 text-slate-800"
                >
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span className="leading-relaxed font-medium">{item}</span>
                </div>
              ))
            )}
          </CardContent>
        </Card>

        {/* Risk Indicators */}
        <Card className="border-amber-200/80 bg-amber-50/20">
          <CardHeader>
            <CardTitle className="text-sm text-amber-950 flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-amber-600" />
              Risk Factors & Covenants ({riskAnalysis.riskIndicators.length})
            </CardTitle>
            <CardDescription className="text-amber-800">
              Identified vulnerabilities requiring risk mitigation or additional collateral
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-2.5 text-xs">
            {riskAnalysis.riskIndicators.length === 0 ? (
              <div className="p-3 rounded-xl bg-white border border-slate-200 text-slate-500 text-center font-medium">
                Zero material risk warnings detected for this applicant.
              </div>
            ) : (
              riskAnalysis.riskIndicators.map((item, idx) => (
                <div
                  key={idx}
                  className="p-3 rounded-xl bg-white border border-amber-200 shadow-sm flex items-start gap-2.5 text-slate-800"
                >
                  <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                  <span className="leading-relaxed font-medium">{item}</span>
                </div>
              ))
            )}
          </CardContent>
        </Card>
      </div>

      {/* Missing Information Checklist */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between w-full">
            <div className="flex items-center gap-2">
              <FileQuestion className="w-4 h-4 text-blue-600" />
              <CardTitle className="text-sm">Information Gaps & Pending Covenants</CardTitle>
            </div>
            <Badge variant="primary" size="sm">
              {riskAnalysis.missingInformation.length} Items Pending
            </Badge>
          </div>
        </CardHeader>
        <CardContent className="text-xs">
          {riskAnalysis.missingInformation.length === 0 ? (
            <div className="flex items-center gap-2 p-3 bg-emerald-50 text-emerald-800 rounded-xl border border-emerald-200">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              <span>All mandatory documentation, ITR filings, and KYC artifacts are complete and reconciled.</span>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {riskAnalysis.missingInformation.map((info, idx) => (
                <div
                  key={idx}
                  className="p-3 bg-slate-50 rounded-xl border border-slate-200 flex items-start gap-2.5 text-slate-800"
                >
                  <FileQuestion className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                  <span className="font-medium">{info}</span>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Run AI Analysis Simulation Modal */}
      {isAnalysisModalOpen && (
        <RunAnalysisModal
          isOpen={isAnalysisModalOpen}
          onClose={() => setIsAnalysisModalOpen(false)}
          application={currentApp}
          onComplete={() => {
            addToast({
              type: "success",
              title: "AI Analysis Complete",
              message: "Updated risk vectors and natural language recommendations for " + currentApp.id,
            });
          }}
        />
      )}
    </>
  );
}

export default function RiskAnalysisPage() {
  return (
    <AppLayout>
      <Suspense
        fallback={
          <div className="py-20 text-center flex flex-col items-center justify-center">
            <Loader2 className="w-8 h-8 text-blue-600 animate-spin mb-2" />
            <span className="text-xs text-slate-500 font-semibold">Loading Risk Engine...</span>
          </div>
        }
      >
        <RiskAnalysisContent />
      </Suspense>
    </AppLayout>
  );
}
