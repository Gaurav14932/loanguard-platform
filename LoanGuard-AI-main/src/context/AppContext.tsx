"use client";

import React, { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { LoanApplication, AlertItem, UserProfile, ApplicationStatus } from "@/types";
import { MOCK_APPLICATIONS } from "@/data/mockApplications";
import { MOCK_ALERTS } from "@/data/mockAlerts";

export interface ToastMessage {
  id: string;
  type: "success" | "error" | "info" | "warning";
  title: string;
  message: string;
}

interface AppContextType {
  currentUser: UserProfile | null;
  setCurrentUser: (user: UserProfile | null) => void;
  applications: LoanApplication[];
  selectedApplication: LoanApplication | null;
  setSelectedApplication: (app: LoanApplication | null) => void;
  selectApplicationById: (id: string) => void;
  updateApplicationStatus: (id: string, status: ApplicationStatus, note?: string) => void;
  runAIAnalysisForApp: (id: string) => Promise<void>;
  alerts: AlertItem[];
  acknowledgeAlert: (alertId: string) => void;
  resolveAlert: (alertId: string) => void;
  dismissAlert: (alertId: string) => void;
  toasts: ToastMessage[];
  addToast: (toast: Omit<ToastMessage, "id">) => void;
  removeToast: (id: string) => void;
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  isAnalyzing: boolean;
  activeAnalysisAppId: string | null;
}

const DEFAULT_USER: UserProfile = {
  id: "USR-101",
  name: "Vikram Adani",
  email: "vikram.adani@sbi.co.in",
  role: "Senior Credit Underwriter",
  bankBranch: "SBI Main Commercial SME Hub, Pune",
  employeeCode: "EMP-94812",
  avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80",
};

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
  const [currentUser, setCurrentUser] = useState<UserProfile | null>(DEFAULT_USER);
  const [applications, setApplications] = useState<LoanApplication[]>(MOCK_APPLICATIONS);
  const [selectedApplication, setSelectedApplication] = useState<LoanApplication | null>(MOCK_APPLICATIONS[0]);
  const [alerts, setAlerts] = useState<AlertItem[]>(MOCK_ALERTS);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [isAnalyzing, setIsAnalyzing] = useState<boolean>(false);
  const [activeAnalysisAppId, setActiveAnalysisAppId] = useState<string | null>(null);

  const addToast = (toast: Omit<ToastMessage, "id">) => {
    const id = Math.random().toString(36).substring(2, 9);
    setToasts((prev) => [...prev, { ...toast, id }]);
    setTimeout(() => {
      removeToast(id);
    }, 4500);
  };

  const removeToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  const selectApplicationById = (id: string) => {
    const found = applications.find((a) => a.id === id);
    if (found) {
      setSelectedApplication(found);
    }
  };

  const updateApplicationStatus = (id: string, status: ApplicationStatus, note?: string) => {
    setApplications((prev) =>
      prev.map((app) => {
        if (app.id === id) {
          const notes = app.officerNotes ? [...app.officerNotes] : [];
          if (note) {
            const timeStr = new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" });
            notes.push(`${timeStr}: Status updated to ${status} - ${note}`);
          }
          return {
            ...app,
            applicationStatus: status,
            verificationStatus: status === "Approved" ? "Verified" : status === "Rejected" ? "Failed" : app.verificationStatus,
            officerNotes: notes,
            lastUpdated: "Just now",
          };
        }
        return app;
      })
    );

    // Also update selected application if it matches
    if (selectedApplication && selectedApplication.id === id) {
      setSelectedApplication((prev) => (prev ? { ...prev, applicationStatus: status } : null));
    }

    addToast({
      type: status === "Approved" ? "success" : status === "Rejected" ? "error" : "info",
      title: `Application ${id} Updated`,
      message: `Status transitioned to "${status}" successfully.`,
    });
  };

  const runAIAnalysisForApp = async (id: string) => {
    setIsAnalyzing(true);
    setActiveAnalysisAppId(id);

    addToast({
      type: "info",
      title: "AI Due-Diligence Engine Initialized",
      message: `Running 7-point OCR, Cashflow, and Fraud scans for Application ${id}...`,
    });

    // Simulate multi-stage AI analysis delay
    await new Promise((resolve) => setTimeout(resolve, 2400));

    setIsAnalyzing(false);
    setActiveAnalysisAppId(null);

    addToast({
      type: "success",
      title: "AI Due-Diligence Complete",
      message: `Risk scoring, MCA checks, and explainable recommendations generated for ${id}.`,
    });
  };

  const acknowledgeAlert = (alertId: string) => {
    setAlerts((prev) =>
      prev.map((a) => (a.id === alertId ? { ...a, status: "Acknowledged" } : a))
    );
    addToast({
      type: "info",
      title: "Alert Acknowledged",
      message: `Alert ${alertId} marked as Acknowledged by Underwriter.`,
    });
  };

  const resolveAlert = (alertId: string) => {
    setAlerts((prev) =>
      prev.map((a) => (a.id === alertId ? { ...a, status: "Resolved" } : a))
    );
    addToast({
      type: "success",
      title: "Alert Resolved",
      message: `Risk alert ${alertId} resolved.`,
    });
  };

  const dismissAlert = (alertId: string) => {
    setAlerts((prev) =>
      prev.map((a) => (a.id === alertId ? { ...a, status: "Dismissed" } : a))
    );
    addToast({
      type: "warning",
      title: "Alert Dismissed",
      message: `Alert ${alertId} dismissed as false positive.`,
    });
  };

  return (
    <AppContext.Provider
      value={{
        currentUser,
        setCurrentUser,
        applications,
        selectedApplication,
        setSelectedApplication,
        selectApplicationById,
        updateApplicationStatus,
        runAIAnalysisForApp,
        alerts,
        acknowledgeAlert,
        resolveAlert,
        dismissAlert,
        toasts,
        addToast,
        removeToast,
        searchQuery,
        setSearchQuery,
        isAnalyzing,
        activeAnalysisAppId,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error("useApp must be used within an AppProvider");
  }
  return context;
}
