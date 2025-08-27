"use client"

import { useState } from "react"
import Link from "next/link"
import { Bell, Shield, Globe, Eye, Smartphone, Mail, Lock, Clock, AlertTriangle } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Switch } from "@/components/ui/switch"
import DashboardSidebar from "@/components/dashboard/DashboardSidebar"
import DashboardTopBar from "@/components/dashboard/DashboardTopBar"

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState("my-notes")
  const [showSettings, setShowSettings] = useState(false)
  const [searchQuery, setSearchQuery] = useState("")

  const notifications = [
    { id: 1, message: "New interview scheduled", read: false },
    { id: 2, message: "Report generated", read: true },
  ]

  const setNotifications = (newNotifications: any) => {
    // Handle notifications update
  }

  const profileData = {
    name: "Sarah Johnson",
    email: "sarah.johnson@company.com",
    phone: "+1 (555) 123-4567",
    company: "TechCorp Inc.",
    role: "Senior HR Manager",
    department: "Human Resources",
    location: "San Francisco, CA",
    timezone: "Pacific Standard Time (PST)",
    avatar: "/generic-user-avatar.png",
  }

  const [settingsData, setSettingsData] = useState({
    emailNotifications: true,
    pushNotifications: false,
    smsNotifications: true,
    twoFactorAuth: true,
    sessionTimeout: "30",
    loginAlerts: true,
    profileVisibility: "team",
    dataSharing: false,
    analyticsTracking: true,
  })

  return (
    <div className="min-h-screen bg-gray-50 flex">
      <DashboardSidebar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        showSettings={showSettings}
        setShowSettings={setShowSettings}
        notifications={notifications}
        profileData={profileData}
      />

      <div className="flex-1 flex flex-col ml-64">
        <DashboardTopBar
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          notifications={notifications}
          setNotifications={setNotifications}
        />

        <div className="bg-white border-b border-gray-200 px-8 py-6">
          <div className="flex items-center justify-between">
            <div>
              <nav className="flex items-center space-x-2 text-sm text-gray-500 mb-2">
                <Link href="/dashboard" className="hover:text-gray-700">
                  Dashboard
                </Link>
                <span>/</span>
                <span className="text-gray-900">Settings</span>
              </nav>
              <h1 className="text-xl font-semibold text-gray-900">Account Settings</h1>
              <p className="text-gray-600 mt-1">Manage your preferences, security, and privacy settings</p>
            </div>
          </div>
        </div>

        <main className="flex-1 p-8 overflow-auto bg-gray-50">
          <div className="max-w-4xl mx-auto space-y-8">
            <Card className="border-0 shadow-sm">
              <CardHeader className="pb-6">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-blue-50 rounded-lg flex items-center justify-center">
                    <Bell className="w-5 h-5 text-blue-600" />
                  </div>
                  <div>
                    <CardTitle className="text-lg font-semibold text-gray-900">Notifications</CardTitle>
                    <p className="text-sm text-gray-600 mt-1">Choose how you want to be notified</p>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid gap-6">
                  <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <Mail className="w-5 h-5 text-gray-600" />
                      <div>
                        <p className="font-medium text-gray-900">Email Notifications</p>
                        <p className="text-sm text-gray-600">Receive updates and alerts via email</p>
                      </div>
                    </div>
                    <Switch
                      checked={settingsData.emailNotifications}
                      onCheckedChange={(checked) => setSettingsData({ ...settingsData, emailNotifications: checked })}
                    />
                  </div>

                  <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <Globe className="w-5 h-5 text-gray-600" />
                      <div>
                        <p className="font-medium text-gray-900">Push Notifications</p>
                        <p className="text-sm text-gray-600">Browser notifications for real-time updates</p>
                      </div>
                    </div>
                    <Switch
                      checked={settingsData.pushNotifications}
                      onCheckedChange={(checked) => setSettingsData({ ...settingsData, pushNotifications: checked })}
                    />
                  </div>

                  <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <Smartphone className="w-5 h-5 text-gray-600" />
                      <div>
                        <p className="font-medium text-gray-900">SMS Notifications</p>
                        <p className="text-sm text-gray-600">Text message alerts for important updates</p>
                      </div>
                    </div>
                    <Switch
                      checked={settingsData.smsNotifications}
                      onCheckedChange={(checked) => setSettingsData({ ...settingsData, smsNotifications: checked })}
                    />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-sm">
              <CardHeader className="pb-6">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-green-50 rounded-lg flex items-center justify-center">
                    <Shield className="w-5 h-5 text-green-600" />
                  </div>
                  <div>
                    <CardTitle className="text-lg font-semibold text-gray-900">Security & Privacy</CardTitle>
                    <p className="text-sm text-gray-600 mt-1">Keep your account secure and private</p>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid gap-6">
                  <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <Lock className="w-5 h-5 text-gray-600" />
                      <div>
                        <p className="font-medium text-gray-900">Two-Factor Authentication</p>
                        <p className="text-sm text-gray-600">Add an extra layer of security to your account</p>
                      </div>
                    </div>
                    <Switch
                      checked={settingsData.twoFactorAuth}
                      onCheckedChange={(checked) => setSettingsData({ ...settingsData, twoFactorAuth: checked })}
                    />
                  </div>

                  <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <AlertTriangle className="w-5 h-5 text-gray-600" />
                      <div>
                        <p className="font-medium text-gray-900">Login Alerts</p>
                        <p className="text-sm text-gray-600">Get notified when someone logs into your account</p>
                      </div>
                    </div>
                    <Switch
                      checked={settingsData.loginAlerts}
                      onCheckedChange={(checked) => setSettingsData({ ...settingsData, loginAlerts: checked })}
                    />
                  </div>

                  <div className="p-4 bg-gray-50 rounded-lg">
                    <div className="flex items-center space-x-3 mb-3">
                      <Clock className="w-5 h-5 text-gray-600" />
                      <div>
                        <p className="font-medium text-gray-900">Session Timeout</p>
                        <p className="text-sm text-gray-600">Automatically log out after period of inactivity</p>
                      </div>
                    </div>
                    <select
                      value={settingsData.sessionTimeout}
                      onChange={(e) => setSettingsData({ ...settingsData, sessionTimeout: e.target.value })}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#8B3DFF] focus:border-transparent bg-white"
                    >
                      <option value="15">15 minutes</option>
                      <option value="30">30 minutes</option>
                      <option value="60">1 hour</option>
                      <option value="240">4 hours</option>
                    </select>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-sm">
              <CardHeader className="pb-6">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-purple-50 rounded-lg flex items-center justify-center">
                    <Eye className="w-5 h-5 text-purple-600" />
                  </div>
                  <div>
                    <CardTitle className="text-lg font-semibold text-gray-900">Privacy Preferences</CardTitle>
                    <p className="text-sm text-gray-600 mt-1">Control your data and privacy settings</p>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid gap-6">
                  <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                    <div>
                      <p className="font-medium text-gray-900">Profile Visibility</p>
                      <p className="text-sm text-gray-600">Who can see your profile information</p>
                    </div>
                    <select
                      value={settingsData.profileVisibility}
                      onChange={(e) => setSettingsData({ ...settingsData, profileVisibility: e.target.value })}
                      className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#8B3DFF] bg-white"
                    >
                      <option value="public">Public</option>
                      <option value="team">Team Only</option>
                      <option value="private">Private</option>
                    </select>
                  </div>

                  <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                    <div>
                      <p className="font-medium text-gray-900">Data Sharing</p>
                      <p className="text-sm text-gray-600">Allow anonymous usage data collection</p>
                    </div>
                    <Switch
                      checked={settingsData.dataSharing}
                      onCheckedChange={(checked) => setSettingsData({ ...settingsData, dataSharing: checked })}
                    />
                  </div>

                  <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                    <div>
                      <p className="font-medium text-gray-900">Analytics Tracking</p>
                      <p className="text-sm text-gray-600">Help improve our service with usage analytics</p>
                    </div>
                    <Switch
                      checked={settingsData.analyticsTracking}
                      onCheckedChange={(checked) => setSettingsData({ ...settingsData, analyticsTracking: checked })}
                    />
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </main>
      </div>
    </div>
  )
}
