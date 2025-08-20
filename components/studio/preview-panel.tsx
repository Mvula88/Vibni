"use client"

import { useState } from "react"
import { Monitor, Tablet, Smartphone, RefreshCw, ExternalLink } from "lucide-react"
import { Button } from "@/components/ui/button"

interface PreviewPanelProps {
  activeProject: string | null
}

export function PreviewPanel({ activeProject }: PreviewPanelProps) {
  const [device, setDevice] = useState<"desktop" | "tablet" | "mobile">("desktop")

  const deviceWidths = {
    desktop: "100%",
    tablet: "768px",
    mobile: "375px"
  }

  return (
    <div className="flex-1 flex flex-col bg-gray-900 border-l border-white/10">
      <div className="flex items-center justify-between p-3 border-b border-white/10 bg-gray-800/50">
        <div className="flex items-center space-x-2">
          <Button
            variant={device === "desktop" ? "gradient" : "ghost"}
            size="icon"
            onClick={() => setDevice("desktop")}
            className="h-8 w-8"
          >
            <Monitor className="h-4 w-4" />
          </Button>
          <Button
            variant={device === "tablet" ? "gradient" : "ghost"}
            size="icon"
            onClick={() => setDevice("tablet")}
            className="h-8 w-8"
          >
            <Tablet className="h-4 w-4" />
          </Button>
          <Button
            variant={device === "mobile" ? "gradient" : "ghost"}
            size="icon"
            onClick={() => setDevice("mobile")}
            className="h-8 w-8"
          >
            <Smartphone className="h-4 w-4" />
          </Button>
        </div>

        <div className="flex-1 px-4">
          <div className="bg-gray-800 rounded-lg px-3 py-1.5 text-sm text-gray-400">
            localhost:3000
          </div>
        </div>

        <div className="flex items-center space-x-2">
          <Button variant="ghost" size="icon" className="h-8 w-8">
            <RefreshCw className="h-4 w-4" />
          </Button>
          <Button variant="ghost" size="icon" className="h-8 w-8">
            <ExternalLink className="h-4 w-4" />
          </Button>
        </div>
      </div>

      <div className="flex-1 bg-gray-950 overflow-auto p-4">
        <div 
          className="mx-auto bg-white rounded-lg shadow-2xl transition-all duration-300"
          style={{ width: deviceWidths[device], minHeight: "100%" }}
        >
          <iframe
            src="/"
            className="w-full h-full rounded-lg"
            style={{ minHeight: "600px" }}
            title="Preview"
          />
        </div>
      </div>
    </div>
  )
}