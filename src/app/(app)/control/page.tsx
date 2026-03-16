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
        "w-16 h-16 rounded-2xl bg-navy-800 border border-navy-700/50 flex flex-col items-center justify-center gap-0.5",
        "active:scale-90 active:bg-green-500/10 active:border-green-500/30 active:shadow-glow",
        "transition-all duration-150",
        className,
      )}
    >
      <Icon className="w-5 h-5 text-slate-300" />
      <span className="text-[9px] text-slate-500">{label}</span>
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
    <div className="page-container">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-xl font-bold text-white">{t("control.title")}</h1>
          <p className="text-xs text-slate-400 mt-0.5">
            {t("control.subtitle")}
          </p>
        </div>
        <span className={isConnected ? "badge-online" : "badge-offline"}>
          {isConnected ? (
            <Wifi className="w-3 h-3" />
          ) : (
            <WifiOff className="w-3 h-3" />
          )}
          {isConnected ? t("dashboard.online") : t("dashboard.offline")}
        </span>
      </div>

      {/* Last Command */}
      <div className="glass-card p-3 mb-6 flex items-center justify-between animate-fade-in">
        <span className="text-xs text-slate-400">
          {t("control.lastCommand")}
        </span>
        <span className="text-sm font-mono text-green-400">{lastCommand}</span>
      </div>

      {/* D-Pad */}
      <div className="flex flex-col items-center mb-8 animate-fade-in">
        <DPadButton
          icon={ArrowUp}
          label="FWD"
          onPress={() => sendCommand("FORWARD")}
        />
        <div className="flex items-center gap-4 my-2">
          <DPadButton
            icon={ArrowLeft}
            label="LEFT"
            onPress={() => sendCommand("LEFT")}
          />
          <button
            title="Stop"
            onClick={() => sendCommand("STOP")}
            className="w-16 h-16 rounded-full bg-navy-700 border-2 border-green-500/30 flex items-center justify-center
                     active:scale-90 active:bg-green-500/20 active:shadow-glow-lg transition-all duration-150"
          >
            <CircleStop className="w-6 h-6 text-green-400" />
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
      <h2 className="section-title flex items-center gap-2">
        <Gauge className="w-4 h-4 text-blue-400" /> {t("control.speedMode")}
      </h2>
      <div className="grid grid-cols-3 gap-3 mb-8">
        {speedModes.map((mode) => (
          <button
            key={mode.value}
            onClick={() => {
              setSpeedMode(mode.value);
              addLog(`Speed set to ${mode.label}`, "info");
            }}
            className={cn(
              "glass-card p-3 flex flex-col items-center gap-1 transition-all duration-200 active:scale-95",
              speedMode === mode.value &&
                "border-green-500/40 shadow-glow bg-green-500/5",
            )}
          >
            <span className="text-xl">{mode.icon}</span>
            <span
              className={cn(
                "text-xs font-medium",
                speedMode === mode.value ? "text-green-400" : "text-slate-400",
              )}
            >
              {mode.label}
            </span>
          </button>
        ))}
      </div>

      {/* Actions */}
      <h2 className="section-title">{t("control.actions")}</h2>
      <div className="grid grid-cols-3 gap-3 mb-8">
        <button
          onClick={() => {
            sendCommand("WATER");
            addLog("Watering plants...", "success");
          }}
          className="glass-card-hover p-4 flex flex-col items-center gap-2 active:scale-95"
        >
          <Droplets className="w-6 h-6 text-blue-400" />
          <span className="text-xs text-slate-300">{t("control.water")}</span>
        </button>
        <button
          onClick={() => {
            sendCommand("WEED");
            addLog("Weeding started...", "success");
          }}
          className="glass-card-hover p-4 flex flex-col items-center gap-2 active:scale-95"
        >
          <Leaf className="w-6 h-6 text-green-400" />
          <span className="text-xs text-slate-300">{t("control.weed")}</span>
        </button>
        <button
          onClick={() => {
            sendCommand("SEED");
            addLog("Seeding initiated...", "success");
          }}
          className="glass-card-hover p-4 flex flex-col items-center gap-2 active:scale-95"
        >
          <Sprout className="w-6 h-6 text-amber-400" />
          <span className="text-xs text-slate-300">{t("control.seed")}</span>
        </button>
      </div>

      {/* Emergency Stop */}
      <button
        onClick={() => {
          sendCommand("EMERGENCY_STOP");
          addLog("⚠️ EMERGENCY STOP ACTIVATED", "error");
        }}
        className="w-full btn-danger py-5 flex items-center justify-center gap-3 text-lg shadow-[0_0_20px_rgba(239,68,68,0.3)]"
      >
        <OctagonX className="w-7 h-7" />
        {t("control.emergencyStop")}
      </button>
    </div>
  );
}
