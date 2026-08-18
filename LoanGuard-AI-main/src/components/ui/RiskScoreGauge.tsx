import React from "react";
import { RiskLevel } from "@/types";
import { ShieldCheck, AlertTriangle, ShieldAlert, AlertOctagon } from "lucide-react";

interface RiskScoreGaugeProps {
  score: number; // 0 - 100
  riskCategory: RiskLevel;
  confidenceScore?: number;
  size?: "sm" | "md" | "lg";
  showDetails?: boolean;
}

export function RiskScoreGauge({
  score,
  riskCategory,
  confidenceScore = 94.5,
  size = "md",
  showDetails = true,
}: RiskScoreGaugeProps) {
  // Score interpretation:
  // 75 - 100: Low Risk (Safe)
  // 55 - 74: Medium Risk
  // 35 - 54: High Risk
  // 0 - 34: Critical Risk / Fraud

  const config = {
    LOW: {
      color: "text-emerald-600",
      stroke: "#10b981",
      bgColor: "bg-emerald-50",
      borderColor: "border-emerald-200",
      badgeClass: "bg-emerald-100 text-emerald-800 border-emerald-300",
      label: "LOW RISK",
      subLabel: "Safe for Approval",
      icon: <ShieldCheck className="w-5 h-5 text-emerald-600" />,
    },
    MEDIUM: {
      color: "text-amber-600",
      stroke: "#f59e0b",
      bgColor: "bg-amber-50",
      borderColor: "border-amber-200",
      badgeClass: "bg-amber-100 text-amber-800 border-amber-300",
      label: "MEDIUM RISK",
      subLabel: "Requires Enhanced Diligence",
      icon: <AlertTriangle className="w-5 h-5 text-amber-600" />,
    },
    HIGH: {
      color: "text-rose-600",
      stroke: "#f43f5e",
      bgColor: "bg-rose-50",
      borderColor: "border-rose-200",
      badgeClass: "bg-rose-100 text-rose-800 border-rose-300",
      label: "HIGH RISK",
      subLabel: "Escalation Recommended",
      icon: <ShieldAlert className="w-5 h-5 text-rose-600" />,
    },
    CRITICAL: {
      color: "text-red-700",
      stroke: "#b91c1c",
      bgColor: "bg-red-50",
      borderColor: "border-red-300",
      badgeClass: "bg-red-100 text-red-900 border-red-400 font-bold",
      label: "CRITICAL RISK",
      subLabel: "Potential Forgery / Fraud",
      icon: <AlertOctagon className="w-5 h-5 text-red-700" />,
    },
  }[riskCategory];

  // SVG circular arc calculations
  const radius = size === "lg" ? 54 : size === "md" ? 42 : 32;
  const strokeWidth = size === "lg" ? 9 : size === "md" ? 7 : 5;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference - (score / 100) * circumference;

  return (
    <div className="flex flex-col sm:flex-row items-center gap-5 p-4 rounded-xl bg-white border border-slate-200/90 shadow-sm">
      <div className="relative flex items-center justify-center shrink-0">
        <svg
          className={`transform -rotate-90 ${
            size === "lg" ? "w-32 h-32" : size === "md" ? "w-28 h-28" : "w-20 h-20"
          }`}
        >
          {/* Background circle */}
          <circle
            cx="50%"
            cy="50%"
            r={radius}
            stroke="#e2e8f0"
            strokeWidth={strokeWidth}
            fill="transparent"
          />
          {/* Active progress circle */}
          <circle
            cx="50%"
            cy="50%"
            r={radius}
            stroke={config.stroke}
            strokeWidth={strokeWidth}
            strokeDasharray={circumference}
            strokeDashoffset={dashOffset}
            strokeLinecap="round"
            fill="transparent"
            className="transition-all duration-1000 ease-out"
          />
        </svg>

        <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
          <span className="text-2xl font-extrabold text-slate-900 leading-none">
            {score}
          </span>
          <span className="text-[10px] uppercase font-bold tracking-wider text-slate-400 mt-0.5">
            / 100
          </span>
        </div>
      </div>

      {showDetails && (
        <div className="flex-1 text-center sm:text-left min-w-0">
          <div className="flex items-center justify-center sm:justify-start gap-2 mb-1">
            <span
              className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md text-xs font-bold border ${config.badgeClass}`}
            >
              {config.icon}
              {config.label}
            </span>
          </div>

          <h4 className="text-sm font-semibold text-slate-800">{config.subLabel}</h4>
          <div className="flex items-center justify-center sm:justify-start gap-4 mt-2 text-xs text-slate-500">
            <div>
              Confidence: <span className="font-semibold text-slate-700">{confidenceScore}%</span>
            </div>
            <div className="w-1 h-1 rounded-full bg-slate-300"></div>
            <div>
              AI Engine: <span className="font-semibold text-blue-600">v4.2 Neural</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
