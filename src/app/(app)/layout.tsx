"use client";

import BottomNav from "@/components/BottomNav";
import TelemetryProvider from "@/components/TelemetryProvider";
import InstallPrompt from "@/components/InstallPrompt";
import Chatbot from "@/components/Chatbot";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function AppLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <TelemetryProvider>
      <InstallPrompt />
      <Header />
      <main className="max-w-5xl mx-auto w-full flex-1">
        {children}
      </main>
      <Footer />
      <Chatbot />
      <BottomNav />
    </TelemetryProvider>
  );
}
