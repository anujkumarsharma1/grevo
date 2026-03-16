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
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

function StatusBadge({
  connected,
  t,
}: {
  connected: boolean;
  t: (k: string) => string;
}) {
  return (
    <Badge variant={connected ? "success" : "destructive"} className="gap-1.5 py-1">
      {connected ? (
        <Wifi className="w-3 h-3" />
      ) : (
        <WifiOff className="w-3 h-3" />
      )}
      {connected ? t("dashboard.online") : t("dashboard.offline")}
    </Badge>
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
  return (
    <Card className={cn("p-4 flex flex-col gap-3 animate-fade-in shadow-subtle border-border hover:border-muted-foreground/30 transition-colors", delay)}>
      <div className="flex items-center justify-between">
        <div
          className="w-10 h-10 rounded-lg flex items-center justify-center bg-muted"
        >
          <Icon className="w-5 h-5" style={{ color }} />
        </div>
        <ChevronRight className="w-4 h-4 text-muted-foreground opacity-50" />
      </div>
      <div>
        <p className="text-2xl font-bold tracking-tight text-foreground flex items-baseline">
          {value}
          {unit && (
            <span className="text-sm font-medium text-muted-foreground ml-1">
              {unit}
            </span>
          )}
        </p>
        <p className="text-xs text-muted-foreground mt-0.5 font-medium">{label}</p>
      </div>
    </Card>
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
  return (
    <Card className="p-3 flex items-center gap-3 animate-fade-in shadow-subtle">
      <div className="w-10 h-10 rounded-lg flex items-center justify-center shrink-0 bg-muted">
        <Icon className="w-5 h-5" style={{ color }} />
      </div>
      <div>
        <p className="text-lg font-bold tracking-tight text-foreground">{value}</p>
        <p className="text-[11px] font-medium text-muted-foreground">{label}</p>
      </div>
    </Card>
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
    <div className="page-container flex flex-col gap-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-foreground">
            {t("dashboard.title")}
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            {t("dashboard.subtitle")}
          </p>
        </div>
        <StatusBadge connected={isConnected} t={t} />
      </div>

      {/* Sensor Grid */}
      <div className="grid grid-cols-2 gap-3">
        <StatCard
          icon={Battery}
          label={t("dashboard.battery")}
          value={battery}
          unit="V"
          color="#10b981"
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
          color="#06b6d4"
          delay="animate-delay-400"
        />
      </div>

      {/* Status Row */}
      <div className="grid grid-cols-2 gap-3">
        <Card className="p-3 animate-fade-in shadow-subtle flex flex-col justify-between">
          <div className="flex items-center gap-2 mb-2">
            <Droplets className="w-4 h-4 text-blue-500" />
            <span className="text-xs font-medium text-muted-foreground">
              {t("dashboard.waterTank")}
            </span>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex-1 h-2 bg-muted rounded-full overflow-hidden">
              <div 
                className="h-full bg-blue-500 rounded-full transition-all duration-500" 
                style={{ width: `${waterTankLevel}%` }}
              />
            </div>
            <span className="text-sm font-semibold text-foreground">
              {waterTankLevel}%
            </span>
          </div>
        </Card>

        <Card
          className={cn(
            "p-3 animate-fade-in shadow-subtle",
            obstacleDetected && "border-destructive/50 bg-destructive/5",
          )}
        >
          <div className="flex items-center gap-2 mb-2">
            {obstacleDetected ? (
              <AlertTriangle className="w-4 h-4 text-destructive" />
            ) : (
              <ShieldCheck className="w-4 h-4 text-emerald-500" />
            )}
            <span className="text-xs font-medium text-muted-foreground">
              {t("dashboard.obstacle")}
            </span>
          </div>
          <p
            className={cn(
              "text-sm font-semibold tracking-tight",
              obstacleDetected ? "text-destructive" : "text-emerald-500",
            )}
          >
            {obstacleDetected
              ? t("dashboard.detected")
              : t("dashboard.clearPath")}
          </p>
        </Card>
      </div>

      {/* Activity */}
      <section>
        <h2 className="section-title mb-3">{t("dashboard.todayActivity")}</h2>
        <div className="grid grid-cols-3 gap-3">
          <ActivityCard
            icon={Flower2}
            label={t("dashboard.watered")}
            value={plantsWatered}
            color="#10b981"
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
      </section>

      {/* Chart */}
      <section>
        <h2 className="section-title mb-3">{t("dashboard.telemetryTrend")}</h2>
        <Card className="p-4 animate-fade-in shadow-subtle">
          <ResponsiveContainer width="100%" height={200}>
            <AreaChart data={telemetryHistory}>
              <defs>
                <linearGradient id="gradBattery" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#10b981" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="gradTemp" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#f59e0b" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
              <XAxis
                dataKey="timestamp"
                tick={{ fill: "var(--muted-foreground)", fontSize: 10 }}
                axisLine={false}
                tickLine={false}
              />
              <YAxis 
                tick={{ fill: "var(--muted-foreground)", fontSize: 10 }} 
                axisLine={false}
                tickLine={false}
                width={30}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: "var(--surface)",
                  borderColor: "var(--border)",
                  borderRadius: "8px",
                  color: "var(--foreground)",
                  fontSize: "12px",
                  boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)",
                }}
              />
              <Area
                type="monotone"
                dataKey="battery"
                stroke="#10b981"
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
        </Card>
      </section>
    </div>
  );
}
