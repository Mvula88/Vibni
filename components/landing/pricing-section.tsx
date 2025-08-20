"use client"

import { Button } from "@/components/ui/button"
import { Check, X, Sparkles } from "lucide-react"
import Link from "next/link"

const plans = [
  {
    name: "Vibni Free",
    price: "$0",
    period: "forever",
    description: "Perfect for trying out Vibni",
    features: [
      "3 projects",
      "1,000 AI generations/month",
      "Community support",
      "Basic deployments",
      "Export to GitHub",
      "Public projects only"
    ],
    notIncluded: [
      "Custom domains",
      "Team collaboration",
      "Priority support",
      "Advanced integrations"
    ],
    cta: "Start Free",
    highlighted: false
  },
  {
    name: "Vibni Pro",
    price: "$29",
    period: "/month",
    description: "For professional developers",
    features: [
      "Unlimited projects",
      "10,000 AI generations/month",
      "Priority support",
      "Advanced deployments",
      "Custom domains",
      "Private projects",
      "GitHub integration",
      "SSL certificates",
      "Analytics dashboard"
    ],
    notIncluded: [
      "Team collaboration",
      "SSO authentication"
    ],
    cta: "Start Pro Trial",
    highlighted: true
  },
  {
    name: "Vibni Teams",
    price: "$99",
    period: "/month per seat",
    description: "For teams and agencies",
    features: [
      "Everything in Pro",
      "50,000 AI generations/month",
      "Team collaboration",
      "Private workspaces",
      "SSO authentication",
      "Advanced permissions",
      "Dedicated support",
      "Custom branding",
      "API access",
      "Audit logs"
    ],
    notIncluded: [],
    cta: "Start Team Trial",
    highlighted: false
  }
]

export function PricingSection() {
  return (
    <section id="pricing" className="py-20 px-6">
      <div className="container mx-auto max-w-7xl">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white">
            Simple, Transparent <span className="gradient-text">Pricing</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Start free and scale as you grow. No hidden fees, no surprises.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {plans.map((plan, index) => (
            <div
              key={index}
              className={`relative rounded-2xl p-8 ${
                plan.highlighted
                  ? "bg-gradient-to-b from-vibni-purple/20 to-vibni-pink/20 border-2 border-vibni-purple"
                  : "bg-gray-800/50 border border-white/10"
              }`}
            >
              {plan.highlighted && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <div className="bg-vibni-gradient text-white text-sm font-semibold px-4 py-1 rounded-full flex items-center">
                    <Sparkles className="h-4 w-4 mr-1" />
                    Most Popular
                  </div>
                </div>
              )}

              <div className="space-y-4">
                <div>
                  <h3 className="text-2xl font-bold text-white">{plan.name}</h3>
                  <p className="text-gray-400 mt-2">{plan.description}</p>
                </div>

                <div className="flex items-baseline">
                  <span className="text-5xl font-bold text-white">{plan.price}</span>
                  <span className="text-gray-400 ml-2">{plan.period}</span>
                </div>

                <Link href="/auth/signup">
                  <Button
                    className="w-full"
                    variant={plan.highlighted ? "gradient" : "outline"}
                    size="lg"
                  >
                    {plan.cta}
                  </Button>
                </Link>

                <div className="space-y-3 pt-6">
                  {plan.features.map((feature, featureIndex) => (
                    <div key={featureIndex} className="flex items-start">
                      <Check className="h-5 w-5 text-green-500 mr-3 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-300">{feature}</span>
                    </div>
                  ))}
                  {plan.notIncluded.map((feature, featureIndex) => (
                    <div key={featureIndex} className="flex items-start">
                      <X className="h-5 w-5 text-gray-600 mr-3 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-500">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 bg-gray-800/50 rounded-2xl p-8 border border-white/10">
          <div className="text-center space-y-4">
            <h3 className="text-3xl font-bold text-white">
              Need More? Let&apos;s Talk Enterprise
            </h3>
            <p className="text-lg text-gray-400 max-w-2xl mx-auto">
              Unlimited AI generations, custom model training, dedicated support, 
              on-premise deployment, and custom SLA.
            </p>
            <Button size="lg" variant="outline" className="text-lg px-8">
              Contact Sales
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}