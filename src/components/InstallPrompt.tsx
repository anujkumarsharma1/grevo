"use client";

import { useEffect, useState } from "react";

export default function InstallPrompt() {
  const [deferredPrompt, setDeferredPrompt] = useState<any>(null);
  const [showBanner, setShowBanner] = useState(false);

  useEffect(() => {
    const handler = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e);
      setShowBanner(true);
    };
    window.addEventListener("beforeinstallprompt", handler);
    return () => window.removeEventListener("beforeinstallprompt", handler);
  }, []);

  const handleInstall = async () => {
    if (!deferredPrompt) return;
    deferredPrompt.prompt();
    await deferredPrompt.userChoice;
    setDeferredPrompt(null);
    setShowBanner(false);
  };

  if (!showBanner) return null;

  return (
    <div className="fixed top-0 left-0 right-0 z-[100] p-3 bg-neon-green/10 backdrop-blur-xl border-b border-neon-green/20 animate-slide-up">
      <div className="flex items-center justify-between max-w-lg mx-auto">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-neon-green/20 flex items-center justify-center">
            <span className="text-neon-green text-sm">📱</span>
          </div>
          <div>
            <p className="text-sm font-medium text-slate-200">Install GREVO</p>
            <p className="text-xs text-slate-400">Add to home screen</p>
          </div>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => setShowBanner(false)}
            className="text-xs text-slate-400 px-3 py-1.5 rounded-lg hover:bg-navy-700"
          >
            Later
          </button>
          <button onClick={handleInstall} className="btn-primary text-xs !px-4 !py-1.5">
            Install
          </button>
        </div>
      </div>
    </div>
  );
}
