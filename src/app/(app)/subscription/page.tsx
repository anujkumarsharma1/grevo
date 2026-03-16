"use client";

import { useState } from "react";
import { useTranslation } from "@/lib/i18n";
import { cn } from "@/lib/utils";
import {
  Crown,
  Zap,
  Check,
  Wifi,
  BarChart3,
  Headphones,
  Bot,
  Shield,
  Sparkles,
} from "lucide-react";

export default function SubscriptionPage() {
  const { t } = useTranslation();
  const [selected, setSelected] = useState("premium");

  const plans = [
    {
      id: "base",
      name: t("subscription.basePlan"),
      price: "₹1,499",
      period: t("subscription.month"),
      icon: Zap,
      color: "#3b82f6",
      popular: false,
      features: [
        { text: t("subscription.singleRobot"), icon: Bot },
        { text: t("subscription.realTimeTelemetry"), icon: BarChart3 },
        { text: t("subscription.basicAnalytics"), icon: BarChart3 },
        { text: t("subscription.wifiConnectivity"), icon: Wifi },
        { text: t("subscription.emailSupport"), icon: Headphones },
      ],
    },
    {
      id: "premium",
      name: t("subscription.premiumPlan"),
      price: "₹2,499",
      period: t("subscription.month"),
      icon: Crown,
      color: "#22c55e",
      popular: true,
      features: [
        { text: t("subscription.multiRobot"), icon: Bot },
        { text: t("subscription.advancedAnalytics"), icon: BarChart3 },
        { text: t("subscription.aiCrop"), icon: Sparkles },
        { text: t("subscription.cellularConnectivity"), icon: Wifi },
        { text: t("subscription.prioritySupport"), icon: Headphones },
        { text: t("subscription.dataEncryption"), icon: Shield },
      ],
    },
  ];

  return (
    <div className="page-container">
      <div className="text-center mb-8">
        <h1 className="text-xl font-bold text-white">
          {t("subscription.title")}
        </h1>
        <p className="text-xs text-slate-400 mt-1">
          {t("subscription.subtitle")}
        </p>
      </div>

      <div className="space-y-4">
        {plans.map((plan) => {
          const isSelected = selected === plan.id;
          const Icon = plan.icon;

          return (
            <button
              key={plan.id}
              onClick={() => setSelected(plan.id)}
              className={cn(
                "w-full glass-card p-5 text-left transition-all duration-300 active:scale-[0.98] relative overflow-hidden",
                isSelected && "border-green-500/40 shadow-glow",
              )}
            >
              {plan.popular && (
                <div className="absolute top-0 right-0 bg-green-500 text-navy-900 text-[10px] font-bold px-3 py-1 rounded-bl-xl">
                  {t("subscription.popular")}
                </div>
              )}
              <div className="flex items-center gap-3 mb-4">
                <style
                  dangerouslySetInnerHTML={{
                    __html: `.plan-bg-${plan.id} { background-color: ${plan.color}15; } .plan-text-${plan.id} { color: ${plan.color}; }`,
                  }}
                />
                <div
                  className={`w-11 h-11 rounded-xl flex items-center justify-center plan-bg-${plan.id}`}
                >
                  <Icon className={`w-5 h-5 plan-text-${plan.id}`} />
                </div>
                <div>
                  <h3 className="text-base font-bold text-white">
                    {plan.name}
                  </h3>
                  <div className="flex items-baseline gap-0.5">
                    <span className={`text-2xl font-bold plan-text-${plan.id}`}>
                      {plan.price}
                    </span>
                    <span className="text-xs text-slate-400">
                      {plan.period}
                    </span>
                  </div>
                </div>
              </div>
              <div className="space-y-2.5">
                {plan.features.map((f, i) => (
                  <div key={i} className="flex items-center gap-2.5">
                    <Check className="w-4 h-4 text-green-400 shrink-0" />
                    <span className="text-sm text-slate-300">{f.text}</span>
                  </div>
                ))}
              </div>
              <div className="mt-5">
                <div
                  className={cn(
                    "w-full py-3 rounded-xl text-center text-sm font-semibold transition-all",
                    isSelected
                      ? "bg-green-500 text-navy-900 shadow-glow"
                      : "bg-navy-700/50 text-slate-400",
                  )}
                >
                  {isSelected
                    ? t("subscription.selected")
                    : t("subscription.selectPlan")}
                </div>
              </div>
            </button>
          );
        })}
      </div>

      <button className="w-full btn-primary py-4 mt-6 text-base">
        {t("subscription.continueWith")}{" "}
        {plans.find((p) => p.id === selected)?.name}
      </button>
    </div>
  );
}
