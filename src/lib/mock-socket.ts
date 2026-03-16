"use client";

import { useEffect, useRef } from "react";
import { useRobotStore } from "@/store/useRobotStore";

function randomBetween(min: number, max: number) {
  return parseFloat((min + Math.random() * (max - min)).toFixed(1));
}

export function useMockTelemetry() {
  const updateTelemetry = useRobotStore((s) => s.updateTelemetry);
  const addLog = useRobotStore((s) => s.addLog);
  const addAlert = useRobotStore((s) => s.addAlert);
  const updateDeviceHealth = useRobotStore((s) => s.updateDeviceHealth);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);
  const tickRef = useRef(0);

  useEffect(() => {
    // Initial data push
    updateTelemetry({
      battery: 23.4,
      soilMoisture: 450,
      temperature: 32,
      humidity: 68,
      waterTankLevel: 72,
      obstacleDetected: false,
    });

    intervalRef.current = setInterval(() => {
      tickRef.current++;
      const obstacle = Math.random() > 0.92;
      const battery = randomBetween(20, 26);
      const soilMoisture = randomBetween(380, 520);
      const waterTankLevel = randomBetween(40, 95);
      const temperature = randomBetween(28, 38);

      updateTelemetry({
        battery,
        soilMoisture,
        temperature,
        humidity: randomBetween(55, 80),
        waterTankLevel,
        obstacleDetected: obstacle,
      });

      // Random log entries
      const chance = Math.random();
      if (chance < 0.12) {
        addLog("Soil moisture reading updated", "info");
      } else if (chance < 0.2) {
        addLog("Battery voltage check complete", "info");
      } else if (obstacle) {
        addLog("Obstacle detected — pausing navigation", "warning");
      } else if (chance < 0.28) {
        addLog("Watering cycle running", "success");
      }

      // Generate alerts based on thresholds
      if (battery < 21) {
        addAlert("Battery voltage critically low", "critical");
      }
      if (soilMoisture < 400) {
        addAlert("Low soil moisture detected", "warning");
      }
      if (waterTankLevel < 45) {
        addAlert("Water tank level is low", "warning");
      }
      if (obstacle) {
        addAlert("Obstacle detected on robot path", "critical");
      }

      // Update device health every 10 ticks
      if (tickRef.current % 5 === 0) {
        updateDeviceHealth({
          motorTemp: randomBetween(35, 55),
          dailyUsageHours: randomBetween(4, 10),
          sensorCalibration: randomBetween(88, 100),
          healthScore: randomBetween(80, 98),
        });
      }
    }, 2000);

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [updateTelemetry, addLog, addAlert, updateDeviceHealth]);
}
