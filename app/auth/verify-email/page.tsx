import Link from "next/link"
import { Sparkles, Mail } from "lucide-react"

export default function VerifyEmailPage() {
  return (
    <div className="min-h-screen bg-vibni-dark flex items-center justify-center px-6">
      <div className="w-full max-w-md text-center">
        <Link href="/" className="inline-flex items-center space-x-2 mb-8">
          <Sparkles className="h-10 w-10 text-vibni-purple" />
          <span className="text-3xl font-bold gradient-text">Vibni</span>
        </Link>
        
        <div className="bg-gray-800/50 backdrop-blur-sm rounded-xl p-8 border border-white/10">
          <div className="w-16 h-16 bg-vibni-gradient rounded-full flex items-center justify-center mx-auto mb-6">
            <Mail className="h-8 w-8 text-white" />
          </div>
          
          <h1 className="text-3xl font-bold text-white mb-2">Check your email</h1>
          <p className="text-gray-400 mb-6">
            We&apos;ve sent you a verification link. Please check your email to complete your registration.
          </p>
          
          <div className="space-y-4">
            <p className="text-sm text-gray-500">
              Didn&apos;t receive the email? Check your spam folder or request a new verification email.
            </p>
            
            <Link
              href="/auth/login"
              className="text-vibni-purple hover:text-vibni-pink transition"
            >
              Back to login
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}