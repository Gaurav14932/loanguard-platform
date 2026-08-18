"use client";

import React, { useState } from "react";
import {
  Settings,
  User,
  Bell,
  Sliders,
  Shield,
  Palette,
  Save,
  CheckCircle2,
  Cpu,
  Sparkles,
  Building,
  Key,
  SlidersHorizontal,
} from "lucide-react";
import { useApp } from "@/context/AppContext";
import { AppLayout } from "@/components/layout/AppLayout";
import { Card, CardHeader, CardTitle, CardContent, CardDescription, CardFooter } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";

export default function SettingsPage() {
  const { currentUser, setCurrentUser, addToast } = useApp();

  const [activeTab, setActiveTab] = useState<"profile" | "ai" | "notifications" | "security" | "appearance">("ai");

  // Profile form state
  const [name, setName] = useState(currentUser?.name || "Vikram Adani");
  const [email, setEmail] = useState(currentUser?.email || "vikram.adani@sbi.co.in");
  const [role, setRole] = useState<string>(currentUser?.role || "Senior Credit Underwriter");
  const [branch, setBranch] = useState(currentUser?.bankBranch || "Pune Main SME Hub (SBI)");

  // AI Rule Thresholds state
  const [minRiskScore, setMinRiskScore] = useState(75);
  const [maxFoir, setMaxFoir] = useState(50);
  const [maxLtv, setMaxLtv] = useState(75);
  const [ocrSensitivity, setOcrSensitivity] = useState("Strict (95%+ Confidence)");
  const [autoEscalateForgeries, setAutoEscalateForgeries] = useState(true);
  const [circularTradeThreshold, setCircularTradeThreshold] = useState("₹10,00,000");

  // Notification state
  const [emailAlerts, setEmailAlerts] = useState(true);
  const [smsUrgent, setSmsUrgent] = useState(true);
  const [committeeDigest, setCommitteeDigest] = useState(true);

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    if (currentUser) {
      setCurrentUser({
        ...currentUser,
        name,
        email,
        role: role as any,
        bankBranch: branch,
      });
    }
    addToast({
      type: "success",
      title: "Officer Profile Updated",
      message: "Personal details and branch assignment updated.",
    });
  };

  const handleSaveAIRules = () => {
    addToast({
      type: "success",
      title: "AI Underwriting Parameters Saved",
      message: "Neural scoring weights, FOIR benchmark, and OCR confidence thresholds synced with rule engine.",
    });
  };

  const handleSaveNotifications = () => {
    addToast({
      type: "success",
      title: "Notification Preferences Saved",
      message: "Alert routing channels updated.",
    });
  };

  return (
    <AppLayout>
      {/* Top Header */}
      <div>
        <h1 className="text-xl font-bold text-slate-900 tracking-tight flex items-center gap-2">
          <Settings className="w-5 h-5 text-blue-600" />
          Underwriting System Settings & AI Configuration
        </h1>
        <p className="text-xs text-slate-500 mt-0.5">
          Configure AI due-diligence rules, risk vector thresholds, branch profile, and security preferences
        </p>
      </div>

      {/* Settings Navigation Tabs */}
      <div className="border-b border-slate-200">
        <nav className="flex space-x-6">
          {[
            { id: "ai", label: "AI Analysis Preferences & Rules", icon: Cpu },
            { id: "profile", label: "Officer Profile & Branch", icon: User },
            { id: "notifications", label: "Notification Channels", icon: Bell },
            { id: "security", label: "Security & e-Sign Tokens", icon: Shield },
            { id: "appearance", label: "Appearance & Theme", icon: Palette },
          ].map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`pb-3 text-xs font-semibold tracking-wide border-b-2 flex items-center gap-2 transition-colors ${
                  isActive
                    ? "border-blue-600 text-blue-600 font-bold"
                    : "border-transparent text-slate-500 hover:text-slate-800"
                }`}
              >
                <Icon className="w-4 h-4" />
                {tab.label}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Tab 1: AI Underwriting Rules & Thresholds */}
      {activeTab === "ai" && (
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <div>
                <CardTitle className="text-sm flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-blue-600" />
                  AI Due-Diligence Scoring Weights & Rule Engine
                </CardTitle>
                <CardDescription>
                  Tune algorithmic sensitivity for automated fast-track approval vs manual committee escalation
                </CardDescription>
              </div>
            </CardHeader>
            <CardContent className="space-y-5 text-xs">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {/* Min Risk Score for Auto-Approval */}
                <div className="p-4 bg-slate-50 rounded-xl border border-slate-200">
                  <div className="flex justify-between items-center mb-1">
                    <label className="font-bold text-slate-800">
                      Low Risk Threshold (Fast-Track Eligible)
                    </label>
                    <span className="font-mono font-black text-blue-700 text-sm">
                      {minRiskScore} / 100
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-500 mb-3">
                    Applications scoring above this threshold receive automated greenlight recommendation.
                  </p>
                  <input
                    type="range"
                    min="60"
                    max="90"
                    value={minRiskScore}
                    onChange={(e) => setMinRiskScore(Number(e.target.value))}
                    className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
                  />
                </div>

                {/* Max FOIR Ratio */}
                <div className="p-4 bg-slate-50 rounded-xl border border-slate-200">
                  <div className="flex justify-between items-center mb-1">
                    <label className="font-bold text-slate-800">
                      Maximum Allowable FOIR (Debt-to-Income)
                    </label>
                    <span className="font-mono font-black text-blue-700 text-sm">
                      {maxFoir}%
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-500 mb-3">
                    Flag loans where proposed monthly obligations exceed this percentage of verified income.
                  </p>
                  <input
                    type="range"
                    min="35"
                    max="65"
                    value={maxFoir}
                    onChange={(e) => setMaxFoir(Number(e.target.value))}
                    className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
                  />
                </div>

                {/* OCR Tamper Sensitivity */}
                <div className="p-4 bg-slate-50 rounded-xl border border-slate-200">
                  <label className="font-bold text-slate-800 block mb-1">
                    Forensic OCR & Metadata Tampering Engine
                  </label>
                  <p className="text-[11px] text-slate-500 mb-2">
                    Minimum confidence floor for pixel density and font bounding box checks.
                  </p>
                  <select
                    value={ocrSensitivity}
                    onChange={(e) => setOcrSensitivity(e.target.value)}
                    className="w-full p-2 text-xs rounded-lg border border-slate-300 bg-white font-semibold text-slate-800"
                  >
                    <option>Strict (95%+ Confidence - Recommended for Enterprise)</option>
                    <option>Standard (90%+ Confidence)</option>
                    <option>Relaxed (80%+ Confidence - Higher Tolerance for Mobile Scans)</option>
                  </select>
                </div>

                {/* Circular Trading Detector */}
                <div className="p-4 bg-slate-50 rounded-xl border border-slate-200">
                  <label className="font-bold text-slate-800 block mb-1">
                    Circular Trading Velocity Threshold
                  </label>
                  <p className="text-[11px] text-slate-500 mb-2">
                    Flag 48-hour round-trip transfers exceeding this amount between linked entities.
                  </p>
                  <select
                    value={circularTradeThreshold}
                    onChange={(e) => setCircularTradeThreshold(e.target.value)}
                    className="w-full p-2 text-xs rounded-lg border border-slate-300 bg-white font-semibold text-slate-800"
                  >
                    <option>₹5,00,000 (High Sensitivity for MSME)</option>
                    <option>₹10,00,000 (Standard Commercial Benchmark)</option>
                    <option>₹25,00,000 (Large Corporate)</option>
                  </select>
                </div>
              </div>

              {/* Toggles */}
              <div className="p-4 bg-blue-50/50 rounded-xl border border-blue-200 space-y-3">
                <label className="flex items-center gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={autoEscalateForgeries}
                    onChange={(e) => setAutoEscalateForgeries(e.target.checked)}
                    className="rounded border-slate-300 text-blue-600 focus:ring-blue-500 w-4 h-4"
                  />
                  <div>
                    <span className="font-bold text-slate-900 text-xs block">
                      Automatic SIU / Vigilance Escalation on Document Forgery
                    </span>
                    <span className="text-[11px] text-slate-500">
                      Instantly notify Zonal Vigilance Officer if Adobe Acrobat or modified hex headers are detected in bank statements.
                    </span>
                  </div>
                </label>
              </div>
            </CardContent>
            <CardFooter className="flex justify-end">
              <Button
                variant="primary"
                size="md"
                onClick={handleSaveAIRules}
                leftIcon={<Save className="w-4 h-4" />}
              >
                Save AI Configuration
              </Button>
            </CardFooter>
          </Card>
        </div>
      )}

      {/* Tab 2: Profile */}
      {activeTab === "profile" && (
        <Card>
          <CardHeader>
            <CardTitle className="text-sm">Bank Officer Profile</CardTitle>
            <CardDescription>Manage your authenticated credit underwriter credentials</CardDescription>
          </CardHeader>
          <form onSubmit={handleSaveProfile}>
            <CardContent className="space-y-4 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-slate-600 font-bold mb-1">Full Officer Name</label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full p-2 text-xs rounded-lg border border-slate-300"
                  />
                </div>
                <div>
                  <label className="block text-slate-600 font-bold mb-1">Official Bank Email</label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full p-2 text-xs rounded-lg border border-slate-300"
                  />
                </div>
                <div>
                  <label className="block text-slate-600 font-bold mb-1">Designation & Role</label>
                  <input
                    type="text"
                    value={role}
                    onChange={(e) => setRole(e.target.value)}
                    className="w-full p-2 text-xs rounded-lg border border-slate-300"
                  />
                </div>
                <div>
                  <label className="block text-slate-600 font-bold mb-1">Branch / Credit Center</label>
                  <input
                    type="text"
                    value={branch}
                    onChange={(e) => setBranch(e.target.value)}
                    className="w-full p-2 text-xs rounded-lg border border-slate-300"
                  />
                </div>
              </div>
            </CardContent>
            <CardFooter className="flex justify-end">
              <Button type="submit" variant="primary" size="md" leftIcon={<Save className="w-4 h-4" />}>
                Save Profile
              </Button>
            </CardFooter>
          </form>
        </Card>
      )}

      {/* Tab 3: Notifications */}
      {activeTab === "notifications" && (
        <Card>
          <CardHeader>
            <CardTitle className="text-sm">Notification Channels</CardTitle>
            <CardDescription>Control how you receive high-risk alerts and committee memos</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4 text-xs">
            <div className="space-y-3">
              <label className="flex items-center gap-3 cursor-pointer p-3 bg-slate-50 rounded-xl border border-slate-200">
                <input
                  type="checkbox"
                  checked={emailAlerts}
                  onChange={(e) => setEmailAlerts(e.target.checked)}
                  className="rounded border-slate-300 text-blue-600 w-4 h-4"
                />
                <div>
                  <span className="font-bold text-slate-900 block">Email Daily Summary & Sanctions</span>
                  <span className="text-slate-500">Receive morning summary of pipeline applications requiring sign-off.</span>
                </div>
              </label>

              <label className="flex items-center gap-3 cursor-pointer p-3 bg-slate-50 rounded-xl border border-slate-200">
                <input
                  type="checkbox"
                  checked={smsUrgent}
                  onChange={(e) => setSmsUrgent(e.target.checked)}
                  className="rounded border-slate-300 text-blue-600 w-4 h-4"
                />
                <div>
                  <span className="font-bold text-slate-900 block">Urgent SMS on Critical Forgery Detections</span>
                  <span className="text-slate-500">Instant SMS dispatch when criminal document alterations are detected.</span>
                </div>
              </label>

              <label className="flex items-center gap-3 cursor-pointer p-3 bg-slate-50 rounded-xl border border-slate-200">
                <input
                  type="checkbox"
                  checked={committeeDigest}
                  onChange={(e) => setCommitteeDigest(e.target.checked)}
                  className="rounded border-slate-300 text-blue-600 w-4 h-4"
                />
                <div>
                  <span className="font-bold text-slate-900 block">Credit Committee Real-time Webhook</span>
                  <span className="text-slate-500">Push finalized due-diligence dossiers directly into the Core Banking CBS portal.</span>
                </div>
              </label>
            </div>
          </CardContent>
          <CardFooter className="flex justify-end">
            <Button variant="primary" size="md" onClick={handleSaveNotifications} leftIcon={<Save className="w-4 h-4" />}>
              Save Preferences
            </Button>
          </CardFooter>
        </Card>
      )}

      {/* Tab 4: Security */}
      {activeTab === "security" && (
        <Card>
          <CardHeader>
            <CardTitle className="text-sm">Security & e-Sign Credentials</CardTitle>
            <CardDescription>Digital certificates for signing loan due-diligence memos</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4 text-xs">
            <div className="p-4 bg-emerald-50 text-emerald-900 rounded-xl border border-emerald-200 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Shield className="w-5 h-5 text-emerald-600" />
                <div>
                  <div className="font-bold">Digital Signature Token: ACTIVE</div>
                  <div className="text-[11px] text-emerald-700">Class 3 DSC Certificate registered with CCA India</div>
                </div>
              </div>
              <Badge variant="success" size="sm">Valid until 2027</Badge>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Tab 5: Appearance */}
      {activeTab === "appearance" && (
        <Card>
          <CardHeader>
            <CardTitle className="text-sm">Interface Appearance</CardTitle>
            <CardDescription>Tailor dashboard contrast and typography for loan review sessions</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4 text-xs">
            <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 flex items-center justify-between">
              <div>
                <span className="font-bold text-slate-900 block">Enterprise Banking Palette</span>
                <span className="text-slate-500">High-contrast light background with deep navy accents and clear status chips.</span>
              </div>
              <Badge variant="primary" size="sm">Active (SIH Default)</Badge>
            </div>
          </CardContent>
        </Card>
      )}
    </AppLayout>
  );
}
