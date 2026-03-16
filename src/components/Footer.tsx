import { useTranslation } from "@/lib/i18n";
import { Leaf } from "lucide-react";
import Link from "next/link";

export default function Footer() {
  const { t } = useTranslation();
  
  return (
    <footer className="w-full border-t border-border mt-12 mb-20 md:mb-8 bg-surface/50 backdrop-blur-md">
      <div className="max-w-5xl mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex flex-col items-center md:items-start gap-1">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-emerald-500/10 flex items-center justify-center">
                <Leaf className="w-5 h-5 text-emerald-500" />
              </div>
              <span className="font-bold tracking-tight text-foreground">GREVO</span>
            </div>
            <p className="text-xs text-muted-foreground font-medium mt-1">
              Smart Farming Robot Control
            </p>
          </div>
          
          <div className="flex items-center gap-6 mt-4 md:mt-0">
            <Link href="/settings" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
              {t("nav.settings")}
            </Link>
            <Link href="/device-health" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
              Health
            </Link>
            <Link href="/subscription" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
              PRO
            </Link>
          </div>
        </div>
        
        <div className="border-t border-border mt-6 pt-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs font-medium text-muted-foreground">
            &copy; {new Date().getFullYear()} GREVO INC. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <span className="text-xs font-medium text-muted-foreground hover:text-foreground cursor-pointer transition-colors">Privacy Policy</span>
            <span className="text-xs font-medium text-muted-foreground hover:text-foreground cursor-pointer transition-colors">Terms of Service</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
