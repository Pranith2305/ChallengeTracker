"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { CheckCircle, Shield, Zap, Users, Star } from "lucide-react"
import Image from "next/image"

export default function ExtensionPage() {
  const [activeStep, setActiveStep] = useState(1)

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-indigo-50">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-md border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link href="/" className="flex items-center space-x-2">
              <Image src="/pihu-logo.png" alt="Pihu Notes" width={32} height={32} />
              <span className="text-xl font-bold text-gray-900">Pihu Notes</span>
            </Link>
            <Link href="/">
              <Button variant="ghost" className="text-gray-600 hover:text-gray-900">
                ← Back to Home
              </Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="pt-16 pb-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <Badge className="bg-[#8B3DFF] text-white px-4 py-2 mb-6">Browser Extension</Badge>

          <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            One Click. <span className="text-[#8B3DFF]">Full Notes.</span> No Distractions.
          </h1>

          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            Whether you're interviewing on <strong>Teams</strong>, <strong>Google Meet</strong>, or{" "}
            <strong>Zoom</strong>, Pihu Notes works right inside your call — just click <strong>Enable Pihu Now</strong>
            , and we'll handle the rest.
          </p>

          {/* Download Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-8">
            <Button size="lg" className="bg-[#8B3DFF] hover:bg-[#7A35E6] text-white px-8 py-4 text-lg cursor-pointer">
              <Image src="/chrome-icon.png" alt="Chrome" width={24} height={24} className="mr-3" />
              Download for Chrome
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-[#8B3DFF] text-[#8B3DFF] hover:bg-[#8B3DFF] hover:text-white px-8 py-4 text-lg cursor-pointer bg-transparent"
            >
              <Image src="/edge-icon.png" alt="Edge" width={24} height={24} className="mr-3" />
              Download for Edge
            </Button>
          </div>

          <p className="text-sm text-gray-500">Secure & Free — No credit card required.</p>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Side - Steps */}
            <div className="space-y-8">
              <h2 className="text-3xl font-bold text-gray-900 mb-8">How It Works (3 Simple Steps)</h2>

              <div className="space-y-6">
                <div
                  className={`p-6 rounded-xl border-2 transition-all cursor-pointer ${
                    activeStep === 1 ? "border-[#8B3DFF] bg-purple-50" : "border-gray-200 bg-white"
                  }`}
                  onClick={() => setActiveStep(1)}
                >
                  <div className="flex items-start gap-4">
                    <div className="w-8 h-8 bg-[#8B3DFF] text-white rounded-full flex items-center justify-center font-bold">
                      1
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold text-gray-900 mb-2">Join Your Video Interview</h3>
                      <p className="text-gray-600">Works with Teams, Meet, Zoom web calls.</p>
                    </div>
                  </div>
                </div>

                <div
                  className={`p-6 rounded-xl border-2 transition-all cursor-pointer ${
                    activeStep === 2 ? "border-[#8B3DFF] bg-purple-50" : "border-gray-200 bg-white"
                  }`}
                  onClick={() => setActiveStep(2)}
                >
                  <div className="flex items-start gap-4">
                    <div className="w-8 h-8 bg-[#8B3DFF] text-white rounded-full flex items-center justify-center font-bold">
                      2
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold text-gray-900 mb-2">Click "Enable Pihu Now"</h3>
                      <p className="text-gray-600">A small floating button appears in your meeting toolbar.</p>
                    </div>
                  </div>
                </div>

                <div
                  className={`p-6 rounded-xl border-2 transition-all cursor-pointer ${
                    activeStep === 3 ? "border-[#8B3DFF] bg-purple-50" : "border-gray-200 bg-white"
                  }`}
                  onClick={() => setActiveStep(3)}
                >
                  <div className="flex items-start gap-4">
                    <div className="w-8 h-8 bg-[#8B3DFF] text-white rounded-full flex items-center justify-center font-bold">
                      3
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold text-gray-900 mb-2">Watch Pihu Work</h3>
                      <p className="text-gray-600">
                        Live transcription, auto-tagging, and post-interview summaries without lifting a finger.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Feature Highlights */}
              <div className="space-y-4 pt-6">
                <div className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-green-500" />
                  <span className="text-gray-700">
                    <strong>On-Screen Control</strong> – No switching tabs or apps.
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-green-500" />
                  <span className="text-gray-700">
                    <strong>Real-Time AI Processing</strong> – Captures every word, tags skills instantly.
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-green-500" />
                  <span className="text-gray-700">
                    <strong>Structured Notes in Seconds</strong> – Ready for your ATS or team review.
                  </span>
                </div>
              </div>
            </div>

            {/* Right Side - Interactive Demo */}
            <div className="relative">
              <Card className="bg-white/80 backdrop-blur-sm border-2 border-gray-200 shadow-2xl">
                <CardContent className="p-6">
                  {/* Mock Video Call Interface */}
                  <div className="bg-gray-900 rounded-lg p-4 mb-4">
                    <div className="flex justify-between items-center mb-4">
                      <div className="flex items-center gap-2">
                        <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                        <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                        <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                      </div>
                      <span className="text-white text-sm">Microsoft Teams</span>
                    </div>

                    {/* Video Feeds */}
                    <div className="grid grid-cols-2 gap-2 mb-4">
                      <div className="bg-gray-700 rounded aspect-video flex items-center justify-center">
                        <Users className="w-8 h-8 text-gray-400" />
                      </div>
                      <div className="bg-gray-700 rounded aspect-video flex items-center justify-center">
                        <Users className="w-8 h-8 text-gray-400" />
                      </div>
                    </div>

                    {/* Enable Pihu Button */}
                    <div className="relative">
                      <Button
                        className="absolute bottom-2 right-2 bg-[#8B3DFF] hover:bg-[#7A35E6] text-white animate-pulse cursor-pointer"
                        size="sm"
                      >
                        Enable Pihu Now
                      </Button>
                    </div>
                  </div>

                  {/* Pihu Panel */}
                  {activeStep >= 2 && (
                    <div className="bg-purple-50 border border-purple-200 rounded-lg p-4 animate-slide-in-right">
                      <div className="flex items-center gap-2 mb-3">
                        <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                        <span className="text-sm font-semibold text-[#8B3DFF]">Pihu Active</span>
                      </div>

                      {activeStep >= 3 && (
                        <div className="space-y-2">
                          <div className="text-xs text-gray-600 animate-fade-in">
                            "Tell me about your experience with Python..."
                          </div>
                          <div className="flex gap-2 flex-wrap">
                            <Badge className="bg-yellow-200 text-yellow-800 text-xs animate-bounce-in">Python</Badge>
                            <Badge
                              className="bg-blue-200 text-blue-800 text-xs animate-bounce-in"
                              style={{ animationDelay: "0.2s" }}
                            >
                              Leadership
                            </Badge>
                            <Badge
                              className="bg-green-200 text-green-800 text-xs animate-bounce-in"
                              style={{ animationDelay: "0.4s" }}
                            >
                              Problem Solving
                            </Badge>
                          </div>
                        </div>
                      )}
                    </div>
                  )}
                </CardContent>
              </Card>

              <p className="text-xs text-gray-500 text-center mt-4">
                Pihu Notes runs locally in your browser — secure, private, and fully encrypted.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Security & Trust Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white/50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Secure & Trusted by HR Teams</h2>
            <p className="text-xl text-gray-600">Enterprise-grade security with local processing</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="text-center p-6">
              <Shield className="w-12 h-12 text-[#8B3DFF] mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">End-to-End Encryption</h3>
              <p className="text-gray-600">
                All data processed locally in your browser. Nothing stored on external servers.
              </p>
            </Card>

            <Card className="text-center p-6">
              <Zap className="w-12 h-12 text-[#8B3DFF] mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">Real-Time Processing</h3>
              <p className="text-gray-600">Instant transcription and analysis without delays or buffering.</p>
            </Card>

            <Card className="text-center p-6">
              <Star className="w-12 h-12 text-[#8B3DFF] mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">5-Star Rated</h3>
              <p className="text-gray-600">Loved by 10,000+ HR professionals across leading companies.</p>
            </Card>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-[#8B3DFF] to-purple-600">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-white mb-4">Ready to Transform Your Interviews?</h2>
          <p className="text-xl text-purple-100 mb-8">
            Install Pihu Notes extension and start capturing better interview insights today.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-white text-[#8B3DFF] hover:bg-gray-100 px-8 py-4 text-lg cursor-pointer">
              <Image src="/chrome-icon.png" alt="Chrome" width={24} height={24} className="mr-3" />
              Install Chrome Extension
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-white text-white hover:bg-white hover:text-[#8B3DFF] px-8 py-4 text-lg cursor-pointer bg-transparent"
            >
              <Image src="/edge-icon.png" alt="Edge" width={24} height={24} className="mr-3" />
              Install Edge Extension
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black text-white py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8">
            <div className="space-y-4">
              <div className="flex items-center space-x-2">
                <Image src="/pihu-logo.png" alt="Pihu Notes" width={32} height={32} />
                <span className="text-xl font-bold">Pihu Notes</span>
              </div>
              <p className="text-gray-400">AI-powered interview assistant for better hiring decisions.</p>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Extension</h4>
              <ul className="space-y-2 text-gray-400">
                <li>
                  <a href="#" className="hover:text-white transition-colors cursor-pointer">
                    Chrome Extension
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors cursor-pointer">
                    Edge Extension
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors cursor-pointer">
                    Installation Guide
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Product</h4>
              <ul className="space-y-2 text-gray-400">
                <li>
                  <Link href="/" className="hover:text-white transition-colors">
                    Features
                  </Link>
                </li>
                <li>
                  <Link href="/" className="hover:text-white transition-colors">
                    Pricing
                  </Link>
                </li>
                <li>
                  <Link href="/start-trial" className="hover:text-white transition-colors">
                    Free Trial
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Support</h4>
              <ul className="space-y-2 text-gray-400">
                <li>
                  <Link href="/help-center" className="hover:text-white transition-colors">
                    Help Center
                  </Link>
                </li>
                <li>
                  <Link href="/contact" className="hover:text-white transition-colors">
                    Contact
                  </Link>
                </li>
                <li>
                  <Link href="/privacy" className="hover:text-white transition-colors">
                    Privacy
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-800 mt-12 pt-8 text-center">
            <p className="text-gray-400">
              © 2024 Pihu Notes. All rights reserved. |
              <span className="text-white ml-2">Compatible with Chrome & Edge browsers</span>
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}
