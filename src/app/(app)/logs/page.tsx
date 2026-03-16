"use client";

import { useRobotStore, LogEntry } from "@/store/useRobotStore";
import { useTranslation } from "@/lib/i18n";
import {
  Pause,
  Play,
  Download,
  Trash2,
  Info,
  AlertTriangle,
  XCircle,
  CheckCircle2,
  ScrollText,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const typeConfig: Record<LogEntry["type"], { icon: any; color: string; bg: string }> = {
  info: { icon: Info, color: "text-blue-500", bg: "bg-blue-500/10" },
  warning: { icon: AlertTriangle, color: "text-amber-500", bg: "bg-amber-500/10" },
  error: { icon: XCircle, color: "text-destructive", bg: "bg-destructive/10" },
  success: { icon: CheckCircle2, color: "text-emerald-500", bg: "bg-emerald-500/10" },
};

function LogItem({ log }: { log: LogEntry }) {
  const cfg = typeConfig[log.type];
  const Icon = cfg.icon;
  const time = new Date(log.timestamp).toLocaleTimeString();

  return (
    <div className="flex items-start gap-3 py-3 border-b border-border last:border-0 animate-fade-in">
      <div className={cn("w-7 h-7 rounded-md flex items-center justify-center shrink-0 mt-0.5", cfg.bg)}>
        <Icon className={cn("w-3.5 h-3.5", cfg.color)} />
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-sm text-foreground font-medium truncate">{log.message}</p>
        <p className="text-[10px] text-muted-foreground mt-0.5 font-medium">{time}</p>
      </div>
    </div>
  );
}

export default function LogsPage() {
  const { t } = useTranslation();
  const { logs, logsPaused, toggleLogsPaused, clearLogs } = useRobotStore();

  const exportLogs = () => {
    const text = logs
      .map((l) => `[${l.type.toUpperCase()}] ${new Date(l.timestamp).toLocaleString()} — ${l.message}`)
      .join("\n");
    const blob = new Blob([text], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `grevo-logs-${Date.now()}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="page-container flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-foreground">{t("logs.title")}</h1>
          <p className="text-sm text-muted-foreground mt-1">{t("logs.subtitle")}</p>
        </div>
        <div className="flex items-center gap-1.5 bg-muted px-2.5 py-1 rounded-full">
          <ScrollText className="w-4 h-4 text-muted-foreground" />
          <span className="text-xs font-medium text-muted-foreground">{logs.length}</span>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <Button
          variant={logsPaused ? "default" : "outline"}
          size="sm"
          onClick={toggleLogsPaused}
          className={cn("gap-1.5 h-8 font-medium", logsPaused && "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 hover:bg-emerald-500/20")}
        >
          {logsPaused ? <Play className="w-3.5 h-3.5" /> : <Pause className="w-3.5 h-3.5" />}
          {logsPaused ? t("logs.resume") : t("logs.pause")}
        </Button>
        <Button variant="outline" size="sm" onClick={exportLogs} className="gap-1.5 h-8 font-medium">
          <Download className="w-3.5 h-3.5" />
          {t("logs.export")}
        </Button>
        <Button variant="outline" size="sm" onClick={clearLogs} className="gap-1.5 h-8 font-medium text-destructive hover:text-destructive hover:bg-destructive/10">
          <Trash2 className="w-3.5 h-3.5" />
          {t("logs.clear")}
        </Button>
      </div>

      {logsPaused && (
        <Card className="p-3 flex items-center gap-2 border-amber-500/20 bg-amber-500/5 animate-fade-in shadow-subtle">
          <Pause className="w-4 h-4 text-amber-500" />
          <span className="text-xs font-medium text-amber-500">{t("logs.paused")}</span>
        </Card>
      )}

      <Card className="px-4 py-1 max-h-[calc(100vh-280px)] overflow-y-auto shadow-subtle">
        {logs.length === 0 ? (
          <div className="py-12 text-center">
            <ScrollText className="w-10 h-10 text-muted-foreground/50 mx-auto mb-3" />
            <p className="text-sm font-medium text-muted-foreground">{t("logs.empty")}</p>
          </div>
        ) : (
          logs.map((log) => <LogItem key={log.id} log={log} />)
        )}
      </Card>
    </div>
  );
}
