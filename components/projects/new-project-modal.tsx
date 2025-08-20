"use client"

import { useState } from "react"
import { X, Sparkles, Code2, Database, Palette, Shield } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useRouter } from "next/navigation"

interface NewProjectModalProps {
  isOpen: boolean
  onClose: () => void
}

const frameworks = [
  { id: 'nextjs', name: 'Next.js', icon: '⚡', description: 'Full-stack React framework' },
  { id: 'react', name: 'React', icon: '⚛️', description: 'Component-based UI library' },
  { id: 'vue', name: 'Vue', icon: '💚', description: 'Progressive JavaScript framework' },
  { id: 'svelte', name: 'Svelte', icon: '🔥', description: 'Compile-time optimized framework' },
]

const features = [
  { id: 'typescript', label: 'TypeScript', icon: Code2, default: true },
  { id: 'tailwind', label: 'Tailwind CSS', icon: Palette, default: true },
  { id: 'authentication', label: 'Authentication', icon: Shield, default: false },
  { id: 'database', label: 'Database', icon: Database, default: false },
]

export function NewProjectModal({ isOpen, onClose }: NewProjectModalProps) {
  const router = useRouter()
  const [projectName, setProjectName] = useState("")
  const [description, setDescription] = useState("")
  const [selectedFramework, setSelectedFramework] = useState("nextjs")
  const [selectedFeatures, setSelectedFeatures] = useState<Record<string, boolean>>(
    features.reduce((acc, f) => ({ ...acc, [f.id]: f.default }), {})
  )
  const [isCreating, setIsCreating] = useState(false)

  if (!isOpen) return null

  const handleCreate = async () => {
    if (!projectName.trim()) return
    
    setIsCreating(true)
    
    try {
      const response = await fetch('/api/projects', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: projectName,
          description,
          framework: selectedFramework,
          settings: {
            theme: 'dark',
            typescript: selectedFeatures.typescript,
            eslint: true,
            prettier: true,
            tailwind: selectedFeatures.tailwind,
            authentication: selectedFeatures.authentication,
            database: selectedFeatures.database,
            api_integrations: []
          }
        })
      })

      if (response.ok) {
        const { project } = await response.json()
        router.push(`/studio?project=${project.id}`)
      }
    } catch (error) {
      console.error('Failed to create project:', error)
    } finally {
      setIsCreating(false)
    }
  }

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-6">
      <div className="bg-gray-900 rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-hidden border border-white/10">
        <div className="p-6 border-b border-white/10">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-vibni-gradient rounded-lg flex items-center justify-center">
                <Sparkles className="h-5 w-5 text-white" />
              </div>
              <h2 className="text-2xl font-bold text-white">Create New Project</h2>
            </div>
            <Button variant="ghost" size="icon" onClick={onClose}>
              <X className="h-5 w-5" />
            </Button>
          </div>
        </div>

        <div className="p-6 space-y-6 overflow-y-auto max-h-[calc(90vh-200px)]">
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Project Name
            </label>
            <input
              type="text"
              value={projectName}
              onChange={(e) => setProjectName(e.target.value)}
              placeholder="My Awesome App"
              className="w-full px-4 py-2 bg-gray-800 border border-white/10 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-vibni-purple transition"
              autoFocus
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Description (Optional)
            </label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="A brief description of your project..."
              rows={3}
              className="w-full px-4 py-2 bg-gray-800 border border-white/10 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-vibni-purple transition resize-none"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-3">
              Framework
            </label>
            <div className="grid grid-cols-2 gap-3">
              {frameworks.map((framework) => (
                <button
                  key={framework.id}
                  onClick={() => setSelectedFramework(framework.id)}
                  className={`p-4 rounded-lg border-2 transition ${
                    selectedFramework === framework.id
                      ? 'border-vibni-purple bg-vibni-purple/20'
                      : 'border-white/10 bg-gray-800 hover:border-white/20'
                  }`}
                >
                  <div className="flex items-start space-x-3">
                    <span className="text-2xl">{framework.icon}</span>
                    <div className="text-left">
                      <div className="font-medium text-white">{framework.name}</div>
                      <div className="text-xs text-gray-400 mt-1">{framework.description}</div>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-3">
              Features
            </label>
            <div className="space-y-3">
              {features.map((feature) => {
                const Icon = feature.icon
                return (
                  <label
                    key={feature.id}
                    className="flex items-center p-3 bg-gray-800 rounded-lg hover:bg-gray-700 cursor-pointer transition"
                  >
                    <input
                      type="checkbox"
                      checked={selectedFeatures[feature.id]}
                      onChange={(e) => setSelectedFeatures({
                        ...selectedFeatures,
                        [feature.id]: e.target.checked
                      })}
                      className="mr-3 w-4 h-4 text-vibni-purple bg-gray-700 border-gray-600 rounded focus:ring-vibni-purple"
                    />
                    <Icon className="h-5 w-5 text-gray-400 mr-3" />
                    <span className="text-white">{feature.label}</span>
                  </label>
                )
              })}
            </div>
          </div>
        </div>

        <div className="p-6 border-t border-white/10 flex justify-end space-x-3">
          <Button variant="outline" onClick={onClose} disabled={isCreating}>
            Cancel
          </Button>
          <Button 
            variant="gradient" 
            onClick={handleCreate}
            disabled={!projectName.trim() || isCreating}
          >
            {isCreating ? 'Creating...' : 'Create Project'}
          </Button>
        </div>
      </div>
    </div>
  )
}