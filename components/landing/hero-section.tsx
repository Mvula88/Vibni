"use client"

import { Button } from "@/components/ui/button"
import { ArrowRight, Play, Zap, Code2, Rocket } from "lucide-react"
import Link from "next/link"

export function HeroSection() {
  return (
    <section className="relative pt-32 pb-20 px-6 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-vibni-purple/20 via-vibni-pink/20 to-vibni-blue/20 blur-3xl" />
      
      <div className="container mx-auto max-w-7xl relative z-10">
        <div className="text-center space-y-8">
          <div className="inline-flex items-center px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full border border-white/20">
            <Zap className="h-4 w-4 text-yellow-400 mr-2" />
            <span className="text-sm text-gray-300">
              20x faster than traditional coding
            </span>
          </div>

          <h1 className="text-5xl md:text-7xl font-bold leading-tight">
            <span className="gradient-text">Build Anything.</span>
            <br />
            <span className="text-white">Ship Everything.</span>
            <br />
            <span className="text-gray-400">Code Nothing.</span>
          </h1>

          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Transform your ideas into production-ready web applications in minutes, not months. 
            Vibni&apos;s AI handles everything from UI generation to backend logic, database design, 
            and deployment.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link href="/auth/signup">
              <Button size="lg" variant="gradient" className="text-lg px-8 group">
                Start Building Free
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition" />
              </Button>
            </Link>
            <Button size="lg" variant="outline" className="text-lg px-8 group">
              <Play className="mr-2 h-5 w-5" />
              Watch Demo
            </Button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 pt-12 max-w-3xl mx-auto">
            <div className="flex flex-col items-center space-y-2">
              <Code2 className="h-8 w-8 text-vibni-purple" />
              <span className="text-3xl font-bold text-white">0</span>
              <span className="text-gray-400">Lines of Code</span>
            </div>
            <div className="flex flex-col items-center space-y-2">
              <Zap className="h-8 w-8 text-vibni-pink" />
              <span className="text-3xl font-bold text-white">5min</span>
              <span className="text-gray-400">To Production</span>
            </div>
            <div className="flex flex-col items-center space-y-2">
              <Rocket className="h-8 w-8 text-vibni-blue" />
              <span className="text-3xl font-bold text-white">∞</span>
              <span className="text-gray-400">Possibilities</span>
            </div>
          </div>
        </div>

        <div className="mt-20 relative">
          <div className="absolute inset-0 bg-gradient-to-t from-vibni-dark via-transparent to-transparent z-10 pointer-events-none" />
          <div className="relative rounded-xl overflow-hidden border border-white/10 shadow-2xl">
            <div className="bg-gray-900/50 backdrop-blur-sm p-4 border-b border-white/10">
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 rounded-full bg-red-500" />
                <div className="w-3 h-3 rounded-full bg-yellow-500" />
                <div className="w-3 h-3 rounded-full bg-green-500" />
                <span className="ml-4 text-sm text-gray-400">Vibni Studio</span>
              </div>
            </div>
            <div className="bg-gray-900/30 backdrop-blur-sm p-8">
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <div className="w-8 h-8 rounded-full bg-vibni-purple/20 flex items-center justify-center">
                    <span className="text-vibni-purple">✨</span>
                  </div>
                  <div className="flex-1">
                    <p className="text-gray-300">
                      &quot;Build me a SaaS platform for project management with real-time collaboration, 
                      Stripe payments, and team workspaces&quot;
                    </p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-8 h-8 rounded-full bg-vibni-pink/20 flex items-center justify-center">
                    <span className="text-vibni-pink">🤖</span>
                  </div>
                  <div className="flex-1">
                    <p className="text-gray-400">
                      Generating full-stack application...
                    </p>
                    <div className="mt-2 space-y-1">
                      <div className="flex items-center space-x-2">
                        <div className="h-2 bg-green-500 rounded" style={{ width: "100%" }} />
                        <span className="text-xs text-green-500">✓ Database schema</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <div className="h-2 bg-green-500 rounded" style={{ width: "100%" }} />
                        <span className="text-xs text-green-500">✓ Authentication</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <div className="h-2 bg-green-500 rounded" style={{ width: "100%" }} />
                        <span className="text-xs text-green-500">✓ UI Components</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <div className="h-2 bg-vibni-purple rounded animate-pulse" style={{ width: "60%" }} />
                        <span className="text-xs text-gray-400">Deploying...</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}