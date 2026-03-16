"use client";

import { useState } from "react";
import { useRobotStore } from "@/store/useRobotStore";
import { useTranslation } from "@/lib/i18n";
import {
  ArrowUp,
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  CircleStop,
  Droplets,
  Sprout,
  Leaf,
  OctagonX,
  Gauge,
  Wifi,
  WifiOff,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

function DPadButton({
  icon: Icon,
  label,
  onPress,
  className,
}: {
  icon: any;
  label: string;
  onPress: () => void;
  className?: string;
}) {
  return (
    <button
      onTouchStart={onPress}
      onClick={onPress}
      className={cn(
        "w-16 h-16 rounded-2xl bg-surface border border-border flex flex-col items-center justify-center gap-1",
        "active:scale-95 active:bg-surface-hover hover:bg-surface-hover",
        "transition-all duration-150 shadow-sm",
        className,
      )}
    >
      <Icon className="w-5 h-5 text-foreground" />
      <span className="text-[10px] text-muted-foreground font-medium">{label}</span>
    </button>
  );
}

export default function ControlPage() {
  const { t } = useTranslation();
  const { speedMode, setSpeedMode, isConnected, addLog } = useRobotStore();
  const [lastCommand, setLastCommand] = useState(t("control.idle"));

  const sendCommand = (cmd: string) => {
    setLastCommand(cmd);
    addLog(`Command sent: ${cmd}`, "info");
  };

  const speedModes = [
    { value: "slow" as const, label: t("control.slow"), icon: "🐢" },
    { value: "normal" as const, label: t("control.normal"), icon: "🚜" },
    { value: "fast" as const, label: t("control.fast"), icon: "⚡" },
  ];

  return (
    <div className="page-container flex flex-col gap-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-foreground">{t("control.title")}</h1>
          <p className="text-sm text-muted-foreground mt-1">
            {t("control.subtitle")}
          </p>
        </div>
        <Badge variant={isConnected ? "success" : "destructive"} className="gap-1.5 py-1">
          {isConnected ? (
            <Wifi className="w-3 h-3" />
          ) : (
            <WifiOff className="w-3 h-3" />
          )}
          {isConnected ? t("dashboard.online") : t("dashboard.offline")}
        </Badge>
      </div>

      {/* Last Command */}
      <Card className="p-4 flex items-center justify-between animate-fade-in shadow-subtle border-l-4 border-l-emerald-500">
        <span className="text-sm text-muted-foreground font-medium">
          {t("control.lastCommand")}
        </span>
        <span className="text-sm font-mono font-semibold text-foreground bg-muted px-2 py-0.5 rounded">
          {lastCommand}
        </span>
      </Card>

      {/* D-Pad */}
      <div className="flex flex-col items-center animate-fade-in py-4">
        <DPadButton
          icon={ArrowUp}
          label="FWD"
          onPress={() => sendCommand("FORWARD")}
        />
        <div className="flex items-center gap-4 my-4">
          <DPadButton
            icon={ArrowLeft}
            label="LEFT"
            onPress={() => sendCommand("LEFT")}
          />
          <button
            title="Stop"
            onClick={() => sendCommand("STOP")}
            className="w-16 h-16 rounded-full bg-destructive/10 border-2 border-destructive/20 flex items-center justify-center
                     active:scale-95 active:bg-destructive/20 transition-all duration-150 shadow-sm"
          >
            <CircleStop className="w-6 h-6 text-destructive" />
          </button>
          <DPadButton
            icon={ArrowRight}
            label="RIGHT"
            onPress={() => sendCommand("RIGHT")}
          />
        </div>
        <DPadButton
          icon={ArrowDown}
          label="BWD"
          onPress={() => sendCommand("BACKWARD")}
        />
      </div>

      {/* Speed Mode */}
      <section>
        <h2 className="section-title flex items-center gap-2 mb-3">
          <Gauge className="w-4 h-4 text-muted-foreground" /> {t("control.speedMode")}
        </h2>
        <div className="grid grid-cols-3 gap-3">
          {speedModes.map((mode) => (
            <button
              key={mode.value}
              onClick={() => {
                setSpeedMode(mode.value);
                addLog(`Speed set to ${mode.label}`, "info");
              }}
              className={cn(
                "rounded-xl border p-4 flex flex-col items-center gap-2 transition-all duration-200 active:scale-95 shadow-sm",
                speedMode === mode.value 
                  ? "border-emerald-500 bg-emerald-500/5 text-emerald-600 dark:text-emerald-400 font-semibold" 
                  : "border-border bg-surface text-muted-foreground hover:bg-surface-hover"
              )}
            >
              <span className="text-2xl">{mode.icon}</span>
              <span className="text-xs">
                {mode.label}
              </span>
            </button>
          ))}
        </div>
      </section>

      {/* Actions */}
      <section>
        <h2 className="section-title mb-3">{t("control.actions")}</h2>
        <div className="grid grid-cols-3 gap-3">
          <button
            onClick={() => {
              sendCommand("WATER");
              addLog("Watering plants...", "success");
            }}
            className="rounded-xl border border-border bg-surface hover:bg-surface-hover transition-colors p-4 flex flex-col items-center gap-2 active:scale-95 shadow-subtle"
          >
            <Droplets className="w-6 h-6 text-blue-500" />
            <span className="text-xs font-medium text-foreground">{t("control.water")}</span>
          </button>
          <button
            onClick={() => {
              sendCommand("WEED");
              addLog("Weeding started...", "success");
            }}
            className="rounded-xl border border-border bg-surface hover:bg-surface-hover transition-colors p-4 flex flex-col items-center gap-2 active:scale-95 shadow-subtle"
          >
            <Leaf className="w-6 h-6 text-emerald-500" />
            <span className="text-xs font-medium text-foreground">{t("control.weed")}</span>
          </button>
          <button
            onClick={() => {
              sendCommand("SEED");
              addLog("Seeding initiated...", "success");
            }}
            className="rounded-xl border border-border bg-surface hover:bg-surface-hover transition-colors p-4 flex flex-col items-center gap-2 active:scale-95 shadow-subtle"
          >
            <Sprout className="w-6 h-6 text-amber-500" />
            <span className="text-xs font-medium text-foreground">{t("control.seed")}</span>
          </button>
        </div>
      </section>

      {/* Emergency Stop */}
      <Button
        variant="destructive"
        size="lg"
        onClick={() => {
          sendCommand("EMERGENCY_STOP");
          addLog("⚠️ EMERGENCY STOP ACTIVATED", "error");
        }}
        className="w-full h-14 text-base font-bold tracking-wide mt-2"
      >
        <OctagonX className="w-5 h-5 mr-2" />
        {t("control.emergencyStop")}
      </Button>
    </div>
  );
}
