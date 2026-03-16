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

const typeConfig: Record<LogEntry["type"], { icon: any; color: string; bg: string }> = {
  info: { icon: Info, color: "text-blue-400", bg: "bg-blue-400/10" },
  warning: { icon: AlertTriangle, color: "text-amber-400", bg: "bg-amber-400/10" },
  error: { icon: XCircle, color: "text-red-400", bg: "bg-red-400/10" },
  success: { icon: CheckCircle2, color: "text-green-400", bg: "bg-green-400/10" },
};

function LogItem({ log }: { log: LogEntry }) {
  const cfg = typeConfig[log.type];
  const Icon = cfg.icon;
  const time = new Date(log.timestamp).toLocaleTimeString();

  return (
    <div className="flex items-start gap-3 py-3 border-b border-navy-700/30 last:border-0 animate-fade-in">
      <div className={cn("w-7 h-7 rounded-lg flex items-center justify-center shrink-0 mt-0.5", cfg.bg)}>
        <Icon className={cn("w-3.5 h-3.5", cfg.color)} />
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-sm text-slate-200 truncate">{log.message}</p>
        <p className="text-[10px] text-slate-500 mt-0.5">{time}</p>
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
    <div className="page-container">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h1 className="text-xl font-bold text-white">{t("logs.title")}</h1>
          <p className="text-xs text-slate-400 mt-0.5">{t("logs.subtitle")}</p>
        </div>
        <div className="flex items-center gap-1.5">
          <ScrollText className="w-4 h-4 text-slate-400" />
          <span className="text-xs text-slate-400">{logs.length}</span>
        </div>
      </div>

      <div className="flex items-center gap-2 mb-4">
        <button
          onClick={toggleLogsPaused}
          className={cn(
            "flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-medium transition-all active:scale-95",
            logsPaused ? "bg-green-500/10 text-green-400 border border-green-500/20" : "bg-navy-800 text-slate-300 border border-navy-700/50"
          )}
        >
          {logsPaused ? <Play className="w-3.5 h-3.5" /> : <Pause className="w-3.5 h-3.5" />}
          {logsPaused ? t("logs.resume") : t("logs.pause")}
        </button>
        <button onClick={exportLogs} className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-medium bg-navy-800 text-slate-300 border border-navy-700/50 transition-all active:scale-95">
          <Download className="w-3.5 h-3.5" />
          {t("logs.export")}
        </button>
        <button onClick={clearLogs} className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-medium bg-navy-800 text-red-400 border border-navy-700/50 transition-all active:scale-95">
          <Trash2 className="w-3.5 h-3.5" />
          {t("logs.clear")}
        </button>
      </div>

      {logsPaused && (
        <div className="glass-card p-3 mb-4 flex items-center gap-2 border-amber-400/20 animate-fade-in">
          <Pause className="w-4 h-4 text-amber-400" />
          <span className="text-xs text-amber-300">{t("logs.paused")}</span>
        </div>
      )}

      <div className="glass-card px-4 py-1 max-h-[calc(100vh-280px)] overflow-y-auto">
        {logs.length === 0 ? (
          <div className="py-12 text-center">
            <ScrollText className="w-10 h-10 text-slate-600 mx-auto mb-3" />
            <p className="text-sm text-slate-500">{t("logs.empty")}</p>
          </div>
        ) : (
          logs.map((log) => <LogItem key={log.id} log={log} />)
        )}
      </div>
    </div>
  );
}
