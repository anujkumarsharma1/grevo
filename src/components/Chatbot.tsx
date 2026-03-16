"use client";

import { useState, useRef, useEffect } from "react";
import { useRobotStore } from "@/store/useRobotStore";
import { useTranslation } from "@/lib/i18n";
import { MessageCircle, X, Send, Bot, Trash2 } from "lucide-react";
import { cn } from "@/lib/utils";

// Simulated response generator
function generateBotResponse(input: string, state: any): string {
  const lower = input.toLowerCase();

  if (lower.includes("battery") || lower.includes("charge")) {
    return `The current battery voltage is ${state.battery}V. ${
      state.battery < 22
        ? "⚠️ Battery is running low. Consider returning the robot to the charging station."
        : "Battery level is healthy."
    }`;
  }

  if (lower.includes("moisture") || lower.includes("soil")) {
    return `Soil moisture is at ${state.soilMoisture}. ${
      state.soilMoisture < 400
        ? "💧 Soil is dry — I recommend activating irrigation."
        : "Moisture levels are adequate for most crops."
    }`;
  }

  if (
    lower.includes("temperature") ||
    lower.includes("temp") ||
    lower.includes("hot")
  ) {
    return `Current temperature is ${state.temperature}°C. ${
      state.temperature > 35
        ? "🌡️ It's quite hot. Consider scheduling operations for cooler hours."
        : "Temperature is within optimal range for farming operations."
    }`;
  }

  if (lower.includes("humidity")) {
    return `Humidity is at ${state.humidity}%. ${
      state.humidity > 75
        ? "High humidity detected. Watch for potential fungal growth."
        : "Humidity levels are normal."
    }`;
  }

  if (
    lower.includes("water") ||
    lower.includes("tank") ||
    lower.includes("irrigation")
  ) {
    return `Water tank level is at ${state.waterTankLevel}%. ${
      state.waterTankLevel < 50
        ? "⚠️ Tank is running low. Refill soon to maintain irrigation schedule."
        : "Sufficient water available for operations."
    }`;
  }

  if (lower.includes("obstacle") || lower.includes("path")) {
    return state.obstacleDetected
      ? "⚠️ An obstacle is currently detected! The robot has paused navigation. Please check the field."
      : "✅ No obstacles detected. Path is clear for robot operations.";
  }

  if (
    lower.includes("status") ||
    lower.includes("how") ||
    lower.includes("health")
  ) {
    return `Robot Status:\n• Battery: ${state.battery}V\n• Soil Moisture: ${state.soilMoisture}\n• Temperature: ${state.temperature}°C\n• Water Tank: ${state.waterTankLevel}%\n• Connection: ${state.isConnected ? "Online" : "Offline"}\n• Obstacles: ${state.obstacleDetected ? "Detected" : "Clear"}`;
  }

  if (lower.includes("help") || lower.includes("what can you")) {
    return "I can help you with:\n• Robot status & sensor readings\n• Battery & charging info\n• Soil moisture & irrigation advice\n• Temperature & weather guidance\n• Obstacle detection alerts\n• Water tank monitoring\n\nJust ask me about any of these! 🌱";
  }

  if (
    lower.includes("hello") ||
    lower.includes("hi") ||
    lower.includes("namaste")
  ) {
    return "Hello, farmer! 👋 How can I assist you with your smart farming robot today?";
  }

  return "I can help with robot status, soil moisture, battery, temperature, water tank, and obstacle queries. Try asking about any sensor or robot status! 🤖🌾";
}

export default function Chatbot() {
  const { t } = useTranslation();
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const {
    chatMessages,
    addChatMessage,
    clearChat,
    battery,
    soilMoisture,
    temperature,
    humidity,
    waterTankLevel,
    obstacleDetected,
    isConnected,
  } = useRobotStore();
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [chatMessages]);

  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isOpen]);

  // Add greeting on first open
  useEffect(() => {
    if (isOpen && chatMessages.length === 0) {
      addChatMessage("bot", t("chatbot.greeting"));
    }
  }, [isOpen, chatMessages.length, addChatMessage, t]);

  const handleSend = () => {
    if (!input.trim()) return;
    const userMsg = input.trim();
    setInput("");
    addChatMessage("user", userMsg);

    // Simulate typing delay
    setTimeout(
      () => {
        const response = generateBotResponse(userMsg, {
          battery,
          soilMoisture,
          temperature,
          humidity,
          waterTankLevel,
          obstacleDetected,
          isConnected,
        });
        addChatMessage("bot", response);
      },
      600 + Math.random() * 800,
    );
  };

  return (
    <>
      {/* Floating Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        title={isOpen ? "Close chat" : "Open chat"}
        aria-label={isOpen ? "Close chat" : "Open chat"}
        className={cn(
          "fixed z-[60] w-14 h-14 rounded-full flex items-center justify-center transition-all duration-300 active:scale-90",
          "bg-gradient-to-br from-green-500 to-emerald-600 text-white shadow-lg shadow-green-500/30",
          isOpen ? "bottom-[340px] right-4" : "bottom-20 right-4",
        )}
      >
        {isOpen ? (
          <X className="w-6 h-6" />
        ) : (
          <MessageCircle className="w-6 h-6" />
        )}
      </button>

      {/* Chat Panel */}
      {isOpen && (
        <div className="fixed bottom-16 right-0 left-0 z-[55] mx-2 sm:left-auto sm:right-4 sm:w-96 h-[320px] flex flex-col bg-background border border-border rounded-xl shadow-float overflow-hidden animate-slide-up">
          {/* Header */}
          <div className="flex items-center justify-between px-4 py-3 border-b border-border bg-surface/90 backdrop-blur-md">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-emerald-500/15 flex items-center justify-center">
                <Bot className="w-4 h-4 text-emerald-500" />
              </div>
              <div>
                <p className="text-sm font-semibold text-foreground">
                  {t("chatbot.title")}
                </p>
                <p className="text-[10px] font-medium text-emerald-500">● Online</p>
              </div>
            </div>
            <button
              onClick={clearChat}
              title="Clear chat"
              aria-label="Clear chat"
              className="text-muted-foreground hover:text-foreground p-1 transition-colors"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>

          {/* Messages */}
          <div
            ref={scrollRef}
            className="flex-1 overflow-y-auto px-3 py-3 space-y-3"
          >
            {chatMessages.map((msg) => (
              <div
                key={msg.id}
                className={cn(
                  "flex",
                  msg.role === "user" ? "justify-end" : "justify-start",
                )}
              >
                <div
                  className={cn(
                    "max-w-[80%] px-3 py-2 rounded-2xl text-sm whitespace-pre-line shadow-sm",
                    msg.role === "user"
                      ? "bg-emerald-600 text-white rounded-br-md"
                      : "bg-surface text-foreground rounded-bl-md border border-border",
                  )}
                >
                  {msg.text}
                </div>
              </div>
            ))}
          </div>

          {/* Input */}
          <div className="px-3 py-2 border-t border-border bg-surface/90 backdrop-blur-md">
            <div className="flex items-center gap-2">
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleSend()}
                placeholder={t("chatbot.placeholder")}
                className="flex-1 bg-background text-sm text-foreground placeholder:text-muted-foreground px-3 py-2.5 rounded-xl border border-border focus:outline-none focus:ring-1 focus:ring-emerald-500/50 transition-all font-medium"
              />
              <button
                onClick={handleSend}
                title="Send message"
                aria-label="Send message"
                className="w-10 h-10 rounded-xl bg-emerald-500 text-white flex items-center justify-center active:scale-90 transition-transform shadow-sm"
              >
                <Send className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
