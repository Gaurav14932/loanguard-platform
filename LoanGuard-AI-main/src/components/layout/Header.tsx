"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Search,
  Bell,
  User,
  ShieldCheck,
  Zap,
  CheckCircle2,
  AlertTriangle,
  AlertOctagon,
  ChevronDown,
  LogOut,
  SlidersHorizontal,
} from "lucide-react";
import { useApp } from "@/context/AppContext";
import { Button } from "../ui/Button";
import { Badge } from "../ui/Badge";

export function Header() {
  const router = useRouter();
  const {
    currentUser,
    alerts,
    acknowledgeAlert,
    searchQuery,
    setSearchQuery,
    applications,
    selectApplicationById,
  } = useApp();

  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isSearchFocused, setIsSearchFocused] = useState(false);

  const unreadAlerts = alerts.filter((a) => a.status === "Open");

  const matchingApps = searchQuery.trim()
    ? applications.filter(
        (a) =>
          a.applicant.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          a.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
          a.loan.type.toLowerCase().includes(searchQuery.toLowerCase()) ||
          (a.business?.entityName &&
            a.business.entityName.toLowerCase().includes(searchQuery.toLowerCase()))
      )
    : [];

  return (
    <header className="h-16 bg-white border-b border-slate-200 px-6 flex items-center justify-between sticky top-0 z-20 shadow-sm">
      {/* Search Bar with Autocomplete dropdown */}
      <div className="relative w-96">
        <div className="relative flex items-center">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 pointer-events-none" />
          <input
            type="text"
            placeholder="Search applicant name, LG-ID, GSTIN, PAN..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onFocus={() => setIsSearchFocused(true)}
            onBlur={() => setTimeout(() => setIsSearchFocused(false), 200)}
            className="w-full bg-slate-50 hover:bg-slate-100/80 focus:bg-white text-xs text-slate-900 pl-10 pr-4 py-2 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all placeholder:text-slate-400"
          />
        </div>

        {/* Search Results Dropdown */}
        {isSearchFocused && searchQuery.trim().length > 0 && (
          <div className="absolute top-full left-0 right-0 mt-1.5 bg-white rounded-xl shadow-xl border border-slate-200 py-2 z-50 max-h-72 overflow-y-auto">
            <div className="px-3 py-1 text-[10px] uppercase font-bold text-slate-400">
              Matching Applications ({matchingApps.length})
            </div>
            {matchingApps.length === 0 ? (
              <div className="px-3 py-3 text-xs text-slate-500 text-center">
                No matching applications found
              </div>
            ) : (
              matchingApps.map((app) => (
                <button
                  key={app.id}
                  onClick={() => {
                    selectApplicationById(app.id);
                    router.push(`/applications/${app.id}`);
                  }}
                  className="w-full text-left px-3 py-2 hover:bg-blue-50/60 flex items-center justify-between text-xs transition-colors"
                >
                  <div>
                    <div className="font-semibold text-slate-900">
                      {app.applicant.name} <span className="text-slate-400 font-mono">({app.id})</span>
                    </div>
                    <div className="text-[11px] text-slate-500">
                      {app.loan.type} • ₹{(app.loan.requestedAmount / 100000).toFixed(1)}L
                    </div>
                  </div>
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
                    Score: {app.riskAnalysis.overallScore}
                  </Badge>
                </button>
              ))
            )}
          </div>
        )}
      </div>

      {/* Right Top Nav Actions */}
      <div className="flex items-center gap-3.5">
        {/* Quick Demo Role Badge */}
        <div className="hidden md:flex items-center gap-2 px-3 py-1 bg-slate-100 rounded-lg text-xs border border-slate-200 text-slate-700">
          <ShieldCheck className="w-3.5 h-3.5 text-blue-600" />
          <span className="font-semibold">{currentUser?.role || "Loan Officer"}</span>
        </div>

        {/* Notifications Dropdown Button */}
        <div className="relative">
          <button
            onClick={() => {
              setIsNotificationsOpen(!isNotificationsOpen);
              setIsProfileOpen(false);
            }}
            className="relative p-2 rounded-xl hover:bg-slate-100 text-slate-600 transition-colors"
          >
            <Bell className="w-5 h-5" />
            {unreadAlerts.length > 0 && (
              <span className="absolute top-1 right-1 w-4 h-4 bg-rose-600 text-white rounded-full text-[10px] font-bold flex items-center justify-center animate-pulse">
                {unreadAlerts.length}
              </span>
            )}
          </button>

          {/* Notifications Dropdown Panel */}
          {isNotificationsOpen && (
            <div className="absolute right-0 mt-2 w-80 sm:w-96 bg-white rounded-2xl shadow-2xl border border-slate-200 py-3 z-50">
              <div className="px-4 pb-2 border-b border-slate-100 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="font-bold text-sm text-slate-900">Fraud & Diligence Alerts</span>
                  <Badge variant="critical" size="sm">{unreadAlerts.length} New</Badge>
                </div>
                <Link
                  href="/alerts"
                  onClick={() => setIsNotificationsOpen(false)}
                  className="text-xs font-semibold text-blue-600 hover:underline"
                >
                  View All
                </Link>
              </div>

              <div className="max-h-80 overflow-y-auto divide-y divide-slate-100">
                {unreadAlerts.length === 0 ? (
                  <div className="py-6 text-center text-xs text-slate-500">
                    <CheckCircle2 className="w-6 h-6 text-emerald-500 mx-auto mb-1" />
                    No unresolved security alerts
                  </div>
                ) : (
                  unreadAlerts.slice(0, 4).map((alert) => (
                    <div key={alert.id} className="p-3.5 hover:bg-slate-50/80 text-xs">
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex items-start gap-2">
                          {alert.severity === "CRITICAL" ? (
                            <AlertOctagon className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                          ) : (
                            <AlertTriangle className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                          )}
                          <div>
                            <div className="font-bold text-slate-900">{alert.title}</div>
                            <div className="text-[11px] text-slate-600 mt-0.5 line-clamp-2">
                              {alert.description}
                            </div>
                            <div className="text-[10px] text-slate-400 mt-1 flex items-center gap-2">
                              <span>Case: {alert.applicationId}</span>
                              <span>•</span>
                              <span>{alert.timestamp}</span>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="mt-2 flex justify-end gap-2">
                        <button
                          onClick={() => acknowledgeAlert(alert.id)}
                          className="px-2 py-1 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded text-[11px] font-semibold transition-colors"
                        >
                          Acknowledge
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}
        </div>

        {/* User Profile Pill */}
        <div className="relative">
          <button
            onClick={() => {
              setIsProfileOpen(!isProfileOpen);
              setIsNotificationsOpen(false);
            }}
            className="flex items-center gap-2.5 pl-2 pr-3 py-1.5 rounded-xl hover:bg-slate-100 border border-slate-200/80 transition-colors"
          >
            <div className="w-7 h-7 rounded-full bg-blue-700 text-white text-xs font-bold flex items-center justify-center shadow-sm">
              VA
            </div>
            <div className="text-left hidden sm:block">
              <div className="text-xs font-bold text-slate-800 leading-tight">
                {currentUser?.name || "Vikram Adani"}
              </div>
              <div className="text-[10px] text-slate-500 leading-tight">
                {currentUser?.employeeCode || "EMP-94812"}
              </div>
            </div>
            <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
          </button>

          {/* Profile Menu Dropdown */}
          {isProfileOpen && (
            <div className="absolute right-0 mt-2 w-64 bg-white rounded-2xl shadow-2xl border border-slate-200 py-2 z-50">
              <div className="px-4 py-3 border-b border-slate-100">
                <div className="font-bold text-xs text-slate-900">{currentUser?.name}</div>
                <div className="text-[11px] text-slate-500">{currentUser?.email}</div>
                <div className="text-[10px] text-blue-600 font-semibold mt-1">
                  {currentUser?.bankBranch}
                </div>
              </div>
              <div className="py-1">
                <Link
                  href="/settings"
                  onClick={() => setIsProfileOpen(false)}
                  className="flex items-center gap-2.5 px-4 py-2 text-xs text-slate-700 hover:bg-slate-50"
                >
                  <SlidersHorizontal className="w-4 h-4 text-slate-400" />
                  AI Preferences & Rules
                </Link>
                <Link
                  href="/login"
                  onClick={() => setIsProfileOpen(false)}
                  className="flex items-center gap-2.5 px-4 py-2 text-xs text-rose-600 hover:bg-rose-50 font-semibold"
                >
                  <LogOut className="w-4 h-4 text-rose-500" />
                  Switch Demo Account / Logout
                </Link>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
