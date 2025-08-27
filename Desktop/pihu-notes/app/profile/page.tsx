"use client"

import { useState } from "react"
import Link from "next/link"
import { User, Edit2, Check, X, Activity, TrendingUp, Camera } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import DashboardSidebar from "@/components/dashboard/DashboardSidebar"
import DashboardTopBar from "@/components/dashboard/DashboardTopBar"

export default function ProfilePage() {
  const [isEditing, setIsEditing] = useState(false)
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

  const [profileData, setProfileData] = useState({
    name: "Sarah Johnson",
    email: "sarah.johnson@company.com",
    phone: "+1 (555) 123-4567",
    company: "TechCorp Inc.",
    role: "Senior HR Manager",
    department: "Human Resources",
    location: "San Francisco, CA",
    timezone: "Pacific Standard Time (PST)",
    avatar: "/generic-user-avatar.png",
  })

  const handleSave = () => {
    setIsEditing(false)
    // Save logic here
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <DashboardSidebar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        showSettings={showSettings}
        setShowSettings={setShowSettings}
        notifications={notifications}
        profileData={profileData}
      />

      <div className="ml-64 flex flex-col min-h-screen">
        <DashboardTopBar
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          notifications={notifications}
          setNotifications={setNotifications}
        />

        <div className="bg-white border-b border-gray-200 px-6 py-4">
          <div className="flex items-center justify-between">
            <div>
              <nav className="flex items-center space-x-2 text-sm text-gray-500 mb-2">
                <Link href="/dashboard" className="hover:text-gray-700">
                  Dashboard
                </Link>
                <span>/</span>
                <span className="text-gray-900">Profile</span>
              </nav>
              <h1 className="text-xl font-semibold text-gray-900">Profile Settings</h1>
              <p className="text-gray-600 mt-1">Manage your account information and preferences</p>
            </div>
          </div>
        </div>

        <main className="flex-1 p-6 overflow-auto">
          <div className="max-w-5xl mx-auto">
            <Card className="mb-8 border-0 shadow-sm">
              <CardContent className="p-8">
                <div className="flex items-start justify-between">
                  <div className="flex items-center space-x-6">
                    <div className="relative">
                      <div className="w-20 h-20 bg-gradient-to-br from-[#8B3DFF] to-[#7A35E6] rounded-full flex items-center justify-center">
                        <User className="w-10 h-10 text-white" />
                      </div>
                      <button className="absolute -bottom-1 -right-1 w-7 h-7 bg-white rounded-full border-2 border-gray-200 flex items-center justify-center hover:bg-gray-50">
                        <Camera className="w-3 h-3 text-gray-600" />
                      </button>
                    </div>
                    <div>
                      <h2 className="text-xl font-semibold text-gray-900">{profileData.name}</h2>
                      <p className="text-gray-600 text-base">{profileData.role}</p>
                      <p className="text-gray-500">{profileData.company}</p>
                      <div className="flex items-center mt-2">
                        <Badge variant="secondary" className="bg-green-100 text-green-700 border-green-200">
                          <div className="w-2 h-2 bg-green-500 rounded-full mr-2"></div>
                          Active
                        </Badge>
                      </div>
                    </div>
                  </div>
                  <Button
                    variant={isEditing ? "outline" : "default"}
                    onClick={() => setIsEditing(!isEditing)}
                    className="cursor-pointer"
                  >
                    {isEditing ? (
                      <>
                        <X className="w-4 h-4 mr-2" />
                        Cancel
                      </>
                    ) : (
                      <>
                        <Edit2 className="w-4 h-4 mr-2" />
                        Edit Profile
                      </>
                    )}
                  </Button>
                </div>
              </CardContent>
            </Card>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2">
                <Card className="border-0 shadow-sm">
                  <CardHeader className="pb-4">
                    <CardTitle className="text-base font-semibold text-gray-900">Personal Information</CardTitle>
                    <p className="text-sm text-gray-600">Update your personal details and contact information</p>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="text-sm font-medium text-gray-700">Full Name</label>
                        {isEditing ? (
                          <input
                            type="text"
                            value={profileData.name}
                            onChange={(e) => setProfileData({ ...profileData, name: e.target.value })}
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#8B3DFF] focus:border-transparent transition-colors"
                          />
                        ) : (
                          <p className="text-gray-900 py-3 px-4 bg-gray-50 rounded-lg">{profileData.name}</p>
                        )}
                      </div>

                      <div className="space-y-2">
                        <label className="text-sm font-medium text-gray-700">Email Address</label>
                        {isEditing ? (
                          <input
                            type="email"
                            value={profileData.email}
                            onChange={(e) => setProfileData({ ...profileData, email: e.target.value })}
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#8B3DFF] focus:border-transparent transition-colors"
                          />
                        ) : (
                          <p className="text-gray-900 py-3 px-4 bg-gray-50 rounded-lg">{profileData.email}</p>
                        )}
                      </div>

                      <div className="space-y-2">
                        <label className="text-sm font-medium text-gray-700">Phone Number</label>
                        {isEditing ? (
                          <input
                            type="tel"
                            value={profileData.phone}
                            onChange={(e) => setProfileData({ ...profileData, phone: e.target.value })}
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#8B3DFF] focus:border-transparent transition-colors"
                          />
                        ) : (
                          <p className="text-gray-900 py-3 px-4 bg-gray-50 rounded-lg">{profileData.phone}</p>
                        )}
                      </div>

                      <div className="space-y-2">
                        <label className="text-sm font-medium text-gray-700">Company</label>
                        {isEditing ? (
                          <input
                            type="text"
                            value={profileData.company}
                            onChange={(e) => setProfileData({ ...profileData, company: e.target.value })}
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#8B3DFF] focus:border-transparent transition-colors"
                          />
                        ) : (
                          <p className="text-gray-900 py-3 px-4 bg-gray-50 rounded-lg">{profileData.company}</p>
                        )}
                      </div>

                      <div className="space-y-2">
                        <label className="text-sm font-medium text-gray-700">Job Title</label>
                        {isEditing ? (
                          <input
                            type="text"
                            value={profileData.role}
                            onChange={(e) => setProfileData({ ...profileData, role: e.target.value })}
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#8B3DFF] focus:border-transparent transition-colors"
                          />
                        ) : (
                          <p className="text-gray-900 py-3 px-4 bg-gray-50 rounded-lg">{profileData.role}</p>
                        )}
                      </div>

                      <div className="space-y-2">
                        <label className="text-sm font-medium text-gray-700">Location</label>
                        {isEditing ? (
                          <input
                            type="text"
                            value={profileData.location}
                            onChange={(e) => setProfileData({ ...profileData, location: e.target.value })}
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#8B3DFF] focus:border-transparent transition-colors"
                          />
                        ) : (
                          <p className="text-gray-900 py-3 px-4 bg-gray-50 rounded-lg">{profileData.location}</p>
                        )}
                      </div>
                    </div>

                    {isEditing && (
                      <div className="flex gap-3 pt-6 border-t border-gray-200">
                        <Button onClick={handleSave} className="cursor-pointer bg-[#8B3DFF] hover:bg-[#7A35E6]">
                          <Check className="w-4 h-4 mr-2" />
                          Save Changes
                        </Button>
                        <Button variant="outline" onClick={() => setIsEditing(false)} className="cursor-pointer">
                          Cancel
                        </Button>
                      </div>
                    )}
                  </CardContent>
                </Card>
              </div>

              <div className="space-y-6">
                <Card className="border-0 shadow-sm">
                  <CardHeader className="pb-4">
                    <CardTitle className="text-base font-semibold text-gray-900">Activity Overview</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="text-center">
                      <div className="w-16 h-16 bg-blue-50 rounded-full flex items-center justify-center mx-auto mb-3">
                        <Activity className="w-8 h-8 text-blue-600" />
                      </div>
                      <div className="text-2xl font-bold text-gray-900">47</div>
                      <div className="text-sm text-gray-600">Total Interviews</div>
                    </div>

                    <div className="text-center">
                      <div className="w-16 h-16 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-3">
                        <TrendingUp className="w-8 h-8 text-green-600" />
                      </div>
                      <div className="text-2xl font-bold text-gray-900">94%</div>
                      <div className="text-sm text-gray-600">Success Rate</div>
                    </div>

                    <div className="text-center">
                      <div className="w-16 h-16 bg-purple-50 rounded-full flex items-center justify-center mx-auto mb-3">
                        <User className="w-8 h-8 text-purple-600" />
                      </div>
                      <div className="text-2xl font-bold text-gray-900">156</div>
                      <div className="text-sm text-gray-600">Candidates Reviewed</div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}
