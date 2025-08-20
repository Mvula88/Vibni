"use client"

import { useState } from "react"
import { 
  ChevronLeft, 
  ChevronRight, 
  FolderOpen, 
  Plus, 
  Search, 
  Settings,
  Database,
  Globe,
  GitBranch,
  Package
} from "lucide-react"
import { Button } from "@/components/ui/button"

interface SidebarProps {
  collapsed: boolean
  onToggleCollapse: () => void
  activeProject: string | null
  onProjectSelect: (projectId: string) => void
}

export function Sidebar({ collapsed, onToggleCollapse, activeProject, onProjectSelect }: SidebarProps) {
  const [activeTab, setActiveTab] = useState("files")

  const tabs = [
    { id: "files", icon: FolderOpen, label: "Files" },
    { id: "database", icon: Database, label: "Database" },
    { id: "deploy", icon: Globe, label: "Deploy" },
    { id: "git", icon: GitBranch, label: "Git" },
    { id: "packages", icon: Package, label: "Packages" },
    { id: "settings", icon: Settings, label: "Settings" },
  ]

  return (
    <div className={`bg-gray-900 border-r border-white/10 flex flex-col transition-all duration-300 ${
      collapsed ? "w-16" : "w-64"
    }`}>
      <div className="p-4 border-b border-white/10">
        <div className="flex items-center justify-between">
          {!collapsed && (
            <h2 className="text-lg font-semibold text-white">Project</h2>
          )}
          <Button
            variant="ghost"
            size="icon"
            onClick={onToggleCollapse}
            className="text-gray-400 hover:text-white"
          >
            {collapsed ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
          </Button>
        </div>
      </div>

      {!collapsed && (
        <div className="p-4 border-b border-white/10">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-500" />
            <input
              type="text"
              placeholder="Search files..."
              className="w-full pl-9 pr-3 py-2 bg-gray-800 border border-white/10 rounded-lg text-sm text-white placeholder-gray-500 focus:outline-none focus:border-vibni-purple transition"
            />
          </div>
        </div>
      )}

      <div className="flex-1 overflow-y-auto">
        <div className="flex flex-col">
          {tabs.map((tab) => {
            const Icon = tab.icon
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center px-4 py-3 text-sm transition ${
                  activeTab === tab.id
                    ? "bg-vibni-purple/20 text-vibni-purple border-l-2 border-vibni-purple"
                    : "text-gray-400 hover:text-white hover:bg-gray-800"
                }`}
              >
                <Icon className={`h-5 w-5 ${collapsed ? "mx-auto" : "mr-3"}`} />
                {!collapsed && <span>{tab.label}</span>}
              </button>
            )
          })}
        </div>

        {!collapsed && activeTab === "files" && (
          <div className="p-4">
            <div className="space-y-2">
              <FileTreeItem name="app" type="folder" />
              <FileTreeItem name="components" type="folder" />
              <FileTreeItem name="lib" type="folder" />
              <FileTreeItem name="public" type="folder" />
              <FileTreeItem name="package.json" type="file" />
              <FileTreeItem name="tsconfig.json" type="file" />
            </div>
          </div>
        )}
      </div>

      {!collapsed && (
        <div className="p-4 border-t border-white/10">
          <Button variant="gradient" className="w-full" size="sm">
            <Plus className="h-4 w-4 mr-2" />
            New File
          </Button>
        </div>
      )}
    </div>
  )
}

function FileTreeItem({ name, type }: { name: string; type: "file" | "folder" }) {
  const Icon = type === "folder" ? FolderOpen : null
  
  return (
    <div className="flex items-center py-1 px-2 text-sm text-gray-400 hover:text-white hover:bg-gray-800 rounded cursor-pointer">
      {Icon && <Icon className="h-4 w-4 mr-2" />}
      <span>{name}</span>
    </div>
  )
}