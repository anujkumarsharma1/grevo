"use client";

import { useRobotStore, Alert } from "@/store/useRobotStore";
import { useTranslation } from "@/lib/i18n";
import {
  AlertTriangle,
  AlertOctagon,
  Info,
  X,
  Trash2,
  CheckCircle2,
} from "lucide-react";
import { cn } from "@/lib/utils";

const severityConfig: Record<
  Alert["severity"],
  { icon: any; color: string; bg: string; border: string }
> = {
  critical: {
    icon: AlertOctagon,
    color: "text-red-400",
    bg: "bg-red-400/10",
    border: "border-red-500/20",
  },
  warning: {
    icon: AlertTriangle,
    color: "text-amber-400",
    bg: "bg-amber-400/10",
    border: "border-amber-500/20",
  },
  info: {
    icon: Info,
    color: "text-blue-400",
    bg: "bg-blue-400/10",
    border: "border-blue-500/20",
  },
};

function AlertCard({
  alert,
  onDismiss,
}: {
  alert: Alert;
  onDismiss: () => void;
}) {
  const { t } = useTranslation();
  const cfg = severityConfig[alert.severity];
  const Icon = cfg.icon;
  const time = new Date(alert.timestamp).toLocaleTimeString();

  if (alert.dismissed) return null;

  return (
    <div
      className={cn(
        "glass-card p-4 flex items-start gap-3 animate-fade-in",
        cfg.border,
      )}
    >
      <div
        className={cn(
          "w-9 h-9 rounded-xl flex items-center justify-center shrink-0 mt-0.5",
          cfg.bg,
        )}
      >
        <Icon className={cn("w-4.5 h-4.5", cfg.color)} />
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 mb-0.5">
          <span
            className={cn("text-[10px] font-semibold uppercase", cfg.color)}
          >
            {t(`alerts.${alert.severity}`)}
          </span>
          <span className="text-[10px] text-slate-500">{time}</span>
        </div>
        <p className="text-sm text-slate-200">{alert.message}</p>
      </div>
      <button
        title={t("alerts.dismiss")}
        onClick={onDismiss}
        className="p-1 rounded-lg hover:bg-navy-700/50 text-slate-500 hover:text-slate-300 transition-colors shrink-0"
      >
        <X className="w-4 h-4" />
      </button>
    </div>
  );
}

export default function AlertsPage() {
  const { t } = useTranslation();
  const { alerts, dismissAlert, clearAlerts } = useRobotStore();
  const activeAlerts = alerts.filter((a) => !a.dismissed);

  return (
    <div className="page-container">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-xl font-bold text-white">{t("alerts.title")}</h1>
          <p className="text-xs text-slate-400 mt-0.5">
            {t("alerts.subtitle")}
          </p>
        </div>
        <div className="flex items-center gap-2">
          {activeAlerts.length > 0 && (
            <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-red-500/15 text-red-400 border border-red-500/20">
              {activeAlerts.length}
            </span>
          )}
          <button
            title={t("alerts.clearAll")}
            onClick={clearAlerts}
            className="p-2 rounded-xl hover:bg-navy-700/50 text-slate-500 hover:text-slate-300 transition-colors"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Alert Counts */}
      <div className="grid grid-cols-3 gap-3 mb-6">
        {(["critical", "warning", "info"] as const).map((sev) => {
          const cfg = severityConfig[sev];
          const Icon = cfg.icon;
          const count = activeAlerts.filter((a) => a.severity === sev).length;
          return (
            <div
              key={sev}
              className="glass-card p-3 flex flex-col items-center gap-1 animate-fade-in"
            >
              <Icon className={cn("w-5 h-5", cfg.color)} />
              <span className="text-lg font-bold text-white">{count}</span>
              <span
                className={cn("text-[10px] font-medium uppercase", cfg.color)}
              >
                {t(`alerts.${sev}`)}
              </span>
            </div>
          );
        })}
      </div>

      {/* Alert List */}
      {activeAlerts.length === 0 ? (
        <div className="glass-card p-8 text-center animate-fade-in">
          <CheckCircle2 className="w-12 h-12 text-green-400/30 mx-auto mb-3" />
          <p className="text-sm text-slate-400">{t("alerts.noAlerts")}</p>
          <p className="text-xs text-slate-500 mt-1">{t("alerts.allClear")}</p>
        </div>
      ) : (
        <div className="space-y-3">
          {activeAlerts.map((alert) => (
            <AlertCard
              key={alert.id}
              alert={alert}
              onDismiss={() => dismissAlert(alert.id)}
            />
          ))}
        </div>
      )}
    </div>
  );
}
