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
import { Card } from "@/components/ui/card";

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
    <Card className={cn("p-4 animate-fade-in shadow-subtle flex flex-col gap-3", delay)}>
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg flex items-center justify-center bg-muted">
            <Icon className="w-4 h-4" style={{ color }} />
          </div>
          <span className="text-sm font-medium text-muted-foreground">{label}</span>
        </div>
        <span className="text-lg font-bold tracking-tight text-foreground flex items-baseline">
          {value}<span className="text-xs font-normal text-muted-foreground ml-1">{unit}</span>
        </span>
      </div>
      <div className="h-2 bg-muted rounded-full overflow-hidden">
        <div 
          className="h-full rounded-full transition-all duration-700 ease-out" 
          style={{ width: `${pct}%`, backgroundColor: color }} 
        />
      </div>
      <div className="flex justify-between">
        <span className="text-[10px] font-medium text-muted-foreground">0</span>
        <span className="text-[10px] font-medium text-muted-foreground">{max}{unit}</span>
      </div>
    </Card>
  );
}

export default function TelemetryPage() {
  const { t } = useTranslation();
  const { battery, soilMoisture, temperature, humidity, obstacleDetected, telemetryHistory } = useRobotStore();

  return (
    <div className="page-container flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-foreground">{t("telemetry.title")}</h1>
          <p className="text-sm text-muted-foreground mt-1">{t("telemetry.subtitle")}</p>
        </div>
        <div className="flex items-center gap-2 bg-emerald-500/10 px-2.5 py-1 rounded-full border border-emerald-500/20">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          <span className="text-xs text-emerald-500 font-medium">{t("telemetry.live")}</span>
        </div>
      </div>

      <div className="space-y-3">
        <SensorCard icon={Battery} label={t("dashboard.battery")} value={battery} unit="V" max={30} color="#10b981" delay="animate-delay-100" />
        <SensorCard icon={Droplets} label={t("dashboard.soilMoisture")} value={soilMoisture} unit="" max={1024} color="#3b82f6" delay="animate-delay-200" />
        <SensorCard icon={Thermometer} label={t("dashboard.temperature")} value={temperature} unit="°C" max={50} color="#f59e0b" delay="animate-delay-300" />
        <SensorCard icon={Wind} label={t("dashboard.humidity")} value={humidity} unit="%" max={100} color="#06b6d4" delay="animate-delay-400" />
      </div>

      <Card className={cn("p-4 flex items-center gap-4 animate-fade-in", obstacleDetected && "border-destructive/30 bg-destructive/5")}>
        <div className={cn("w-10 h-10 rounded-xl flex items-center justify-center shrink-0", obstacleDetected ? "bg-destructive/10" : "bg-emerald-500/10")}>
          <ShieldAlert className={cn("w-5 h-5", obstacleDetected ? "text-destructive" : "text-emerald-500")} />
        </div>
        <div>
          <p className="text-sm font-semibold tracking-tight text-foreground">{t("telemetry.obstacleSensors")}</p>
          <p className={cn("text-xs font-medium mt-0.5", obstacleDetected ? "text-destructive" : "text-emerald-500")}>
            {obstacleDetected ? t("telemetry.obstacleDetected") : t("telemetry.pathClear")}
          </p>
        </div>
      </Card>

      <section>
        <h2 className="section-title flex items-center gap-2 mb-3">
          <Activity className="w-4 h-4 text-muted-foreground" /> {t("telemetry.liveCharts")}
        </h2>

        <div className="space-y-4">
          <Card className="p-4 animate-fade-in shadow-subtle">
            <p className="text-xs font-medium text-muted-foreground mb-4">{t("telemetry.batteryAndSoil")}</p>
            <ResponsiveContainer width="100%" height={180}>
              <LineChart data={telemetryHistory}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
                <XAxis dataKey="timestamp" tick={{ fill: "var(--muted-foreground)", fontSize: 10 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: "var(--muted-foreground)", fontSize: 10 }} axisLine={false} tickLine={false} width={30} />
                <Tooltip contentStyle={{ backgroundColor: "var(--surface)", border: "1px solid var(--border)", borderRadius: "8px", color: "var(--foreground)", fontSize: "12px", boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)" }} />
                <Line type="monotone" dataKey="battery" stroke="#10b981" strokeWidth={2} dot={false} />
                <Line type="monotone" dataKey="soilMoisture" stroke="#3b82f6" strokeWidth={2} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </Card>

          <Card className="p-4 animate-fade-in shadow-subtle">
            <p className="text-xs font-medium text-muted-foreground mb-4">{t("telemetry.tempAndHumidity")}</p>
            <ResponsiveContainer width="100%" height={180}>
              <LineChart data={telemetryHistory}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
                <XAxis dataKey="timestamp" tick={{ fill: "var(--muted-foreground)", fontSize: 10 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: "var(--muted-foreground)", fontSize: 10 }} axisLine={false} tickLine={false} width={30} />
                <Tooltip contentStyle={{ backgroundColor: "var(--surface)", border: "1px solid var(--border)", borderRadius: "8px", color: "var(--foreground)", fontSize: "12px", boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)" }} />
                <Line type="monotone" dataKey="temperature" stroke="#f59e0b" strokeWidth={2} dot={false} />
                <Line type="monotone" dataKey="humidity" stroke="#06b6d4" strokeWidth={2} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </Card>
        </div>
      </section>
    </div>
  );
}
