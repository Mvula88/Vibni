import { LoginForm } from "@/components/auth/login-form"
import Link from "next/link"
import { Sparkles } from "lucide-react"

export default function LoginPage() {
  return (
    <div className="min-h-screen bg-vibni-dark flex items-center justify-center px-6">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex items-center space-x-2 mb-8">
            <Sparkles className="h-10 w-10 text-vibni-purple" />
            <span className="text-3xl font-bold gradient-text">Vibni</span>
          </Link>
          <h1 className="text-3xl font-bold text-white mb-2">Welcome back</h1>
          <p className="text-gray-400">Sign in to continue building amazing apps</p>
        </div>
        
        <LoginForm />
        
        <p className="text-center text-gray-400 mt-6">
          Don&apos;t have an account?{" "}
          <Link href="/auth/signup" className="text-vibni-purple hover:text-vibni-pink transition">
            Sign up
          </Link>
        </p>
      </div>
    </div>
  )
}