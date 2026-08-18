"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  FileSpreadsheet,
  Workflow,
  ShieldAlert,
  FileCheck2,
  FileBarChart2,
  Bell,
  Settings,
  ShieldCheck,
  ChevronRight,
  Sparkles,
  Building2,
} from "lucide-react";
import { useApp } from "@/context/AppContext";
import { Badge } from "../ui/Badge";

export function Sidebar() {
  const pathname = usePathname();
  const { alerts, applications } = useApp();

  const openAlertsCount = alerts.filter(
    (a) => a.status === "Open" && (a.severity === "CRITICAL" || a.severity === "HIGH")
  ).length;

  const underReviewCount = applications.filter(
    (a) => a.applicationStatus === "Under Review" || a.applicationStatus === "Requires Documentation"
  ).length;

  const navItems = [
    {
      label: "Dashboard",
      href: "/",
      icon: LayoutDashboard,
    },
    {
      label: "Loan Applications",
      href: "/applications",
      icon: FileSpreadsheet,
      badge: underReviewCount > 0 ? `${underReviewCount}` : undefined,
      badgeVariant: "primary" as const,
    },
    {
      label: "Due Diligence",
      href: "/due-diligence",
      icon: Workflow,
    },
    {
      label: "Risk Analysis",
      href: "/risk-analysis",
      icon: ShieldAlert,
      highlight: true,
    },
    {
      label: "Documents",
      href: "/documents",
      icon: FileCheck2,
    },
    {
      label: "Reports",
      href: "/reports",
      icon: FileBarChart2,
    },
    {
      label: "Alerts",
      href: "/alerts",
      icon: Bell,
      badge: openAlertsCount > 0 ? `${openAlertsCount}` : undefined,
      badgeVariant: "critical" as const,
    },
    {
      label: "Settings",
      href: "/settings",
      icon: Settings,
    },
  ];

  return (
    <aside className="w-64 bg-slate-900 text-white flex flex-col shrink-0 min-h-screen border-r border-slate-800 select-none z-30 transition-all">
      {/* Brand Header */}
      <div className="p-5 border-b border-slate-800/80 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3 group">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-600 via-blue-500 to-indigo-500 flex items-center justify-center text-white shadow-lg shadow-blue-500/20 group-hover:scale-105 transition-transform">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="font-bold text-base tracking-tight text-white">LoanGuard</span>
              <span className="text-[10px] font-extrabold uppercase px-1.5 py-0.5 rounded bg-blue-500/20 text-blue-400 border border-blue-400/30">
                AI
              </span>
            </div>
            <p className="text-[10px] text-slate-400 font-medium tracking-tight">
              Due-Diligence Assistant
            </p>
          </div>
        </Link>
      </div>

      {/* Banking Institution Badge */}
      <div className="px-4 py-3 bg-slate-950/60 border-b border-slate-800/60 flex items-center gap-2.5">
        <Building2 className="w-4 h-4 text-blue-400 shrink-0" />
        <div className="truncate">
          <div className="text-[11px] font-semibold text-slate-300 truncate">
            State Bank of India
          </div>
          <div className="text-[10px] text-slate-500">Commercial Credit Hub</div>
        </div>
      </div>

      {/* Main Navigation Menu */}
      <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
        <div className="px-3 pb-2 text-[10px] font-bold uppercase tracking-wider text-slate-400">
          Core Workflows
        </div>
        {navItems.map((item) => {
          const isActive = pathname === item.href || (item.href !== "/" && pathname.startsWith(item.href));
          const Icon = item.icon;

          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-semibold transition-all group ${
                isActive
                  ? "bg-blue-600 text-white shadow-md shadow-blue-600/30 font-bold"
                  : "text-slate-300 hover:text-white hover:bg-slate-800/70"
              }`}
            >
              <div className="flex items-center gap-3 min-w-0">
                <Icon
                  className={`w-4 h-4 shrink-0 transition-colors ${
                    isActive ? "text-white" : "text-slate-400 group-hover:text-slate-200"
                  }`}
                />
                <span className="truncate">{item.label}</span>
                {item.highlight && !isActive && (
                  <span className="flex h-1.5 w-1.5 rounded-full bg-blue-400 animate-pulse"></span>
                )}
              </div>

              <div className="flex items-center gap-1.5">
                {item.badge && (
                  <span
                    className={`px-1.5 py-0.5 rounded text-[10px] font-bold ${
                      item.badgeVariant === "critical"
                        ? "bg-rose-500/30 text-rose-300 border border-rose-500/40"
                        : "bg-blue-500/30 text-blue-200"
                    }`}
                  >
                    {item.badge}
                  </span>
                )}
              </div>
            </Link>
          );
        })}
      </nav>

      {/* AI Assistant Quick Pill in Sidebar */}
      <div className="p-3.5 m-3 rounded-xl bg-gradient-to-b from-slate-800 to-slate-900 border border-slate-700/60 shadow-lg">
        <div className="flex items-center gap-2 mb-2">
          <div className="p-1 rounded bg-blue-500/20 text-blue-400">
            <Sparkles className="w-3.5 h-3.5" />
          </div>
          <span className="text-xs font-bold text-slate-200">AI Assistant Active</span>
        </div>
        <p className="text-[11px] text-slate-400 leading-relaxed">
          Forensic OCR, GST Cross-Check & Fraud Anomaly Engine v4.2 online.
        </p>
      </div>

      {/* User Footer in Sidebar */}
      <div className="p-3.5 border-t border-slate-800 flex items-center justify-between bg-slate-950/40">
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="w-8 h-8 rounded-full bg-blue-600/30 text-blue-300 font-bold flex items-center justify-center text-xs border border-blue-500/40 shrink-0">
            VA
          </div>
          <div className="truncate">
            <div className="text-xs font-bold text-slate-200 truncate">Vikram Adani</div>
            <div className="text-[10px] text-slate-400 truncate">Sr. Credit Underwriter</div>
          </div>
        </div>
      </div>
    </aside>
  );
}
