"use client"

import { useState } from "react"
import { 
  Search, 
  Play, 
  Square, 
  Terminal, 
  Bug, 
  Sparkles,
  Settings,
  HelpCircle
} from "lucide-react"
import { Button } from "@/components/ui/button"

interface CommandBarProps {
  onToggleAI: () => void
}

export function CommandBar({ onToggleAI }: CommandBarProps) {
  const [isRunning, setIsRunning] = useState(false)

  const handleRunStop = () => {
    setIsRunning(!isRunning)
  }

  return (
    <div className="flex items-center justify-between px-4 py-2 bg-gray-800 border-b border-white/10">
      <div className="flex items-center space-x-2">
        <Button
          variant={isRunning ? "destructive" : "gradient"}
          size="sm"
          onClick={handleRunStop}
          className="px-4"
        >
          {isRunning ? (
            <>
              <Square className="h-4 w-4 mr-2" />
              Stop
            </>
          ) : (
            <>
              <Play className="h-4 w-4 mr-2" />
              Run
            </>
          )}
        </Button>

        <Button variant="ghost" size="sm">
          <Terminal className="h-4 w-4 mr-2" />
          Terminal
        </Button>

        <Button variant="ghost" size="sm">
          <Bug className="h-4 w-4 mr-2" />
          Debug
        </Button>
      </div>

      <div className="flex-1 max-w-xl mx-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-500" />
          <input
            type="text"
            placeholder="Search or type a command (⌘K)"
            className="w-full pl-9 pr-3 py-1.5 bg-gray-900 border border-white/10 rounded-lg text-sm text-white placeholder-gray-500 focus:outline-none focus:border-vibni-purple transition"
          />
        </div>
      </div>

      <div className="flex items-center space-x-2">
        <Button
          variant="ghost"
          size="sm"
          onClick={onToggleAI}
          className="text-vibni-purple hover:text-vibni-pink"
        >
          <Sparkles className="h-4 w-4 mr-2" />
          AI Assistant
        </Button>

        <Button variant="ghost" size="icon" className="h-8 w-8">
          <Settings className="h-4 w-4" />
        </Button>

        <Button variant="ghost" size="icon" className="h-8 w-8">
          <HelpCircle className="h-4 w-4" />
        </Button>
      </div>
    </div>
  )
}