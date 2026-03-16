"use client";

import { useState } from "react";
import { useRobotStore, AutomationRule } from "@/store/useRobotStore";
import { useTranslation } from "@/lib/i18n";
import {
  Zap,
  Plus,
  Trash2,
  Droplets,
  Thermometer,
  Wind,
  Battery,
  CircleDot,
  Sprout,
  Leaf,
  CircleStop,
} from "lucide-react";
import { cn } from "@/lib/utils";

const sensorOptions = [
  {
    value: "soilMoisture" as const,
    label: "Soil Moisture",
    icon: Droplets,
    color: "#3b82f6",
  },
  {
    value: "temperature" as const,
    label: "Temperature",
    icon: Thermometer,
    color: "#f59e0b",
  },
  {
    value: "humidity" as const,
    label: "Humidity",
    icon: Wind,
    color: "#22d3ee",
  },
  {
    value: "battery" as const,
    label: "Battery",
    icon: Battery,
    color: "#22c55e",
  },
];

const actionOptions = [
  { value: "water" as const, label: "Water Plants", icon: Droplets },
  { value: "weed" as const, label: "Remove Weeds", icon: Leaf },
  { value: "seed" as const, label: "Plant Seeds", icon: Sprout },
  { value: "stop" as const, label: "Stop Robot", icon: CircleStop },
];

function RuleCard({
  rule,
  onToggle,
  onDelete,
}: {
  rule: AutomationRule;
  onToggle: () => void;
  onDelete: () => void;
}) {
  const { t } = useTranslation();
  const sensor = sensorOptions.find((s) => s.value === rule.sensor);
  const action = actionOptions.find((a) => a.value === rule.action);
  const SensorIcon = sensor?.icon || CircleDot;
  const ActionIcon = action?.icon || CircleDot;

  return (
    <div
      className={cn(
        "glass-card p-4 transition-all duration-300 animate-fade-in",
        rule.enabled ? "border-green-500/20" : "opacity-60",
      )}
    >
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <style
            dangerouslySetInnerHTML={{
              __html: `.sensor-bg-${rule.id} { background-color: ${sensor?.color || "#666"}15; } .sensor-color-${rule.id} { color: ${sensor?.color || "#666"}; }`,
            }}
          />
          <div
            className={`w-8 h-8 rounded-lg flex items-center justify-center sensor-bg-${rule.id}`}
          >
            <SensorIcon className={`w-4 h-4 sensor-color-${rule.id}`} />
          </div>
          <span className="text-sm font-medium text-slate-200">
            {sensor?.label}
          </span>
        </div>
        <div className="flex items-center gap-2">
          <button
            title={t("automation.delete")}
            onClick={onDelete}
            className="p-1.5 rounded-lg hover:bg-red-500/10 text-slate-500 hover:text-red-400 transition-colors"
          >
            <Trash2 className="w-4 h-4" />
          </button>
          <button
            title={t("automation.toggle")}
            onClick={onToggle}
            className={cn(
              "w-11 h-6 rounded-full transition-all duration-300 relative",
              rule.enabled ? "bg-green-500" : "bg-navy-600",
            )}
          >
            <div
              className={cn(
                "w-5 h-5 rounded-full bg-white shadow-md absolute top-0.5 transition-all duration-300",
                rule.enabled ? "left-[22px]" : "left-0.5",
              )}
            />
          </button>
        </div>
      </div>

      <div className="flex items-center gap-2 text-xs">
        <span className="px-2 py-1 rounded-md bg-blue-500/10 text-blue-400 font-mono font-semibold">
          {t("automation.if")}
        </span>
        <span className="text-slate-400">
          {sensor?.label} {rule.operator === "lt" ? "<" : ">"} {rule.threshold}
        </span>
      </div>
      <div className="flex items-center gap-2 text-xs mt-2">
        <span className="px-2 py-1 rounded-md bg-green-500/10 text-green-400 font-mono font-semibold">
          {t("automation.then")}
        </span>
        <div className="flex items-center gap-1.5 text-slate-300">
          <ActionIcon className="w-3.5 h-3.5" />
          {action?.label}
        </div>
      </div>
    </div>
  );
}

export default function AutomationPage() {
  const { t } = useTranslation();
  const {
    automationRules,
    addAutomationRule,
    toggleAutomationRule,
    deleteAutomationRule,
  } = useRobotStore();
  const [showForm, setShowForm] = useState(false);
  const [newSensor, setNewSensor] =
    useState<AutomationRule["sensor"]>("soilMoisture");
  const [newOperator, setNewOperator] =
    useState<AutomationRule["operator"]>("lt");
  const [newThreshold, setNewThreshold] = useState("400");
  const [newAction, setNewAction] = useState<AutomationRule["action"]>("water");

  const handleAdd = () => {
    addAutomationRule({
      sensor: newSensor,
      operator: newOperator,
      threshold: Number(newThreshold),
      action: newAction,
      enabled: true,
    });
    setShowForm(false);
    setNewThreshold("400");
  };

  return (
    <div className="page-container">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-xl font-bold text-white">
            {t("automation.title")}
          </h1>
          <p className="text-xs text-slate-400 mt-0.5">
            {t("automation.subtitle")}
          </p>
        </div>
        <button
          onClick={() => setShowForm(!showForm)}
          className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-medium bg-green-500/10 text-green-400 border border-green-500/20 active:scale-95 transition-all"
        >
          <Plus className="w-3.5 h-3.5" />
          {t("automation.addRule")}
        </button>
      </div>

      {/* Add Rule Form */}
      {showForm && (
        <div className="glass-card p-4 mb-6 space-y-4 animate-slide-up border-green-500/20">
          {/* Sensor select */}
          <div>
            <label className="text-xs text-slate-400 mb-1.5 block">
              {t("automation.sensor")}
            </label>
            <div className="grid grid-cols-2 gap-2">
              {sensorOptions.map((s) => (
                <button
                  key={s.value}
                  onClick={() => setNewSensor(s.value)}
                  className={cn(
                    "flex items-center gap-2 px-3 py-2 rounded-xl text-xs transition-all",
                    newSensor === s.value
                      ? "bg-green-500/10 text-green-400 border border-green-500/20"
                      : "bg-navy-700/50 text-slate-400 border border-transparent",
                  )}
                >
                  <s.icon className="w-3.5 h-3.5" />
                  {s.label}
                </button>
              ))}
            </div>
          </div>

          {/* Operator + Threshold */}
          <div className="flex gap-3">
            <div className="flex-1">
              <label className="text-xs text-slate-400 mb-1.5 block">
                {t("automation.condition")}
              </label>
              <div className="flex gap-2">
                <button
                  onClick={() => setNewOperator("lt")}
                  className={cn(
                    "flex-1 py-2 rounded-xl text-xs font-mono text-center transition-all",
                    newOperator === "lt"
                      ? "bg-blue-500/10 text-blue-400 border border-blue-500/20"
                      : "bg-navy-700/50 text-slate-400",
                  )}
                >
                  {"< " + t("automation.lessThan")}
                </button>
                <button
                  onClick={() => setNewOperator("gt")}
                  className={cn(
                    "flex-1 py-2 rounded-xl text-xs font-mono text-center transition-all",
                    newOperator === "gt"
                      ? "bg-blue-500/10 text-blue-400 border border-blue-500/20"
                      : "bg-navy-700/50 text-slate-400",
                  )}
                >
                  {"> " + t("automation.greaterThan")}
                </button>
              </div>
            </div>
            <div className="w-24">
              <label
                htmlFor="threshold-input"
                className="text-xs text-slate-400 mb-1.5 block"
              >
                {t("automation.threshold")}
              </label>
              <input
                id="threshold-input"
                title={t("automation.threshold")}
                placeholder={t("automation.threshold")}
                type="number"
                value={newThreshold}
                onChange={(e) => setNewThreshold(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-navy-700/60 text-sm text-slate-200 border border-navy-600/50 focus:outline-none focus:border-green-500/40"
              />
            </div>
          </div>

          {/* Action select */}
          <div>
            <label className="text-xs text-slate-400 mb-1.5 block">
              {t("automation.action")}
            </label>
            <div className="grid grid-cols-2 gap-2">
              {actionOptions.map((a) => (
                <button
                  key={a.value}
                  onClick={() => setNewAction(a.value)}
                  className={cn(
                    "flex items-center gap-2 px-3 py-2 rounded-xl text-xs transition-all",
                    newAction === a.value
                      ? "bg-green-500/10 text-green-400 border border-green-500/20"
                      : "bg-navy-700/50 text-slate-400 border border-transparent",
                  )}
                >
                  <a.icon className="w-3.5 h-3.5" />
                  {a.label}
                </button>
              ))}
            </div>
          </div>

          <button
            onClick={handleAdd}
            className="w-full btn-primary py-3 text-sm"
          >
            {t("automation.addRule")}
          </button>
        </div>
      )}

      {/* Rules List */}
      {automationRules.length === 0 ? (
        <div className="glass-card p-8 text-center animate-fade-in">
          <Zap className="w-10 h-10 text-slate-600 mx-auto mb-3" />
          <p className="text-sm text-slate-400">{t("automation.noRules")}</p>
          <p className="text-xs text-slate-500 mt-1">
            {t("automation.createFirst")}
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {automationRules.map((rule) => (
            <RuleCard
              key={rule.id}
              rule={rule}
              onToggle={() => toggleAutomationRule(rule.id)}
              onDelete={() => deleteAutomationRule(rule.id)}
            />
          ))}
        </div>
      )}
    </div>
  );
}
