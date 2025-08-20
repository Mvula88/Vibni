import { SignupForm } from "@/components/auth/signup-form"
import Link from "next/link"
import { Sparkles } from "lucide-react"

export default function SignupPage() {
  return (
    <div className="min-h-screen bg-vibni-dark flex items-center justify-center px-6">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex items-center space-x-2 mb-8">
            <Sparkles className="h-10 w-10 text-vibni-purple" />
            <span className="text-3xl font-bold gradient-text">Vibni</span>
          </Link>
          <h1 className="text-3xl font-bold text-white mb-2">Create your account</h1>
          <p className="text-gray-400">Start building amazing apps in minutes</p>
        </div>
        
        <SignupForm />
        
        <p className="text-center text-gray-400 mt-6">
          Already have an account?{" "}
          <Link href="/auth/login" className="text-vibni-purple hover:text-vibni-pink transition">
            Sign in
          </Link>
        </p>
      </div>
    </div>
  )
}