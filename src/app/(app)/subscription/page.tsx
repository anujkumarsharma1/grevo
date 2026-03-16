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
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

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
      color: "#10b981",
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
    <div className="page-container flex flex-col gap-6">
      <div className="text-center pt-2 pb-4">
        <h1 className="text-3xl font-bold tracking-tight text-foreground">
          {t("subscription.title")}
        </h1>
        <p className="text-sm font-medium text-muted-foreground mt-2 max-w-sm mx-auto">
          {t("subscription.subtitle")}
        </p>
      </div>

      <div className="space-y-6">
        {plans.map((plan) => {
          const isSelected = selected === plan.id;
          const Icon = plan.icon;

          return (
            <Card
              key={plan.id}
              role="button"
              tabIndex={0}
              onClick={() => setSelected(plan.id)}
              className={cn(
                "w-full p-5 text-left transition-all duration-300 active:scale-[0.98] relative overflow-hidden cursor-pointer",
                isSelected ? "border-emerald-500 ring-1 ring-emerald-500/50 shadow-md transform scale-[1.02]" : "hover:border-muted-foreground/30",
              )}
            >
              {plan.popular && (
                <div className="absolute top-0 right-0 bg-emerald-500 text-white text-[10px] font-bold tracking-wider uppercase px-3 py-1 rounded-bl-xl shadow-sm">
                  {t("subscription.popular")}
                </div>
              )}
              <div className="flex items-center gap-4 mb-5">
                <style
                  dangerouslySetInnerHTML={{
                    __html: `.plan-bg-${plan.id} { background-color: ${plan.color}15; } .plan-text-${plan.id} { color: ${plan.color}; }`,
                  }}
                />
                <div
                  className={`w-12 h-12 rounded-xl flex items-center justify-center plan-bg-${plan.id}`}
                >
                  <Icon className={`w-6 h-6 plan-text-${plan.id}`} />
                </div>
                <div>
                  <h3 className="text-lg font-bold tracking-tight text-foreground">
                    {plan.name}
                  </h3>
                  <div className="flex items-baseline gap-1 mt-0.5">
                    <span className={`text-2xl font-bold plan-text-${plan.id}`}>
                      {plan.price}
                    </span>
                    <span className="text-xs font-semibold text-muted-foreground">
                      {plan.period}
                    </span>
                  </div>
                </div>
              </div>
              
              <div className="space-y-3 mb-6 bg-muted/30 p-4 rounded-xl">
                {plan.features.map((f, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <Check className="w-4 h-4 text-emerald-500 shrink-0" />
                    <span className="text-sm font-medium text-foreground">{f.text}</span>
                  </div>
                ))}
              </div>

              <div>
                <div
                  className={cn(
                    "w-full py-3 rounded-xl text-center text-sm font-bold transition-all",
                    isSelected
                      ? "bg-emerald-500 text-white shadow-sm"
                      : "bg-muted text-muted-foreground group-hover:bg-muted/80",
                  )}
                >
                  {isSelected
                    ? t("subscription.selected")
                    : t("subscription.selectPlan")}
                </div>
              </div>
            </Card>
          );
        })}
      </div>

      <div className="mt-4 pb-8">
        <Button size="lg" className="w-full text-base font-bold shadow-sm h-14">
          {t("subscription.continueWith")}{" "}
          {plans.find((p) => p.id === selected)?.name}
        </Button>
      </div>
    </div>
  );
}
