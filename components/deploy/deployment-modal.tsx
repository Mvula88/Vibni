"use client"

import { useState, useEffect } from "react"
import { X, Rocket, Globe, Check, Loader2, AlertCircle, ExternalLink, Copy } from "lucide-react"
import { Button } from "@/components/ui/button"
import { deploymentManager } from "@/lib/deploy/deployment-manager"
import { Project } from "@/types/project"

interface DeploymentModalProps {
  isOpen: boolean
  onClose: () => void
  project: Project
  files: any[]
}

export function DeploymentModal({ isOpen, onClose, project, files }: DeploymentModalProps) {
  const [selectedProvider, setSelectedProvider] = useState("vibni-cloud")
  const [isDeploying, setIsDeploying] = useState(false)
  const [deploymentStatus, setDeploymentStatus] = useState<'idle' | 'deploying' | 'success' | 'error'>('idle')
  const [deploymentUrl, setDeploymentUrl] = useState("")
  const [deploymentLogs, setDeploymentLogs] = useState<string[]>([])
  const [error, setError] = useState("")

  const providers = deploymentManager.getAllProviders()

  const handleDeploy = async () => {
    setIsDeploying(true)
    setDeploymentStatus('deploying')
    setError("")
    setDeploymentLogs([])

    // Simulate deployment logs
    const logs = [
      "Preparing deployment...",
      "Uploading files...",
      "Installing dependencies...",
      "Building application...",
      "Optimizing assets...",
      "Deploying to CDN...",
      "Configuring SSL certificate...",
      "Finalizing deployment..."
    ]

    for (let i = 0; i < logs.length; i++) {
      await new Promise(resolve => setTimeout(resolve, 500))
      setDeploymentLogs(prev => [...prev, logs[i]])
    }

    try {
      const result = await deploymentManager.deploy(selectedProvider, project, files)
      
      if (result.success) {
        setDeploymentStatus('success')
        setDeploymentUrl(result.url || "")
        setDeploymentLogs(prev => [...prev, "✅ Deployment successful!"])
      } else {
        setDeploymentStatus('error')
        setError(result.error || "Deployment failed")
        setDeploymentLogs(prev => [...prev, `❌ Error: ${result.error}`])
      }
    } catch (err) {
      setDeploymentStatus('error')
      setError(err instanceof Error ? err.message : "Deployment failed")
      setDeploymentLogs(prev => [...prev, `❌ Error: ${err}`])
    } finally {
      setIsDeploying(false)
    }
  }

  const copyUrl = () => {
    navigator.clipboard.writeText(deploymentUrl)
  }

  const resetModal = () => {
    setDeploymentStatus('idle')
    setDeploymentUrl("")
    setDeploymentLogs([])
    setError("")
  }

  useEffect(() => {
    if (!isOpen) {
      resetModal()
    }
  }, [isOpen])

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-6">
      <div className="bg-gray-900 rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-hidden border border-white/10">
        <div className="p-6 border-b border-white/10">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-vibni-gradient rounded-lg flex items-center justify-center">
                <Rocket className="h-5 w-5 text-white" />
              </div>
              <h2 className="text-2xl font-bold text-white">Deploy Project</h2>
            </div>
            <Button variant="ghost" size="icon" onClick={onClose}>
              <X className="h-5 w-5" />
            </Button>
          </div>
        </div>

        <div className="p-6 space-y-6">
          {deploymentStatus === 'idle' && (
            <>
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-3">
                  Choose Deployment Provider
                </label>
                <div className="grid grid-cols-3 gap-3">
                  {providers.map((provider) => (
                    <button
                      key={provider.id}
                      onClick={() => setSelectedProvider(provider.id)}
                      className={`p-4 rounded-lg border-2 transition ${
                        selectedProvider === provider.id
                          ? 'border-vibni-purple bg-vibni-purple/20'
                          : 'border-white/10 bg-gray-800 hover:border-white/20'
                      }`}
                    >
                      <div className="text-center">
                        <div className="text-2xl mb-2">{provider.icon}</div>
                        <div className="font-medium text-white">{provider.name}</div>
                        {provider.id === 'vibni-cloud' && (
                          <div className="text-xs text-vibni-purple mt-1">Recommended</div>
                        )}
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              <div className="bg-gray-800 rounded-lg p-4">
                <h3 className="text-sm font-semibold text-white mb-2">Project Details</h3>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-400">Project Name:</span>
                    <span className="text-white">{project.name}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Framework:</span>
                    <span className="text-white">{project.framework}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Files:</span>
                    <span className="text-white">{files.length} files</span>
                  </div>
                </div>
              </div>
            </>
          )}

          {(deploymentStatus === 'deploying' || deploymentStatus === 'success' || deploymentStatus === 'error') && (
            <div>
              <div className="bg-gray-950 rounded-lg p-4 h-64 overflow-y-auto font-mono text-xs">
                {deploymentLogs.map((log, index) => (
                  <div key={index} className="text-gray-400 mb-1">
                    {log}
                  </div>
                ))}
                {isDeploying && (
                  <div className="flex items-center text-vibni-purple mt-2">
                    <Loader2 className="h-3 w-3 animate-spin mr-2" />
                    Processing...
                  </div>
                )}
              </div>

              {deploymentStatus === 'success' && deploymentUrl && (
                <div className="mt-4 p-4 bg-green-500/10 border border-green-500/50 rounded-lg">
                  <div className="flex items-start space-x-3">
                    <Check className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                    <div className="flex-1">
                      <p className="text-sm font-semibold text-green-400 mb-2">
                        Deployment Successful!
                      </p>
                      <div className="flex items-center space-x-2">
                        <input
                          type="text"
                          value={deploymentUrl}
                          readOnly
                          className="flex-1 px-3 py-1.5 bg-gray-800 border border-white/10 rounded text-sm text-white"
                        />
                        <Button size="sm" variant="outline" onClick={copyUrl}>
                          <Copy className="h-4 w-4" />
                        </Button>
                        <a href={deploymentUrl} target="_blank" rel="noopener noreferrer">
                          <Button size="sm" variant="gradient">
                            <ExternalLink className="h-4 w-4 mr-1" />
                            Visit
                          </Button>
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {deploymentStatus === 'error' && error && (
                <div className="mt-4 p-4 bg-red-500/10 border border-red-500/50 rounded-lg">
                  <div className="flex items-start space-x-3">
                    <AlertCircle className="h-5 w-5 text-red-500 flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="text-sm font-semibold text-red-400 mb-1">
                        Deployment Failed
                      </p>
                      <p className="text-sm text-red-300">{error}</p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        <div className="p-6 border-t border-white/10 flex justify-end space-x-3">
          {deploymentStatus === 'idle' && (
            <>
              <Button variant="outline" onClick={onClose}>
                Cancel
              </Button>
              <Button 
                variant="gradient" 
                onClick={handleDeploy}
                disabled={isDeploying}
              >
                <Rocket className="h-4 w-4 mr-2" />
                Deploy Now
              </Button>
            </>
          )}
          
          {deploymentStatus === 'deploying' && (
            <Button variant="outline" disabled>
              <Loader2 className="h-4 w-4 mr-2 animate-spin" />
              Deploying...
            </Button>
          )}
          
          {(deploymentStatus === 'success' || deploymentStatus === 'error') && (
            <>
              {deploymentStatus === 'error' && (
                <Button variant="outline" onClick={() => setDeploymentStatus('idle')}>
                  Try Again
                </Button>
              )}
              <Button variant="gradient" onClick={onClose}>
                Done
              </Button>
            </>
          )}
        </div>
      </div>
    </div>
  )
}