"use client"

import { useState } from "react"
import Link from "next/link"
import { 
  Sparkles, 
  Search, 
  Filter, 
  TrendingUp, 
  Star, 
  Download,
  Eye,
  ShoppingBag,
  Briefcase,
  Globe,
  MessageSquare,
  Calendar,
  Music,
  Gamepad2,
  Heart
} from "lucide-react"
import { Button } from "@/components/ui/button"

interface Template {
  id: string
  name: string
  description: string
  category: string
  icon: any
  preview: string
  downloads: number
  rating: number
  author: string
  tags: string[]
  isPro: boolean
  color: string
}

const templates: Template[] = [
  {
    id: "1",
    name: "E-Commerce Platform",
    description: "Full-featured online store with cart, checkout, and payments",
    category: "E-Commerce",
    icon: ShoppingBag,
    preview: "/templates/ecommerce.png",
    downloads: 12847,
    rating: 4.9,
    author: "Vibni Team",
    tags: ["stripe", "cart", "products", "payments"],
    isPro: false,
    color: "from-purple-500 to-pink-500"
  },
  {
    id: "2",
    name: "SaaS Dashboard",
    description: "Modern admin dashboard with analytics and team management",
    category: "Business",
    icon: Briefcase,
    preview: "/templates/dashboard.png",
    downloads: 9234,
    rating: 4.8,
    author: "Vibni Team",
    tags: ["analytics", "charts", "admin", "teams"],
    isPro: false,
    color: "from-blue-500 to-cyan-500"
  },
  {
    id: "3",
    name: "Blog & CMS",
    description: "Content management system with SEO optimization",
    category: "Content",
    icon: Globe,
    preview: "/templates/blog.png",
    downloads: 7521,
    rating: 4.7,
    author: "Community",
    tags: ["blog", "cms", "seo", "markdown"],
    isPro: false,
    color: "from-green-500 to-emerald-500"
  },
  {
    id: "4",
    name: "Real-time Chat",
    description: "Messaging app with rooms, DMs, and file sharing",
    category: "Communication",
    icon: MessageSquare,
    preview: "/templates/chat.png",
    downloads: 6892,
    rating: 4.9,
    author: "Vibni Team",
    tags: ["chat", "realtime", "websocket", "messaging"],
    isPro: true,
    color: "from-indigo-500 to-purple-500"
  },
  {
    id: "5",
    name: "Event Booking",
    description: "Calendar scheduling with payments and reminders",
    category: "Business",
    icon: Calendar,
    preview: "/templates/booking.png",
    downloads: 5234,
    rating: 4.6,
    author: "Community",
    tags: ["calendar", "booking", "scheduling", "events"],
    isPro: true,
    color: "from-yellow-500 to-orange-500"
  },
  {
    id: "6",
    name: "Music Streaming",
    description: "Spotify-like music player with playlists and albums",
    category: "Entertainment",
    icon: Music,
    preview: "/templates/music.png",
    downloads: 4567,
    rating: 4.8,
    author: "Vibni Team",
    tags: ["music", "streaming", "playlists", "audio"],
    isPro: true,
    color: "from-pink-500 to-rose-500"
  },
  {
    id: "7",
    name: "Gaming Portal",
    description: "Game launcher with leaderboards and achievements",
    category: "Entertainment",
    icon: Gamepad2,
    preview: "/templates/gaming.png",
    downloads: 3892,
    rating: 4.7,
    author: "Community",
    tags: ["gaming", "leaderboards", "multiplayer", "scores"],
    isPro: true,
    color: "from-red-500 to-orange-500"
  },
  {
    id: "8",
    name: "Dating App",
    description: "Match-making platform with chat and profiles",
    category: "Social",
    icon: Heart,
    preview: "/templates/dating.png",
    downloads: 3421,
    rating: 4.5,
    author: "Community",
    tags: ["dating", "social", "matching", "profiles"],
    isPro: true,
    color: "from-pink-500 to-red-500"
  }
]

const categories = [
  "All",
  "E-Commerce",
  "Business",
  "Content",
  "Communication",
  "Entertainment",
  "Social"
]

export function TemplateMarketplace() {
  const [selectedCategory, setSelectedCategory] = useState("All")
  const [searchQuery, setSearchQuery] = useState("")
  const [sortBy, setSortBy] = useState<"popular" | "newest" | "rating">("popular")

  const filteredTemplates = templates.filter(template => {
    const matchesCategory = selectedCategory === "All" || template.category === selectedCategory
    const matchesSearch = template.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          template.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          template.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()))
    return matchesCategory && matchesSearch
  })

  const sortedTemplates = [...filteredTemplates].sort((a, b) => {
    switch (sortBy) {
      case "popular":
        return b.downloads - a.downloads
      case "rating":
        return b.rating - a.rating
      case "newest":
        return b.id.localeCompare(a.id)
      default:
        return 0
    }
  })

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
              <span className="text-white font-medium">Templates</span>
            </div>
            
            <Link href="/dashboard">
              <Button variant="gradient">
                Go to Dashboard
              </Button>
            </Link>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-6 py-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Start with a <span className="gradient-text">Template</span>
          </h1>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Choose from our collection of professionally designed templates to jumpstart your project
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          <div className="lg:w-64">
            <div className="sticky top-4 space-y-6">
              <div>
                <h3 className="text-sm font-semibold text-gray-400 mb-3">CATEGORIES</h3>
                <div className="space-y-2">
                  {categories.map((category) => (
                    <button
                      key={category}
                      onClick={() => setSelectedCategory(category)}
                      className={`w-full text-left px-3 py-2 rounded-lg transition ${
                        selectedCategory === category
                          ? "bg-vibni-purple/20 text-vibni-purple"
                          : "text-gray-400 hover:text-white hover:bg-gray-800"
                      }`}
                    >
                      {category}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-sm font-semibold text-gray-400 mb-3">SORT BY</h3>
                <div className="space-y-2">
                  <button
                    onClick={() => setSortBy("popular")}
                    className={`w-full text-left px-3 py-2 rounded-lg transition flex items-center ${
                      sortBy === "popular"
                        ? "bg-vibni-purple/20 text-vibni-purple"
                        : "text-gray-400 hover:text-white hover:bg-gray-800"
                    }`}
                  >
                    <TrendingUp className="h-4 w-4 mr-2" />
                    Most Popular
                  </button>
                  <button
                    onClick={() => setSortBy("rating")}
                    className={`w-full text-left px-3 py-2 rounded-lg transition flex items-center ${
                      sortBy === "rating"
                        ? "bg-vibni-purple/20 text-vibni-purple"
                        : "text-gray-400 hover:text-white hover:bg-gray-800"
                    }`}
                  >
                    <Star className="h-4 w-4 mr-2" />
                    Highest Rated
                  </button>
                  <button
                    onClick={() => setSortBy("newest")}
                    className={`w-full text-left px-3 py-2 rounded-lg transition flex items-center ${
                      sortBy === "newest"
                        ? "bg-vibni-purple/20 text-vibni-purple"
                        : "text-gray-400 hover:text-white hover:bg-gray-800"
                    }`}
                  >
                    <Sparkles className="h-4 w-4 mr-2" />
                    Newest
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div className="flex-1">
            <div className="mb-6">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-500" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search templates..."
                  className="w-full pl-10 pr-4 py-3 bg-gray-800 border border-white/10 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-vibni-purple transition"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {sortedTemplates.map((template) => {
                const Icon = template.icon
                return (
                  <div
                    key={template.id}
                    className="group bg-gray-800/50 backdrop-blur-sm rounded-xl border border-white/10 overflow-hidden hover:border-white/20 transition-all duration-300"
                  >
                    <div className={`h-48 bg-gradient-to-br ${template.color} relative overflow-hidden`}>
                      <div className="absolute inset-0 bg-black/20" />
                      <div className="absolute inset-0 flex items-center justify-center">
                        <Icon className="h-16 w-16 text-white/80" />
                      </div>
                      {template.isPro && (
                        <div className="absolute top-4 right-4 bg-yellow-500 text-black text-xs font-bold px-2 py-1 rounded">
                          PRO
                        </div>
                      )}
                      <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center space-x-3">
                        <Button size="sm" variant="outline" className="text-white border-white">
                          <Eye className="h-4 w-4 mr-2" />
                          Preview
                        </Button>
                        <Button size="sm" variant="gradient">
                          Use Template
                        </Button>
                      </div>
                    </div>
                    
                    <div className="p-6">
                      <h3 className="text-lg font-semibold text-white mb-2">{template.name}</h3>
                      <p className="text-sm text-gray-400 mb-4">{template.description}</p>
                      
                      <div className="flex flex-wrap gap-2 mb-4">
                        {template.tags.slice(0, 3).map((tag) => (
                          <span
                            key={tag}
                            className="text-xs px-2 py-1 bg-gray-700 text-gray-300 rounded"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                      
                      <div className="flex items-center justify-between text-sm">
                        <div className="flex items-center space-x-3">
                          <div className="flex items-center text-gray-400">
                            <Download className="h-4 w-4 mr-1" />
                            {template.downloads.toLocaleString()}
                          </div>
                          <div className="flex items-center text-yellow-500">
                            <Star className="h-4 w-4 mr-1 fill-current" />
                            {template.rating}
                          </div>
                        </div>
                        <span className="text-xs text-gray-500">by {template.author}</span>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}