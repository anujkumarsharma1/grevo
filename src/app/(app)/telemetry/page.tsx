"use client";

import { useRobotStore } from "@/store/useRobotStore";
import { useTranslation } from "@/lib/i18n";
import {
  Battery,
  Droplets,
  Thermometer,
  Wind,
  ShieldAlert,
  Activity,
} from "lucide-react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { cn } from "@/lib/utils";

function SensorCard({
  icon: Icon,
  label,
  value,
  unit,
  max,
  color,
  delay,
}: {
  icon: any;
  label: string;
  value: number;
  unit: string;
  max: number;
  color: string;
  delay?: string;
}) {
  const pct = Math.min((value / max) * 100, 100);

  return (
    <div className={cn("glass-card p-4 animate-fade-in", delay)}>
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ backgroundColor: `${color}15` }}>
            <Icon className="w-4 h-4" style={{ color }} />
          </div>
          <span className="text-sm text-slate-300 font-medium">{label}</span>
        </div>
        <span className="text-lg font-bold text-white">
          {value}<span className="text-xs font-normal text-slate-400 ml-1">{unit}</span>
        </span>
      </div>
      <div className="h-2 bg-navy-700 rounded-full overflow-hidden">
        <div className="h-full rounded-full transition-all duration-700 ease-out" style={{ width: `${pct}%`, background: `linear-gradient(90deg, ${color}88, ${color})`, boxShadow: `0 0 8px ${color}40` }} />
      </div>
      <div className="flex justify-between mt-1">
        <span className="text-[10px] text-slate-500">0</span>
        <span className="text-[10px] text-slate-500">{max}{unit}</span>
      </div>
    </div>
  );
}

export default function TelemetryPage() {
  const { t } = useTranslation();
  const { battery, soilMoisture, temperature, humidity, obstacleDetected, telemetryHistory } = useRobotStore();

  return (
    <div className="page-container">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-xl font-bold text-white">{t("telemetry.title")}</h1>
          <p className="text-xs text-slate-400 mt-0.5">{t("telemetry.subtitle")}</p>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
          <span className="text-xs text-green-400 font-medium">{t("telemetry.live")}</span>
        </div>
      </div>

      <div className="space-y-3 mb-6">
        <SensorCard icon={Battery} label={t("dashboard.battery")} value={battery} unit="V" max={30} color="#22c55e" delay="animate-delay-100" />
        <SensorCard icon={Droplets} label={t("dashboard.soilMoisture")} value={soilMoisture} unit="" max={1024} color="#3b82f6" delay="animate-delay-200" />
        <SensorCard icon={Thermometer} label={t("dashboard.temperature")} value={temperature} unit="°C" max={50} color="#f59e0b" delay="animate-delay-300" />
        <SensorCard icon={Wind} label={t("dashboard.humidity")} value={humidity} unit="%" max={100} color="#22d3ee" delay="animate-delay-400" />
      </div>

      <div className={cn("glass-card p-4 mb-6 flex items-center gap-3 animate-fade-in", obstacleDetected && "border-red-500/30 shadow-[0_0_15px_rgba(239,68,68,0.15)]")}>
        <div className={cn("w-10 h-10 rounded-xl flex items-center justify-center", obstacleDetected ? "bg-red-500/10" : "bg-green-500/10")}>
          <ShieldAlert className={cn("w-5 h-5", obstacleDetected ? "text-red-400" : "text-green-400")} />
        </div>
        <div>
          <p className="text-sm font-medium text-slate-200">{t("telemetry.obstacleSensors")}</p>
          <p className={cn("text-xs", obstacleDetected ? "text-red-400" : "text-green-400")}>
            {obstacleDetected ? t("telemetry.obstacleDetected") : t("telemetry.pathClear")}
          </p>
        </div>
      </div>

      <h2 className="section-title flex items-center gap-2">
        <Activity className="w-4 h-4 text-blue-400" /> {t("telemetry.liveCharts")}
      </h2>

      <div className="space-y-4">
        <div className="glass-card p-4 animate-fade-in">
          <p className="text-xs text-slate-400 mb-3">{t("telemetry.batteryAndSoil")}</p>
          <ResponsiveContainer width="100%" height={180}>
            <LineChart data={telemetryHistory}>
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
              <XAxis dataKey="timestamp" tick={{ fill: "#64748b", fontSize: 9 }} />
              <YAxis tick={{ fill: "#64748b", fontSize: 9 }} />
              <Tooltip contentStyle={{ backgroundColor: "#1e293b", border: "1px solid #334155", borderRadius: "12px", color: "#e2e8f0", fontSize: "11px" }} />
              <Line type="monotone" dataKey="battery" stroke="#22c55e" strokeWidth={2} dot={false} />
              <Line type="monotone" dataKey="soilMoisture" stroke="#3b82f6" strokeWidth={2} dot={false} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="glass-card p-4 animate-fade-in">
          <p className="text-xs text-slate-400 mb-3">{t("telemetry.tempAndHumidity")}</p>
          <ResponsiveContainer width="100%" height={180}>
            <LineChart data={telemetryHistory}>
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
              <XAxis dataKey="timestamp" tick={{ fill: "#64748b", fontSize: 9 }} />
              <YAxis tick={{ fill: "#64748b", fontSize: 9 }} />
              <Tooltip contentStyle={{ backgroundColor: "#1e293b", border: "1px solid #334155", borderRadius: "12px", color: "#e2e8f0", fontSize: "11px" }} />
              <Line type="monotone" dataKey="temperature" stroke="#f59e0b" strokeWidth={2} dot={false} />
              <Line type="monotone" dataKey="humidity" stroke="#22d3ee" strokeWidth={2} dot={false} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
