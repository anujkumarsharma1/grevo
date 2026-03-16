import React from "react"
import { Sparkles, Bell } from "lucide-react"

export default function Header() {
  return (
    <header className="sticky top-0 z-40 w-full glass border-b border-border">
      <div className="flex h-14 items-center px-4 max-w-5xl mx-auto justify-between">
        <div className="flex items-center gap-2 font-semibold tracking-tight text-foreground">
          <Sparkles className="h-5 w-5 text-emerald-500" />
          <span>GREVO</span>
        </div>
        <div className="flex items-center gap-4">
          <button className="text-muted-foreground hover:text-foreground transition-colors">
            <Bell className="h-5 w-5" />
          </button>
        </div>
      </div>
    </header>
  )
}
