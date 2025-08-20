"use client"

import { Button } from "@/components/ui/button"
import { ArrowRight, Sparkles } from "lucide-react"
import Link from "next/link"

export function CTASection() {
  return (
    <section className="py-20 px-6">
      <div className="container mx-auto max-w-4xl">
        <div className="relative">
          <div className="absolute inset-0 bg-vibni-gradient rounded-3xl blur-3xl opacity-30" />
          
          <div className="relative bg-gray-900/80 backdrop-blur-sm rounded-3xl p-12 border border-white/10">
            <div className="text-center space-y-6">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-vibni-gradient mb-4">
                <Sparkles className="h-8 w-8 text-white" />
              </div>
              
              <h2 className="text-4xl md:text-5xl font-bold text-white">
                Ready to Build Your Next
                <br />
                <span className="gradient-text">Big Thing?</span>
              </h2>
              
              <p className="text-xl text-gray-400 max-w-2xl mx-auto">
                Join thousands of builders who are shipping faster with Vibni. 
                Start free, no credit card required.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-4">
                <Link href="/auth/signup">
                  <Button size="lg" variant="gradient" className="text-lg px-8 group">
                    Start Building Now
                    <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition" />
                  </Button>
                </Link>
                <Link href="/docs">
                  <Button size="lg" variant="outline" className="text-lg px-8">
                    Read Documentation
                  </Button>
                </Link>
              </div>
              
              <div className="pt-8 flex flex-wrap justify-center gap-8">
                <div className="text-center">
                  <div className="text-3xl font-bold text-white">1M+</div>
                  <div className="text-sm text-gray-400">Apps Built</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-white">50K+</div>
                  <div className="text-sm text-gray-400">Active Builders</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-white">5min</div>
                  <div className="text-sm text-gray-400">Avg. Deploy Time</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-white">99.9%</div>
                  <div className="text-sm text-gray-400">Uptime SLA</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <footer className="mt-20 border-t border-white/10 pt-12">
        <div className="container mx-auto max-w-7xl px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div>
              <h4 className="font-semibold text-white mb-4">Product</h4>
              <ul className="space-y-2">
                <li><Link href="/features" className="text-gray-400 hover:text-white transition">Features</Link></li>
                <li><Link href="/pricing" className="text-gray-400 hover:text-white transition">Pricing</Link></li>
                <li><Link href="/showcase" className="text-gray-400 hover:text-white transition">Showcase</Link></li>
                <li><Link href="/roadmap" className="text-gray-400 hover:text-white transition">Roadmap</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-white mb-4">Resources</h4>
              <ul className="space-y-2">
                <li><Link href="/docs" className="text-gray-400 hover:text-white transition">Documentation</Link></li>
                <li><Link href="/tutorials" className="text-gray-400 hover:text-white transition">Tutorials</Link></li>
                <li><Link href="/blog" className="text-gray-400 hover:text-white transition">Blog</Link></li>
                <li><Link href="/api" className="text-gray-400 hover:text-white transition">API Reference</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-white mb-4">Company</h4>
              <ul className="space-y-2">
                <li><Link href="/about" className="text-gray-400 hover:text-white transition">About</Link></li>
                <li><Link href="/careers" className="text-gray-400 hover:text-white transition">Careers</Link></li>
                <li><Link href="/contact" className="text-gray-400 hover:text-white transition">Contact</Link></li>
                <li><Link href="/press" className="text-gray-400 hover:text-white transition">Press</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-white mb-4">Legal</h4>
              <ul className="space-y-2">
                <li><Link href="/privacy" className="text-gray-400 hover:text-white transition">Privacy</Link></li>
                <li><Link href="/terms" className="text-gray-400 hover:text-white transition">Terms</Link></li>
                <li><Link href="/security" className="text-gray-400 hover:text-white transition">Security</Link></li>
                <li><Link href="/cookies" className="text-gray-400 hover:text-white transition">Cookies</Link></li>
              </ul>
            </div>
          </div>
          
          <div className="mt-12 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center space-x-2 mb-4 md:mb-0">
              <Sparkles className="h-6 w-6 text-vibni-purple" />
              <span className="text-xl font-bold gradient-text">Vibni</span>
            </div>
            <p className="text-gray-400 text-sm">
              © 2024 Vibni. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </section>
  )
}