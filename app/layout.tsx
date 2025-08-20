import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Vibni - Build Anything. Ship Everything. Code Nothing.",
  description: "AI-powered full-stack application builder that enables anyone to create production-ready web applications 20x faster than traditional coding.",
  keywords: "AI, no-code, app builder, full-stack, web development, Supabase, Next.js",
  authors: [{ name: "Vibni" }],
  openGraph: {
    title: "Vibni - Build Anything. Ship Everything. Code Nothing.",
    description: "Transform ideas into deployed applications in minutes with AI-powered development",
    type: "website",
    locale: "en_US",
    siteName: "Vibni",
  },
  twitter: {
    card: "summary_large_image",
    title: "Vibni - AI-Powered App Builder",
    description: "Build production-ready applications without writing code",
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="dark">
      <body className={inter.className}>{children}</body>
    </html>
  )
}