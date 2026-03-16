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
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const severityConfig: Record<
  Alert["severity"],
  { icon: any; color: string; bg: string; border: string }
> = {
  critical: {
    icon: AlertOctagon,
    color: "text-destructive",
    bg: "bg-destructive/10",
    border: "border-destructive/20 bg-destructive/5",
  },
  warning: {
    icon: AlertTriangle,
    color: "text-amber-500",
    bg: "bg-amber-500/10",
    border: "border-amber-500/20 bg-amber-500/5",
  },
  info: {
    icon: Info,
    color: "text-blue-500",
    bg: "bg-blue-500/10",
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
    <Card
      className={cn(
        "p-4 flex items-start gap-4 animate-fade-in shadow-subtle border-l-4",
        cfg.border,
        alert.severity === "critical" && "border-l-destructive",
        alert.severity === "warning" && "border-l-amber-500",
        alert.severity === "info" && "border-l-blue-500",
      )}
    >
      <div
        className={cn(
          "w-10 h-10 rounded-lg flex items-center justify-center shrink-0",
          cfg.bg,
        )}
      >
        <Icon className={cn("w-5 h-5", cfg.color)} />
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 mb-1">
          <span
            className={cn("text-[10px] font-bold uppercase tracking-wider", cfg.color)}
          >
            {t(`alerts.${alert.severity}`)}
          </span>
          <span className="text-[10px] font-medium text-muted-foreground">{time}</span>
        </div>
        <p className="text-sm font-medium text-foreground">{alert.message}</p>
      </div>
      <Button
        variant="ghost"
        size="icon"
        title={t("alerts.dismiss")}
        onClick={onDismiss}
        className="h-8 w-8 text-muted-foreground hover:text-foreground shrink-0"
      >
        <X className="w-4 h-4" />
      </Button>
    </Card>
  );
}

export default function AlertsPage() {
  const { t } = useTranslation();
  const { alerts, dismissAlert, clearAlerts } = useRobotStore();
  const activeAlerts = alerts.filter((a) => !a.dismissed);

  return (
    <div className="page-container flex flex-col gap-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-foreground">{t("alerts.title")}</h1>
          <p className="text-sm text-muted-foreground mt-1">
            {t("alerts.subtitle")}
          </p>
        </div>
        <div className="flex items-center gap-3">
          {activeAlerts.length > 0 && (
            <Badge variant="destructive" className="h-6 px-2">
              {activeAlerts.length}
            </Badge>
          )}
          <Button
            variant="outline"
            size="icon"
            title={t("alerts.clearAll")}
            onClick={clearAlerts}
            className="text-muted-foreground hover:text-destructive hover:bg-destructive/10 hover:border-destructive/20"
          >
            <Trash2 className="w-4 h-4" />
          </Button>
        </div>
      </div>

      {/* Alert Counts */}
      <div className="grid grid-cols-3 gap-3">
        {(["critical", "warning", "info"] as const).map((sev) => {
          const cfg = severityConfig[sev];
          const Icon = cfg.icon;
          const count = activeAlerts.filter((a) => a.severity === sev).length;
          return (
            <Card
              key={sev}
              className="p-3 flex flex-col items-center gap-2 animate-fade-in shadow-subtle border-t-2"
              style={{
                borderTopColor: sev === "critical" ? "var(--destructive)" : sev === "warning" ? "#f59e0b" : "#3b82f6"
              }}
            >
              <div className={cn("p-1.5 rounded-md", cfg.bg)}>
                <Icon className={cn("w-4 h-4", cfg.color)} />
              </div>
              <span className="text-xl font-bold tracking-tight text-foreground">{count}</span>
              <span
                className={cn("text-[10px] font-bold uppercase tracking-wider", cfg.color)}
              >
                {t(`alerts.${sev}`)}
              </span>
            </Card>
          );
        })}
      </div>

      {/* Alert List */}
      {activeAlerts.length === 0 ? (
        <Card className="p-8 text-center animate-fade-in shadow-subtle">
          <CheckCircle2 className="w-12 h-12 text-emerald-500/50 mx-auto mb-3" />
          <p className="text-sm font-medium text-muted-foreground">{t("alerts.noAlerts")}</p>
          <p className="text-xs font-medium text-muted-foreground/70 mt-1">{t("alerts.allClear")}</p>
        </Card>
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
