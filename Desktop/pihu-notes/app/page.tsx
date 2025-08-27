"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { MessageSquare, Target, Brain, BarChart3, Shield, Zap, Mic, X } from "lucide-react"

import Header from "@/components/Header"
import HeroSection from "@/components/HeroSection"
import HowItWorksSection from "@/components/HowItWorksSection"
// import EngagementPopup from "@/components/EngagementPopup"

export default function Home() {
  const [showPopup, setShowPopup] = useState(false)

  useEffect(() => {
    const hasSeenPopup = sessionStorage.getItem("pihu-popup-shown")

    if (!hasSeenPopup) {
      const timer = setTimeout(() => {
        setShowPopup(true)
        sessionStorage.setItem("pihu-popup-shown", "true")
      }, 10000)

      return () => clearTimeout(timer)
    }
  }, [])

  const closePopup = () => {
    setShowPopup(false)
  }

  return (
    <div className="min-h-screen bg-white">
      {showPopup && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-[100] flex items-center justify-center p-4 animate-fade-in">
          <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-8 relative animate-zoom-fade-up">
            <button
              onClick={closePopup}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="text-center space-y-6">
              <div className="relative">
                <div className="w-16 h-16 bg-gradient-to-br from-[#8B3DFF] to-purple-600 rounded-full mx-auto flex items-center justify-center animate-bounce">
                  <Mic className="w-8 h-8 text-white" />
                </div>
                <div className="absolute -top-2 -right-2 w-6 h-6 bg-green-500 rounded-full animate-pulse"></div>
              </div>

              <div className="space-y-3">
                <h3 className="text-2xl font-bold text-gray-900">
                  Let <span className="text-[#8B3DFF]">Pihu</span> Take Your Interview Notes
                </h3>
                <p className="text-gray-600">
                  Stop juggling between listening and note-taking. Focus on the conversation while Pihu captures
                  everything intelligently.
                </p>
              </div>

              <div className="flex items-center justify-center gap-4 text-sm text-gray-500">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                  <span>Real-time transcription</span>
                </div>
                <div className="flex items-center gap-2">
                  <div
                    className="w-2 h-2 bg-blue-500 rounded-full animate-pulse"
                    style={{ animationDelay: "0.5s" }}
                  ></div>
                  <span>AI insights</span>
                </div>
              </div>

              <div className="space-y-3">
                <Link href="/start-trial">
                  <Button
                    className="w-full bg-gradient-to-r from-[#8B3DFF] to-purple-600 hover:from-purple-600 hover:to-[#8B3DFF] text-white font-semibold py-3 rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
                    onClick={closePopup}
                  >
                    Start Free Trial - No Credit Card Required
                  </Button>
                </Link>
                <button
                  onClick={closePopup}
                  className="w-full text-gray-500 hover:text-gray-700 transition-colors text-sm"
                >
                  Maybe later
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      <Header />

      <HeroSection />

      <HowItWorksSection />

      {/* Enable Pihu Now Section */}
      <section className="py-20 bg-gradient-to-br from-indigo-50 via-purple-50 to-blue-50 relative overflow-hidden">
        {/* Background Elements */}
        <div className="absolute inset-0">
          <div className="absolute top-20 left-10 w-32 h-32 bg-purple-200/30 rounded-full blur-3xl animate-float"></div>
          <div
            className="absolute bottom-20 right-10 w-40 h-40 bg-blue-200/30 rounded-full blur-3xl animate-float"
            style={{ animationDelay: "2s" }}
          ></div>
          <div
            className="absolute top-1/2 left-1/3 w-24 h-24 bg-indigo-200/30 rounded-full blur-2xl animate-float"
            style={{ animationDelay: "4s" }}
          ></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
              <span style={{ color: "#8B3DFF" }}>One Click.</span> Full Notes.{" "}
              <span style={{ color: "#8B3DFF" }}>No Distractions.</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
              Whether you're interviewing on <strong>Teams</strong>, <strong>Google Meet</strong>, or{" "}
              <strong>Zoom</strong>, Pihu Notes works right inside your call — just click{" "}
              <strong>"Enable Pihu Now"</strong>, and we'll handle the rest.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Left Side - How It Works Steps */}
            <div className="space-y-8">
              <div className="space-y-6">
                <div className="flex items-start gap-4 group">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#8B3DFF] to-purple-600 flex items-center justify-center text-white font-bold text-lg shadow-lg group-hover:scale-110 transition-transform duration-300">
                    1
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">Join Your Video Interview</h3>
                    <p className="text-gray-600">Works with Teams, Meet, Zoom web calls seamlessly.</p>
                  </div>
                </div>

                <div className="flex items-start gap-4 group">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#8B3DFF] to-purple-600 flex items-center justify-center text-white font-bold text-lg shadow-lg group-hover:scale-110 transition-transform duration-300">
                    2
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">Click "Enable Pihu Now"</h3>
                    <p className="text-gray-600">A small floating button appears in your meeting toolbar.</p>
                  </div>
                </div>

                <div className="flex items-start gap-4 group">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#8B3DFF] to-purple-600 flex items-center justify-center text-white font-bold text-lg shadow-lg group-hover:scale-110 transition-transform duration-300">
                    3
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">Watch Pihu Work</h3>
                    <p className="text-gray-600">
                      Live transcription, auto-tagging, and post-interview summaries without lifting a finger.
                    </p>
                  </div>
                </div>
              </div>

              {/* Feature Highlights */}
              <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-xl border border-white/30">
                <h4 className="text-lg font-bold text-gray-900 mb-4">Why Recruiters Love It:</h4>
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-purple-100 flex items-center justify-center">
                      <span className="text-[#8B3DFF] text-sm">🖥</span>
                    </div>
                    <span className="text-gray-700">
                      <strong>On-Screen Control</strong> — No switching tabs or apps
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-purple-100 flex items-center justify-center">
                      <span className="text-[#8B3DFF] text-sm">⚡</span>
                    </div>
                    <span className="text-gray-700">
                      <strong>Real-Time AI Processing</strong> — Captures every word, tags skills instantly
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-purple-100 flex items-center justify-center">
                      <span className="text-[#8B3DFF] text-sm">📊</span>
                    </div>
                    <span className="text-gray-700">
                      <strong>Structured Notes in Seconds</strong> — Ready for your ATS or team review
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Side - Interactive Animation */}
            <div className="relative">
              <div className="bg-white/90 backdrop-blur-sm rounded-3xl shadow-2xl border border-white/50 p-8 relative overflow-hidden group">
                {/* Mock Video Call Interface */}
                <div className="space-y-6">
                  {/* Video Call Header */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                      <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                      <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                    </div>
                    <Badge className="bg-green-100 text-green-700 border-green-200">
                      <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse mr-2"></div>
                      Microsoft Teams
                    </Badge>
                  </div>

                  {/* Video Participants Area */}
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-gradient-to-br from-gray-100 to-gray-200 rounded-xl p-4 h-32 flex items-center justify-center relative">
                      <div className="w-16 h-16 bg-[#8B3DFF] rounded-full flex items-center justify-center">
                        <span className="text-white font-bold text-lg">HR</span>
                      </div>
                      <div className="absolute bottom-2 left-2 bg-black/70 text-white text-xs px-2 py-1 rounded">
                        You (Interviewer)
                      </div>
                    </div>
                    <div className="bg-gradient-to-br from-blue-100 to-blue-200 rounded-xl p-4 h-32 flex items-center justify-center relative">
                      <div className="w-16 h-16 bg-blue-500 rounded-full flex items-center justify-center">
                        <span className="text-white font-bold text-lg">JD</span>
                      </div>
                      <div className="absolute bottom-2 left-2 bg-black/70 text-white text-xs px-2 py-1 rounded">
                        John Doe (Candidate)
                      </div>
                    </div>
                  </div>

                  {/* Enable Pihu Button - Animated */}
                  <div className="relative">
                    <div className="absolute bottom-4 right-4 z-20">
                      <div className="relative group cursor-pointer">
                        <div className="absolute -inset-2 bg-gradient-to-r from-[#8B3DFF] to-purple-600 rounded-full opacity-30 animate-pulse"></div>
                        <Button
                          style={{ backgroundColor: "#8B3DFF" }}
                          className="text-white hover:opacity-90 px-6 py-3 text-sm font-semibold shadow-lg relative z-10 animate-bounce"
                        >
                          <div className="flex items-center gap-2">
                            <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
                            Enable Pihu Now
                          </div>
                        </Button>
                      </div>
                    </div>

                    {/* Meeting Controls */}
                    <div className="bg-gray-800 rounded-xl p-4 flex items-center justify-center gap-4">
                      <div className="w-10 h-10 bg-gray-600 rounded-full flex items-center justify-center">
                        <Mic className="w-5 h-5 text-white" />
                      </div>
                      <div className="w-10 h-10 bg-gray-600 rounded-full flex items-center justify-center">
                        <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M23 12l-7.071 7.071-1.414-1.414L20.172 12l-5.657-5.657 1.414-1.414L23 12zM3.828 12l5.657 5.657-1.414 1.414L1 12l7.071-7.071 1.414 1.414L3.828 12z" />
                        </svg>
                      </div>
                      <div className="w-10 h-10 bg-red-600 rounded-full flex items-center justify-center">
                        <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z" />
                        </svg>
                      </div>
                    </div>
                  </div>

                  {/* Pihu Panel Slides In */}
                  <div className="bg-gradient-to-br from-purple-50 to-blue-50 rounded-xl p-4 border-2 border-[#8B3DFF] animate-slide-in-right">
                    <div className="flex items-center gap-2 mb-3">
                      <Image src="/pihu-logo.png" alt="Pihu" width={20} height={20} />
                      <span className="font-bold text-[#8B3DFF]">Pihu Notes</span>
                      <Badge className="bg-green-100 text-green-700 text-xs">Active</Badge>
                    </div>

                    <div className="space-y-2 text-xs">
                      <div className="bg-white/70 rounded p-2 animate-fade-in">
                        <span className="font-medium text-[#8B3DFF]">HR:</span> "Tell me about your React experience"
                      </div>
                      <div className="bg-blue-50 rounded p-2 animate-fade-in" style={{ animationDelay: "1s" }}>
                        <span className="font-medium text-blue-600">Candidate:</span> "I have
                        <span className="bg-yellow-200 px-1 rounded animate-pulse" style={{ animationDelay: "2s" }}>
                          {" "}
                          3 years
                        </span>{" "}
                        with
                        <span className="bg-yellow-200 px-1 rounded animate-pulse" style={{ animationDelay: "2.5s" }}>
                          {" "}
                          React
                        </span>
                        ..."
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-1 mt-3">
                      <Badge className="bg-[#8B3DFF] text-white text-xs animate-bounce-in">React</Badge>
                      <Badge
                        className="bg-blue-500 text-white text-xs animate-bounce-in"
                        style={{ animationDelay: "0.5s" }}
                      >
                        3+ Years
                      </Badge>
                      <Badge
                        className="bg-green-500 text-white text-xs animate-bounce-in"
                        style={{ animationDelay: "1s" }}
                      >
                        Frontend
                      </Badge>
                    </div>
                  </div>
                </div>

                {/* Floating Elements */}
                <div className="absolute -top-4 -right-4 w-8 h-8 bg-gradient-to-br from-[#8B3DFF] to-purple-600 rounded-full opacity-30 animate-bounce"></div>
                <div className="absolute -bottom-3 -left-3 w-6 h-6 bg-gradient-to-br from-blue-400 to-indigo-500 rounded-full opacity-40 animate-pulse"></div>
              </div>

              {/* Security Note */}
              <div className="text-center mt-6">
                <p className="text-sm text-gray-500 italic">
                  🔒 <strong>Pihu Notes runs locally in your browser</strong> — secure, private, and fully encrypted.
                </p>
              </div>
            </div>
          </div>

          {/* Download Buttons */}
          <div className="text-center mt-16">
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 shadow-xl border border-white/30 max-w-2xl mx-auto">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Get Started in Seconds</h3>
              <p className="text-gray-600 mb-6">Download the browser extension and transform your interviews today.</p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button
                  size="lg"
                  className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 text-lg font-semibold shadow-lg"
                >
                  <div className="flex items-center gap-3">
                    <Image src="/chrome-icon.png" alt="Chrome" width={24} height={24} />
                    Download for Chrome
                  </div>
                </Button>
                <Button
                  size="lg"
                  className="bg-green-600 hover:bg-green-700 text-white px-8 py-4 text-lg font-semibold shadow-lg"
                >
                  <div className="flex items-center gap-3">
                    <Image src="/edge-icon.png" alt="Edge" width={24} height={24} />
                    Download for Edge
                  </div>
                </Button>
              </div>

              <p className="text-sm text-gray-500 mt-4">
                <strong>Secure & Free</strong> — No credit card required
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Why HR Teams Love Pihu Note Taker */}
      <section
        id="why-hr-teams-love"
        className="py-20 bg-gradient-to-br from-indigo-50 via-purple-50 to-blue-50 relative overflow-hidden"
      >
        <div className="absolute top-10 left-10 w-32 h-32 bg-purple-200 rounded-full opacity-20 animate-pulse"></div>
        <div
          className="absolute bottom-20 right-20 w-24 h-24 bg-blue-300 rounded-full opacity-30 animate-bounce"
          style={{ animationDelay: "1s" }}
        ></div>
        <div
          className="absolute top-1/2 left-1/4 w-16 h-16 bg-indigo-300 rounded-full opacity-25 animate-pulse"
          style={{ animationDelay: "2s" }}
        ></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-16">
            <Badge className="bg-white/80 text-[#8B3DFF] border-purple-200 px-6 py-3 mb-6 backdrop-blur-sm">
              ✨ Loved by 10,000+ HR Professionals
            </Badge>
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
              Why HR Teams Love <span style={{ color: "#8B3DFF" }}>Pihu Note Taker</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Smart AI that works quietly in the background, so you can focus on building meaningful connections with
              candidates.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Enhanced Card 1 - Real-Time Transcription */}
            <div className="group">
              <Card className="border-0 shadow-xl hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-3 bg-white/80 backdrop-blur-sm animate-zoom-fade-up overflow-hidden">
                <CardContent className="p-8 relative">
                  <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-purple-100 to-blue-100 rounded-full -translate-y-10 translate-x-10 opacity-50 group-hover:scale-150 transition-transform duration-500"></div>

                  <div className="relative z-10">
                    <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#8B3DFF] to-purple-600 flex items-center justify-center mb-6 group-hover:animate-float shadow-lg">
                      <MessageSquare className="w-8 h-8 text-white" />
                    </div>

                    <h3 className="text-xl font-bold text-gray-900 mb-4 group-hover:text-[#8B3DFF] transition-colors">
                      Real-Time Transcription
                    </h3>

                    {/* Visual Demo */}
                    <div className="bg-gradient-to-br from-gray-50 to-purple-50 rounded-xl p-4 mb-4 border border-purple-100">
                      <div className="flex items-center gap-2 mb-2">
                        <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                        <span className="text-xs font-medium text-gray-600">Live Recording</span>
                      </div>
                      <div className="space-y-2 text-xs">
                        <div className="bg-white/70 rounded-lg p-2">
                          <span className="font-medium text-[#8B3DFF]">Interviewer:</span> "Tell me about your
                          experience"
                        </div>
                        <div classNameclassName="bg-blue-50 rounded-lg p-2">
                          <span className="font-medium text-blue-600">Candidate:</span> "I have 5 years in..."
                        </div>
                      </div>
                    </div>

                    <p className="text-gray-600 leading-relaxed">
                      Every word captured with <strong className="text-[#8B3DFF]">speaker labels</strong> and perfect
                      accuracy. Never miss important details again.
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Enhanced Card 2 - Skill Auto-Tagging */}
            <div className="group" style={{ animationDelay: "0.1s" }}>
              <Card className="border-0 shadow-xl hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-3 bg-white/80 backdrop-blur-sm animate-zoom-fade-up overflow-hidden">
                <CardContent className="p-8 relative">
                  <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-yellow-100 to-orange-100 rounded-full -translate-y-10 translate-x-10 opacity-50 group-hover:scale-150 transition-transform duration-500"></div>

                  <div className="relative z-10">
                    <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-yellow-500 to-orange-500 flex items-center justify-center mb-6 group-hover:animate-float shadow-lg">
                      <Target className="w-8 h-8 text-white" />
                    </div>

                    <h3 className="text-xl font-bold text-gray-900 mb-4 group-hover:text-yellow-600 transition-colors">
                      Skill Auto-Tagging
                    </h3>

                    {/* Visual Demo */}
                    <div className="bg-gradient-to-br from-yellow-50 to-orange-50 rounded-xl p-4 mb-4 border border-yellow-200">
                      <div className="text-xs text-gray-700 mb-2">
                        "I'm experienced with <span className="bg-yellow-200 px-1 rounded animate-pulse">Python</span>{" "}
                        and{" "}
                        <span className="bg-yellow-200 px-1 rounded animate-pulse" style={{ animationDelay: "0.5s" }}>
                          React
                        </span>
                        "
                      </div>
                      <div className="flex flex-wrap gap-1">
                        <Badge className="bg-[#8B3DFF] text-white text-xs animate-bounce-in">Python</Badge>
                        <Badge
                          className="bg-blue-500 text-white text-xs animate-bounce-in"
                          style={{ animationDelay: "0.3s" }}
                        >
                          React
                        </Badge>
                        <Badge
                          className="bg-green-500 text-white text-xs animate-bounce-in"
                          style={{ animationDelay: "0.6s" }}
                        >
                          Frontend
                        </Badge>
                      </div>
                    </div>

                    <p className="text-gray-600 leading-relaxed">
                      Detects and tags skills as they're mentioned —{" "}
                      <strong className="text-yellow-600">no manual note-taking</strong> required.
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Enhanced Card 3 - AI-Driven Prompts */}
            <div className="group" style={{ animationDelay: "0.2s" }}>
              <Card className="border-0 shadow-xl hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-3 bg-white/80 backdrop-blur-sm animate-zoom-fade-up overflow-hidden">
                <CardContent className="p-8 relative">
                  <div classNameclassName="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-green-100 to-emerald-100 rounded-full -translate-y-10 translate-x-10 opacity-50 group-hover:scale-150 transition-transform duration-500"></div>

                  <div className="relative z-10">
                    <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-green-500 to-emerald-500 flex items-center justify-center mb-6 group-hover:animate-float shadow-lg">
                      <Brain className="w-8 h-8 text-white" />
                    </div>

                    <h3 className="text-xl font-bold text-gray-900 mb-4 group-hover:text-green-600 transition-colors">
                      AI-Driven Prompts
                    </h3>

                    {/* Visual Demo */}
                    <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-4 mb-4 border border-green-200">
                      <div className="bg-white/80 rounded-lg p-3 border-l-4 border-green-500">
                        <div className="flex items-center gap-2 mb-1">
                          <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                          <span className="text-xs font-medium text-green-700">💡 AI Suggestion</span>
                        </div>
                        <p className="text-xs text-green-600">"Ask about their experience with team leadership"</p>
                      </div>
                    </div>

                    <p className="text-gray-600 leading-relaxed">
                      Suggests <strong className="text-green-600">follow-up questions</strong> based on live
                      conversation to uncover deeper insights.
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Enhanced Card 4 - Instant Summaries */}
            <div className="group" style={{ animationDelay: "0.3s" }}>
              <Card className="border-0 shadow-xl hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-3 bg-white/80 backdrop-blur-sm animate-zoom-fade-up overflow-hidden">
                <CardContent className="p-8 relative">
                  <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-blue-100 to-indigo-100 rounded-full -translate-y-10 translate-x-10 opacity-50 group-hover:scale-150 transition-transform duration-500"></div>

                  <div className="relative z-10">
                    <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-500 flex items-center justify-center mb-6 group-hover:animate-float shadow-lg">
                      <BarChart3 className="w-8 h-8 text-white" />
                    </div>

                    <h3 className="text-xl font-bold text-gray-900 mb-4 group-hover:text-blue-600 transition-colors">
                      Instant Summaries
                    </h3>

                    {/* Visual Demo */}
                    <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl p-4 mb-4 border border-blue-200">
                      <div className="bg-white/80 rounded-lg p-3">
                        <div className="text-xs font-medium text-blue-700 mb-2">📊 Interview Summary</div>
                        <div className="space-y-2 text-xs">
                          <div className="flex items-center gap-2">
                            <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                            <span>Strong technical skills</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                            <span>Excellent communication</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                            <span>Leadership potential</span>
                          </div>
                        </div>
                        <Badge className="bg-green-100 text-green-800 text-xs mt-2">✅ Recommended</Badge>
                      </div>
                    </div>

                    <p className="text-gray-600 leading-relaxed">
                      Clear, <strong className="text-blue-600">concise interview summaries</strong> for faster
                      decision-making and team alignment.
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Enhanced Card 5 - Bias Reduction */}
            <div className="group" style={{ animationDelay: "0.4s" }}>
              <Card className="border-0 shadow-xl hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-3 bg-white/80 backdrop-blur-sm animate-zoom-fade-up overflow-hidden">
                <CardContent className="p-8 relative">
                  <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-red-100 to-pink-100 rounded-full -translate-y-10 translate-x-10 opacity-50 group-hover:scale-150 transition-transform duration-500"></div>

                  <div className="relative z-10">
                    <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-red-500 to-pink-500 flex items-center justify-center mb-6 group-hover:animate-float shadow-lg">
                      <Shield className="w-8 h-8 text-white" />
                    </div>

                    <h3 className="text-xl font-bold text-gray-900 mb-4 group-hover:text-red-600 transition-colors">
                      Bias Reduction
                    </h3>

                    {/* Visual Demo */}
                    <div className="bg-gradient-to-br from-red-50 to-pink-50 rounded-xl p-4 mb-4 border border-red-200">
                      <div className="bg-white/80 rounded-lg p-3">
                        <div className="text-xs font-medium text-red-700 mb-2">🎯 Objective Analysis</div>
                        <div className="space-y-1 text-xs text-gray-600">
                          <div>• Skills-based evaluation</div>
                          <div>• Consistent scoring criteria</div>
                          <div>• Data-driven insights</div>
                        </div>
                        <div className="mt-2 text-xs text-red-600 font-medium">Bias risk: Low ✅</div>
                      </div>
                    </div>

                    <p className="text-gray-600 leading-relaxed">
                      Focuses on <strong className="text-red-600">objective, data-driven insights</strong> to improve
                      fairness and reduce unconscious bias.
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Enhanced Card 6 - Seamless Integration */}
            <div className="group" style={{ animationDelay: "0.5s" }}>
              <Card className="border-0 shadow-xl hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-3 bg-white/80 backdrop-blur-sm animate-zoom-fade-up overflow-hidden">
                <CardContent className="p-8 relative">
                  <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-cyan-100 to-teal-100 rounded-full -translate-y-10 translate-x-10 opacity-50 group-hover:scale-150 transition-transform duration-500"></div>

                  <div className="relative z-10">
                    <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-cyan-500 to-teal-500 flex items-center justify-center mb-6 group-hover:animate-float shadow-lg">
                      <Zap className="w-8 h-8 text-white" />
                    </div>

                    <h3 className="text-xl font-bold text-gray-900 mb-4 group-hover:text-cyan-600 transition-colors">
                      Seamless Integration
                    </h3>

                    {/* Visual Demo */}
                    <div className="bg-gradient-to-br from-cyan-50 to-teal-50 rounded-xl p-4 mb-4 border border-cyan-200">
                      <div className="bg-white/80 rounded-lg p-3">
                        <div className="text-xs font-medium text-cyan-700 mb-2">🔗 Export Options</div>
                        <div className="flex flex-wrap gap-1">
                          <Badge className="bg-cyan-100 text-cyan-700 text-xs">ATS</Badge>
                          <Badge className="bg-teal-100 text-teal-700 text-xs">HRIS</Badge>
                          <Badge className="bg-blue-100 text-blue-700 text-xs">Slack</Badge>
                          <Badge className="bg-purple-100 text-purple-700 text-xs">Email</Badge>
                        </div>
                        <div className="mt-2 text-xs text-cyan-600">✅ One-click export</div>
                      </div>
                    </div>

                    <p className="text-gray-600 leading-relaxed">
                      Export notes directly to your <strong className="text-cyan-600">ATS or HR tools</strong>. No
                      manual copying or formatting needed.
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Bottom CTA */}
          <div className="text-center mt-16">
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 shadow-xl border border-white/30 max-w-2xl mx-auto">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Ready to Experience the Difference?</h3>
              <p className="text-gray-600 mb-6">
                Join 10,000+ HR professionals who've transformed their interview process with Pihu.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/start-trial">
                  <Button
                    size="lg"
                    style={{ backgroundColor: "#8B3DFF" }}
                    className="text-white hover:opacity-90 px-8 py-4 text-lg font-semibold shadow-lg cursor-pointer"
                  >
                    Start Free Trial
                  </Button>
                </Link>
                <Button
                  size="lg"
                  variant="outline"
                  className="px-8 py-4 text-lg border-gray-300 bg-white/80 hover:bg-white backdrop-blur-sm"
                >
                  Watch Demo
                </Button>
              </div>
              <p className="text-sm text-gray-500 mt-4">14-day free trial • No credit card required</p>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Demo Section */}
      <section
        id="demo"
        className="py-20 bg-gradient-to-br from-purple-50 via-white to-blue-50 relative overflow-hidden"
      >
        {/* Background Elements */}
        <div className="absolute inset-0">
          <div className="absolute top-20 left-10 w-32 h-32 bg-purple-200/30 rounded-full blur-3xl animate-float"></div>
          <div
            className="absolute bottom-20 right-10 w-40 h-40 bg-blue-200/30 rounded-full blur-3xl animate-float"
            style={{ animationDelay: "2s" }}
          ></div>
          <div
            className="absolute top-1/2 left-1/3 w-24 h-24 bg-pink-200/30 rounded-full blur-2xl animate-float"
            style={{ animationDelay: "4s" }}
          ></div>
        </div>

        <div className="container mx-auto px-6 relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Left Side - Interactive Demo */}
            <div className="relative">
              <div className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-2xl border border-white/50 p-8 relative overflow-hidden group hover:shadow-3xl transition-all duration-500">
                {/* Demo Header */}
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-3">
                    <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                    <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                    <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                  </div>
                  <Badge className="bg-green-100 text-green-700 border-green-200">
                    <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse mr-2"></div>
                    Live Recording
                  </Badge>
                </div>

                {/* Mock Interview Interface */}
                <div className="space-y-4">
                  {/* Transcript Area */}
                  <div className="bg-gradient-to-br from-gray-50 to-purple-50 rounded-xl p-4 border border-purple-100">
                    <div className="flex items-center gap-2 mb-3">
                      <MessageSquare className="w-4 h-4 text-[#8B3DFF]" />
                      <span className="text-sm font-medium text-gray-700">Live Transcript</span>
                    </div>

                    <div className="space-y-3 text-sm">
                      <div className="bg-white/70 rounded-lg p-3 animate-slide-in-left">
                        <span className="font-medium text-[#8B3DFF]">Interviewer:</span> "Tell me about your experience
                        with React development"
                      </div>
                      <div
                        className="bg-blue-50 rounded-lg p-3 animate-slide-in-right"
                        style={{ animationDelay: "1s" }}
                      >
                        <span className="font-medium text-blue-600">Candidate:</span> "I have{" "}
                        <span className="bg-yellow-200 px-1 rounded animate-pulse" style={{ animationDelay: "2s" }}>
                          5 years
                        </span>{" "}
                        of experience with{" "}
                        <span className="bg-yellow-200 px-1 rounded animate-pulse" style={{ animationDelay: "2.5s" }}>
                          React
                        </span>{" "}
                        and{" "}
                        <span className="bg-yellow-200 px-1 rounded animate-pulse" style={{ animationDelay: "3s" }}>
                          TypeScript
                        </span>
                        "
                      </div>
                    </div>
                  </div>

                  {/* Skills Detection */}
                  <div className="bg-gradient-to-br from-yellow-50 to-orange-50 rounded-xl p-4 border border-yellow-200">
                    <div className="flex items-center gap-2 mb-3">
                      <Target className="w-4 h-4 text-yellow-600" />
                      <span className="text-sm font-medium text-gray-700">Skills Detected</span>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      <Badge className="bg-[#8B3DFF] text-white animate-bounce-in">React</Badge>
                      <Badge className="bg-blue-500 text-white animate-bounce-in" style={{ animationDelay: "0.5s" }}>
                        TypeScript
                      </Badge>
                      <Badge className="bg-green-500 text-white animate-bounce-in" style={{ animationDelay: "1s" }}>
                        Frontend
                      </Badge>
                      <Badge className="bg-orange-500 text-white animate-bounce-in" style={{ animationDelay: "1.5s" }}>
                        5+ Years
                      </Badge>
                    </div>
                  </div>

                  {/* AI Suggestions */}
                  <div
                    className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-4 border border-green-200 animate-fade-in"
                    style={{ animationDelay: "3s" }}
                  >
                    <div className="flex items-center gap-2 mb-3">
                      <Brain className="w-4 h-4 text-green-600" />
                      <span className="text-sm font-medium text-gray-700">AI Suggestion</span>
                    </div>
                    <div className="bg-white/80 rounded-lg p-3 border-l-4 border-green-500">
                      <p className="text-sm text-green-700">
                        💡 "Ask about their experience with state management libraries like Redux or Zustand"
                      </p>
                    </div>
                  </div>

                  {/* Summary Card */}
                  <div
                    className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl p-4 border border-blue-200 animate-fade-in"
                    style={{ animationDelay: "4s" }}
                  >
                    <div className="flex items-center gap-2 mb-3">
                      <BarChart3 className="w-4 h-4 text-blue-600" />
                      <span className="text-sm font-medium text-gray-700">Live Summary</span>
                    </div>
                    <div className="bg-white/80 rounded-lg p-3">
                      <div className="space-y-2 text-sm">
                        <div className="flex items-center gap-2">
                          <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                          <span>Strong React expertise (5+ years)</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                          <span>TypeScript proficiency</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                          <span>Frontend development focus</span>
                        </div>
                      </div>
                      <Badge className="bg-green-100 text-green-800 text-xs mt-3">✅ Technical Skills: Strong</Badge>
                    </div>
                  </div>
                </div>

                {/* Play Demo Button Overlay */}
                <div className="absolute inset-0 bg-black/20 backdrop-blur-sm rounded-3xl flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 cursor-pointer">
                  <div className="bg-white/90 backdrop-blur-sm rounded-full p-6 shadow-xl transform group-hover:scale-110 transition-transform duration-300">
                    <div className="w-16 h-16 bg-[#8B3DFF] rounded-full flex items-center justify-center">
                      <svg className="w-8 h-8 text-white ml-1" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M8 5v14l11-7z" />
                      </svg>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Side - Content */}
            <div className="space-y-8">
              <div>
                <Badge className="bg-white/80 text-[#8B3DFF] border-purple-200 px-6 py-3 mb-6 backdrop-blur-sm">
                  🎬 Interactive Demo
                </Badge>
                <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
                  See <span style={{ color: "#8B3DFF" }}>Pihu Note Taker</span> in Action
                </h2>
                <p className="text-xl text-gray-600 leading-relaxed mb-8">
                  Watch how our AI captures, analyzes, and summarizes interviews in real time.
                </p>
              </div>

              <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 shadow-xl border border-white/30">
                <h3 className="text-2xl font-bold text-gray-900 mb-4">
                  Experience the Power of AI-Enhanced Interview Notes
                </h3>
                <p className="text-gray-600 mb-6 leading-relaxed">
                  In just seconds, Pihu Note Taker transcribes every word, highlights skills, and generates summaries —
                  letting you focus on the conversation, not the keyboard.
                </p>

                <div className="flex flex-col sm:flex-row gap-4">
                  <Button
                    size="lg"
                    style={{ backgroundColor: "#8B3DFF" }}
                    className="text-white hover:opacity-90 px-8 py-4 text-lg font-semibold shadow-lg"
                  >
                    Try Live Demo
                  </Button>
                  <Link href="/start-trial">
                    <Button
                      size="lg"
                      variant="outline"
                      className="px-8 py-4 text-lg border-gray-300 bg-white/80 hover:bg-white backdrop-blur-sm cursor-pointer"
                    >
                      Start Free Trial
                    </Button>
                  </Link>
                </div>

                <p className="text-sm text-gray-500 mt-4">✨ No installation required • Works in any browser</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Simple, Transparent Pricing</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Choose the plan that works best for your hiring needs.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {/* Free Tier */}
            <Card className="border-2 border-gray-200 hover:border-purple-300 transition-all duration-300 hover:shadow-lg">
              <CardContent className="p-8">
                <div className="text-center">
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">Free Tier</h3>
                  <div className="text-4xl font-bold text-gray-900 mb-2">$0</div>
                  <p className="text-gray-600 mb-6">Perfect for testing the waters</p>

                  <ul className="space-y-3 mb-8 text-left">
                    <li className="flex items-center gap-3">
                      <div className="w-5 h-5 bg-green-100 rounded-full flex items-center justify-center">
                        <svg className="w-3 h-3 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                          <path
                            fillRule="evenodd"
                            d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                            clipRule="evenodd"
                          />
                        </svg>
                      </div>
                      <span className="text-gray-700">3 interviews/month</span>
                    </li>
                    <li className="flex items-center gap-3">
                      <div className="w-5 h-5 bg-green-100 rounded-full flex items-center justify-center">
                        <svg className="w-3 h-3 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                          <path
                            fillRule="evenodd"
                            d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                            clipRule="evenodd"
                          />
                        </svg>
                      </div>
                      <span className="text-gray-700">Real-time transcription</span>
                    </li>
                    <li className="flex items-center gap-3">
                      <div className="w-5 h-5 bg-green-100 rounded-full flex items-center justify-center">
                        <svg className="w-3 h-3 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                          <path
                            fillRule="evenodd"
                            d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                            clipRule="evenodd"
                          />
                        </svg>
                      </div>
                      <span className="text-gray-700">Basic summary reports</span>
                    </li>
                  </ul>

                  <Link href="/start-trial">
                    <Button className="w-full border-2 border-gray-300 bg-white text-gray-700 hover:bg-gray-50 cursor-pointer">
                      Get Started Free
                    </Button>
                  </Link>
                </div>
              </CardContent>
            </Card>

            {/* Pro Plan - Most Popular */}
            <Card className="border-2 border-[#8B3DFF] hover:border-purple-600 transition-all duration-300 hover:shadow-xl relative">
              <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                <Badge className="bg-gradient-to-r from-[#8B3DFF] to-purple-600 text-white px-4 py-1">
                  Most Popular
                </Badge>
              </div>
              <CardContent className="p-8">
                <div className="text-center">
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">Pro</h3>
                  <div className="text-4xl font-bold text-gray-900 mb-1">$2</div>
                  <p className="text-sm text-gray-600 mb-1">/user or $99 for unlimited</p>
                  <p className="text-gray-600 mb-6">For busy hiring teams</p>

                  <ul className="space-y-3 mb-8 text-left">
                    <li className="flex items-center gap-3">
                      <div className="w-5 h-5 bg-green-100 rounded-full flex items-center justify-center">
                        <svg className="w-3 h-3 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                          <path
                            fillRule="evenodd"
                            d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                            clipRule="evenodd"
                          />
                        </svg>
                      </div>
                      <span className="text-gray-700">Unlimited interviews</span>
                    </li>
                    <li className="flex items-center gap-3">
                      <div className="w-5 h-5 bg-green-100 rounded-full flex items-center justify-center">
                        <svg className="w-3 h-3 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                          <path
                            fillRule="evenodd"
                            d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                            clipRule="evenodd"
                          />
                        </svg>
                      </div>
                      <span className="text-gray-700">Skill auto-tagging</span>
                    </li>
                    <li className="flex items-center gap-3">
                      <div className="w-5 h-5 bg-green-100 rounded-full flex items-center justify-center">
                        <svg className="w-3 h-3 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                          <path
                            fillRule="evenodd"
                            d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                            clipRule="evenodd"
                          />
                        </svg>
                      </div>
                      <span className="text-gray-700">AI follow-up prompts</span>
                    </li>
                    <li className="flex items-center gap-3">
                      <div className="w-5 h-5 bg-green-100 rounded-full flex items-center justify-center">
                        <svg className="w-3 h-3 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                          <path
                            fillRule="evenodd"
                            d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                            clipRule="evenodd"
                          />
                        </svg>
                      </div>
                      <span className="text-gray-700">Emotional tone analysis</span>
                    </li>
                    <li className="flex items-center gap-3">
                      <div className="w-5 h-5 bg-green-100 rounded-full flex items-center justify-center">
                        <svg className="w-3 h-3 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                          <path
                            fillRule="evenodd"
                            d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                            clipRule="evenodd"
                          />
                        </svg>
                      </div>
                      <span className="text-gray-700">Export to ATS/HR tools</span>
                    </li>
                  </ul>

                  <Link href="/start-trial">
                    <Button className="w-full bg-gradient-to-r from-[#8B3DFF] to-purple-600 hover:from-purple-600 hover:to-[#8B3DFF] text-white cursor-pointer">
                      Upgrade to Pro
                    </Button>
                  </Link>
                </div>
              </CardContent>
            </Card>

            {/* Enterprise */}
            <Card className="border-2 border-gray-200 hover:border-purple-300 transition-all duration-300 hover:shadow-lg">
              <CardContent className="p-8">
                <div className="text-center">
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">Enterprise</h3>
                  <div className="text-4xl font-bold text-gray-900 mb-2">Custom</div>
                  <p className="text-gray-600 mb-6">For large-scale hiring</p>

                  <ul className="space-y-3 mb-8 text-left">
                    <li className="flex items-center gap-3">
                      <div className="w-5 h-5 bg-green-100 rounded-full flex items-center justify-center">
                        <svg className="w-3 h-3 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                          <path
                            fillRule="evenodd"
                            d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                            clipRule="evenodd"
                          />
                        </svg>
                      </div>
                      <span className="text-gray-700">All Pro features</span>
                    </li>
                    <li className="flex items-center gap-3">
                      <div className="w-5 h-5 bg-green-100 rounded-full flex items-center justify-center">
                        <svg className="w-3 h-3 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                          <path
                            fillRule="evenodd"
                            d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                            clipRule="evenodd"
                          />
                        </svg>
                      </div>
                      <span className="text-gray-700">Dedicated account manager</span>
                    </li>
                    <li className="flex items-center gap-3">
                      <div className="w-5 h-5 bg-green-100 rounded-full flex items-center justify-center">
                        <svg className="w-3 h-3 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                          <path
                            fillRule="evenodd"
                            d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                            clipRule="evenodd"
                          />
                        </svg>
                      </div>
                      <span className="text-gray-700">API/ATS integrations</span>
                    </li>
                    <li className="flex items-center gap-3">
                      <div className="w-5 h-5 bg-green-100 rounded-full flex items-center justify-center">
                        <svg className="w-3 h-3 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                          <path
                            fillRule="evenodd"
                            d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                            clipRule="evenodd"
                          />
                        </svg>
                      </div>
                      <span className="text-gray-700">Custom onboarding & support</span>
                    </li>
                  </ul>

                  <Link href="/contact-sales">
                    <Button className="w-full border-2 border-gray-300 bg-white text-gray-700 hover:bg-gray-50 cursor-pointer">
                      Contact Sales
                    </Button>
                  </Link>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Features Section */}

      {/* Final CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-[#8B3DFF] to-purple-700 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-8">Transform Your Interview Process Today</h2>
          <p className="text-xl mb-12">
            Join thousands of HR professionals who are using Pihu Note Taker to streamline their hiring process and make
            better, data-driven decisions.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link href="/start-trial">
              <Button
                size="lg"
                className="bg-white text-[#8B3DFF] font-semibold px-8 py-4 rounded-md shadow-lg hover:bg-gray-100 transition-colors"
              >
                Start Free Trial
              </Button>
            </Link>
            <Button
              size="lg"
              variant="outline"
              className="border-white hover:bg-white hover:text-[#8B3DFF] transition-colors bg-transparent"
            >
              Request a Demo
            </Button>
          </div>
          <p className="mt-6 text-sm">No credit card required • 14-day free trial</p>
        </div>
      </section>

      {/* <EngagementPopup /> */}

      {/* Footer */}
      <footer className="bg-black text-white py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {/* Brand Section */}
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <img src="/pihu-logo.png" alt="Pihu" className="w-8 h-8" />
                <span className="text-xl font-bold">PihuNotes</span>
              </div>
              <p className="text-gray-400 text-sm leading-relaxed">
                AI-powered interview assistant that transforms how HR teams conduct and analyze interviews.
              </p>
              <div className="flex gap-4">
                <a href="#" className="text-gray-400 hover:text-white transition-colors">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z" />
                  </svg>
                </a>
                <a href="#" className="text-gray-400 hover:text-white transition-colors">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                  </svg>
                </a>
              </div>
            </div>

            {/* Extension Downloads */}
            <div className="space-y-4">
              <h4 className="font-semibold text-lg">Get Extension</h4>
              <div className="space-y-3">
                <a
                  href="#"
                  className="flex items-center gap-3 p-3 bg-gray-900 rounded-lg hover:bg-gray-800 transition-colors group"
                >
                  <img src="/chrome-icon.png" alt="Chrome" className="w-6 h-6" />
                  <div>
                    <div className="text-sm font-medium group-hover:text-[#8B3DFF] transition-colors">
                      Chrome Extension
                    </div>
                    <div className="text-xs text-gray-400">Available now</div>
                  </div>
                </a>
                <a
                  href="#"
                  className="flex items-center gap-3 p-3 bg-gray-900 rounded-lg hover:bg-gray-800 transition-colors group"
                >
                  <img src="/edge-icon.png" alt="Edge" className="w-6 h-6" />
                  <div>
                    <div className="text-sm font-medium group-hover:text-[#8B3DFF] transition-colors">
                      Edge Extension
                    </div>
                    <div className="text-xs text-gray-400">Available now</div>
                  </div>
                </a>
              </div>
            </div>

            {/* Product Links */}
            <div className="space-y-4">
              <h4 className="font-semibold text-lg">Product</h4>
              <ul className="space-y-2 text-gray-400">
                <li>
                  <a href="#features" className="hover:text-white transition-colors">
                    Features
                  </a>
                </li>
                <li>
                  <a href="#pricing" className="hover:text-white transition-colors">
                    Pricing
                  </a>
                </li>
                <li>
                  <a href="#demo" className="hover:text-white transition-colors">
                    Demo
                  </a>
                </li>
                <li>
                  <a href="/start-trial" className="hover:text-white transition-colors">
                    Free Trial
                  </a>
                </li>
                <li>
                  <a href="/terms-and-conditions" className="hover:text-white transition-colors">
                    Terms
                  </a>
                </li>
              </ul>
            </div>

            {/* Support Links */}
            <div className="space-y-4">
              <h4 className="font-semibold text-lg">Support</h4>
              <ul className="space-y-2 text-gray-400">
                <li>
                  <a href="/help-center" className="hover:text-white transition-colors">
                    Help Center
                  </a>
                </li>
                <li>
                  <a href="/contact" className="hover:text-white transition-colors">
                    Contact
                  </a>
                </li>
                <li>
                  <a href="/privacy" className="hover:text-white transition-colors">
                    Privacy
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Terms
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {/* Bottom Section */}
          <div className="border-t border-gray-800 pt-8 mt-8">
            <div className="flex flex-col md:flex-row justify-between items-center gap-4">
              <div className="text-gray-400 text-sm">© 2025 PihuNotes. All rights reserved.</div>
              <div className="flex items-center gap-4 text-sm text-gray-400">
                <span>Compatible with:</span>
                <div className="flex items-center gap-2">
                  <img src="/microsoft-teams-logo.png" alt="Microsoft Teams" className="w-6 h-6" />
                  <img src="/google-meet-logo.png" alt="Google Meet" className="w-6 h-6" />
                  <img src="/zoom-logo.png" alt="Zoom" className="w-6 h-6" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
