"use client"

import type React from "react"

import { useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Separator } from "@/components/ui/separator"
import { Checkbox } from "@/components/ui/checkbox"

export default function StartTrialPage() {
  const [email, setEmail] = useState("")
  const [otp, setOtp] = useState("")
  const [isOtpSent, setIsOtpSent] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [countdown, setCountdown] = useState(0)
  const [agreeToTerms, setAgreeToTerms] = useState(false)
  const [subscribeToUpdates, setSubscribeToUpdates] = useState(true)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    if (!isOtpSent) {
      await new Promise((resolve) => setTimeout(resolve, 2000))
      console.log("OTP sent to:", email)
      setIsOtpSent(true)
      setCountdown(60)

      const timer = setInterval(() => {
        setCountdown((prev) => {
          if (prev <= 1) {
            clearInterval(timer)
            return 0
          }
          return prev - 1
        })
      }, 1000)
    } else {
      await new Promise((resolve) => setTimeout(resolve, 2000))
      console.log("OTP verification:", { email, otp })
      window.location.href = "/onboarding"
    }

    setIsLoading(false)
  }

  const handleResendOtp = async () => {
    setIsLoading(true)
    await new Promise((resolve) => setTimeout(resolve, 1000))
    console.log("OTP resent to:", email)
    setCountdown(60)

    const timer = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          clearInterval(timer)
          return 0
        }
        return prev - 1
      })
    }, 1000)

    setIsLoading(false)
  }

  const handleSocialSignIn = (provider: string) => {
    console.log(`Sign up with ${provider}`)
    window.location.href = "/onboarding"
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-blue-50 flex items-center justify-center p-4">
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-purple-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-blue-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-2000"></div>
        <div className="absolute top-40 left-40 w-80 h-80 bg-pink-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-4000"></div>
      </div>

      <div className="w-full max-w-md relative">
        {/* Header */}
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex items-center gap-2 mb-6">
            <Image src="/pihu-logo.png" alt="Pihu Logo" width={40} height={40} className="rounded-lg" />
            <span className="text-2xl font-bold text-gray-900">PihuNotes</span>
          </Link>
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Get Started Free</h1>
          <p className="text-gray-600">
            {!isOtpSent ? "No credit card required • 14-day trial" : "Enter the verification code sent to your email"}
          </p>
        </div>

        {/* Sign Up Form */}
        <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl border border-white/20 p-8">
          {/* Social Sign Up Buttons */}
          <div className="space-y-3 mb-6">
            <Button
              type="button"
              variant="outline"
              className="w-full h-12 text-gray-700 border-gray-200 hover:bg-gray-50 transition-all duration-200 bg-transparent"
              onClick={() => handleSocialSignIn("google")}
            >
              <svg className="w-5 h-5 mr-3" viewBox="0 0 24 24">
                <path
                  fill="#4285F4"
                  d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                />
                <path
                  fill="#34A853"
                  d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                />
                <path
                  fill="#FBBC05"
                  d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                />
                <path
                  fill="#EA4335"
                  d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                />
              </svg>
              Continue with Google
            </Button>

            <Button
              type="button"
              variant="outline"
              className="w-full h-12 text-gray-700 border-gray-200 hover:bg-gray-50 transition-all duration-200 bg-transparent"
              onClick={() => handleSocialSignIn("microsoft")}
            >
              <svg className="w-5 h-5 mr-3" viewBox="0 0 24 24">
                <path fill="#F25022" d="M1 1h10v10H1z" />
                <path fill="#00A4EF" d="M13 1h10v10H13z" />
                <path fill="#7FBA00" d="M1 13h10v10H1z" />
                <path fill="#FFB900" d="M13 13h10v10H13z" />
              </svg>
              Continue with Microsoft
            </Button>
          </div>

          <div className="relative mb-6">
            <Separator className="bg-gray-200" />
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="bg-white px-4 text-sm text-gray-500">or continue with email</span>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email" className="text-sm font-medium text-gray-700">
                Work Email
              </Label>
              <Input
                id="email"
                type="email"
                placeholder="you@company.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                disabled={isOtpSent}
                className="h-12 border-gray-200 focus:border-[#8B3DFF] focus:ring-[#8B3DFF] disabled:bg-gray-50"
              />
            </div>

            {isOtpSent && (
              <div className="space-y-2">
                <Label htmlFor="otp" className="text-sm font-medium text-gray-700">
                  Verification Code
                </Label>
                <Input
                  id="otp"
                  type="text"
                  placeholder="Enter 6-digit code"
                  value={otp}
                  onChange={(e) => setOtp(e.target.value.replace(/\D/g, "").slice(0, 6))}
                  required
                  maxLength={6}
                  className="h-12 border-gray-200 focus:border-[#8B3DFF] focus:ring-[#8B3DFF] text-center text-lg tracking-widest"
                />
                <p className="text-xs text-gray-500 text-center">Code sent to {email}</p>
              </div>
            )}

            {!isOtpSent && (
              <div className="space-y-3">
                <div className="flex items-start space-x-3">
                  <Checkbox
                    id="terms"
                    checked={agreeToTerms}
                    onCheckedChange={(checked) => setAgreeToTerms(checked as boolean)}
                    className="mt-1"
                  />
                  <Label htmlFor="terms" className="text-sm text-gray-600 leading-relaxed">
                    I agree to the{" "}
                    <Link href="/terms" className="text-[#8B3DFF] hover:underline">
                      Terms of Service
                    </Link>{" "}
                    and{" "}
                    <Link href="/privacy" className="text-[#8B3DFF] hover:underline">
                      Privacy Policy
                    </Link>
                  </Label>
                </div>

                <div className="flex items-start space-x-3">
                  <Checkbox
                    id="updates"
                    checked={subscribeToUpdates}
                    onCheckedChange={(checked) => setSubscribeToUpdates(checked as boolean)}
                    className="mt-1 data-[state=checked]:bg-[#8B3DFF] data-[state=checked]:border-[#8B3DFF]"
                  />
                  <Label htmlFor="updates" className="text-sm text-gray-600 leading-relaxed">
                    Send me product updates and HR industry insights
                  </Label>
                </div>
              </div>
            )}

            {isOtpSent && (
              <div className="text-center">
                {countdown > 0 ? (
                  <p className="text-sm text-gray-500">Resend code in {countdown}s</p>
                ) : (
                  <button
                    type="button"
                    onClick={handleResendOtp}
                    disabled={isLoading}
                    className="text-sm text-[#8B3DFF] hover:text-purple-700 transition-colors underline"
                  >
                    Resend verification code
                  </button>
                )}
              </div>
            )}

            <Button
              type="submit"
              disabled={isLoading || (!isOtpSent && (!email || !agreeToTerms)) || (isOtpSent && otp.length !== 6)}
              className="w-full h-12 bg-[#8B3DFF] hover:bg-purple-700 text-white font-semibold transition-all duration-200 cursor-pointer"
            >
              {isLoading ? (
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                  {!isOtpSent ? "Sending code..." : "Verifying..."}
                </div>
              ) : !isOtpSent ? (
                "Start Free Trial - No Credit Card Required"
              ) : (
                "Verify & Start Trial"
              )}
            </Button>
          </form>

          <div className="mt-6 text-center">
            <p className="text-sm text-gray-600">
              Already have an account?{" "}
              <Link href="/signin" className="text-[#8B3DFF] hover:text-purple-700 font-semibold transition-colors">
                Sign in
              </Link>
            </p>
          </div>
        </div>

        {!isOtpSent && (
          <div className="mt-6 bg-white/60 backdrop-blur-sm rounded-xl border border-white/30 p-4 text-center">
            <p className="text-sm text-[#8B3DFF] font-medium flex items-center justify-center space-x-1">
              <span>🔒</span>
              <span>14-day free trial • No setup fees • Cancel anytime</span>
            </p>
          </div>
        )}

        <div className="mt-8 text-center">
          <p className="text-xs text-gray-500">
            By signing up, you agree to our{" "}
            <Link href="/privacy" className="text-[#8B3DFF] hover:underline">
              Privacy Policy
            </Link>{" "}
            and{" "}
            <Link href="/terms" className="text-[#8B3DFF] hover:underline">
              Terms of Service
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}
