"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import {
  FileText,
  BarChart3,
  Settings,
  Puzzle,
  ChevronLeft,
  ChevronRight,
  User,
  LogOut,
  Download,
  CheckCircle,
  Crown,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"

interface DashboardSidebarProps {
  activeTab: string
  setActiveTab: (tab: string) => void
  showSettings: boolean
  setShowSettings: (show: boolean) => void
  notifications: any[]
  profileData: any
}

export default function DashboardSidebar({
  activeTab,
  setActiveTab,
  showSettings,
  setShowSettings,
  notifications,
  profileData,
}: DashboardSidebarProps) {
  const [isCollapsed, setIsCollapsed] = useState(false)
  const [showProfileDropdown, setShowProfileDropdown] = useState(false)

  const unreadCount = notifications.filter((n) => !n.read).length

  const extensionStatus = {
    chrome: { installed: true, version: "2.1.4" },
    edge: { installed: false, version: null },
    teams: { installed: true, version: "1.8.2" },
  }

  const activePlans = {
    pro: true,
    enterprise: false,
    features: ["Unlimited interviews", "Advanced analytics", "Priority support"],
  }

  const menuItems = [
    {
      id: "my-notes",
      label: "My Notes",
      icon: FileText,
      description: "View all interview notes",
      href: "/dashboard",
    },
    {
      id: "analytics",
      label: "Analytics",
      icon: BarChart3,
      description: "Performance insights",
      href: "/dashboard",
    },
    {
      id: "integrations",
      label: "Integrations",
      icon: Puzzle,
      description: "Connect platforms",
      href: "/dashboard",
    },
  ]

  return (
    <div
      className={`bg-white border-r border-gray-200 h-screen flex flex-col transition-all duration-300 fixed left-0 top-0 z-40 ${
        isCollapsed ? "w-16" : "w-64"
      }`}
    >
      {/* Header */}
      <div className="p-4 border-b border-gray-200">
        <div className="flex items-center justify-between">
          {!isCollapsed && (
            <div className="flex items-center gap-2">
              <Image src="/pihu-logo.png" alt="Pihu" width={32} height={32} />
              <span className="text-xl font-bold text-gray-900">PihuNotes</span>
            </div>
          )}
          {isCollapsed && (
            <div className="flex justify-center w-full">
              <Image src="/pihu-logo.png" alt="Pihu" width={32} height={32} />
            </div>
          )}
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setIsCollapsed(!isCollapsed)}
            className="p-1 h-8 w-8 cursor-pointer"
          >
            {isCollapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
          </Button>
        </div>
      </div>

      {/* Navigation Menu */}
      <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
        {menuItems.map((item) => {
          const Icon = item.icon
          const isActive = activeTab === item.id

          return (
            <Link key={item.id} href={item.href}>
              <button
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center gap-3 px-3 py-3 rounded-lg transition-all cursor-pointer ${
                  isActive ? "bg-[#8B3DFF] text-white shadow-sm" : "text-gray-600 hover:text-gray-900 hover:bg-gray-50"
                }`}
                title={isCollapsed ? item.label : undefined}
              >
                <Icon className="w-5 h-5 flex-shrink-0" />
                {!isCollapsed && (
                  <div className="text-left">
                    <div className="font-medium text-sm">{item.label}</div>
                    <div className={`text-xs ${isActive ? "text-purple-100" : "text-gray-500"}`}>
                      {item.description}
                    </div>
                  </div>
                )}
              </button>
            </Link>
          )
        })}

        {/* Extension Download Section */}
        {!isCollapsed && (
          <div className="pt-4 border-t border-gray-100">
            <div className="mb-3">
              <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Extensions</h3>

              {/* Chrome Extension */}
              <div className="flex items-center justify-between p-2 rounded-lg bg-gray-50 mb-2">
                <div className="flex items-center gap-2">
                  <Image src="/chrome-icon.png" alt="Chrome" width={16} height={16} />
                  <span className="text-sm text-gray-700">Chrome</span>
                  {extensionStatus.chrome.installed && <CheckCircle className="w-4 h-4 text-green-500" />}
                </div>
                {extensionStatus.chrome.installed ? (
                  <Badge variant="secondary" className="text-xs">
                    v{extensionStatus.chrome.version}
                  </Badge>
                ) : (
                  <Button size="sm" variant="outline" className="h-6 text-xs px-2 bg-transparent">
                    <Download className="w-3 h-3 mr-1" />
                    Install
                  </Button>
                )}
              </div>

              {/* Edge Extension */}
              <div className="flex items-center justify-between p-2 rounded-lg bg-gray-50 mb-2">
                <div className="flex items-center gap-2">
                  <Image src="/edge-icon.png" alt="Edge" width={16} height={16} />
                  <span className="text-sm text-gray-700">Edge</span>
                  {extensionStatus.edge.installed && <CheckCircle className="w-4 h-4 text-green-500" />}
                </div>
                {extensionStatus.edge.installed ? (
                  <Badge variant="secondary" className="text-xs">
                    v{extensionStatus.edge.version}
                  </Badge>
                ) : (
                  <Button size="sm" variant="outline" className="h-6 text-xs px-2 bg-transparent">
                    <Download className="w-3 h-3 mr-1" />
                    Install
                  </Button>
                )}
              </div>

              {/* Teams Extension */}
              <div className="flex items-center justify-between p-2 rounded-lg bg-gray-50">
                <div className="flex items-center gap-2">
                  <Image src="/microsoft-teams-logo.png" alt="Teams" width={16} height={16} />
                  <span className="text-sm text-gray-700">Teams</span>
                  {extensionStatus.teams.installed && <CheckCircle className="w-4 h-4 text-green-500" />}
                </div>
                {extensionStatus.teams.installed ? (
                  <Badge variant="secondary" className="text-xs">
                    v{extensionStatus.teams.version}
                  </Badge>
                ) : (
                  <Button size="sm" variant="outline" className="h-6 text-xs px-2 bg-transparent">
                    <Download className="w-3 h-3 mr-1" />
                    Install
                  </Button>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Active Plan Section */}
        {!isCollapsed && (
          <div className="mt-4">
            <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Active Plan</h3>
            <div className="p-3 rounded-lg bg-gradient-to-r from-[#8B3DFF]/10 to-purple-50 border border-purple-100">
              <div className="flex items-center gap-2 mb-2">
                <Crown className="w-4 h-4 text-[#8B3DFF]" />
                <span className="font-semibold text-sm text-gray-900">
                  {activePlans.pro ? "Pro Plan" : activePlans.enterprise ? "Enterprise" : "Free Plan"}
                </span>
                <Badge className="bg-[#8B3DFF] text-white text-xs">Active</Badge>
              </div>
              <div className="space-y-1">
                {activePlans.features.slice(0, 2).map((feature, index) => (
                  <div key={index} className="flex items-center gap-1">
                    <CheckCircle className="w-3 h-3 text-green-500" />
                    <span className="text-xs text-gray-600">{feature}</span>
                  </div>
                ))}
              </div>
              <Link href="/billing">
                <Button variant="ghost" size="sm" className="w-full mt-2 text-xs h-7 text-[#8B3DFF] hover:bg-purple-50">
                  Manage Plan
                </Button>
              </Link>
            </div>
          </div>
        )}

        {/* Settings Button */}
        <Link href="/app-settings">
          <button
            className="w-full flex items-center gap-3 px-3 py-3 rounded-lg transition-all text-gray-600 hover:text-gray-900 hover:bg-gray-50 cursor-pointer"
            title={isCollapsed ? "App Settings" : undefined}
          >
            <Settings className="w-5 h-5 flex-shrink-0" />
            {!isCollapsed && (
              <div className="text-left">
                <div className="font-medium text-sm">App Settings</div>
                <div className="text-xs text-gray-500">Extension & integrations</div>
              </div>
            )}
          </button>
        </Link>
      </nav>

      {/* Bottom Section - Profile */}
      <div className="p-4 border-t border-gray-200 bg-gradient-to-r from-[#8B3DFF]/5 to-purple-50">
        <div className="relative">
          <button
            onClick={() => setShowProfileDropdown(!showProfileDropdown)}
            className="w-full flex items-center gap-3 px-3 py-3 rounded-lg transition-all text-gray-600 hover:text-gray-900 hover:bg-white/80 cursor-pointer shadow-sm border border-purple-100/50"
            title={isCollapsed ? profileData.name : undefined}
          >
            <div className="w-8 h-8 bg-[#8B3DFF] rounded-full flex items-center justify-center flex-shrink-0 shadow-md ring-2 ring-purple-100">
              <User className="w-4 h-4 text-white" />
            </div>

            {!isCollapsed && (
              <div className="text-left flex-1 min-w-0">
                <div className="font-medium text-sm truncate">{profileData.name}</div>
                <div className="text-xs text-gray-500 truncate">{profileData.email}</div>
              </div>
            )}
            {!isCollapsed && unreadCount > 0 && (
              <Badge className="bg-red-500 text-white text-xs min-w-[18px] h-[18px] flex items-center justify-center rounded-full p-0">
                {unreadCount}
              </Badge>
            )}
          </button>

          {showProfileDropdown && (
            <div
              className={`absolute ${isCollapsed ? "left-16" : "left-0"} bottom-full mb-2 w-64 bg-white rounded-lg shadow-lg border z-50`}
            >
              <div className="p-4 border-b">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-[#8B3DFF] rounded-full flex items-center justify-center">
                    <User className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900">{profileData.name}</p>
                    <p className="text-sm text-gray-600">{profileData.email}</p>
                  </div>
                </div>
              </div>

              <div className="p-2">
                <Link href="/profile">
                  <Button
                    variant="ghost"
                    className="w-full justify-start text-left cursor-pointer"
                    onClick={() => setShowProfileDropdown(false)}
                  >
                    <User className="w-4 h-4 mr-2" />
                    Profile
                  </Button>
                </Link>
                <Link href="/app-settings">
                  <Button
                    variant="ghost"
                    className="w-full justify-start text-left cursor-pointer"
                    onClick={() => setShowProfileDropdown(false)}
                  >
                    <Settings className="w-4 h-4 mr-2" />
                    App Settings
                  </Button>
                </Link>
                <Link href="/billing">
                  <Button
                    variant="ghost"
                    className="w-full justify-start text-left cursor-pointer"
                    onClick={() => setShowProfileDropdown(false)}
                  >
                    <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z"
                      />
                    </svg>
                    Billing
                  </Button>
                </Link>
                <Link href="/">
                  <Button
                    variant="ghost"
                    className="w-full justify-start text-left cursor-pointer"
                    onClick={() => setShowProfileDropdown(false)}
                  >
                    <LogOut className="w-4 h-4 mr-2" />
                    Sign Out
                  </Button>
                </Link>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
