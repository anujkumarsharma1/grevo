"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import { useTranslation } from "@/lib/i18n";
import { useRobotStore } from "@/store/useRobotStore";
import { MapPin, Layers, Navigation } from "lucide-react";
import { cn } from "@/lib/utils";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface Zone {
  id: string;
  name: string;
  color: string;
  x: number;
  y: number;
  w: number;
  h: number;
}

const defaultZones: Zone[] = [
  {
    id: "z1",
    name: "Irrigation Zone A",
    color: "#3b82f6",
    x: 40,
    y: 60,
    w: 120,
    h: 100,
  },
  {
    id: "z2",
    name: "Crop Zone B",
    color: "#10b981",
    x: 200,
    y: 80,
    w: 100,
    h: 140,
  },
  {
    id: "z3",
    name: "Rest Zone",
    color: "#f59e0b",
    x: 100,
    y: 200,
    w: 80,
    h: 60,
  },
];

export default function FarmMapPage() {
  const { t } = useTranslation();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [zones] = useState<Zone[]>(defaultZones);
  const [robotPos, setRobotPos] = useState({ x: 160, y: 150 });
  const [selectedZone, setSelectedZone] = useState<string | null>(null);
  const [coverage] = useState(67);
  const isConnected = useRobotStore((s) => s.isConnected);

  // Simulate robot movement
  useEffect(() => {
    const interval = setInterval(() => {
      setRobotPos((prev) => ({
        x: prev.x + (Math.random() - 0.5) * 10,
        y: prev.y + (Math.random() - 0.5) * 10,
      }));
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  const drawCanvas = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dpr = window.devicePixelRatio || 1;
    const rect = canvas.getBoundingClientRect();
    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;
    ctx.scale(dpr, dpr);

    // Get CSS variables for colors
    const surfaceColor = "var(--surface)";
    const borderColor = "var(--border)";

    // Background — farm grid
    ctx.fillStyle = surfaceColor;
    ctx.fillRect(0, 0, rect.width, rect.height);

    // Grid lines
    ctx.strokeStyle = borderColor;
    ctx.lineWidth = 0.5;
    for (let x = 0; x < rect.width; x += 20) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, rect.height);
      ctx.stroke();
    }
    for (let y = 0; y < rect.height; y += 20) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(rect.width, y);
      ctx.stroke();
    }

    // Farm boundary
    ctx.strokeStyle = "rgba(16, 185, 129, 0.3)";
    ctx.lineWidth = 2;
    ctx.setLineDash([6, 4]);
    ctx.strokeRect(20, 30, rect.width - 40, rect.height - 60);
    ctx.setLineDash([]);

    // Zones
    zones.forEach((zone) => {
      const isSelected = selectedZone === zone.id;
      ctx.fillStyle = zone.color + "15";
      ctx.fillRect(zone.x, zone.y, zone.w, zone.h);
      ctx.strokeStyle = isSelected ? zone.color : zone.color + "40";
      ctx.lineWidth = isSelected ? 2 : 1;
      ctx.strokeRect(zone.x, zone.y, zone.w, zone.h);

      // Zone label
      ctx.fillStyle = zone.color;
      ctx.font = "600 10px Inter, sans-serif";
      ctx.fillText(zone.name, zone.x + 6, zone.y + 16);
    });

    // Robot path trail
    ctx.strokeStyle = "rgba(16, 185, 129, 0.4)";
    ctx.lineWidth = 2;
    ctx.setLineDash([3, 3]);
    ctx.beginPath();
    ctx.moveTo(60, 80);
    ctx.lineTo(120, 120);
    ctx.lineTo(robotPos.x, robotPos.y);
    ctx.stroke();
    ctx.setLineDash([]);

    // Robot dot
    ctx.beginPath();
    ctx.arc(robotPos.x, robotPos.y, 8, 0, Math.PI * 2);
    ctx.fillStyle = isConnected ? "#10b981" : "#ef4444";
    ctx.fill();
    ctx.beginPath();
    ctx.arc(robotPos.x, robotPos.y, 12, 0, Math.PI * 2);
    ctx.strokeStyle = isConnected ? "rgba(16, 185, 129, 0.2)" : "rgba(239, 68, 68, 0.2)";
    ctx.lineWidth = 2;
    ctx.stroke();

    // Robot label
    ctx.fillStyle = "#10b981";
    ctx.font = "bold 9px Inter, sans-serif";
    ctx.fillText("ROBOT", robotPos.x - 16, robotPos.y - 16);
  }, [zones, robotPos, selectedZone, isConnected]);

  useEffect(() => {
    drawCanvas();
  }, [drawCanvas]);

  const handleCanvasClick = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const clicked = zones.find(
      (z) => x >= z.x && x <= z.x + z.w && y >= z.y && y <= z.y + z.h,
    );
    setSelectedZone(clicked ? clicked.id : null);
  };

  return (
    <div className="page-container flex flex-col gap-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-foreground">{t("farmMap.title")}</h1>
          <p className="text-sm text-muted-foreground mt-1">
            {t("farmMap.subtitle")}
          </p>
        </div>
        <Badge variant="outline" className="gap-1.5 h-7 px-2.5 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20">
          <Navigation className="w-3.5 h-3.5" />
          {t("farmMap.coverage")}: {coverage}%
        </Badge>
      </div>

      {/* Map Canvas */}
      <Card className="overflow-hidden animate-fade-in shadow-subtle p-0 border border-border">
        <canvas
          ref={canvasRef}
          onClick={handleCanvasClick}
          className="w-full h-[300px] cursor-crosshair touch-none block"
        />
      </Card>

      {/* Robot Position */}
      <Card className="p-4 flex items-center justify-between animate-fade-in shadow-subtle">
        <div className="flex items-center gap-2.5">
          <div className="p-1.5 rounded-md bg-emerald-500/10">
            <MapPin className="w-4 h-4 text-emerald-500" />
          </div>
          <span className="text-sm font-semibold tracking-tight text-foreground">
            {t("farmMap.robotPosition")}
          </span>
        </div>
        <span className="text-xs font-mono font-medium text-emerald-500 bg-emerald-500/10 px-2.5 py-1 rounded-md">
          {robotPos.x.toFixed(0)}, {robotPos.y.toFixed(0)}
        </span>
      </Card>

      <section>
        {/* Zone Legend */}
        <h2 className="section-title flex items-center gap-2 mb-3">
          <Layers className="w-4 h-4 text-muted-foreground" />
          {t("farmMap.zones")}
        </h2>
        <div className="space-y-3">
          {zones.map((zone) => {
            return (
              <button
                key={zone.id}
                onClick={() =>
                  setSelectedZone(zone.id === selectedZone ? null : zone.id)
                }
                className={cn(
                  "w-full bg-surface border rounded-xl p-3 flex items-center gap-4 transition-all active:scale-[0.98]",
                  selectedZone === zone.id ? "border-emerald-500 shadow-sm ring-1 ring-emerald-500/20" : "border-border hover:bg-surface-hover hover:border-muted-foreground/30",
                )}
              >
                <style
                  dangerouslySetInnerHTML={{
                    __html: `.zone-${zone.id} { background-color: ${zone.color}; }`,
                  }}
                />
                <div className={`w-3.5 h-3.5 rounded-sm zone-${zone.id} shadow-sm`} />
                <span className="text-sm font-medium text-foreground flex-1 flex justify-start">
                  {zone.name}
                </span>
                <span className="text-[10px] font-mono font-medium text-muted-foreground bg-muted px-2 py-0.5 rounded">
                  {zone.w}×{zone.h}m
                </span>
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
}
