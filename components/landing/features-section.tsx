"use client"

import { 
  Sparkles, 
  Database, 
  Layout, 
  Shield, 
  Rocket, 
  Code2,
  Users,
  FileCode,
  Zap,
  Globe,
  Bot,
  Palette
} from "lucide-react"

const features = [
  {
    icon: Sparkles,
    title: "AI Generation Engine",
    description: "Natural language to full-stack application in seconds. Our AI understands context and creates production-ready code.",
    gradient: "from-purple-500 to-pink-500"
  },
  {
    icon: Database,
    title: "Database Architect",
    description: "Automatic schema generation, migrations, and row-level security. Powered by Supabase for infinite scalability.",
    gradient: "from-blue-500 to-cyan-500"
  },
  {
    icon: Layout,
    title: "Visual Studio",
    description: "Split-view editor with live preview, drag-and-drop builder, and multi-device responsive testing.",
    gradient: "from-green-500 to-emerald-500"
  },
  {
    icon: Shield,
    title: "Enterprise Security",
    description: "Built-in authentication, RBAC, API key management, and automatic security scanning with Vibni Shield.",
    gradient: "from-red-500 to-orange-500"
  },
  {
    icon: Rocket,
    title: "One-Click Deploy",
    description: "Deploy to Vercel, Netlify, or Vibni Cloud instantly. Automatic CI/CD pipeline and custom domain setup.",
    gradient: "from-indigo-500 to-purple-500"
  },
  {
    icon: Code2,
    title: "No Lock-in",
    description: "Export as standard Next.js projects anytime. Your code, your ownership, complete freedom.",
    gradient: "from-yellow-500 to-orange-500"
  },
  {
    icon: Users,
    title: "Team Collaboration",
    description: "Real-time collaborative editing, version control, branching, and role-based permissions.",
    gradient: "from-pink-500 to-rose-500"
  },
  {
    icon: FileCode,
    title: "Smart Templates",
    description: "Pre-built templates for SaaS, e-commerce, marketplaces, and more. Customize with AI assistance.",
    gradient: "from-teal-500 to-cyan-500"
  },
  {
    icon: Zap,
    title: "Lightning Performance",
    description: "Optimized code generation with automatic performance tuning. Score 95+ on Google Lighthouse.",
    gradient: "from-amber-500 to-yellow-500"
  },
  {
    icon: Globe,
    title: "API Integration",
    description: "Pre-built connectors for Stripe, SendGrid, Twilio, and 100+ popular services.",
    gradient: "from-violet-500 to-purple-500"
  },
  {
    icon: Bot,
    title: "Vibni Assistant",
    description: "AI-powered debugging, code explanation, test generation, and natural language fixes.",
    gradient: "from-emerald-500 to-green-500"
  },
  {
    icon: Palette,
    title: "Design System",
    description: "Beautiful components with shadcn/ui. Customizable themes and smooth animations.",
    gradient: "from-fuchsia-500 to-pink-500"
  }
]

export function FeaturesSection() {
  return (
    <section id="features" className="py-20 px-6 bg-gray-900/50">
      <div className="container mx-auto max-w-7xl">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white">
            Everything You Need to <span className="gradient-text">Build & Ship</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            From idea to production in minutes. Vibni handles all the complexity so you can focus on 
            what matters - your business logic and user experience.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <div
                key={index}
                className="group relative bg-gray-800/50 backdrop-blur-sm rounded-xl p-6 border border-white/10 hover:border-white/20 transition-all duration-300"
              >
                <div className="absolute inset-0 rounded-xl bg-gradient-to-br opacity-0 group-hover:opacity-10 transition-opacity duration-300"
                     style={{
                       backgroundImage: `linear-gradient(135deg, var(--tw-gradient-stops))`,
                     }}
                />
                
                <div className={`inline-flex p-3 rounded-lg bg-gradient-to-br ${feature.gradient} mb-4`}>
                  <Icon className="h-6 w-6 text-white" />
                </div>
                
                <h3 className="text-xl font-semibold text-white mb-2">
                  {feature.title}
                </h3>
                
                <p className="text-gray-400">
                  {feature.description}
                </p>
              </div>
            )
          })}
        </div>

        <div className="mt-16 bg-gradient-to-r from-vibni-purple/20 via-vibni-pink/20 to-vibni-blue/20 rounded-2xl p-8 border border-white/10">
          <div className="text-center space-y-4">
            <h3 className="text-3xl font-bold text-white">
              Built for Scale, Designed for Speed
            </h3>
            <p className="text-lg text-gray-300 max-w-2xl mx-auto">
              Whether you&apos;re building a simple landing page or a complex SaaS platform, 
              Vibni adapts to your needs and grows with your business.
            </p>
            <div className="flex flex-wrap justify-center gap-4 pt-4">
              <div className="px-4 py-2 bg-white/10 rounded-full">
                <span className="text-sm text-gray-300">Next.js 14+</span>
              </div>
              <div className="px-4 py-2 bg-white/10 rounded-full">
                <span className="text-sm text-gray-300">TypeScript</span>
              </div>
              <div className="px-4 py-2 bg-white/10 rounded-full">
                <span className="text-sm text-gray-300">Supabase</span>
              </div>
              <div className="px-4 py-2 bg-white/10 rounded-full">
                <span className="text-sm text-gray-300">Tailwind CSS</span>
              </div>
              <div className="px-4 py-2 bg-white/10 rounded-full">
                <span className="text-sm text-gray-300">Edge Functions</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}