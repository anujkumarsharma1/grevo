"use client";

import { useMockTelemetry } from "@/lib/mock-socket";

export default function TelemetryProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  useMockTelemetry();
  return <>{children}</>;
}
