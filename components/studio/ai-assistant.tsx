"use client"

import { useState } from "react"
import { X, Send, Sparkles, Code, Database, Palette, Zap } from "lucide-react"
import { Button } from "@/components/ui/button"

interface AIAssistantProps {
  onClose: () => void
  activeProject: string | null
}

export function AIAssistant({ onClose, activeProject }: AIAssistantProps) {
  const [prompt, setPrompt] = useState("")
  const [messages, setMessages] = useState<Array<{ role: "user" | "assistant"; content: string }>>([
    {
      role: "assistant",
      content: "Hi! I'm Vibni AI. I can help you build your application. What would you like to create?"
    }
  ])

  const suggestions = [
    { icon: Code, text: "Generate a contact form", color: "text-blue-500" },
    { icon: Database, text: "Create user table", color: "text-green-500" },
    { icon: Palette, text: "Design a hero section", color: "text-purple-500" },
    { icon: Zap, text: "Add authentication", color: "text-yellow-500" },
  ]

  const handleSend = () => {
    if (!prompt.trim()) return

    setMessages([...messages, { role: "user", content: prompt }])
    setPrompt("")

    setTimeout(() => {
      setMessages(prev => [...prev, {
        role: "assistant",
        content: "I'm generating the code for your request. This feature will be fully implemented soon!"
      }])
    }, 1000)
  }

  return (
    <div className="w-96 bg-gray-900 border-l border-white/10 flex flex-col">
      <div className="flex items-center justify-between p-4 border-b border-white/10">
        <div className="flex items-center space-x-2">
          <Sparkles className="h-5 w-5 text-vibni-purple" />
          <h3 className="font-semibold text-white">AI Assistant</h3>
        </div>
        <Button variant="ghost" size="icon" onClick={onClose} className="h-8 w-8">
          <X className="h-4 w-4" />
        </Button>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((message, index) => (
          <div
            key={index}
            className={`flex ${message.role === "user" ? "justify-end" : "justify-start"}`}
          >
            <div
              className={`max-w-[80%] rounded-lg p-3 ${
                message.role === "user"
                  ? "bg-vibni-gradient text-white"
                  : "bg-gray-800 text-gray-300"
              }`}
            >
              {message.role === "assistant" && (
                <div className="flex items-center space-x-2 mb-1">
                  <Sparkles className="h-4 w-4 text-vibni-purple" />
                  <span className="text-xs font-semibold text-vibni-purple">Vibni AI</span>
                </div>
              )}
              <p className="text-sm">{message.content}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="p-4 border-t border-white/10">
        <div className="mb-3">
          <p className="text-xs text-gray-500 mb-2">Quick actions:</p>
          <div className="grid grid-cols-2 gap-2">
            {suggestions.map((suggestion, index) => {
              const Icon = suggestion.icon
              return (
                <button
                  key={index}
                  onClick={() => setPrompt(suggestion.text)}
                  className="flex items-center space-x-2 p-2 bg-gray-800 hover:bg-gray-700 rounded-lg transition text-left"
                >
                  <Icon className={`h-4 w-4 ${suggestion.color}`} />
                  <span className="text-xs text-gray-300">{suggestion.text}</span>
                </button>
              )
            })}
          </div>
        </div>

        <div className="flex space-x-2">
          <input
            type="text"
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            onKeyPress={(e) => e.key === "Enter" && handleSend()}
            placeholder="Describe what you want to build..."
            className="flex-1 px-3 py-2 bg-gray-800 border border-white/10 rounded-lg text-sm text-white placeholder-gray-500 focus:outline-none focus:border-vibni-purple transition"
          />
          <Button
            variant="gradient"
            size="icon"
            onClick={handleSend}
            disabled={!prompt.trim()}
          >
            <Send className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </div>
  )
}