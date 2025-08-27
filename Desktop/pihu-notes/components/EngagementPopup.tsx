"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { X, Sparkles, ArrowRight } from "lucide-react"

export default function EngagementPopup() {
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

  if (!showPopup) return null

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-[100] flex items-center justify-center p-4 popup-fade-in">
      <div className="bg-white rounded-2xl p-8 max-w-md w-full shadow-2xl popup-zoom-fade-up relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-[#8B3DFF]/10 to-purple-200/20 rounded-full -translate-y-16 translate-x-16"></div>
        <div className="absolute bottom-0 left-0 w-24 h-24 bg-gradient-to-tr from-blue-100/30 to-indigo-200/20 rounded-full translate-y-12 -translate-x-12"></div>

        <button
          onClick={closePopup}
          className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-colors z-10"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="relative z-10 text-center">
          <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-gradient-to-br from-[#8B3DFF] to-purple-600 flex items-center justify-center shadow-lg">
            <Sparkles className="w-8 h-8 text-white animate-pulse" />
          </div>

          <h3 className="text-2xl font-bold text-gray-900 mb-4">
            Let <span style={{ color: "#8B3DFF" }}>Pihu</span> Take Your Interview Notes!
          </h3>

          <p className="text-gray-600 mb-6 leading-relaxed">
            Stop juggling between listening and note-taking. Our AI captures everything so you can focus on finding the
            perfect candidate.
          </p>

          <div className="flex items-center justify-center gap-2 mb-6 text-sm text-gray-500">
            <div className="flex items-center gap-1">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
              <span>Real-time transcription</span>
            </div>
            <span>•</span>
            <div className="flex items-center gap-1">
              <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse" style={{ animationDelay: "0.5s" }}></div>
              <span>Smart insights</span>
            </div>
          </div>

          <div className="space-y-3">
            <Link href="/start-trial">
              <Button
                onClick={closePopup}
                style={{ backgroundColor: "#8B3DFF" }}
                className="w-full text-white hover:opacity-90 py-3 text-lg font-semibold shadow-lg cursor-pointer"
              >
                <div className="flex items-center justify-center gap-2">
                  Start Free Trial
                  <ArrowRight className="w-4 h-4" />
                </div>
              </Button>
            </Link>
            <Button
              onClick={closePopup}
              variant="ghost"
              className="w-full text-gray-500 hover:text-gray-700 cursor-pointer"
            >
              Maybe later
            </Button>
          </div>

          <p className="text-xs text-gray-400 mt-4">14-day free trial • No credit card required</p>
        </div>
      </div>
    </div>
  )
}
