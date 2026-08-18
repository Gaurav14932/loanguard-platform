"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import {
  ShieldCheck,
  Lock,
  Mail,
  ArrowRight,
  Sparkles,
  Building2,
  CheckCircle2,
  KeyRound,
  Shield,
} from "lucide-react";
import { useApp } from "@/context/AppContext";
import { Button } from "@/components/ui/Button";

export default function LoginPage() {
  const router = useRouter();
  const { setCurrentUser, addToast } = useApp();
  const [email, setEmail] = useState("vikram.adani@sbi.co.in");
  const [password, setPassword] = useState("••••••••••••");
  const [rememberMe, setRememberMe] = useState(true);
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    setTimeout(() => {
      setIsLoading(false);
      addToast({
        type: "success",
        title: "Welcome Back, Officer",
        message: "Authenticated successfully into LoanGuard AI Due-Diligence Suite.",
      });
      router.push("/");
    }, 900);
  };

  const handleDemoLogin = (role: string, name: string, branch: string) => {
    setIsLoading(true);
    setCurrentUser({
      id: "USR-DEMO",
      name,
      email: `${name.toLowerCase().replace(/\s+/g, ".")}@sbi.co.in`,
      role: role as any,
      bankBranch: branch,
      employeeCode: "EMP-SIH2026",
      avatar: "",
    });

    setTimeout(() => {
      setIsLoading(false);
      addToast({
        type: "success",
        title: `Demo Session Started: ${role}`,
        message: `Logged in as ${name} (${branch})`,
      });
      router.push("/");
    }, 600);
  };

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 flex flex-col justify-center py-12 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Background Subtle Gradient & Mesh Grid */}
      <div className="absolute inset-0 bg-[radial-gradient(#1e3a8a_1px,transparent_1px)] [background-size:24px_24px] opacity-25"></div>
      <div className="absolute -top-40 -left-40 w-96 h-96 bg-blue-600/20 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute -bottom-40 -right-40 w-96 h-96 bg-indigo-600/20 rounded-full blur-3xl pointer-events-none"></div>

      <div className="sm:mx-auto sm:w-full sm:max-w-md relative z-10 text-center">
        {/* Brand Header */}
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-tr from-blue-600 to-indigo-600 text-white shadow-xl shadow-blue-500/25 mb-4 ring-4 ring-blue-500/10">
          <ShieldCheck className="w-9 h-9" />
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight flex items-center justify-center gap-2">
          <span>LoanGuard</span>
          <span className="text-xs uppercase font-extrabold px-2 py-0.5 rounded bg-blue-500/20 text-blue-400 border border-blue-400/30">
            AI
          </span>
        </h1>
        <p className="mt-1 text-xs sm:text-sm text-slate-400 font-medium">
          AI-Powered Loan Due-Diligence Assistant
        </p>

        <div className="inline-flex items-center gap-2 mt-3 px-3 py-1 rounded-full bg-slate-800/80 border border-slate-700/80 text-[11px] text-slate-300">
          <Building2 className="w-3.5 h-3.5 text-blue-400" />
          <span>Smart India Hackathon (SIH) Prototype</span>
        </div>
      </div>

      <div className="mt-7 sm:mx-auto sm:w-full sm:max-w-md relative z-10">
        <div className="bg-white text-slate-900 py-8 px-6 sm:px-10 rounded-2xl shadow-2xl border border-slate-200/80">
          <form className="space-y-4" onSubmit={handleLogin}>
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                Official Bank Email / Officer ID
              </label>
              <div className="relative rounded-xl shadow-sm">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Mail className="h-4 w-4 text-slate-400" />
                </div>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="block w-full pl-10 pr-3 py-2 text-xs rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="officer.name@sbi.co.in"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                Password / Secure Token
              </label>
              <div className="relative rounded-xl shadow-sm">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Lock className="h-4 w-4 text-slate-400" />
                </div>
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="block w-full pl-10 pr-3 py-2 text-xs rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
              </div>
            </div>

            <div className="flex items-center justify-between text-xs">
              <label className="flex items-center gap-2 cursor-pointer text-slate-600">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="rounded border-slate-300 text-blue-600 focus:ring-blue-500 w-3.5 h-3.5"
                />
                <span>Remember session</span>
              </label>
              <a href="#" className="font-semibold text-blue-600 hover:underline text-[11px]">
                Forgot password?
              </a>
            </div>

            <div className="pt-2">
              <Button
                type="submit"
                variant="primary"
                size="lg"
                isLoading={isLoading}
                rightIcon={<ArrowRight className="w-4 h-4" />}
                className="w-full justify-center"
              >
                Sign In to Due-Diligence Console
              </Button>
            </div>
          </form>

          {/* Quick Demo Login Preset Section */}
          <div className="mt-6 pt-6 border-t border-slate-100">
            <div className="text-center mb-3">
              <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                Instant Demo Quick Login
              </span>
            </div>

            <div className="grid grid-cols-1 gap-2">
              <button
                type="button"
                onClick={() =>
                  handleDemoLogin(
                    "Senior Credit Underwriter",
                    "Vikram Adani",
                    "Pune Main SME Hub (SBI)"
                  )
                }
                className="w-full text-left p-2.5 rounded-xl border border-slate-200 hover:border-blue-400 hover:bg-blue-50/50 transition-all flex items-center justify-between group"
              >
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-lg bg-blue-100 text-blue-700 font-bold flex items-center justify-center text-xs">
                    VA
                  </div>
                  <div>
                    <div className="text-xs font-bold text-slate-800">
                      Vikram Adani (Recommended)
                    </div>
                    <div className="text-[10px] text-slate-500">
                      Senior Credit Underwriter • Pune SME Hub
                    </div>
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-blue-600 transition-colors" />
              </button>

              <button
                type="button"
                onClick={() =>
                  handleDemoLogin(
                    "Risk & Compliance Officer",
                    "Sneha Raman",
                    "Bengaluru Corporate Credit Center"
                  )
                }
                className="w-full text-left p-2.5 rounded-xl border border-slate-200 hover:border-blue-400 hover:bg-blue-50/50 transition-all flex items-center justify-between group"
              >
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-lg bg-indigo-100 text-indigo-700 font-bold flex items-center justify-center text-xs">
                    SR
                  </div>
                  <div>
                    <div className="text-xs font-bold text-slate-800">Sneha Raman</div>
                    <div className="text-[10px] text-slate-500">
                      Risk & Forensic Officer • Bengaluru Center
                    </div>
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-blue-600 transition-colors" />
              </button>
            </div>
          </div>
        </div>

        {/* Security Footer Notice */}
        <div className="mt-4 text-center text-slate-400 text-xs flex items-center justify-center gap-2">
          <Shield className="w-3.5 h-3.5 text-slate-400" />
          <span>256-Bit Bank Grade SSL Encrypted Session</span>
        </div>
      </div>
    </div>
  );
}
