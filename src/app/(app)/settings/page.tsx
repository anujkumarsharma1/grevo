"use client";

import { useRobotStore } from "@/store/useRobotStore";
import { useTranslation } from "@/lib/i18n";
import {
  Sun,
  Moon,
  Globe,
  ChevronRight,
  User,
  Bell,
  Info,
  LogOut,
  CreditCard,
  Zap,
  Map,
  AlertTriangle,
  Heart,
} from "lucide-react";
import { cn } from "@/lib/utils";
import Link from "next/link";

const languages = [
  { code: "en", label: "English" },
  { code: "hi", label: "हिंदी (Hindi)" },
  { code: "mr", label: "मराठी (Marathi)" },
  { code: "ml", label: "മലയാളം (Malayalam)" },
];

function SettingsItem({
  icon: Icon,
  label,
  value,
  onClick,
  danger,
  href,
}: {
  icon: any;
  label: string;
  value?: string;
  onClick?: () => void;
  danger?: boolean;
  href?: string;
}) {
  const content = (
    <div
      className="w-full flex items-center gap-3 py-3.5 px-1 border-b border-navy-700/30 last:border-0 active:bg-navy-700/20 transition-colors cursor-pointer"
      onClick={onClick}
    >
      <div className={cn("w-9 h-9 rounded-xl flex items-center justify-center", danger ? "bg-red-500/10" : "bg-navy-700/50")}>
        <Icon className={cn("w-4.5 h-4.5", danger ? "text-red-400" : "text-slate-400")} />
      </div>
      <div className="flex-1 text-left">
        <p className={cn("text-sm font-medium", danger ? "text-red-400" : "text-slate-200")}>{label}</p>
      </div>
      {value && <span className="text-xs text-slate-400 mr-1">{value}</span>}
      <ChevronRight className="w-4 h-4 text-slate-600" />
    </div>
  );

  if (href) {
    return <Link href={href}>{content}</Link>;
  }
  return content;
}

export default function SettingsPage() {
  const { t } = useTranslation();
  const { theme, setTheme, language, setLanguage, logout } = useRobotStore();

  return (
    <div className="page-container">
      <div className="mb-6">
        <h1 className="text-xl font-bold text-white">{t("settings.title")}</h1>
        <p className="text-xs text-slate-400 mt-0.5">{t("settings.subtitle")}</p>
      </div>

      {/* Profile */}
      <div className="glass-card p-4 mb-6 flex items-center gap-4 animate-fade-in">
        <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-green-500/20 to-blue-500/20 flex items-center justify-center border border-green-500/10">
          <User className="w-7 h-7 text-green-400" />
        </div>
        <div>
          <p className="text-base font-semibold text-white">Farmer</p>
          <p className="text-xs text-slate-400">farmer@grevo.com</p>
        </div>
      </div>

      {/* Theme */}
      <h2 className="section-title">{t("settings.appearance")}</h2>
      <div className="glass-card p-1 mb-6 flex animate-fade-in">
        <button
          onClick={() => setTheme("dark")}
          className={cn("flex-1 flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-medium transition-all", theme === "dark" ? "bg-green-500/10 text-green-400 border border-green-500/20" : "text-slate-400")}
        >
          <Moon className="w-4 h-4" /> {t("settings.dark")}
        </button>
        <button
          onClick={() => setTheme("light")}
          className={cn("flex-1 flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-medium transition-all", theme === "light" ? "bg-green-500/10 text-green-400 border border-green-500/20" : "text-slate-400")}
        >
          <Sun className="w-4 h-4" /> {t("settings.light")}
        </button>
      </div>

      {/* Language */}
      <h2 className="section-title flex items-center gap-2">
        <Globe className="w-4 h-4 text-blue-400" /> {t("settings.language")}
      </h2>
      <div className="glass-card p-1 mb-6 animate-fade-in">
        {languages.map((lang) => (
          <button
            key={lang.code}
            onClick={() => setLanguage(lang.code)}
            className={cn(
              "w-full flex items-center justify-between px-4 py-3 rounded-xl text-sm transition-all",
              language === lang.code ? "bg-green-500/10 text-green-400" : "text-slate-300 hover:bg-navy-700/30"
            )}
          >
            <span>{lang.label}</span>
            {language === lang.code && <div className="w-2 h-2 rounded-full bg-green-400 shadow-glow" />}
          </button>
        ))}
      </div>

      {/* Features */}
      <h2 className="section-title">{t("settings.features")}</h2>
      <div className="glass-card px-4 mb-6 animate-fade-in">
        <SettingsItem icon={Zap} label={t("settings.automation")} href="/automation" />
        <SettingsItem icon={Map} label={t("settings.farmMap")} href="/farm-map" />
        <SettingsItem icon={AlertTriangle} label={t("settings.alerts")} href="/alerts" />
        <SettingsItem icon={Heart} label={t("settings.deviceHealth")} href="/device-health" />
      </div>

      {/* General */}
      <h2 className="section-title">{t("settings.general")}</h2>
      <div className="glass-card px-4 mb-6 animate-fade-in">
        <SettingsItem icon={CreditCard} label={t("settings.subscription")} value="Premium" href="/subscription" />
        <SettingsItem icon={Bell} label={t("settings.notifications")} value="On" />
        <SettingsItem icon={Info} label={t("settings.about")} value="v2.0" />
      </div>

      {/* Logout */}
      <div className="glass-card px-4 animate-fade-in">
        <SettingsItem icon={LogOut} label={t("settings.logout")} danger onClick={logout} />
      </div>

      <p className="text-center text-xs text-slate-600 mt-8">{t("settings.footer")}</p>
    </div>
  );
}
