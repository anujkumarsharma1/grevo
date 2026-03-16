"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useRobotStore } from "@/store/useRobotStore";
import { useTranslation } from "@/lib/i18n";
import { Bot, Eye, EyeOff } from "lucide-react";

export default function LoginPage() {
  const { t } = useTranslation();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const login = useRobotStore((s) => s.login);
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    await new Promise((r) => setTimeout(r, 800));
    const success = login(email, password);
    if (success) {
      router.push("/dashboard");
    } else {
      setError(t("login.invalidCredentials"));
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-navy-900 flex flex-col items-center justify-center px-6">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-96 h-96 bg-green-500/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 left-1/4 w-64 h-64 bg-blue-500/5 rounded-full blur-3xl" />
      </div>

      <div className="w-full max-w-sm relative z-10 animate-fade-in">
        <div className="flex flex-col items-center mb-10">
          <div className="w-20 h-20 rounded-2xl bg-green-500/10 border border-green-500/20 flex items-center justify-center mb-4 animate-pulse-glow">
            <Bot className="w-10 h-10 text-green-400" />
          </div>
          <h1 className="text-3xl font-bold text-white tracking-tight">
            GRE<span className="text-green-400">VO</span>
          </h1>
          <p className="text-slate-400 text-sm mt-1">{t("login.subtitle")}</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <label className="text-sm text-slate-400 font-medium">{t("login.email")}</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="farmer@grevo.com"
              required
              className="w-full px-4 py-3.5 rounded-xl bg-navy-800/80 border border-navy-700/50 text-slate-200 placeholder:text-slate-600 text-sm focus:outline-none focus:border-green-500/40 focus:shadow-glow transition-all duration-200"
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm text-slate-400 font-medium">{t("login.password")}</label>
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                required
                className="w-full px-4 py-3.5 rounded-xl bg-navy-800/80 border border-navy-700/50 text-slate-200 placeholder:text-slate-600 text-sm focus:outline-none focus:border-green-500/40 focus:shadow-glow transition-all duration-200 pr-12"
              />
              <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300">
                {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
              </button>
            </div>
          </div>

          {error && <p className="text-red-400 text-sm text-center animate-fade-in">{error}</p>}

          <button type="submit" disabled={loading} className="w-full btn-primary py-4 text-base flex items-center justify-center gap-2 disabled:opacity-50">
            {loading ? <div className="w-5 h-5 border-2 border-navy-900/30 border-t-navy-900 rounded-full animate-spin" /> : t("login.signIn")}
          </button>

          <button type="button" className="w-full text-center text-sm text-green-400/70 hover:text-green-400 py-2">
            {t("login.forgotPassword")}
          </button>
        </form>

        <p className="text-center text-xs text-slate-600 mt-8">{t("login.footer")}</p>
      </div>
    </div>
  );
}
