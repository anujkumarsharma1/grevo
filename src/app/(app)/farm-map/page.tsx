"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import { useTranslation } from "@/lib/i18n";
import { useRobotStore } from "@/store/useRobotStore";
import { MapPin, Layers, Navigation } from "lucide-react";
import { cn } from "@/lib/utils";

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
    color: "#22c55e",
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

    // Background — farm grid
    ctx.fillStyle = "#111827";
    ctx.fillRect(0, 0, rect.width, rect.height);

    // Grid lines
    ctx.strokeStyle = "#1f2937";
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
    ctx.strokeStyle = "#22c55e44";
    ctx.lineWidth = 2;
    ctx.setLineDash([6, 4]);
    ctx.strokeRect(20, 30, rect.width - 40, rect.height - 60);
    ctx.setLineDash([]);

    // Zones
    zones.forEach((zone) => {
      const isSelected = selectedZone === zone.id;
      ctx.fillStyle = zone.color + "20";
      ctx.fillRect(zone.x, zone.y, zone.w, zone.h);
      ctx.strokeStyle = isSelected ? zone.color : zone.color + "60";
      ctx.lineWidth = isSelected ? 2 : 1;
      ctx.strokeRect(zone.x, zone.y, zone.w, zone.h);

      // Zone label
      ctx.fillStyle = zone.color + "cc";
      ctx.font = "10px Inter, sans-serif";
      ctx.fillText(zone.name, zone.x + 4, zone.y + 14);
    });

    // Robot path trail
    ctx.strokeStyle = "#22c55e40";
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
    ctx.fillStyle = isConnected ? "#22c55e" : "#ef4444";
    ctx.fill();
    ctx.beginPath();
    ctx.arc(robotPos.x, robotPos.y, 12, 0, Math.PI * 2);
    ctx.strokeStyle = isConnected ? "#22c55e40" : "#ef444440";
    ctx.lineWidth = 2;
    ctx.stroke();

    // Robot label
    ctx.fillStyle = "#22c55e";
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
    <div className="page-container">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div>
          <h1 className="text-xl font-bold text-white">{t("farmMap.title")}</h1>
          <p className="text-xs text-slate-400 mt-0.5">
            {t("farmMap.subtitle")}
          </p>
        </div>
        <div className="flex items-center gap-1.5">
          <Navigation className="w-4 h-4 text-green-400" />
          <span className="text-xs text-green-400 font-medium">
            {t("farmMap.coverage")}: {coverage}%
          </span>
        </div>
      </div>

      {/* Map Canvas */}
      <div className="glass-card overflow-hidden mb-4 animate-fade-in">
        <canvas
          ref={canvasRef}
          onClick={handleCanvasClick}
          className="w-full h-[300px] cursor-crosshair touch-none"
        />
      </div>

      {/* Robot Position */}
      <div className="glass-card p-3 mb-4 flex items-center justify-between animate-fade-in">
        <div className="flex items-center gap-2">
          <MapPin className="w-4 h-4 text-green-400" />
          <span className="text-sm text-slate-300">
            {t("farmMap.robotPosition")}
          </span>
        </div>
        <span className="text-xs font-mono text-green-400">
          X: {robotPos.x.toFixed(0)} Y: {robotPos.y.toFixed(0)}
        </span>
      </div>

      {/* Zone Legend */}
      <h2 className="section-title flex items-center gap-2">
        <Layers className="w-4 h-4 text-blue-400" />
        {t("farmMap.zones")}
      </h2>
      <div className="space-y-2">
        {zones.map((zone) => {
          return (
            <button
              key={zone.id}
              onClick={() =>
                setSelectedZone(zone.id === selectedZone ? null : zone.id)
              }
              className={cn(
                "w-full glass-card p-3 flex items-center gap-3 transition-all active:scale-[0.98]",
                selectedZone === zone.id && "border-green-500/30 shadow-glow",
              )}
            >
              <style
                dangerouslySetInnerHTML={{
                  __html: `.zone-${zone.id} { background-color: ${zone.color}; }`,
                }}
              />
              <div className={`w-4 h-4 rounded zone-${zone.id}`} />
              <span className="text-sm text-slate-300 flex-1 text-left">
                {zone.name}
              </span>
              <span className="text-[10px] text-slate-500">
                {zone.w}×{zone.h}m
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
