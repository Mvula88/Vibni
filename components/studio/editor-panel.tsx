"use client"

import { useState } from "react"
import { Copy, Download, Save, Undo, Redo } from "lucide-react"
import { Button } from "@/components/ui/button"

interface EditorPanelProps {
  activeProject: string | null
}

export function EditorPanel({ activeProject }: EditorPanelProps) {
  const [activeFile, setActiveFile] = useState("app/page.tsx")
  const [code, setCode] = useState(`export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-500 to-pink-500">
      <div className="container mx-auto px-4 py-16">
        <h1 className="text-6xl font-bold text-white text-center">
          Welcome to Your App
        </h1>
        <p className="text-xl text-white/80 text-center mt-4">
          Built with Vibni - The AI-Powered App Builder
        </p>
      </div>
    </div>
  )
}`)

  const openFiles = ["app/page.tsx", "app/layout.tsx", "app/globals.css"]

  return (
    <div className="flex-1 flex flex-col bg-gray-900">
      <div className="flex items-center border-b border-white/10 bg-gray-800/50">
        <div className="flex-1 flex">
          {openFiles.map((file) => (
            <button
              key={file}
              onClick={() => setActiveFile(file)}
              className={`px-4 py-2 text-sm border-r border-white/10 transition ${
                activeFile === file
                  ? "bg-gray-900 text-white"
                  : "text-gray-400 hover:text-white hover:bg-gray-800"
              }`}
            >
              {file.split("/").pop()}
            </button>
          ))}
        </div>
        
        <div className="flex items-center px-2 space-x-1">
          <Button variant="ghost" size="icon" className="h-8 w-8">
            <Undo className="h-4 w-4" />
          </Button>
          <Button variant="ghost" size="icon" className="h-8 w-8">
            <Redo className="h-4 w-4" />
          </Button>
          <Button variant="ghost" size="icon" className="h-8 w-8">
            <Copy className="h-4 w-4" />
          </Button>
          <Button variant="ghost" size="icon" className="h-8 w-8">
            <Save className="h-4 w-4" />
          </Button>
          <Button variant="ghost" size="icon" className="h-8 w-8">
            <Download className="h-4 w-4" />
          </Button>
        </div>
      </div>

      <div className="flex-1 relative">
        <div className="absolute inset-0 p-4">
          <div className="h-full rounded-lg bg-gray-950 border border-white/10 overflow-hidden">
            <div className="flex">
              <div className="py-4 px-2 text-right select-none">
                {code.split("\n").map((_, i) => (
                  <div key={i} className="text-xs text-gray-600 leading-6">
                    {i + 1}
                  </div>
                ))}
              </div>
              <textarea
                value={code}
                onChange={(e) => setCode(e.target.value)}
                className="flex-1 p-4 bg-transparent text-sm text-gray-300 font-mono resize-none focus:outline-none"
                spellCheck={false}
                style={{ lineHeight: "1.5rem" }}
              />
            </div>
          </div>
        </div>
      </div>

      <div className="p-2 border-t border-white/10 bg-gray-800/50">
        <div className="flex items-center justify-between text-xs text-gray-500">
          <div className="flex items-center space-x-4">
            <span>TypeScript</span>
            <span>UTF-8</span>
            <span>LF</span>
          </div>
          <div className="flex items-center space-x-4">
            <span>Ln 15, Col 8</span>
            <span>Spaces: 2</span>
          </div>
        </div>
      </div>
    </div>
  )
}