"use client";

import { useRobotStore } from "@/store/useRobotStore";
import { useTranslation } from "@/lib/i18n";
import {
  Battery,
  Clock,
  Gauge,
  Heart,
  Thermometer,
  CheckCircle2,
  AlertTriangle,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Card } from "@/components/ui/card";

function HealthBar({
  icon: Icon,
  label,
  value,
  max,
  unit,
  color,
  warning,
}: {
  icon: any;
  label: string;
  value: number;
  max: number;
  unit: string;
  color: string;
  warning?: boolean;
}) {
  const pct = Math.min((value / max) * 100, 100);

  return (
    <Card className="p-4 animate-fade-in shadow-subtle border-l-4" style={{ borderLeftColor: warning ? "var(--destructive)" : color }}>
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-3">
          <style
            dangerouslySetInnerHTML={{
              __html: `.health-bg-${color.replace("#", "")} { background-color: ${color}15; } .health-text-${color.replace("#", "")} { color: ${color}; }`,
            }}
          />
          <div
            className={`w-9 h-9 rounded-lg flex items-center justify-center health-bg-${color.replace("#", "")}`}
          >
            <Icon
              className={`w-4.5 h-4.5 health-text-${color.replace("#", "")}`}
            />
          </div>
          <span className="text-sm font-semibold tracking-tight text-foreground">{label}</span>
        </div>
        <div className="flex items-center gap-1.5">
          {warning ? (
            <AlertTriangle className="w-3.5 h-3.5 text-destructive animate-pulse" />
          ) : (
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
          )}
          <span className="text-base font-bold text-foreground">
            {typeof value === "number"
              ? value.toFixed(value % 1 ? 1 : 0)
              : value}
            <span className="text-xs font-medium text-muted-foreground ml-0.5">
              {unit}
            </span>
          </span>
        </div>
      </div>
      <div className="h-2.5 bg-muted rounded-full overflow-hidden">
        <style
          dangerouslySetInnerHTML={{
            __html: `.health-bar-${color.replace("#", "")} { width: ${pct}%; background-color: ${warning ? "var(--destructive)" : color}; }`,
          }}
        />
        <div
          className={`h-full rounded-full transition-all duration-700 ease-out health-bar-${color.replace("#", "")}`}
        />
      </div>
      <div className="flex justify-between mt-1">
        <span className="text-[10px] font-medium text-muted-foreground">0</span>
        <span className="text-[10px] font-medium text-muted-foreground">
          {max}
          {unit}
        </span>
      </div>
    </Card>
  );
}

export default function DeviceHealthPage() {
  const { t } = useTranslation();
  const { deviceHealth } = useRobotStore();
  const score = deviceHealth.healthScore;

  const getScoreLabel = () => {
    if (score >= 90)
      return { text: t("deviceHealth.excellent"), color: "#10b981", className: "text-emerald-500" };
    if (score >= 70) return { text: t("deviceHealth.good"), color: "#3b82f6", className: "text-blue-500" };
    if (score >= 50) return { text: t("deviceHealth.fair"), color: "#f59e0b", className: "text-amber-500" };
    return { text: t("deviceHealth.poor"), color: "#ef4444", className: "text-destructive" };
  };

  const scoreInfo = getScoreLabel();

  return (
    <div className="page-container flex flex-col gap-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground">
          {t("deviceHealth.title")}
        </h1>
        <p className="text-sm text-muted-foreground mt-1">
          {t("deviceHealth.subtitle")}
        </p>
      </div>

      {/* Health Score Circle */}
      <Card className="p-6 flex flex-col items-center animate-fade-in shadow-subtle border-t-4" style={{ borderTopColor: scoreInfo.color }}>
        <style
          dangerouslySetInnerHTML={{
            __html: `.health-score-text { color: ${scoreInfo.color}; }`,
          }}
        />
        <div className="relative w-32 h-32 mb-4">
          <svg className="w-full h-full -rotate-90" viewBox="0 0 120 120">
            <circle
              cx="60"
              cy="60"
              r="50"
              fill="none"
              stroke="var(--muted)"
              strokeWidth="10"
            />
            <circle
              cx="60"
              cy="60"
              r="50"
              fill="none"
              stroke={scoreInfo.color}
              strokeWidth="10"
              strokeLinecap="round"
              strokeDasharray={`${score * 3.14} 314`}
              className="transition-all duration-1000 ease-out"
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center pt-1">
            <Heart className="w-5 h-5 mb-1 health-score-text" />
            <span className="text-3xl font-bold tracking-tighter text-foreground leading-none">
              {Math.round(score)}
            </span>
          </div>
        </div>
        <p className={cn("text-base font-bold tracking-tight", scoreInfo.className)}>
          {scoreInfo.text}
        </p>
        <p className="text-xs font-medium text-muted-foreground mt-1">
          {t("deviceHealth.healthScore")}
        </p>
      </Card>

      {/* Metrics */}
      <div className="space-y-4">
        <HealthBar
          icon={Thermometer}
          label={t("deviceHealth.motorTemp")}
          value={deviceHealth.motorTemp}
          max={80}
          unit="°C"
          color="#f59e0b"
          warning={deviceHealth.motorTemp > 60}
        />
        <HealthBar
          icon={Battery}
          label={t("deviceHealth.batteryCycles")}
          value={deviceHealth.batteryCycles}
          max={deviceHealth.maxBatteryCycles}
          unit=""
          color="#3b82f6"
          warning={deviceHealth.batteryCycles > 400}
        />
        <HealthBar
          icon={Clock}
          label={t("deviceHealth.dailyUsage")}
          value={deviceHealth.dailyUsageHours}
          max={deviceHealth.maxDailyHours}
          unit="h"
          color="#10b981"
        />
        <HealthBar
          icon={Gauge}
          label={t("deviceHealth.sensorCalibration")}
          value={deviceHealth.sensorCalibration}
          max={100}
          unit="%"
          color="#06b6d4"
          warning={deviceHealth.sensorCalibration < 90}
        />
      </div>
    </div>
  );
}
