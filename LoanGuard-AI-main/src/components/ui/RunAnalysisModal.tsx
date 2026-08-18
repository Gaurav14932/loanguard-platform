"use client";

import React, { useState, useEffect } from "react";
import { Modal } from "./Modal";
import { Button } from "./Button";
import { Badge } from "./Badge";
import { LoanApplication } from "@/types";
import {
  Sparkles,
  CheckCircle2,
  Loader2,
  Cpu,
  FileSearch,
  Building,
  TrendingUp,
  ShieldCheck,
  Zap,
} from "lucide-react";

interface RunAnalysisModalProps {
  isOpen: boolean;
  onClose: () => void;
  application: LoanApplication;
  onComplete: () => void;
}

export function RunAnalysisModal({
  isOpen,
  onClose,
  application,
  onComplete,
}: RunAnalysisModalProps) {
  const [currentStep, setCurrentStep] = useState<number>(0);
  const [isFinished, setIsFinished] = useState<boolean>(false);
  const [logs, setLogs] = useState<string[]>([]);

  const steps = [
    {
      title: "1. Forensic OCR & Document Metadata Check",
      desc: "Extracting text, inspecting PDF hex headers, verifying Aadhaar/PAN XML signatures",
      icon: <FileSearch className="w-4 h-4 text-blue-500" />,
    },
    {
      title: "2. Identity, Central KYC & Biometrics Verification",
      desc: "Querying NSDL PAN database, UIDAI e-KYC gateway, and fraud blacklist",
      icon: <Cpu className="w-4 h-4 text-indigo-500" />,
    },
    {
      title: "3. Cash Flow, AMB & Banking Statement Analyzer",
      desc: "Parsing 180-day transactions, computing average balance, checking return bounce velocity",
      icon: <Building className="w-4 h-4 text-emerald-500" />,
    },
    {
      title: "4. GSTIN & Tax Discrepancy Cross-Reconciliation",
      desc: "Matching GSTR-3B filings against bank inflows to detect circular trade/window dressing",
      icon: <TrendingUp className="w-4 h-4 text-amber-500" />,
    },
    {
      title: "5. Five Cs Explainable Risk Synthesis & Scoring",
      desc: "Synthesizing Character, Capacity, Capital, Collateral, and Conditions score matrix",
      icon: <ShieldCheck className="w-4 h-4 text-purple-500" />,
    },
  ];

  useEffect(() => {
    if (!isOpen) {
      setCurrentStep(0);
      setIsFinished(false);
      setLogs([]);
      return;
    }

    let isMounted = true;
    setCurrentStep(0);
    setIsFinished(false);
    setLogs([`[00:00.01] Initializing LoanGuard AI Diligence Engine v4.2 for Case #${application.id}...`]);

    const runSimulation = async () => {
      for (let i = 0; i < steps.length; i++) {
        if (!isMounted) return;
        await new Promise((res) => setTimeout(res, 600));
        if (!isMounted) return;
        setCurrentStep(i + 1);
        setLogs((prev) => [
          ...prev,
          `[00:0${i + 1}.42] ${steps[i].title} - Status: COMPLETED (Verified)`,
        ]);
      }
      if (isMounted) {
        setIsFinished(true);
        setLogs((prev) => [
          ...prev,
          `[00:06.00] AI Due-Diligence Synthesis Ready. Overall Score: ${application.riskAnalysis.overallScore}/100 (${application.riskAnalysis.riskCategory} RISK)`,
        ]);
      }
    };

    runSimulation();

    return () => {
      isMounted = false;
    };
  }, [isOpen, application]);

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      size="lg"
      title={
        <div className="flex items-center gap-2.5">
          <div className="p-2 bg-gradient-to-br from-blue-600 to-indigo-700 text-white rounded-lg shadow-sm">
            <Zap className="w-5 h-5" />
          </div>
          <div>
            <div className="text-base font-bold text-slate-900">
              Live AI Due-Diligence Engine
            </div>
            <div className="text-xs font-normal text-slate-500">
              Analyzing Application #{application.id} ({application.applicant.name})
            </div>
          </div>
        </div>
      }
      footer={
        <div className="w-full flex items-center justify-between">
          <span className="text-xs text-slate-500">
            {isFinished ? "Analysis complete and cached" : "Running deep underwriting models..."}
          </span>
          <div className="flex items-center gap-2">
            {!isFinished ? (
              <Button variant="outline" size="sm" onClick={onClose}>
                Cancel
              </Button>
            ) : (
              <Button
                variant="primary"
                size="md"
                leftIcon={<CheckCircle2 className="w-4 h-4" />}
                onClick={() => {
                  onComplete();
                  onClose();
                }}
              >
                View Updated AI Insights
              </Button>
            )}
          </div>
        </div>
      }
    >
      <div className="space-y-5">
        {/* Progress header */}
        <div className="p-4 bg-slate-900 text-white rounded-xl relative overflow-hidden shadow-inner">
          <div className="absolute top-0 right-0 p-4 opacity-10">
            <Cpu className="w-24 h-24" />
          </div>
          <div className="relative z-10 flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-blue-400 animate-pulse" />
              <span className="text-xs font-bold uppercase tracking-wider text-blue-300">
                Deep Neural Underwriting Pipeline
              </span>
            </div>
            <span className="text-xs font-mono bg-blue-950/80 text-blue-300 px-2 py-0.5 rounded border border-blue-800">
              {Math.min(100, Math.round((currentStep / steps.length) * 100))}% COMPLETED
            </span>
          </div>

          {/* Progress bar */}
          <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden mb-2">
            <div
              className="h-full bg-gradient-to-r from-blue-500 via-indigo-500 to-emerald-400 transition-all duration-500 ease-out"
              style={{
                width: `${Math.min(100, (currentStep / steps.length) * 100)}%`,
              }}
            ></div>
          </div>
        </div>

        {/* Pipeline steps list */}
        <div className="space-y-2.5">
          {steps.map((step, idx) => {
            const isDone = currentStep > idx;
            const isCurrent = currentStep === idx && !isFinished;

            return (
              <div
                key={idx}
                className={`p-3 rounded-xl border flex items-center gap-3 transition-all ${
                  isDone
                    ? "bg-emerald-50/50 border-emerald-200 text-slate-800"
                    : isCurrent
                    ? "bg-blue-50/70 border-blue-300 ring-2 ring-blue-500/20 text-slate-900"
                    : "bg-slate-50/50 border-slate-200 text-slate-400 opacity-60"
                }`}
              >
                <div className="p-1.5 rounded-lg bg-white shadow-sm border border-slate-200 shrink-0">
                  {step.icon}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-xs font-bold leading-tight">{step.title}</div>
                  <div className="text-[11px] text-slate-500 truncate mt-0.5">
                    {step.desc}
                  </div>
                </div>
                <div className="shrink-0">
                  {isDone ? (
                    <span className="flex items-center gap-1 text-xs font-bold text-emerald-600">
                      <CheckCircle2 className="w-4 h-4" /> Done
                    </span>
                  ) : isCurrent ? (
                    <span className="flex items-center gap-1 text-xs font-bold text-blue-600">
                      <Loader2 className="w-4 h-4 animate-spin" /> Scanning
                    </span>
                  ) : (
                    <span className="text-[11px] text-slate-400 font-mono">Queued</span>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Live Terminal Log view */}
        <div className="p-3 bg-slate-950 rounded-xl font-mono text-[11px] text-emerald-400 max-h-32 overflow-y-auto space-y-1 border border-slate-800">
          <div className="text-slate-500 text-[10px] pb-1 border-b border-slate-800 flex justify-between">
            <span>TERMINAL LOG STREAM</span>
            <span>PORT 8080 // SECURE CHANNEL</span>
          </div>
          {logs.map((log, idx) => (
            <div key={idx} className="leading-tight">
              {log}
            </div>
          ))}
        </div>
      </div>
    </Modal>
  );
}
