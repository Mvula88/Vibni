"use client"

import { useState } from "react"
import { User } from "@supabase/supabase-js"
import { 
  Plus, 
  Sparkles, 
  Rocket, 
  Clock, 
  TrendingUp,
  Code2,
  Users,
  Globe
} from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"

interface DashboardLayoutProps {
  user: User
}

export function DashboardLayout({ user }: DashboardLayoutProps) {
  const [projects] = useState([
    {
      id: "1",
      name: "E-commerce Platform",
      status: "deployed",
      lastUpdated: "2 hours ago",
      url: "https://shop.example.com"
    },
    {
      id: "2",
      name: "SaaS Dashboard",
      status: "building",
      lastUpdated: "5 minutes ago",
      url: null
    },
    {
      id: "3",
      name: "Blog Application",
      status: "deployed",
      lastUpdated: "1 day ago",
      url: "https://blog.example.com"
    }
  ])

  const stats = [
    { label: "Total Projects", value: "12", icon: Code2, color: "text-blue-500" },
    { label: "Deployed Apps", value: "8", icon: Rocket, color: "text-green-500" },
    { label: "AI Generations", value: "2,847", icon: Sparkles, color: "text-purple-500" },
    { label: "Team Members", value: "5", icon: Users, color: "text-pink-500" }
  ]

  return (
    <div className="min-h-screen bg-vibni-dark">
      <div className="border-b border-white/10 bg-gray-900/50">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Link href="/" className="flex items-center space-x-2">
                <Sparkles className="h-8 w-8 text-vibni-purple" />
                <span className="text-2xl font-bold gradient-text">Vibni</span>
              </Link>
              <span className="text-gray-500">/</span>
              <span className="text-white font-medium">Dashboard</span>
            </div>
            
            <div className="flex items-center space-x-4">
              <span className="text-gray-400">Welcome, {user.email}</span>
              <Link href="/studio">
                <Button variant="gradient">
                  <Plus className="h-4 w-4 mr-2" />
                  New Project
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-6 py-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => {
            const Icon = stat.icon
            return (
              <div
                key={index}
                className="bg-gray-800/50 backdrop-blur-sm rounded-xl p-6 border border-white/10"
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="text-gray-400 text-sm">{stat.label}</span>
                  <Icon className={`h-5 w-5 ${stat.color}`} />
                </div>
                <div className="text-3xl font-bold text-white">{stat.value}</div>
              </div>
            )
          })}
        </div>

        <div className="bg-gray-800/50 backdrop-blur-sm rounded-xl border border-white/10">
          <div className="p-6 border-b border-white/10">
            <h2 className="text-xl font-semibold text-white">Your Projects</h2>
          </div>
          
          <div className="divide-y divide-white/10">
            {projects.map((project) => (
              <div
                key={project.id}
                className="p-6 hover:bg-gray-800/50 transition cursor-pointer"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-vibni-gradient rounded-lg flex items-center justify-center">
                      <Code2 className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <h3 className="text-lg font-medium text-white">{project.name}</h3>
                      <div className="flex items-center space-x-4 mt-1">
                        <span className={`text-sm ${
                          project.status === "deployed" ? "text-green-500" : "text-yellow-500"
                        }`}>
                          {project.status === "deployed" ? "● Deployed" : "○ Building"}
                        </span>
                        <span className="text-sm text-gray-500 flex items-center">
                          <Clock className="h-3 w-3 mr-1" />
                          {project.lastUpdated}
                        </span>
                        {project.url && (
                          <a
                            href={project.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-sm text-vibni-purple hover:text-vibni-pink flex items-center"
                          >
                            <Globe className="h-3 w-3 mr-1" />
                            Visit
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-2">
                    <Link href={`/studio?project=${project.id}`}>
                      <Button variant="outline" size="sm">
                        Open in Studio
                      </Button>
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
          <div className="bg-gray-800/50 backdrop-blur-sm rounded-xl p-6 border border-white/10">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-white">Quick Actions</h3>
              <Sparkles className="h-5 w-5 text-vibni-purple" />
            </div>
            <div className="space-y-3">
              <Link href="/studio" className="block">
                <div className="p-3 bg-gray-700/50 rounded-lg hover:bg-gray-700 transition">
                  <span className="text-white">Create new application</span>
                </div>
              </Link>
              <Link href="/templates" className="block">
                <div className="p-3 bg-gray-700/50 rounded-lg hover:bg-gray-700 transition">
                  <span className="text-white">Browse templates</span>
                </div>
              </Link>
              <Link href="/docs" className="block">
                <div className="p-3 bg-gray-700/50 rounded-lg hover:bg-gray-700 transition">
                  <span className="text-white">Read documentation</span>
                </div>
              </Link>
            </div>
          </div>

          <div className="bg-gray-800/50 backdrop-blur-sm rounded-xl p-6 border border-white/10">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-white">Usage This Month</h3>
              <TrendingUp className="h-5 w-5 text-green-500" />
            </div>
            <div className="space-y-4">
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-gray-400">AI Generations</span>
                  <span className="text-white">847 / 10,000</span>
                </div>
                <div className="h-2 bg-gray-700 rounded-full overflow-hidden">
                  <div className="h-full bg-vibni-gradient" style={{ width: "8.47%" }} />
                </div>
              </div>
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-gray-400">Storage</span>
                  <span className="text-white">2.3 GB / 10 GB</span>
                </div>
                <div className="h-2 bg-gray-700 rounded-full overflow-hidden">
                  <div className="h-full bg-vibni-gradient" style={{ width: "23%" }} />
                </div>
              </div>
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-gray-400">Bandwidth</span>
                  <span className="text-white">15 GB / 100 GB</span>
                </div>
                <div className="h-2 bg-gray-700 rounded-full overflow-hidden">
                  <div className="h-full bg-vibni-gradient" style={{ width: "15%" }} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}