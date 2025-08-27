"use client"
import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { usePathname } from "next/navigation"

export default function Header() {
  const pathname = usePathname()

  const isDashboardPage = pathname?.startsWith("/dashboard") || pathname?.startsWith("/onboarding")

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center space-x-2">
            <Link href="/">
              <Image src="/pihu-logo.png" alt="Pihu Logo" width={32} height={32} className="cursor-pointer" />
            </Link>
            <Link href="/">
              <span className="text-xl font-bold text-gray-900 cursor-pointer">PihuNotes</span>
            </Link>
          </div>

          {isDashboardPage ? (
            // Dashboard Navigation
            <nav className="hidden md:flex items-center space-x-8">
              <Link href="/dashboard" className="text-gray-600 hover:text-[#8B3DFF] transition-colors cursor-pointer">
                Dashboard
              </Link>
              <Link href="/extension" className="text-gray-600 hover:text-[#8B3DFF] transition-colors cursor-pointer">
                Extension
              </Link>
              <Link href="/help-center" className="text-gray-600 hover:text-[#8B3DFF] transition-colors cursor-pointer">
                Help
              </Link>
              <Link href="/contact-sales">
                <Button
                  variant="outline"
                  className="border-[#8B3DFF] text-[#8B3DFF] hover:bg-[#8B3DFF] hover:text-white transition-all cursor-pointer bg-transparent"
                >
                  Contact Sales
                </Button>
              </Link>
            </nav>
          ) : (
            // Landing Page Navigation
            <nav className="hidden md:flex items-center space-x-8">
              <button
                onClick={() => document.getElementById("how-it-works")?.scrollIntoView({ behavior: "smooth" })}
                className="text-gray-600 hover:text-[#8B3DFF] transition-colors cursor-pointer"
              >
                How It Works
              </button>
              <button
                onClick={() => document.getElementById("why-hr-teams-love")?.scrollIntoView({ behavior: "smooth" })}
                className="text-gray-600 hover:text-[#8B3DFF] transition-colors cursor-pointer"
              >
                Features
              </button>
              <button
                onClick={() => document.getElementById("pricing")?.scrollIntoView({ behavior: "smooth" })}
                className="text-gray-600 hover:text-[#8B3DFF] transition-colors cursor-pointer"
              >
                Pricing
              </button>
              <Link href="/contact-sales">
                <Button
                  variant="outline"
                  className="border-[#8B3DFF] text-[#8B3DFF] hover:bg-[#8B3DFF] hover:text-white transition-all cursor-pointer bg-transparent"
                >
                  Contact Sales
                </Button>
              </Link>
            </nav>
          )}

          <div className="flex items-center space-x-4">
            {isDashboardPage ? (
              // Dashboard Auth Actions
              <>
                <Link href="/dashboard">
                  <Button variant="ghost" className="text-gray-600 hover:text-[#8B3DFF] cursor-pointer">
                    My Dashboard
                  </Button>
                </Link>
                <Button
                  variant="outline"
                  className="border-gray-300 text-gray-600 hover:bg-gray-50 cursor-pointer bg-transparent"
                  onClick={() => {
                    // Simple logout - redirect to home
                    window.location.href = "/"
                  }}
                >
                  Sign Out
                </Button>
              </>
            ) : (
              // Landing Page Auth Actions
              <>
                <Link href="/signin">
                  <Button variant="ghost" className="text-gray-600 hover:text-[#8B3DFF] cursor-pointer">
                    Sign In
                  </Button>
                </Link>
                <Link href="/start-trial">
                  <Button style={{ backgroundColor: "#8B3DFF" }} className="text-white hover:opacity-90 cursor-pointer">
                    Start Free Trial
                  </Button>
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </header>
  )
}
