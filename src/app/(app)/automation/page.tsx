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
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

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
    color: "#06b6d4",
  },
  {
    value: "battery" as const,
    label: "Battery",
    icon: Battery,
    color: "#10b981",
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
    <Card
      className={cn(
        "p-4 transition-all duration-300 animate-fade-in shadow-subtle border-l-4",
        rule.enabled ? "border-l-emerald-500" : "opacity-60 grayscale-[50%] border-l-transparent",
      )}
    >
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <style
            dangerouslySetInnerHTML={{
              __html: `.sensor-bg-${rule.id} { background-color: ${sensor?.color || "var(--muted-foreground)"}15; } .sensor-color-${rule.id} { color: ${sensor?.color || "var(--muted-foreground)"}; }`,
            }}
          />
          <div
            className={`w-9 h-9 rounded-lg flex items-center justify-center sensor-bg-${rule.id}`}
          >
            <SensorIcon className={`w-4.5 h-4.5 sensor-color-${rule.id}`} />
          </div>
          <span className="text-sm font-semibold tracking-tight text-foreground">
            {sensor?.label}
          </span>
        </div>
        <div className="flex items-center gap-3">
          <Button
            variant="ghost"
            size="icon"
            title={t("automation.delete")}
            onClick={onDelete}
            className="w-8 h-8 text-muted-foreground hover:text-destructive hover:bg-destructive/10"
          >
            <Trash2 className="w-4 h-4" />
          </Button>
          <button
            title={t("automation.toggle")}
            onClick={onToggle}
            className={cn(
              "w-11 h-6 rounded-full transition-all duration-300 relative focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500",
              rule.enabled ? "bg-emerald-500" : "bg-muted",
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

      <div className="flex items-center gap-2 text-xs font-medium">
        <span className="px-2 py-1 rounded border border-blue-500/20 bg-blue-500/10 text-blue-500 font-mono">
          {t("automation.if")}
        </span>
        <span className="text-muted-foreground">
          {sensor?.label} <strong className="text-foreground font-mono px-1">{rule.operator === "lt" ? "<" : ">"}</strong> {rule.threshold}
        </span>
      </div>
      <div className="flex items-center gap-2 text-xs font-medium mt-2">
        <span className="px-2 py-1 rounded border border-emerald-500/20 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 font-mono">
          {t("automation.then")}
        </span>
        <div className="flex items-center gap-1.5 text-foreground">
          <ActionIcon className="w-3.5 h-3.5 text-muted-foreground" />
          {action?.label}
        </div>
      </div>
    </Card>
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
    <div className="page-container flex flex-col gap-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-foreground">
            {t("automation.title")}
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            {t("automation.subtitle")}
          </p>
        </div>
        <Button
          onClick={() => setShowForm(!showForm)}
          className="gap-2"
        >
          <Plus className="w-4 h-4" />
          {t("automation.addRule")}
        </Button>
      </div>

      {/* Add Rule Form */}
      {showForm && (
        <Card className="p-5 space-y-6 animate-slide-up border-primary/20 shadow-subtle">
          {/* Sensor select */}
          <div>
            <label className="text-sm font-semibold tracking-tight text-foreground mb-3 block">
              {t("automation.sensor")}
            </label>
            <div className="grid grid-cols-2 gap-3">
              {sensorOptions.map((s) => (
                <button
                  key={s.value}
                  onClick={() => setNewSensor(s.value)}
                  className={cn(
                    "flex items-center gap-2 px-3 py-2.5 rounded-xl text-sm font-medium transition-all border",
                    newSensor === s.value
                      ? "bg-primary/10 text-primary border-primary/30 shadow-sm"
                      : "bg-surface text-muted-foreground border-border hover:bg-surface-hover hover:text-foreground",
                  )}
                >
                  <s.icon className="w-4 h-4" />
                  {s.label}
                </button>
              ))}
            </div>
          </div>

          {/* Operator + Threshold */}
          <div className="flex gap-4">
            <div className="flex-1">
              <label className="text-sm font-semibold tracking-tight text-foreground mb-3 block">
                {t("automation.condition")}
              </label>
              <div className="flex gap-3">
                <button
                  onClick={() => setNewOperator("lt")}
                  className={cn(
                    "flex-1 py-2.5 rounded-xl text-sm font-mono text-center transition-all border",
                    newOperator === "lt"
                      ? "bg-blue-500/10 text-blue-500 border-blue-500/30 shadow-sm"
                      : "bg-surface text-muted-foreground border-border hover:bg-surface-hover hover:text-foreground",
                  )}
                >
                  {"< " + t("automation.lessThan")}
                </button>
                <button
                  onClick={() => setNewOperator("gt")}
                  className={cn(
                    "flex-1 py-2.5 rounded-xl text-sm font-mono text-center transition-all border",
                    newOperator === "gt"
                      ? "bg-blue-500/10 text-blue-500 border-blue-500/30 shadow-sm"
                      : "bg-surface text-muted-foreground border-border hover:bg-surface-hover hover:text-foreground",
                  )}
                >
                  {"> " + t("automation.greaterThan")}
                </button>
              </div>
            </div>
            <div className="w-32">
              <label
                htmlFor="threshold-input"
                className="text-sm font-semibold tracking-tight text-foreground mb-3 block"
              >
                {t("automation.threshold")}
              </label>
              <Input
                id="threshold-input"
                title={t("automation.threshold")}
                placeholder={t("automation.threshold")}
                type="number"
                value={newThreshold}
                onChange={(e) => setNewThreshold(e.target.value)}
              />
            </div>
          </div>

          {/* Action select */}
          <div>
            <label className="text-sm font-semibold tracking-tight text-foreground mb-3 block">
              {t("automation.action")}
            </label>
            <div className="grid grid-cols-2 gap-3">
              {actionOptions.map((a) => (
                <button
                  key={a.value}
                  onClick={() => setNewAction(a.value)}
                  className={cn(
                    "flex items-center gap-2 px-3 py-2.5 rounded-xl text-sm font-medium transition-all border",
                    newAction === a.value
                      ? "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/30 shadow-sm"
                      : "bg-surface text-muted-foreground border-border hover:bg-surface-hover hover:text-foreground",
                  )}
                >
                  <a.icon className="w-4 h-4" />
                  {a.label}
                </button>
              ))}
            </div>
          </div>

          <div className="pt-2">
            <Button
              onClick={handleAdd}
              className="w-full"
            >
              {t("automation.addRule")}
            </Button>
          </div>
        </Card>
      )}

      {/* Rules List */}
      {automationRules.length === 0 ? (
        <Card className="p-8 text-center animate-fade-in shadow-subtle">
          <Zap className="w-10 h-10 text-muted-foreground/50 mx-auto mb-3" />
          <p className="text-sm font-medium text-foreground">{t("automation.noRules")}</p>
          <p className="text-xs font-medium text-muted-foreground mt-1">
            {t("automation.createFirst")}
          </p>
        </Card>
      ) : (
        <div className="space-y-4">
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
