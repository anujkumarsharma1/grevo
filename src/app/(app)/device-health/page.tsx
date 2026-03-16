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
    <div className="glass-card p-4 animate-fade-in">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <style
            dangerouslySetInnerHTML={{
              __html: `.health-bg-${color.replace("#", "")} { background-color: ${color}15; } .health-text-${color.replace("#", "")} { color: ${color}; }`,
            }}
          />
          <div
            className={`w-9 h-9 rounded-xl flex items-center justify-center health-bg-${color.replace("#", "")}`}
          >
            <Icon
              className={`w-4.5 h-4.5 health-text-${color.replace("#", "")}`}
            />
          </div>
          <span className="text-sm text-slate-300 font-medium">{label}</span>
        </div>
        <div className="flex items-center gap-1.5">
          {warning ? (
            <AlertTriangle className="w-3.5 h-3.5 text-amber-400" />
          ) : (
            <CheckCircle2 className="w-3.5 h-3.5 text-green-400" />
          )}
          <span className="text-base font-bold text-white">
            {typeof value === "number"
              ? value.toFixed(value % 1 ? 1 : 0)
              : value}
            <span className="text-xs font-normal text-slate-400 ml-0.5">
              {unit}
            </span>
          </span>
        </div>
      </div>
      <div className="h-2.5 bg-navy-700 rounded-full overflow-hidden">
        <style
          dangerouslySetInnerHTML={{
            __html: `.health-bar-${color.replace("#", "")} { width: ${pct}%; background: linear-gradient(90deg, ${color}88, ${color}); box-shadow: 0 0 8px ${color}40; }`,
          }}
        />
        <div
          className={`h-full rounded-full transition-all duration-700 ease-out health-bar-${color.replace("#", "")}`}
        />
      </div>
      <div className="flex justify-between mt-1">
        <span className="text-[10px] text-slate-500">0</span>
        <span className="text-[10px] text-slate-500">
          {max}
          {unit}
        </span>
      </div>
    </div>
  );
}

export default function DeviceHealthPage() {
  const { t } = useTranslation();
  const { deviceHealth } = useRobotStore();
  const score = deviceHealth.healthScore;

  const getScoreLabel = () => {
    if (score >= 90)
      return { text: t("deviceHealth.excellent"), color: "#22c55e" };
    if (score >= 70) return { text: t("deviceHealth.good"), color: "#3b82f6" };
    if (score >= 50) return { text: t("deviceHealth.fair"), color: "#f59e0b" };
    return { text: t("deviceHealth.poor"), color: "#ef4444" };
  };

  const scoreInfo = getScoreLabel();

  return (
    <div className="page-container">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-xl font-bold text-white">
          {t("deviceHealth.title")}
        </h1>
        <p className="text-xs text-slate-400 mt-0.5">
          {t("deviceHealth.subtitle")}
        </p>
      </div>

      {/* Health Score Circle */}
      <div className="glass-card p-6 mb-6 flex flex-col items-center animate-fade-in">
        <style
          dangerouslySetInnerHTML={{
            __html: `.health-score-circle { filter: drop-shadow(0 0 6px ${scoreInfo.color}40); } .health-score-text { color: ${scoreInfo.color}; }`,
          }}
        />
        <div className="relative w-32 h-32 mb-3">
          <svg className="w-full h-full -rotate-90" viewBox="0 0 120 120">
            <circle
              cx="60"
              cy="60"
              r="50"
              fill="none"
              stroke="#1f2937"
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
              className="transition-all duration-1000 ease-out health-score-circle"
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <Heart className="w-5 h-5 mb-1 health-score-text" />
            <span className="text-2xl font-bold text-white">
              {Math.round(score)}
            </span>
          </div>
        </div>
        <p className="text-sm font-semibold health-score-text">
          {scoreInfo.text}
        </p>
        <p className="text-xs text-slate-500 mt-0.5">
          {t("deviceHealth.healthScore")}
        </p>
      </div>

      {/* Metrics */}
      <div className="space-y-3">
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
          color="#22c55e"
        />
        <HealthBar
          icon={Gauge}
          label={t("deviceHealth.sensorCalibration")}
          value={deviceHealth.sensorCalibration}
          max={100}
          unit="%"
          color="#22d3ee"
          warning={deviceHealth.sensorCalibration < 90}
        />
      </div>
    </div>
  );
}
