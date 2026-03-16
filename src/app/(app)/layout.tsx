"use client";

import BottomNav from "@/components/BottomNav";
import TelemetryProvider from "@/components/TelemetryProvider";
import InstallPrompt from "@/components/InstallPrompt";
import Chatbot from "@/components/Chatbot";

export default function AppLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <TelemetryProvider>
      <InstallPrompt />
      <main className="max-w-lg mx-auto">
        {children}
      </main>
      <Chatbot />
      <BottomNav />
    </TelemetryProvider>
  );
}
