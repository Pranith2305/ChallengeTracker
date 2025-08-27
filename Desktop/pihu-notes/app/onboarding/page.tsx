"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { CheckCircle, Download, ArrowRight, Play, Users, Clock, Shield } from "lucide-react"
import Link from "next/link"
import Image from "next/image"

export default function OnboardingPage() {
  const [currentStep, setCurrentStep] = useState(1)
  const [extensionInstalled, setExtensionInstalled] = useState(false)
  const [accountSetup, setAccountSetup] = useState(false)

  const steps = [
    { id: 1, title: "Download Extension", description: "Install Pihu in your browser" },
    { id: 2, title: "Setup Account", description: "Configure your preferences" },
    { id: 3, title: "Ready to Go", description: "Start taking better notes" },
  ]

  const handleExtensionDownload = (browser: string) => {
    // Simulate extension download
    setTimeout(() => {
      setExtensionInstalled(true)
      setCurrentStep(2)
    }, 1500)
  }

  const handleAccountSetup = () => {
    setAccountSetup(true)
    setCurrentStep(3)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-white">
      {/* Header */}
      <header className="border-b bg-white/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-2">
              <Image src="/pihu-logo.png" alt="Pihu" width={32} height={32} />
              <span className="text-xl font-bold text-gray-900">PihuNotes</span>
            </div>
            <Badge variant="secondary" className="bg-green-100 text-green-800">
              Welcome aboard!
            </Badge>
          </div>
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-4 py-12">
        {/* Progress Steps */}
        <div className="mb-12">
          <div className="flex items-center justify-center mb-8">
            {steps.map((step, index) => (
              <div key={step.id} className="flex items-center">
                <div
                  className={`flex items-center justify-center w-10 h-10 rounded-full border-2 ${
                    currentStep >= step.id
                      ? "bg-[#8B3DFF] border-[#8B3DFF] text-white"
                      : "border-gray-300 text-gray-500"
                  }`}
                >
                  {currentStep > step.id ? (
                    <CheckCircle className="w-5 h-5" />
                  ) : (
                    <span className="text-sm font-semibold">{step.id}</span>
                  )}
                </div>
                {index < steps.length - 1 && (
                  <div className={`w-20 h-0.5 mx-4 ${currentStep > step.id ? "bg-[#8B3DFF]" : "bg-gray-300"}`} />
                )}
              </div>
            ))}
          </div>
          <div className="text-center">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Let's get you set up with Pihu</h1>
            <p className="text-gray-600">Just a few quick steps to start taking amazing interview notes</p>
          </div>
        </div>

        {/* Step Content */}
        {currentStep === 1 && (
          <Card className="max-w-2xl mx-auto">
            <CardHeader className="text-center">
              <CardTitle className="flex items-center justify-center gap-2 text-2xl">
                <Download className="w-6 h-6 text-[#8B3DFF]" />
                Download Pihu Extension
              </CardTitle>
              <CardDescription>
                Install our browser extension to start capturing interview notes automatically
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Browser Options */}
              <div className="grid md:grid-cols-2 gap-4">
                <Button
                  onClick={() => handleExtensionDownload("chrome")}
                  className="h-16 bg-white border-2 border-gray-200 hover:border-[#8B3DFF] hover:bg-gray-50 text-gray-900 cursor-pointer"
                  disabled={extensionInstalled}
                >
                  <div className="flex items-center gap-3">
                    <Image src="/chrome-icon.png" alt="Chrome" width={24} height={24} />
                    <div className="text-left">
                      <div className="font-semibold">Chrome Extension</div>
                      <div className="text-sm text-gray-500">Recommended</div>
                    </div>
                  </div>
                </Button>

                <Button
                  onClick={() => handleExtensionDownload("edge")}
                  className="h-16 bg-white border-2 border-gray-200 hover:border-[#8B3DFF] hover:bg-gray-50 text-gray-900 cursor-pointer"
                  disabled={extensionInstalled}
                >
                  <div className="flex items-center gap-3">
                    <Image src="/edge-icon.png" alt="Edge" width={24} height={24} />
                    <div className="text-left">
                      <div className="font-semibold">Edge Extension</div>
                      <div className="text-sm text-gray-500">Also supported</div>
                    </div>
                  </div>
                </Button>
              </div>

              {extensionInstalled && (
                <div className="text-center p-4 bg-green-50 rounded-lg border border-green-200">
                  <CheckCircle className="w-8 h-8 text-green-600 mx-auto mb-2" />
                  <p className="text-green-800 font-semibold">Extension installed successfully!</p>
                  <p className="text-green-600 text-sm">Moving to next step...</p>
                </div>
              )}

              {/* Features Preview */}
              <div className="bg-gray-50 rounded-lg p-6">
                <h3 className="font-semibold mb-4 text-center">What you'll get:</h3>
                <div className="grid md:grid-cols-3 gap-4 text-sm">
                  <div className="text-center">
                    <Play className="w-8 h-8 text-[#8B3DFF] mx-auto mb-2" />
                    <div className="font-medium">Real-time Transcription</div>
                    <div className="text-gray-600">Automatic speech-to-text</div>
                  </div>
                  <div className="text-center">
                    <Users className="w-8 h-8 text-[#8B3DFF] mx-auto mb-2" />
                    <div className="font-medium">Skill Detection</div>
                    <div className="text-gray-600">AI-powered analysis</div>
                  </div>
                  <div className="text-center">
                    <Clock className="w-8 h-8 text-[#8B3DFF] mx-auto mb-2" />
                    <div className="font-medium">Instant Summaries</div>
                    <div className="text-gray-600">Save hours of work</div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {currentStep === 2 && (
          <Card className="max-w-2xl mx-auto">
            <CardHeader className="text-center">
              <CardTitle className="flex items-center justify-center gap-2 text-2xl">
                <Shield className="w-6 h-6 text-[#8B3DFF]" />
                Setup Your Account
              </CardTitle>
              <CardDescription>Configure your preferences to get the most out of Pihu</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Quick Setup Options */}
              <div className="space-y-4">
                <div className="p-4 border rounded-lg hover:border-[#8B3DFF] transition-colors">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-semibold">Interview Types</h3>
                      <p className="text-sm text-gray-600">Technical, Behavioral, Cultural Fit</p>
                    </div>
                    <CheckCircle className="w-5 h-5 text-green-600" />
                  </div>
                </div>

                <div className="p-4 border rounded-lg hover:border-[#8B3DFF] transition-colors">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-semibold">Notification Preferences</h3>
                      <p className="text-sm text-gray-600">Email summaries, Real-time alerts</p>
                    </div>
                    <CheckCircle className="w-5 h-5 text-green-600" />
                  </div>
                </div>

                <div className="p-4 border rounded-lg hover:border-[#8B3DFF] transition-colors">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-semibold">Team Integration</h3>
                      <p className="text-sm text-gray-600">Connect with your ATS and team</p>
                    </div>
                    <CheckCircle className="w-5 h-5 text-green-600" />
                  </div>
                </div>
              </div>

              <Button
                onClick={handleAccountSetup}
                className="w-full bg-[#8B3DFF] hover:bg-[#7A35E6] text-white cursor-pointer"
              >
                Complete Setup
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </CardContent>
          </Card>
        )}

        {currentStep === 3 && (
          <Card className="max-w-2xl mx-auto">
            <CardHeader className="text-center">
              <CardTitle className="flex items-center justify-center gap-2 text-2xl">
                <CheckCircle className="w-6 h-6 text-green-600" />
                You're All Set!
              </CardTitle>
              <CardDescription>Welcome to PihuNotes! You're ready to revolutionize your interviews</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Success Animation */}
              <div className="text-center py-8">
                <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <CheckCircle className="w-10 h-10 text-green-600" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Account Setup Complete!</h3>
                <p className="text-gray-600">
                  Your Pihu extension is installed and your account is configured. You can now start taking amazing
                  interview notes.
                </p>
              </div>

              {/* Next Steps */}
              <div className="bg-[#8B3DFF]/5 rounded-lg p-6">
                <h3 className="font-semibold mb-4">What's next?</h3>
                <ul className="space-y-2 text-sm">
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-green-600" />
                    Join your next video interview
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-green-600" />
                    Click the Pihu extension icon to activate
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-green-600" />
                    Watch as Pihu captures and analyzes everything
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-green-600" />
                    Review your interview summary and insights
                  </li>
                </ul>
              </div>

              <div className="flex gap-3">
                <Link href="/dashboard" className="flex-1">
                  <Button className="w-full bg-[#8B3DFF] hover:bg-[#7A35E6] text-white cursor-pointer">
                    Go to Dashboard
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </Link>
                <Link href="/extension">
                  <Button variant="outline" className="cursor-pointer bg-transparent">
                    Extension Guide
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}
