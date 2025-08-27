"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { Search, Bell, ChevronDown, User, Settings, LogOut, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"

interface DashboardHeaderProps {
  activeTab: string
  setActiveTab: (tab: string) => void
  searchQuery: string
  setSearchQuery: (query: string) => void
  showSettings: boolean
  setShowSettings: (show: boolean) => void
  notifications: any[]
  setNotifications: (notifications: any[]) => void
  profileData: any
}

export default function DashboardHeader({
  activeTab,
  setActiveTab,
  searchQuery,
  setSearchQuery,
  showSettings,
  setShowSettings,
  notifications,
  setNotifications,
  profileData,
}: DashboardHeaderProps) {
  const [showProfileDropdown, setShowProfileDropdown] = useState(false)
  const [showNotifications, setShowNotifications] = useState(false)

  const unreadCount = notifications.filter((n) => !n.read).length

  const markNotificationAsRead = (id: number) => {
    setNotifications(notifications.map((n) => (n.id === id ? { ...n, read: true } : n)))
  }

  const markAllAsRead = () => {
    setNotifications(notifications.map((n) => ({ ...n, read: true })))
  }

  return (
    <header className="bg-white border-b sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center gap-8">
            <div className="flex items-center gap-2">
              <Image src="/pihu-logo.png" alt="Pihu" width={32} height={32} />
              <span className="text-xl font-bold text-gray-900">PihuNotes</span>
              <span className="text-sm text-gray-500 ml-2">Dashboard</span>
            </div>

            <nav className="hidden md:flex space-x-8">
              <button
                onClick={() => setActiveTab("my-notes")}
                className={`px-3 py-2 text-sm font-medium rounded-md transition-colors cursor-pointer ${
                  activeTab === "my-notes" ? "bg-[#8B3DFF] text-white" : "text-gray-600 hover:text-gray-900"
                }`}
              >
                My Notes
              </button>
              <button
                onClick={() => setActiveTab("analytics")}
                className={`px-3 py-2 text-sm font-medium rounded-md transition-colors cursor-pointer ${
                  activeTab === "analytics" ? "bg-[#8B3DFF] text-white" : "text-gray-600 hover:text-gray-900"
                }`}
              >
                Analytics
              </button>
              <button
                onClick={() => setActiveTab("integrations")}
                className={`px-3 py-2 text-sm font-medium rounded-md transition-colors cursor-pointer ${
                  activeTab === "integrations" ? "bg-[#8B3DFF] text-white" : "text-gray-600 hover:text-gray-900"
                }`}
              >
                Integrations
              </button>
              <button
                onClick={() => setShowSettings(true)}
                className="px-3 py-2 text-sm font-medium rounded-md transition-colors text-gray-600 hover:text-gray-900 cursor-pointer"
              >
                Settings
              </button>
            </nav>
          </div>

          <div className="flex items-center gap-4">
            <div className="relative hidden lg:block">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <input
                type="text"
                placeholder="Search candidates, roles, notes..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-64 pl-10 pr-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#8B3DFF] text-sm"
              />
            </div>

            <div className="relative">
              <button
                onClick={() => setShowNotifications(!showNotifications)}
                className="relative flex items-center gap-2 px-3 py-2 text-sm font-medium rounded-md transition-colors text-gray-600 hover:text-gray-900 hover:bg-gray-50 cursor-pointer"
              >
                <Bell className="w-4 h-4" />
                {unreadCount > 0 && (
                  <Badge className="absolute -top-1 -right-1 bg-red-500 text-white text-xs min-w-[18px] h-[18px] flex items-center justify-center rounded-full p-0">
                    {unreadCount}
                  </Badge>
                )}
              </button>

              {showNotifications && (
                <div className="absolute right-0 mt-2 w-96 bg-white rounded-lg shadow-lg border z-50 max-h-96 overflow-hidden">
                  <div className="p-4 border-b flex justify-between items-center">
                    <h3 className="font-semibold text-gray-900">Notifications</h3>
                    <div className="flex items-center gap-2">
                      {unreadCount > 0 && (
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={markAllAsRead}
                          className="text-xs text-[#8B3DFF] hover:text-[#7A35E6] cursor-pointer"
                        >
                          Mark all read
                        </Button>
                      )}
                      <button
                        onClick={() => setShowNotifications(false)}
                        className="text-gray-400 hover:text-gray-600 cursor-pointer"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  <div className="max-h-80 overflow-y-auto">
                    {notifications.length === 0 ? (
                      <div className="p-8 text-center text-gray-500">
                        <Bell className="w-8 h-8 mx-auto mb-2 text-gray-300" />
                        <p>No notifications yet</p>
                      </div>
                    ) : (
                      <div className="divide-y">
                        {notifications.map((notification) => (
                          <div
                            key={notification.id}
                            className={`p-4 hover:bg-gray-50 cursor-pointer transition-colors ${
                              !notification.read ? "bg-blue-50 border-l-4 border-l-[#8B3DFF]" : ""
                            }`}
                            onClick={() => markNotificationAsRead(notification.id)}
                          >
                            <div className="flex items-start gap-3">
                              <div className="flex-1">
                                <h4 className="font-medium text-gray-900 text-sm">{notification.title}</h4>
                                <p className="text-gray-600 text-sm mt-1">{notification.message}</p>
                                <p className="text-gray-400 text-xs mt-2">{notification.time}</p>
                              </div>
                              {!notification.read && <div className="w-2 h-2 bg-[#8B3DFF] rounded-full mt-2"></div>}
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>

            <div className="relative">
              <button
                onClick={() => setShowProfileDropdown(!showProfileDropdown)}
                className="flex items-center gap-2 px-3 py-2 text-sm font-medium rounded-md transition-colors text-gray-600 hover:text-gray-900 hover:bg-gray-50 cursor-pointer"
              >
                <div className="w-8 h-8 bg-[#8B3DFF] rounded-full flex items-center justify-center">
                  <User className="w-4 h-4 text-white" />
                </div>
                <ChevronDown className="w-4 h-4" />
              </button>

              {showProfileDropdown && (
                <div className="absolute right-0 mt-2 w-64 bg-white rounded-lg shadow-lg border z-50">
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
                    <Button
                      variant="ghost"
                      className="w-full justify-start text-left cursor-pointer"
                      onClick={() => {
                        setShowProfileDropdown(false)
                        setShowSettings(true)
                      }}
                    >
                      <Settings className="w-4 h-4 mr-2" />
                      Settings
                    </Button>
                    <Link href="/">
                      <Button variant="ghost" className="w-full justify-start text-left cursor-pointer">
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
      </div>
    </header>
  )
}
