"use client";

import { useState, useEffect } from "react";
import { useRobotStore } from "@/store/useRobotStore";
import { useTranslation } from "@/lib/i18n";
import {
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
import { useRouter } from "next/navigation";
import { Card } from "@/components/ui/card";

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
      className="w-full flex items-center gap-3 py-3.5 px-0 border-b border-border last:border-0 hover:bg-surface-hover active:bg-surface-hover transition-colors cursor-pointer"
      onClick={onClick}
    >
      <div
        className={cn(
          "w-9 h-9 rounded-lg flex items-center justify-center shrink-0 ml-4",
          danger ? "bg-destructive/10" : "bg-muted",
        )}
      >
        <Icon
          className={cn(
            "w-4.5 h-4.5",
            danger ? "text-destructive" : "text-muted-foreground",
          )}
        />
      </div>
      <div className="flex-1 text-left">
        <p
          className={cn(
            "text-sm font-medium",
            danger ? "text-destructive" : "text-foreground",
          )}
        >
          {label}
        </p>
      </div>
      {value && <span className="text-xs font-medium text-muted-foreground mr-1">{value}</span>}
      <ChevronRight className="w-4 h-4 text-muted-foreground opacity-50 mr-4" />
    </div>
  );

  if (href) {
    return <Link href={href} className="block">{content}</Link>;
  }
  return content;
}

export default function SettingsPage() {
  const { t } = useTranslation();
  const router = useRouter();
  const { language, setLanguage, logout, user } = useRobotStore();

  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const handleLogout = () => {
    logout();
    router.push("/login");
  };

  return (
    <div className="page-container flex flex-col gap-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground">{t("settings.title")}</h1>
        <p className="text-sm text-muted-foreground mt-1">
          {t("settings.subtitle")}
        </p>
      </div>

      {/* Profile */}
      <Card className="p-4 flex items-center gap-4 animate-fade-in shadow-subtle border-l-4 border-l-emerald-500">
        <div className="w-14 h-14 rounded-full bg-emerald-500/10 flex items-center justify-center border border-emerald-500/20">
          <User className="w-7 h-7 text-emerald-500" />
        </div>
        <div>
          <p className="text-lg font-semibold tracking-tight text-foreground">
            {mounted ? (user?.name || "Farmer") : "Farmer"}
          </p>
          <p className="text-sm font-medium text-muted-foreground">
            {mounted ? (user?.email || "farmer@grevo.com") : "farmer@grevo.com"}
          </p>
        </div>
      </Card>

      {/* Language */}
      <section>
        <h2 className="section-title flex items-center gap-2 mb-3">
          <Globe className="w-4 h-4 text-muted-foreground" /> {t("settings.language")}
        </h2>
        <Card className="p-1 animate-fade-in shadow-subtle">
          {languages.map((lang) => (
            <button
              key={lang.code}
              onClick={() => setLanguage(lang.code)}
              className={cn(
                "w-full flex items-center justify-between px-4 py-3 rounded-lg text-sm font-medium transition-all",
                language === lang.code
                  ? "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
                  : "text-foreground hover:bg-surface-hover",
              )}
            >
              <span>{lang.label}</span>
              {language === lang.code && (
                <div className="w-2 h-2 rounded-full bg-emerald-500" />
              )}
            </button>
          ))}
        </Card>
      </section>

      {/* Features */}
      <section>
        <h2 className="section-title mb-3">{t("settings.features")}</h2>
        <Card className="animate-fade-in shadow-subtle overflow-hidden">
          <SettingsItem
            icon={Zap}
            label={t("settings.automation")}
            href="/automation"
          />
          <SettingsItem
            icon={Map}
            label={t("settings.farmMap")}
            href="/farm-map"
          />
          <SettingsItem
            icon={AlertTriangle}
            label={t("settings.alerts")}
            href="/alerts"
          />
          <SettingsItem
            icon={Heart}
            label={t("settings.deviceHealth")}
            href="/device-health"
          />
        </Card>
      </section>

      {/* General */}
      <section>
        <h2 className="section-title mb-3">{t("settings.general")}</h2>
        <Card className="animate-fade-in shadow-subtle overflow-hidden">
          <SettingsItem
            icon={CreditCard}
            label={t("settings.subscription")}
            value="Premium"
            href="/subscription"
          />
          <SettingsItem
            icon={Bell}
            label={t("settings.notifications")}
            value="On"
          />
          <SettingsItem icon={Info} label={t("settings.about")} value="v2.0" />
        </Card>
      </section>

      {/* Logout */}
      <section>
        <Card className="animate-fade-in shadow-subtle overflow-hidden border-destructive/20">
          <SettingsItem
            icon={LogOut}
            label={t("settings.logout")}
            danger
            onClick={handleLogout}
          />
        </Card>
      </section>

      <p className="text-center text-xs font-medium text-muted-foreground mt-4 mb-4">
        {t("settings.footer")}
      </p>
    </div>
  );
}
