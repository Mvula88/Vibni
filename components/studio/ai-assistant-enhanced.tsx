"use client"

import { useState, useRef, useEffect } from "react"
import { X, Send, Sparkles, Code, Database, Palette, Zap, Loader2, Check, FileCode } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useProjectStore } from "@/stores/project-store"

interface AIAssistantEnhancedProps {
  onClose: () => void
  projectId: string
}

interface Message {
  id: string
  role: "user" | "assistant" | "system"
  content: string
  files?: Array<{ path: string; content: string }>
  isStreaming?: boolean
  timestamp: Date
}

export function AIAssistantEnhanced({ onClose, projectId }: AIAssistantEnhancedProps) {
  const [prompt, setPrompt] = useState("")
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      role: "assistant",
      content: "Hi! I'm Vibni AI. Describe what you want to build and I'll generate the code for you.",
      timestamp: new Date()
    }
  ])
  const [isGenerating, setIsGenerating] = useState(false)
  const [generationType, setGenerationType] = useState<'full-app' | 'component' | 'api' | 'database' | 'ui'>('component')
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const { addFile } = useProjectStore()

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const generationTypes = [
    { id: 'component', label: 'Component', icon: Code, color: 'text-blue-500' },
    { id: 'ui', label: 'UI Design', icon: Palette, color: 'text-purple-500' },
    { id: 'api', label: 'API Route', icon: Zap, color: 'text-yellow-500' },
    { id: 'database', label: 'Database', icon: Database, color: 'text-green-500' },
    { id: 'full-app', label: 'Full App', icon: FileCode, color: 'text-pink-500' },
  ]

  const handleGenerate = async () => {
    if (!prompt.trim() || isGenerating) return

    const userMessage: Message = {
      id: Date.now().toString(),
      role: "user",
      content: prompt,
      timestamp: new Date()
    }

    setMessages(prev => [...prev, userMessage])
    setPrompt("")
    setIsGenerating(true)

    const assistantMessage: Message = {
      id: (Date.now() + 1).toString(),
      role: "assistant",
      content: "",
      files: [],
      isStreaming: true,
      timestamp: new Date()
    }

    setMessages(prev => [...prev, assistantMessage])

    try {
      const response = await fetch('/api/generate/stream', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt,
          projectId,
          type: generationType,
          context: {
            techStack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Supabase']
          }
        })
      })

      if (!response.ok) throw new Error('Generation failed')

      const reader = response.body?.getReader()
      const decoder = new TextDecoder()

      if (!reader) throw new Error('No response body')

      let currentContent = ""
      const files: Array<{ path: string; content: string }> = []

      while (true) {
        const { done, value } = await reader.read()
        if (done) break

        const chunk = decoder.decode(value)
        const lines = chunk.split('\n')

        for (const line of lines) {
          if (line.startsWith('data: ')) {
            const data = line.slice(6)
            
            if (data === '[DONE]') {
              setMessages(prev => prev.map(msg => 
                msg.id === assistantMessage.id 
                  ? { ...msg, isStreaming: false }
                  : msg
              ))
              break
            }

            try {
              const parsed = JSON.parse(data)
              
              if (parsed.type === 'token') {
                currentContent += parsed.content
                setMessages(prev => prev.map(msg => 
                  msg.id === assistantMessage.id 
                    ? { ...msg, content: currentContent }
                    : msg
                ))
              } else if (parsed.type === 'file' && parsed.file) {
                files.push(parsed.file)
                setMessages(prev => prev.map(msg => 
                  msg.id === assistantMessage.id 
                    ? { ...msg, files }
                    : msg
                ))
                
                // Add file to project store
                addFile({
                  id: Date.now().toString(),
                  project_id: projectId,
                  path: parsed.file.path,
                  content: parsed.file.content,
                  type: 'file',
                  created_at: new Date().toISOString(),
                  updated_at: new Date().toISOString()
                })
              } else if (parsed.type === 'error') {
                setMessages(prev => prev.map(msg => 
                  msg.id === assistantMessage.id 
                    ? { ...msg, content: `Error: ${parsed.content}`, isStreaming: false }
                    : msg
                ))
              }
            } catch (e) {
              console.error('Failed to parse SSE data:', e)
            }
          }
        }
      }
    } catch (error) {
      setMessages(prev => prev.map(msg => 
        msg.id === assistantMessage.id 
          ? { ...msg, content: `Error: ${error instanceof Error ? error.message : 'Generation failed'}`, isStreaming: false }
          : msg
      ))
    } finally {
      setIsGenerating(false)
    }
  }

  return (
    <div className="w-[480px] bg-gray-900 border-l border-white/10 flex flex-col h-full">
      <div className="flex items-center justify-between p-4 border-b border-white/10">
        <div className="flex items-center space-x-2">
          <Sparkles className="h-5 w-5 text-vibni-purple" />
          <h3 className="font-semibold text-white">Vibni AI Assistant</h3>
        </div>
        <Button variant="ghost" size="icon" onClick={onClose} className="h-8 w-8">
          <X className="h-4 w-4" />
        </Button>
      </div>

      <div className="p-3 border-b border-white/10">
        <div className="flex space-x-2">
          {generationTypes.map((type) => {
            const Icon = type.icon
            return (
              <button
                key={type.id}
                onClick={() => setGenerationType(type.id as any)}
                className={`flex items-center space-x-1 px-3 py-1.5 rounded-lg text-xs font-medium transition ${
                  generationType === type.id
                    ? 'bg-vibni-purple text-white'
                    : 'bg-gray-800 text-gray-400 hover:text-white'
                }`}
              >
                <Icon className="h-3 w-3" />
                <span>{type.label}</span>
              </button>
            )
          })}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((message) => (
          <div
            key={message.id}
            className={`flex ${message.role === "user" ? "justify-end" : "justify-start"}`}
          >
            <div
              className={`max-w-[85%] rounded-lg p-3 ${
                message.role === "user"
                  ? "bg-vibni-gradient text-white"
                  : "bg-gray-800 text-gray-300"
              }`}
            >
              {message.role === "assistant" && (
                <div className="flex items-center space-x-2 mb-1">
                  <Sparkles className="h-4 w-4 text-vibni-purple" />
                  <span className="text-xs font-semibold text-vibni-purple">Vibni AI</span>
                  {message.isStreaming && (
                    <Loader2 className="h-3 w-3 animate-spin text-vibni-purple" />
                  )}
                </div>
              )}
              
              <p className="text-sm whitespace-pre-wrap">{message.content}</p>
              
              {message.files && message.files.length > 0 && (
                <div className="mt-3 space-y-2">
                  <div className="text-xs text-gray-400 flex items-center">
                    <Check className="h-3 w-3 mr-1 text-green-500" />
                    Generated {message.files.length} file{message.files.length > 1 ? 's' : ''}:
                  </div>
                  {message.files.map((file, index) => (
                    <div
                      key={index}
                      className="bg-gray-900 rounded p-2 text-xs font-mono text-gray-400"
                    >
                      <FileCode className="h-3 w-3 inline mr-1" />
                      {file.path}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>

      <div className="p-4 border-t border-white/10">
        <div className="flex space-x-2">
          <textarea
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            onKeyPress={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault()
                handleGenerate()
              }
            }}
            placeholder={`Describe the ${generationType} you want to create...`}
            className="flex-1 px-3 py-2 bg-gray-800 border border-white/10 rounded-lg text-sm text-white placeholder-gray-500 focus:outline-none focus:border-vibni-purple transition resize-none"
            rows={3}
            disabled={isGenerating}
          />
          <Button
            variant="gradient"
            size="icon"
            onClick={handleGenerate}
            disabled={!prompt.trim() || isGenerating}
            className="self-end"
          >
            {isGenerating ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <Send className="h-4 w-4" />
            )}
          </Button>
        </div>
      </div>
    </div>
  )
}