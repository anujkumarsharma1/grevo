import { create } from "zustand";

// ─── Types ───────────────────────────────────────────────────────────────────

export interface LogEntry {
  id: string;
  timestamp: string;
  message: string;
  type: "info" | "warning" | "error" | "success";
}

export interface TelemetrySnapshot {
  timestamp: string;
  battery: number;
  soilMoisture: number;
  temperature: number;
  humidity: number;
}

export interface AutomationRule {
  id: string;
  sensor: "soilMoisture" | "temperature" | "humidity" | "battery";
  operator: "lt" | "gt";
  threshold: number;
  action: "water" | "weed" | "seed" | "stop";
  enabled: boolean;
}

export interface Alert {
  id: string;
  timestamp: string;
  message: string;
  severity: "critical" | "warning" | "info";
  dismissed: boolean;
}

export interface ChatMessage {
  id: string;
  role: "user" | "bot";
  text: string;
  timestamp: string;
}

export interface DeviceHealth {
  motorTemp: number;
  batteryCycles: number;
  maxBatteryCycles: number;
  dailyUsageHours: number;
  maxDailyHours: number;
  sensorCalibration: number; // 0-100%
  healthScore: number; // 0-100
}

// ─── State Interface ─────────────────────────────────────────────────────────

interface RobotState {
  // Connection
  isConnected: boolean;
  setConnected: (v: boolean) => void;

  // Telemetry
  battery: number;
  soilMoisture: number;
  temperature: number;
  humidity: number;
  waterTankLevel: number;
  obstacleDetected: boolean;

  // Activity
  plantsWatered: number;
  weedsRemoved: number;
  hoursActive: number;

  // Speed
  speedMode: "slow" | "normal" | "fast";
  setSpeedMode: (m: "slow" | "normal" | "fast") => void;

  // History
  telemetryHistory: TelemetrySnapshot[];

  // Logs
  logs: LogEntry[];
  logsPaused: boolean;
  toggleLogsPaused: () => void;
  addLog: (message: string, type?: LogEntry["type"]) => void;
  clearLogs: () => void;

  // Settings
  language: string;
  setLanguage: (l: string) => void;

  // Auth
  isAuthenticated: boolean;
  user: { name: string; email: string } | null;
  login: (name: string, email: string, password: string) => boolean;
  logout: () => void;

  // Telemetry update
  updateTelemetry: (
    data: Partial<{
      battery: number;
      soilMoisture: number;
      temperature: number;
      humidity: number;
      waterTankLevel: number;
      obstacleDetected: boolean;
    }>,
  ) => void;

  // Automation
  automationRules: AutomationRule[];
  addAutomationRule: (rule: Omit<AutomationRule, "id">) => void;
  toggleAutomationRule: (id: string) => void;
  deleteAutomationRule: (id: string) => void;

  // Alerts
  alerts: Alert[];
  addAlert: (message: string, severity: Alert["severity"]) => void;
  dismissAlert: (id: string) => void;
  clearAlerts: () => void;

  // Device Health
  deviceHealth: DeviceHealth;
  updateDeviceHealth: (data: Partial<DeviceHealth>) => void;

  // Chatbot
  chatMessages: ChatMessage[];
  addChatMessage: (role: "user" | "bot", text: string) => void;
  clearChat: () => void;
}

// ─── Counters ────────────────────────────────────────────────────────────────

let logCounter = 0;
let ruleCounter = 0;
let alertCounter = 0;
let chatCounter = 0;

// ─── Initial Data ────────────────────────────────────────────────────────────

const initialLogs: LogEntry[] = [
  {
    id: "l0",
    timestamp: new Date().toISOString(),
    message: "System initialized",
    type: "info",
  },
  {
    id: "l1",
    timestamp: new Date().toISOString(),
    message: "Connected to robot",
    type: "success",
  },
  {
    id: "l2",
    timestamp: new Date().toISOString(),
    message: "Sensor calibration complete",
    type: "info",
  },
];

const defaultDeviceHealth: DeviceHealth = {
  motorTemp: 42,
  batteryCycles: 287,
  maxBatteryCycles: 500,
  dailyUsageHours: 6.5,
  maxDailyHours: 12,
  sensorCalibration: 94,
  healthScore: 87,
};

const defaultRules: AutomationRule[] = [
  {
    id: "r0",
    sensor: "soilMoisture",
    operator: "lt",
    threshold: 400,
    action: "water",
    enabled: true,
  },
  {
    id: "r1",
    sensor: "temperature",
    operator: "gt",
    threshold: 38,
    action: "stop",
    enabled: false,
  },
];

// ─── Helper ──────────────────────────────────────────────────────────────────

function getPersistedLanguage(): string {
  if (typeof window !== "undefined") {
    return localStorage.getItem("grevo_language") || "en";
  }
  return "en";
}

function getPersistedAuth(): boolean {
  if (typeof window !== "undefined") {
    return !!localStorage.getItem("grevo_token");
  }
  return false;
}

function getPersistedUser(): { name: string; email: string } | null {
  if (typeof window !== "undefined") {
    const userStr = localStorage.getItem("grevo_user");
    if (userStr) {
      try {
        return JSON.parse(userStr);
      } catch {
        return null;
      }
    }
  }
  return null;
}

// ─── Store ───────────────────────────────────────────────────────────────────

export const useRobotStore = create<RobotState>((set, get) => ({
  // Connection
  isConnected: true,
  setConnected: (v) => set({ isConnected: v }),

  // Telemetry
  battery: 23.4,
  soilMoisture: 450,
  temperature: 32,
  humidity: 68,
  waterTankLevel: 72,
  obstacleDetected: false,

  // Activity
  plantsWatered: 47,
  weedsRemoved: 23,
  hoursActive: 6.5,

  // Speed
  speedMode: "normal",
  setSpeedMode: (m) => set({ speedMode: m }),

  // History
  telemetryHistory: [],

  // Logs
  logs: initialLogs,
  logsPaused: false,
  toggleLogsPaused: () => set((s) => ({ logsPaused: !s.logsPaused })),
  addLog: (message, type = "info") => {
    if (get().logsPaused) return;
    const entry: LogEntry = {
      id: `l${++logCounter}`,
      timestamp: new Date().toISOString(),
      message,
      type,
    };
    set((s) => ({ logs: [entry, ...s.logs].slice(0, 200) }));
  },
  clearLogs: () => set({ logs: [] }),

  // Settings
  language: getPersistedLanguage(),
  setLanguage: (l) => {
    if (typeof window !== "undefined") {
      localStorage.setItem("grevo_language", l);
    }
    set({ language: l });
  },

  // Auth
  isAuthenticated: getPersistedAuth(),
  user: getPersistedUser(),
  login: (name, email, password) => {
    if (name && email && password) {
      const token = btoa(`${email}:${Date.now()}`);
      if (typeof window !== "undefined") {
        localStorage.setItem("grevo_token", token);
        localStorage.setItem("grevo_user", JSON.stringify({ name, email }));
      }
      set({ isAuthenticated: true, user: { name, email } });
      return true;
    }
    return false;
  },
  logout: () => {
    if (typeof window !== "undefined") {
      localStorage.removeItem("grevo_token");
      localStorage.removeItem("grevo_user");
    }
    set({ isAuthenticated: false, user: null });
  },

  // Telemetry update
  updateTelemetry: (data) => {
    set((s) => {
      const newState = { ...s, ...data };
      const snapshot: TelemetrySnapshot = {
        timestamp: new Date().toLocaleTimeString(),
        battery: newState.battery,
        soilMoisture: newState.soilMoisture,
        temperature: newState.temperature,
        humidity: newState.humidity,
      };
      return {
        ...data,
        telemetryHistory: [...s.telemetryHistory, snapshot].slice(-30),
      };
    });
  },

  // Automation
  automationRules: defaultRules,
  addAutomationRule: (rule) => {
    const newRule: AutomationRule = { ...rule, id: `r${++ruleCounter}` };
    set((s) => ({ automationRules: [...s.automationRules, newRule] }));
  },
  toggleAutomationRule: (id) => {
    set((s) => ({
      automationRules: s.automationRules.map((r) =>
        r.id === id ? { ...r, enabled: !r.enabled } : r,
      ),
    }));
  },
  deleteAutomationRule: (id) => {
    set((s) => ({
      automationRules: s.automationRules.filter((r) => r.id !== id),
    }));
  },

  // Alerts
  alerts: [],
  addAlert: (message, severity) => {
    const alert: Alert = {
      id: `a${++alertCounter}`,
      timestamp: new Date().toISOString(),
      message,
      severity,
      dismissed: false,
    };
    set((s) => ({ alerts: [alert, ...s.alerts].slice(0, 50) }));
  },
  dismissAlert: (id) => {
    set((s) => ({
      alerts: s.alerts.map((a) =>
        a.id === id ? { ...a, dismissed: true } : a,
      ),
    }));
  },
  clearAlerts: () => set({ alerts: [] }),

  // Device Health
  deviceHealth: defaultDeviceHealth,
  updateDeviceHealth: (data) => {
    set((s) => ({ deviceHealth: { ...s.deviceHealth, ...data } }));
  },

  // Chatbot
  chatMessages: [],
  addChatMessage: (role, text) => {
    const msg: ChatMessage = {
      id: `c${++chatCounter}`,
      role,
      text,
      timestamp: new Date().toISOString(),
    };
    set((s) => ({ chatMessages: [...s.chatMessages, msg] }));
  },
  clearChat: () => set({ chatMessages: [] }),
}));
