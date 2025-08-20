"use client"

import { useState } from "react"
import { Sidebar } from "./sidebar"
import { EditorPanel } from "./editor-panel"
import { PreviewPanel } from "./preview-panel"
import { CommandBar } from "./command-bar"
import { AIAssistant } from "./ai-assistant"

export function StudioLayout() {
  const [activeProject, setActiveProject] = useState<string | null>(null)
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false)
  const [showAIAssistant, setShowAIAssistant] = useState(false)

  return (
    <div className="h-screen bg-vibni-dark flex overflow-hidden">
      <Sidebar 
        collapsed={sidebarCollapsed}
        onToggleCollapse={() => setSidebarCollapsed(!sidebarCollapsed)}
        activeProject={activeProject}
        onProjectSelect={setActiveProject}
      />
      
      <div className="flex-1 flex flex-col">
        <CommandBar 
          onToggleAI={() => setShowAIAssistant(!showAIAssistant)}
        />
        
        <div className="flex-1 flex">
          <div className="flex-1 flex">
            <EditorPanel activeProject={activeProject} />
            <PreviewPanel activeProject={activeProject} />
          </div>
          
          {showAIAssistant && (
            <AIAssistant 
              onClose={() => setShowAIAssistant(false)}
              activeProject={activeProject}
            />
          )}
        </div>
      </div>
    </div>
  )
}