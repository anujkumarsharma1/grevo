"use client";

import { useRobotStore } from "@/store/useRobotStore";
import { useTranslation } from "@/lib/i18n";
import {
  Battery,
  Droplets,
  Thermometer,
  Wind,
  Wifi,
  WifiOff,
  ShieldCheck,
  AlertTriangle,
  Flower2,
  Bug,
  Clock,
  ChevronRight,
} from "lucide-react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { cn } from "@/lib/utils";

function StatusBadge({
  connected,
  t,
}: {
  connected: boolean;
  t: (k: string) => string;
}) {
  return (
    <span className={connected ? "badge-online" : "badge-offline"}>
      {connected ? (
        <Wifi className="w-3 h-3" />
      ) : (
        <WifiOff className="w-3 h-3" />
      )}
      {connected ? t("dashboard.online") : t("dashboard.offline")}
    </span>
  );
}

function StatCard({
  icon: Icon,
  label,
  value,
  unit,
  color,
  delay,
}: {
  icon: any;
  label: string;
  value: string | number;
  unit?: string;
  color: string;
  delay?: string;
}) {
  const safeColorId = color.replace("#", "");
  return (
    <div className={cn("sensor-card animate-fade-in", delay)}>
      <div className="flex items-center justify-between">
        <style
          dangerouslySetInnerHTML={{
            __html: `.stat-bg-${safeColorId} { background-color: ${color}15; } .stat-text-${safeColorId} { color: ${color}; }`,
          }}
        />
        <div
          className={`w-9 h-9 rounded-xl flex items-center justify-center stat-bg-${safeColorId}`}
        >
          <Icon className={`w-4.5 h-4.5 stat-text-${safeColorId}`} />
        </div>
        <ChevronRight className="w-4 h-4 text-slate-600" />
      </div>
      <div className="mt-2">
        <p className="text-2xl font-bold text-white">
          {value}
          {unit && (
            <span className="text-sm font-normal text-slate-400 ml-1">
              {unit}
            </span>
          )}
        </p>
        <p className="text-xs text-slate-400 mt-0.5">{label}</p>
      </div>
    </div>
  );
}

function ActivityCard({
  icon: Icon,
  label,
  value,
  color,
}: {
  icon: any;
  label: string;
  value: string | number;
  color: string;
}) {
  const safeColorId = color.replace("#", "");
  return (
    <div className="glass-card p-3 flex items-center gap-3 animate-fade-in">
      <style
        dangerouslySetInnerHTML={{
          __html: `.act-bg-${safeColorId} { background-color: ${color}15; } .act-text-${safeColorId} { color: ${color}; }`,
        }}
      />
      <div
        className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 act-bg-${safeColorId}`}
      >
        <Icon className={`w-5 h-5 act-text-${safeColorId}`} />
      </div>
      <div>
        <p className="text-lg font-bold text-white">{value}</p>
        <p className="text-[11px] text-slate-400">{label}</p>
      </div>
    </div>
  );
}

export default function DashboardPage() {
  const { t } = useTranslation();
  const {
    isConnected,
    battery,
    soilMoisture,
    temperature,
    humidity,
    waterTankLevel,
    obstacleDetected,
    plantsWatered,
    weedsRemoved,
    hoursActive,
    telemetryHistory,
  } = useRobotStore();

  return (
    <div className="page-container">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-xl font-bold text-white">
            {t("dashboard.title")}
          </h1>
          <p className="text-xs text-slate-400 mt-0.5">
            {t("dashboard.subtitle")}
          </p>
        </div>
        <StatusBadge connected={isConnected} t={t} />
      </div>

      {/* Sensor Grid */}
      <div className="grid grid-cols-2 gap-3 mb-6">
        <StatCard
          icon={Battery}
          label={t("dashboard.battery")}
          value={battery}
          unit="V"
          color="#22c55e"
          delay="animate-delay-100"
        />
        <StatCard
          icon={Droplets}
          label={t("dashboard.soilMoisture")}
          value={soilMoisture}
          color="#3b82f6"
          delay="animate-delay-200"
        />
        <StatCard
          icon={Thermometer}
          label={t("dashboard.temperature")}
          value={temperature}
          unit="°C"
          color="#f59e0b"
          delay="animate-delay-300"
        />
        <StatCard
          icon={Wind}
          label={t("dashboard.humidity")}
          value={humidity}
          unit="%"
          color="#22d3ee"
          delay="animate-delay-400"
        />
      </div>

      {/* Status Row */}
      <div className="grid grid-cols-2 gap-3 mb-6">
        <div className="glass-card p-3 animate-fade-in">
          <div className="flex items-center gap-2 mb-1">
            <Droplets className="w-4 h-4 text-blue-400" />
            <span className="text-xs text-slate-400">
              {t("dashboard.waterTank")}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <div className="flex-1 h-2 bg-navy-700 rounded-full overflow-hidden">
              <style
                dangerouslySetInnerHTML={{
                  __html: `.water-tank-level { width: ${waterTankLevel}%; }`,
                }}
              />
              <div className="h-full bg-gradient-to-r from-blue-500 to-cyan-400 rounded-full transition-all duration-500 water-tank-level" />
            </div>
            <span className="text-sm font-semibold text-white">
              {waterTankLevel}%
            </span>
          </div>
        </div>

        <div
          className={cn(
            "glass-card p-3 animate-fade-in",
            obstacleDetected && "border-red-500/30",
          )}
        >
          <div className="flex items-center gap-2 mb-1">
            {obstacleDetected ? (
              <AlertTriangle className="w-4 h-4 text-red-400" />
            ) : (
              <ShieldCheck className="w-4 h-4 text-green-400" />
            )}
            <span className="text-xs text-slate-400">
              {t("dashboard.obstacle")}
            </span>
          </div>
          <p
            className={cn(
              "text-sm font-semibold",
              obstacleDetected ? "text-red-400" : "text-green-400",
            )}
          >
            {obstacleDetected
              ? t("dashboard.detected")
              : t("dashboard.clearPath")}
          </p>
        </div>
      </div>

      {/* Activity */}
      <h2 className="section-title">{t("dashboard.todayActivity")}</h2>
      <div className="grid grid-cols-3 gap-3 mb-6">
        <ActivityCard
          icon={Flower2}
          label={t("dashboard.watered")}
          value={plantsWatered}
          color="#22c55e"
        />
        <ActivityCard
          icon={Bug}
          label={t("dashboard.weeds")}
          value={weedsRemoved}
          color="#f59e0b"
        />
        <ActivityCard
          icon={Clock}
          label={t("dashboard.hours")}
          value={hoursActive}
          color="#3b82f6"
        />
      </div>

      {/* Chart */}
      <h2 className="section-title">{t("dashboard.telemetryTrend")}</h2>
      <div className="glass-card p-4 animate-fade-in">
        <ResponsiveContainer width="100%" height={200}>
          <AreaChart data={telemetryHistory}>
            <defs>
              <linearGradient id="gradBattery" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#22c55e" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#22c55e" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="gradTemp" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#f59e0b" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
            <XAxis
              dataKey="timestamp"
              tick={{ fill: "#64748b", fontSize: 10 }}
            />
            <YAxis tick={{ fill: "#64748b", fontSize: 10 }} />
            <Tooltip
              contentStyle={{
                backgroundColor: "#1e293b",
                border: "1px solid #334155",
                borderRadius: "12px",
                color: "#e2e8f0",
                fontSize: "12px",
              }}
            />
            <Area
              type="monotone"
              dataKey="battery"
              stroke="#22c55e"
              fill="url(#gradBattery)"
              strokeWidth={2}
            />
            <Area
              type="monotone"
              dataKey="temperature"
              stroke="#f59e0b"
              fill="url(#gradTemp)"
              strokeWidth={2}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
