"use client"

import { useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Mic, Brain, Target, Download, Clock, BarChart3, Shield } from "lucide-react"
import BookDemoPopup from "./BookDemoPopup"

export default function HeroSection() {
  const [isDemoPopupOpen, setIsDemoPopupOpen] = useState(false)

  return (
    <>
      <section className="pt-20 pb-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-blue-50 via-purple-50 to-indigo-50 relative overflow-hidden">
        <div className="absolute top-20 left-10 w-20 h-20 bg-purple-200 rounded-full opacity-20 animate-pulse"></div>
        <div
          className="absolute top-40 right-20 w-16 h-16 bg-blue-300 rounded-full opacity-30 animate-bounce"
          style={{ animationDelay: "1s" }}
        ></div>
        <div
          className="absolute bottom-20 left-1/4 w-12 h-12 bg-indigo-300 rounded-full opacity-25 animate-pulse"
          style={{ animationDelay: "2s" }}
        ></div>

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center mb-8">
            <div className="inline-flex items-center gap-3 bg-white/80 backdrop-blur-sm rounded-full px-6 py-3 shadow-lg border border-purple-200 animate-bounce-in">
              <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
              <span className="text-sm font-medium text-gray-700">
                🚀 <span className="text-[#8B3DFF] font-semibold">Chrome Extension Available</span> - One-click
                activation during interviews
              </span>
              <Badge className="bg-[#8B3DFF] text-white text-xs px-2 py-1">
                <Link href="/extension" className="cursor-pointer">
                  Install Now
                </Link>
              </Badge>
            </div>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Side - Content */}
            <div className="space-y-8 animate-slide-in-left">
              <Badge className="bg-purple-50 text-[#8B3DFF] border-purple-200 px-4 py-2">
                AI-Powered Interview Assistant
              </Badge>

              <div className="space-y-6">
                <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 leading-tight">
                  Focus on the Conversation. <span style={{ color: "#8B3DFF" }}>PIHU Takes the Notes.</span>
                </h1>

                <p className="text-xl text-gray-600 leading-relaxed max-w-xl">
                  AI-powered note-taking for better interviews. Real-time transcription, smart insights, bias-free
                  decisions.
                </p>
              </div>

              {/* Key Bullet Highlights */}
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-purple-100 flex items-center justify-center">
                    <Mic className="w-4 h-4" style={{ color: "#8B3DFF" }} />
                  </div>
                  <span className="text-gray-700">Real-time transcription</span>
                </div>

                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-purple-100 flex items-center justify-center">
                    <Brain className="w-4 h-4" style={{ color: "#8B3DFF" }} />
                  </div>
                  <span className="text-gray-700">Smart AI insights</span>
                </div>

                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-purple-100 flex items-center justify-center">
                    <Target className="w-4 h-4" style={{ color: "#8B3DFF" }} />
                  </div>
                  <span className="text-gray-700">Bias-free decisions</span>
                </div>
              </div>

              <div className="bg-gradient-to-r from-purple-50 to-blue-50 rounded-xl p-4 border border-purple-200">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-8 h-8 rounded-full bg-[#8B3DFF] flex items-center justify-center">
                    <Download className="w-4 h-4 text-white" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">Get the Extension</h3>
                    <p className="text-sm text-gray-600">Install once, use everywhere</p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <Button
                    size="sm"
                    className="bg-white border border-gray-300 text-gray-700 hover:bg-gray-50 cursor-pointer"
                  >
                    <Image src="/chrome-icon.png" alt="Chrome" width={16} height={16} className="mr-2" />
                    Chrome
                  </Button>
                  <Button
                    size="sm"
                    className="bg-white border border-gray-300 text-gray-700 hover:bg-gray-50 cursor-pointer"
                  >
                    <Image src="/edge-icon.png" alt="Edge" width={16} height={16} className="mr-2" />
                    Edge
                  </Button>
                </div>
              </div>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/start-trial">
                  <Button
                    size="lg"
                    style={{ backgroundColor: "#8B3DFF" }}
                    className="text-white hover:opacity-90 px-8 py-4 text-lg font-semibold cursor-pointer"
                  >
                    Start Free Trial
                  </Button>
                </Link>
                <Button
                  size="lg"
                  variant="outline"
                  className="px-8 py-4 text-lg border-gray-300 bg-white hover:bg-gray-50 cursor-pointer"
                  onClick={() => setIsDemoPopupOpen(true)}
                >
                  See Demo
                </Button>
              </div>

              <p className="text-sm text-gray-500">14-day free trial • No credit card required</p>
            </div>

            {/* Right Side - Enhanced Animated Visual */}
            <div className="relative animate-slide-in-right">
              <div className="relative bg-white/80 backdrop-blur-lg rounded-2xl p-6 shadow-2xl border border-white/30">
                <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-[#8B3DFF] text-white px-3 py-1 rounded-full text-xs font-medium shadow-lg animate-pulse">
                  Extension Active
                </div>

                {/* Simulated Interview Interface */}
                <div className="space-y-4">
                  {/* Header */}
                  <div className="flex items-center justify-between pb-3 border-b border-gray-200">
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
                      <span className="text-sm font-medium text-gray-700">Live Interview</span>
                    </div>
                    <div className="text-sm text-gray-500">15:32</div>
                  </div>

                  <div className="flex items-center gap-2 py-3 bg-gradient-to-r from-purple-50 to-blue-50 rounded-lg px-3">
                    <Mic className="w-4 h-4 text-[#8B3DFF]" />
                    <div className="flex items-center gap-1">
                      {[...Array(12)].map((_, i) => (
                        <div
                          key={i}
                          className="w-1 bg-gradient-to-t from-[#8B3DFF] to-purple-400 rounded-full animate-pulse"
                          style={{
                            height: `${Math.sin(i * 0.5) * 12 + 16}px`,
                            animationDelay: `${i * 0.15}s`,
                            animationDuration: "1.5s",
                          }}
                        ></div>
                      ))}
                    </div>
                    <span className="text-xs text-gray-500 ml-2">Speaking...</span>
                  </div>

                  <div className="space-y-3">
                    <div className="bg-gray-50 rounded-lg p-3 transform transition-all duration-500 hover:scale-[1.02]">
                      <div className="text-xs text-gray-500 mb-1">Interviewer</div>
                      <div className="text-sm text-gray-800">
                        "Tell me about your <span className="bg-yellow-200 px-1 rounded animate-pulse">Python</span>{" "}
                        experience."
                      </div>
                    </div>

                    <div className="bg-blue-50 rounded-lg p-3 transform transition-all duration-500 hover:scale-[1.02] animate-fade-in">
                      <div className="text-xs text-gray-500 mb-1">Candidate</div>
                      <div className="text-sm text-gray-800">
                        "I have 3+ years with{" "}
                        <span className="bg-yellow-200 px-1 rounded animate-pulse" style={{ animationDelay: "0.5s" }}>
                          data analysis
                        </span>{" "}
                        and{" "}
                        <span className="bg-yellow-200 px-1 rounded animate-pulse" style={{ animationDelay: "1s" }}>
                          machine learning
                        </span>
                        ..."
                      </div>
                    </div>

                    <div className="bg-purple-50 border border-purple-200 rounded-lg p-2 animate-bounce-in">
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-[#8B3DFF] rounded-full animate-pulse"></div>
                        <span className="text-xs text-purple-700 font-medium">💡 AI Suggestion:</span>
                      </div>
                      <p className="text-xs text-purple-600 mt-1">"Ask for specific project examples"</p>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2 pt-3 border-t border-gray-200">
                    <Badge
                      className="bg-purple-100 text-[#8B3DFF] border-purple-200 text-xs animate-bounce-in"
                      style={{ animationDelay: "0.2s" }}
                    >
                      Python
                    </Badge>
                    <Badge
                      className="bg-purple-100 text-[#8B3DFF] border-purple-200 text-xs animate-bounce-in"
                      style={{ animationDelay: "0.4s" }}
                    >
                      Data Analysis
                    </Badge>
                    <Badge
                      className="bg-green-100 text-green-700 border-green-200 text-xs animate-bounce-in"
                      style={{ animationDelay: "0.6s" }}
                    >
                      Strong Comm.
                    </Badge>
                    <Badge
                      className="bg-blue-100 text-blue-700 border-blue-200 text-xs animate-bounce-in"
                      style={{ animationDelay: "0.8s" }}
                    >
                      Leadership
                    </Badge>
                  </div>

                  <div
                    className="bg-gradient-to-r from-purple-50 to-blue-50 rounded-lg p-3 mt-4 animate-fade-in"
                    style={{ animationDelay: "1s" }}
                  >
                    <h4 className="text-xs font-semibold text-gray-700 mb-2">Live Summary:</h4>
                    <ul className="text-xs text-gray-600 space-y-1">
                      <li>• 3+ years Python experience</li>
                      <li>• Strong analytical skills</li>
                      <li>• Leadership potential identified</li>
                    </ul>
                  </div>
                </div>

                <div className="absolute -top-4 -right-4 w-8 h-8 bg-gradient-to-br from-[#8B3DFF] to-purple-600 rounded-full opacity-30 animate-bounce"></div>
                <div className="absolute -bottom-3 -left-3 w-6 h-6 bg-gradient-to-br from-blue-400 to-indigo-500 rounded-full opacity-40 animate-pulse"></div>
                <div className="absolute top-1/2 -right-2 w-4 h-4 bg-gradient-to-br from-green-400 to-emerald-500 rounded-full opacity-35 animate-ping"></div>
              </div>

              <div className="absolute -top-8 left-8 bg-white/80 backdrop-blur-sm rounded-full p-2 shadow-lg animate-float">
                <Clock className="w-4 h-4 text-[#8B3DFF]" />
              </div>
              <div
                className="absolute top-1/4 -left-8 bg-white/80 backdrop-blur-sm rounded-full p-2 shadow-lg animate-float"
                style={{ animationDelay: "1s" }}
              >
                <BarChart3 className="w-4 h-4 text-blue-500" />
              </div>
              <div
                className="absolute bottom-1/4 -right-8 bg-white/80 backdrop-blur-sm rounded-full p-2 shadow-lg animate-float"
                style={{ animationDelay: "2s" }}
              >
                <Shield className="w-4 h-4 text-green-500" />
              </div>
            </div>
          </div>
        </div>
      </section>

      <BookDemoPopup isOpen={isDemoPopupOpen} onClose={() => setIsDemoPopupOpen(false)} />
    </>
  )
}
