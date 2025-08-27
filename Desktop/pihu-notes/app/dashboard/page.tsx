"use client"

import { useState } from "react"
import DashboardSidebar from "@/components/dashboard/DashboardSidebar"
import DashboardTopBar from "@/components/dashboard/DashboardTopBar"
import MyNotesSection from "@/components/dashboard/MyNotesSection"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { BarChart3, Users, Video, Star, X, Check, TrendingUp, Clock, Calendar } from "lucide-react"
import Image from "next/image"

export default function Dashboard() {
  const [activeTab, setActiveTab] = useState("my-notes")
  const [showSettings, setShowSettings] = useState(false)
  const [isEditingProfile, setIsEditingProfile] = useState(false)
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedFilters, setSelectedFilters] = useState({
    candidate: "All Candidates",
    role: "All Roles",
    dateRange: "All Time",
    platform: "All Platforms",
  })
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid")

  const [notifications, setNotifications] = useState([
    {
      id: 1,
      type: "interview",
      title: "Interview Reminder",
      message: "You have an interview with Sarah Johnson in 30 minutes",
      time: "2 min ago",
      read: false,
      icon: "calendar",
    },
    {
      id: 2,
      type: "system",
      title: "Extension Update Available",
      message: "New features available in PihuNotes Chrome extension v2.1",
      time: "1 hour ago",
      read: false,
      icon: "download",
    },
    {
      id: 3,
      type: "insight",
      title: "Weekly Summary Ready",
      message: "Your interview insights for this week are now available",
      time: "3 hours ago",
      read: true,
      icon: "chart",
    },
    {
      id: 4,
      type: "security",
      title: "New Login Detected",
      message: "Someone signed in from Chrome on Windows",
      time: "1 day ago",
      read: true,
      icon: "shield",
    },
  ])
  const [profileData, setProfileData] = useState({
    name: "John Doe",
    email: "john.doe@company.com",
    title: "Senior HR Manager",
    company: "TechCorp Inc.",
    phone: "+1 (555) 123-4567",
    bio: "Experienced HR professional with 8+ years in talent acquisition and team building.",
    location: "San Francisco, CA",
    timezone: "PST (UTC-8)",
  })

  const [settings, setSettings] = useState({
    notifications: {
      email: true,
      push: true,
      sms: false,
      interviewReminders: true,
      weeklyReports: true,
      systemUpdates: false,
    },
    privacy: {
      profileVisible: true,
      dataSharing: false,
      analytics: true,
    },
    preferences: {
      language: "en",
      timezone: "PST",
      dateFormat: "MM/DD/YYYY",
      theme: "light",
    },
    security: {
      twoFactorAuth: false,
      sessionTimeout: "30",
      loginAlerts: true,
    },
  })

  // Mock data for dashboard
  const stats = {
    totalInterviews: 24,
    thisMonth: 8,
    avgRating: 4.2,
    timesSaved: "12.5 hours",
  }

  const recentInterviews = [
    {
      id: 1,
      candidate: "Sarah Johnson",
      position: "Senior Frontend Developer",
      date: "2025-01-15",
      duration: "45 min",
      rating: 4.5,
      status: "completed",
      skills: ["React", "TypeScript", "Problem Solving"],
    },
    {
      id: 2,
      candidate: "Michael Chen",
      position: "Product Manager",
      date: "2025-01-14",
      duration: "60 min",
      rating: 4.0,
      status: "completed",
      skills: ["Strategy", "Communication", "Leadership"],
    },
    {
      id: 3,
      candidate: "Emily Rodriguez",
      position: "UX Designer",
      date: "2025-01-13",
      duration: "50 min",
      rating: 4.8,
      status: "completed",
      skills: ["Design Thinking", "Figma", "User Research"],
    },
  ]

  const handleProfileUpdate = () => {
    setIsEditingProfile(false)
    // Here you would typically save to backend
    console.log("[v0] Profile updated:", profileData)
  }

  const handleSettingsSave = () => {
    console.log("[v0] Settings updated:", settings)
    setShowSettings(false)
  }

  const [showEmailChange, setShowEmailChange] = useState(false)
  const [emailChangeStep, setEmailChangeStep] = useState<"current" | "verify" | "success">("current")
  const [newEmail, setNewEmail] = useState("")
  const [emailOtp, setEmailOtp] = useState("")

  const markNotificationAsRead = (id: number) => {
    setNotifications((prev) => prev.map((notif) => (notif.id === id ? { ...notif, read: true } : notif)))
  }

  const markAllAsRead = () => {
    setNotifications((prev) => prev.map((notif) => ({ ...notif, read: true })))
  }

  const unreadCount = notifications.filter((n) => !n.read).length

  const mockNotes = [
    {
      id: 1,
      candidateName: "Sarah Johnson",
      jobRole: "Senior Frontend Developer",
      platform: "Teams",
      date: "2025-01-15",
      time: "2:30 PM",
      preview:
        "Strong technical skills in React and TypeScript. Excellent problem-solving approach during the coding challenge. Shows great communication skills...",
      isPinned: true,
      status: "completed",
      duration: "45 min",
      rating: 4.5,
    },
    {
      id: 2,
      candidateName: "Michael Chen",
      jobRole: "Product Manager",
      platform: "Zoom",
      date: "2025-01-14",
      time: "10:00 AM",
      preview:
        "Demonstrated strong leadership experience and strategic thinking. Good understanding of product lifecycle and user research methodologies...",
      isPinned: false,
      status: "completed",
      duration: "60 min",
      rating: 4.2,
    },
    {
      id: 3,
      candidateName: "Emily Rodriguez",
      jobRole: "UX Designer",
      platform: "Meet",
      date: "2025-01-13",
      time: "3:15 PM",
      preview:
        "Impressive portfolio showcasing user-centered design approach. Strong knowledge of design systems and accessibility principles...",
      isPinned: true,
      status: "completed",
      duration: "50 min",
      rating: 4.8,
    },
    {
      id: 4,
      candidateName: "David Kim",
      jobRole: "Backend Developer",
      platform: "Teams",
      date: "2025-01-12",
      time: "11:30 AM",
      preview:
        "Solid understanding of system architecture and database design. Good experience with microservices and cloud platforms...",
      isPinned: false,
      status: "completed",
      duration: "55 min",
      rating: 4.0,
    },
  ]

  const pinnedNotes = mockNotes.filter((note) => note.isPinned)
  const filteredNotes = mockNotes.filter((note) => {
    const matchesSearch =
      note.candidateName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      note.jobRole.toLowerCase().includes(searchQuery.toLowerCase()) ||
      note.preview.toLowerCase().includes(searchQuery.toLowerCase())

    const matchesFilters =
      (!selectedFilters.candidate || note.candidateName.includes(selectedFilters.candidate)) &&
      (!selectedFilters.role || note.jobRole.includes(selectedFilters.role)) &&
      (!selectedFilters.platform || note.platform === selectedFilters.platform)

    return matchesSearch && matchesFilters
  })

  const getPlatformIcon = (platform: string) => {
    switch (platform) {
      case "Teams":
        return <Image src="/microsoft-teams-logo.png" alt="Teams" width={16} height={16} />
      case "Zoom":
        return <Image src="/zoom-logo.png" alt="Zoom" width={16} height={16} />
      case "Meet":
        return <Image src="/google-meet-logo.png" alt="Meet" width={16} height={16} />
      default:
        return <Video className="w-4 h-4" />
    }
  }

  // const [showNewNoteModal, setShowNewNoteModal] = useState(false)
  // const [newNoteForm, setNewNoteForm] = useState({...})

  const [analyticsTab, setAnalyticsTab] = useState("job-role-insights")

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

      {/* Main Content Area */}
      <div className="ml-64 flex flex-col min-h-screen">
        <DashboardTopBar
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          notifications={notifications}
          setNotifications={setNotifications}
        />

        {/* Content */}
        <main className="flex-1 p-6 overflow-auto">
          {activeTab === "my-notes" && (
            <MyNotesSection
              searchQuery={searchQuery}
              setSearchQuery={setSearchQuery}
              selectedFilters={selectedFilters}
              setSelectedFilters={setSelectedFilters}
              viewMode={viewMode}
              setViewMode={setViewMode}
            />
          )}

          {activeTab === "analytics" && (
            <div className="space-y-8">
              <div className="flex justify-between items-start">
                <div>
                  <h1 className="text-xl font-bold text-gray-900">Analytics Dashboard</h1>
                  <p className="text-gray-600 mt-1">Track performance, insights, and engagement from interviews.</p>
                </div>
                <div className="flex items-center gap-2">
                  <select className="px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-[#8B3DFF] focus:border-transparent">
                    <option>Last 30 days</option>
                    <option>Last 7 days</option>
                    <option>Last 90 days</option>
                  </select>
                </div>
              </div>

              {/* Analytics Stats */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <Card>
                  <CardContent
                    className="p-6 relative bg-gradient-to-br from-gray-50/30 to-white"
                    style={{
                      backgroundImage: `
                      linear-gradient(to right, rgba(139, 61, 255, 0.05) 1px, transparent 1px),
                      linear-gradient(to bottom, rgba(139, 61, 255, 0.05) 1px, transparent 1px)
                    `,
                      backgroundSize: "20px 20px",
                    }}
                  >
                    <div className="flex items-center relative z-10">
                      <div className="flex-1">
                        <p className="text-sm font-medium text-gray-600">Total Interviews</p>
                        <p className="text-2xl font-bold text-gray-900">{stats.totalInterviews}</p>
                      </div>
                      <Users className="w-8 h-8 text-[#8B3DFF]" />
                    </div>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent
                    className="p-6 relative bg-gradient-to-br from-gray-50/30 to-white"
                    style={{
                      backgroundImage: `
                      linear-gradient(to right, rgba(139, 61, 255, 0.05) 1px, transparent 1px),
                      linear-gradient(to bottom, rgba(139, 61, 255, 0.05) 1px, transparent 1px)
                    `,
                      backgroundSize: "20px 20px",
                    }}
                  >
                    <div className="flex items-center relative z-10">
                      <div className="flex-1">
                        <p className="text-sm font-medium text-gray-600">This Month</p>
                        <p className="text-2xl font-bold text-gray-900">{stats.thisMonth}</p>
                      </div>
                      <Calendar className="w-8 h-8 text-[#8B3DFF]" />
                    </div>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent
                    className="p-6 relative bg-gradient-to-br from-gray-50/30 to-white"
                    style={{
                      backgroundImage: `
                      linear-gradient(to right, rgba(139, 61, 255, 0.05) 1px, transparent 1px),
                      linear-gradient(to bottom, rgba(139, 61, 255, 0.05) 1px, transparent 1px)
                    `,
                      backgroundSize: "20px 20px",
                    }}
                  >
                    <div className="flex items-center relative z-10">
                      <div className="flex-1">
                        <p className="text-sm font-medium text-gray-600">Avg Rating</p>
                        <p className="text-2xl font-bold text-gray-900">{stats.avgRating}</p>
                      </div>
                      <Star className="w-8 h-8 text-[#8B3DFF]" />
                    </div>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent
                    className="p-6 relative bg-gradient-to-br from-gray-50/30 to-white"
                    style={{
                      backgroundImage: `
                      linear-gradient(to right, rgba(139, 61, 255, 0.05) 1px, transparent 1px),
                      linear-gradient(to bottom, rgba(139, 61, 255, 0.05) 1px, transparent 1px)
                    `,
                      backgroundSize: "20px 20px",
                    }}
                  >
                    <div className="flex items-center relative z-10">
                      <div className="flex-1">
                        <p className="text-sm font-medium text-gray-600">Time Saved</p>
                        <p className="text-2xl font-bold text-gray-900">{stats.timesSaved}</p>
                      </div>
                      <Clock className="w-8 h-8 text-[#8B3DFF]" />
                    </div>
                  </CardContent>
                </Card>
              </div>

              <Card>
                <CardContent className="p-6">
                  <div className="border-b border-gray-200 mb-6">
                    <nav className="-mb-px flex space-x-8">
                      <button
                        onClick={() => setAnalyticsTab("job-role-insights")}
                        className={`border-b-2 py-2 px-1 text-sm font-medium ${
                          analyticsTab === "job-role-insights"
                            ? "border-[#8B3DFF] text-[#8B3DFF]"
                            : "border-transparent text-gray-500 hover:text-gray-700"
                        }`}
                      >
                        Job Role Insights
                      </button>
                      <button
                        onClick={() => setAnalyticsTab("candidate-funnel")}
                        className={`border-b-2 py-2 px-1 text-sm font-medium ${
                          analyticsTab === "candidate-funnel"
                            ? "border-[#8B3DFF] text-[#8B3DFF]"
                            : "border-transparent text-gray-500 hover:text-gray-700"
                        }`}
                      >
                        Candidate Funnel
                      </button>
                      <button
                        onClick={() => setAnalyticsTab("engagement-insights")}
                        className={`border-b-2 py-2 px-1 text-sm font-medium ${
                          analyticsTab === "engagement-insights"
                            ? "border-[#8B3DFF] text-[#8B3DFF]"
                            : "border-transparent text-gray-500 hover:text-gray-700"
                        }`}
                      >
                        Engagement Insights
                      </button>
                    </nav>
                  </div>

                  {analyticsTab === "job-role-insights" && (
                    <div className="space-y-6">
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div className="bg-blue-50 p-4 rounded-lg">
                          <h4 className="font-semibold text-blue-900">Frontend Developer</h4>
                          <p className="text-2xl font-bold text-blue-600">8.2/10</p>
                          <p className="text-sm text-blue-700">Avg Score (12 interviews)</p>
                        </div>
                        <div className="bg-green-50 p-4 rounded-lg">
                          <h4 className="font-semibold text-green-900">Backend Engineer</h4>
                          <p className="text-2xl font-bold text-green-600">7.8/10</p>
                          <p className="text-sm text-green-700">Avg Score (8 interviews)</p>
                        </div>
                        <div className="bg-purple-50 p-4 rounded-lg">
                          <h4 className="font-semibold text-purple-900">Product Manager</h4>
                          <p className="text-2xl font-bold text-purple-600">8.5/10</p>
                          <p className="text-sm text-purple-700">Avg Score (6 interviews)</p>
                        </div>
                      </div>
                      <div className="h-64 flex items-center justify-center bg-gray-50 rounded-lg">
                        <div className="text-center">
                          <BarChart3 className="w-12 h-12 text-gray-400 mx-auto mb-2" />
                          <p className="text-gray-500">Job role performance comparison chart</p>
                        </div>
                      </div>
                    </div>
                  )}

                  {analyticsTab === "candidate-funnel" && (
                    <div className="space-y-6">
                      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                        <div className="text-center p-4 bg-blue-50 rounded-lg">
                          <p className="text-2xl font-bold text-blue-600">156</p>
                          <p className="text-sm text-blue-700">Applications</p>
                        </div>
                        <div className="text-center p-4 bg-yellow-50 rounded-lg">
                          <p className="text-2xl font-bold text-yellow-600">48</p>
                          <p className="text-sm text-yellow-700">Screened</p>
                        </div>
                        <div className="text-center p-4 bg-green-50 rounded-lg">
                          <p className="text-2xl font-bold text-green-600">24</p>
                          <p className="text-sm text-green-700">Interviewed</p>
                        </div>
                        <div className="text-center p-4 bg-purple-50 rounded-lg">
                          <p className="text-2xl font-bold text-purple-600">8</p>
                          <p className="text-sm text-purple-700">Hired</p>
                        </div>
                      </div>
                      <div className="h-64 flex items-center justify-center bg-gray-50 rounded-lg">
                        <div className="text-center">
                          <TrendingUp className="w-12 h-12 text-gray-400 mx-auto mb-2" />
                          <p className="text-gray-500">Candidate conversion funnel visualization</p>
                        </div>
                      </div>
                    </div>
                  )}

                  {analyticsTab === "engagement-insights" && (
                    <div className="space-y-6">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="bg-gradient-to-r from-purple-50 to-blue-50 p-6 rounded-lg">
                          <h4 className="font-semibold text-gray-900 mb-4">Platform Usage</h4>
                          <div className="space-y-3">
                            <div className="flex justify-between items-center">
                              <span className="text-sm">Microsoft Teams</span>
                              <span className="text-sm font-medium">65%</span>
                            </div>
                            <div className="w-full bg-gray-200 rounded-full h-2">
                              <div className="bg-purple-600 h-2 rounded-full" style={{ width: "65%" }}></div>
                            </div>
                            <div className="flex justify-between items-center">
                              <span className="text-sm">Google Meet</span>
                              <span className="text-sm font-medium">25%</span>
                            </div>
                            <div className="w-full bg-gray-200 rounded-full h-2">
                              <div className="bg-blue-600 h-2 rounded-full" style={{ width: "25%" }}></div>
                            </div>
                            <div className="flex justify-between items-center">
                              <span className="text-sm">Zoom</span>
                              <span className="text-sm font-medium">10%</span>
                            </div>
                            <div className="w-full bg-gray-200 rounded-full h-2">
                              <div className="bg-green-600 h-2 rounded-full" style={{ width: "10%" }}></div>
                            </div>
                          </div>
                        </div>
                        <div className="bg-gradient-to-r from-green-50 to-teal-50 p-6 rounded-lg">
                          <h4 className="font-semibold text-gray-900 mb-4">Interview Duration</h4>
                          <div className="space-y-3">
                            <div className="flex justify-between">
                              <span className="text-sm">Average Duration</span>
                              <span className="text-lg font-bold text-green-600">47 min</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-sm">Shortest</span>
                              <span className="text-sm font-medium">28 min</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-sm">Longest</span>
                              <span className="text-sm font-medium">85 min</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Interview Data</h3>
                  <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-gray-200">
                      <thead className="bg-gray-50">
                        <tr>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            Candidate
                          </th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            Job Role
                          </th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            Date
                          </th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            Platform
                          </th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            Duration
                          </th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            Score
                          </th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            Status
                          </th>
                        </tr>
                      </thead>
                      <tbody className="bg-white divide-y divide-gray-200">
                        {recentInterviews.map((interview) => (
                          <tr key={interview.id}>
                            <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                              {interview.candidate}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{interview.position}</td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{interview.date}</td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                              <div className="flex items-center gap-2">
                                <div className="w-4 h-4 bg-blue-500 rounded"></div>
                                Teams
                              </div>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{interview.duration}</td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                              <span className="font-medium">{interview.rating}/5.0</span>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap">
                              <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-green-100 text-green-800">
                                {interview.status}
                              </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}

          {activeTab === "integrations" && (
            <div className="space-y-8">
              <div>
                <h1 className="text-xl font-bold text-gray-900">Integrations</h1>
                <p className="text-gray-600 mt-1">Connect PihuNotes with your favorite tools and platforms.</p>
              </div>

              <Card>
                <CardHeader>
                  <CardTitle>Video Platforms</CardTitle>
                  <CardDescription>Enable PihuNotes on your video conferencing platforms</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-blue-600 rounded flex items-center justify-center">
                        <span className="text-white text-xs font-bold">T</span>
                      </div>
                      <div>
                        <h3 className="font-semibold">Microsoft Teams</h3>
                        <p className="text-sm text-gray-600">
                          Take notes during Teams meetings • 18 interviews captured
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge className="bg-green-100 text-green-800">Connected</Badge>
                      <Button size="sm" variant="outline" className="cursor-pointer bg-transparent">
                        Settings
                      </Button>
                    </div>
                  </div>

                  <div className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-blue-500 rounded flex items-center justify-center">
                        <span className="text-white text-xs font-bold">Z</span>
                      </div>
                      <div>
                        <h3 className="font-semibold">Zoom</h3>
                        <p className="text-sm text-gray-600">
                          Capture insights from Zoom calls • 4 interviews captured
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge className="bg-green-100 text-green-800">Connected</Badge>
                      <Button size="sm" variant="outline" className="cursor-pointer bg-transparent">
                        Settings
                      </Button>
                    </div>
                  </div>

                  <div className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-green-600 rounded flex items-center justify-center">
                        <span className="text-white text-xs font-bold">M</span>
                      </div>
                      <div>
                        <h3 className="font-semibold">Google Meet</h3>
                        <p className="text-sm text-gray-600">
                          Record and analyze Meet sessions • 2 interviews captured
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge className="bg-green-100 text-green-800">Connected</Badge>
                      <Button size="sm" variant="outline" className="cursor-pointer bg-transparent">
                        Settings
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Browser Extensions</CardTitle>
                  <CardDescription>Install PihuNotes extensions for seamless integration</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-blue-500 rounded flex items-center justify-center">
                        <span className="text-white text-xs font-bold">C</span>
                      </div>
                      <div>
                        <h3 className="font-semibold">Chrome Extension</h3>
                        <p className="text-sm text-gray-600">Version 2.1.4 • Auto-updates enabled</p>
                      </div>
                    </div>
                    <Badge className="bg-green-100 text-green-800">Installed</Badge>
                  </div>

                  <div className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-orange-500 rounded flex items-center justify-center">
                        <span className="text-white text-xs font-bold">E</span>
                      </div>
                      <div>
                        <h3 className="font-semibold">Edge Extension</h3>
                        <p className="text-sm text-gray-600">Enhanced compatibility with Microsoft ecosystem</p>
                      </div>
                    </div>
                    <Button size="sm" variant="outline" className="cursor-pointer bg-transparent">
                      Install
                    </Button>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>ATS Integrations</CardTitle>
                  <CardDescription>Sync interview data with your Applicant Tracking System</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-purple-600 rounded flex items-center justify-center">
                        <span className="text-white text-xs font-bold">G</span>
                      </div>
                      <div>
                        <h3 className="font-semibold">Greenhouse</h3>
                        <p className="text-sm text-gray-600">Automatically sync interview notes and scores</p>
                      </div>
                    </div>
                    <Button size="sm" variant="outline" className="cursor-pointer bg-transparent">
                      Connect
                    </Button>
                  </div>

                  <div className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-red-600 rounded flex items-center justify-center">
                        <span className="text-white text-xs font-bold">L</span>
                      </div>
                      <div>
                        <h3 className="font-semibold">Lever</h3>
                        <p className="text-sm text-gray-600">Streamline your hiring workflow integration</p>
                      </div>
                    </div>
                    <Button size="sm" variant="outline" className="cursor-pointer bg-transparent">
                      Connect
                    </Button>
                  </div>

                  <div className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-blue-700 rounded flex items-center justify-center">
                        <span className="text-white text-xs font-bold">W</span>
                      </div>
                      <div>
                        <h3 className="font-semibold">Workday</h3>
                        <p className="text-sm text-gray-600">Enterprise-grade integration for large organizations</p>
                      </div>
                    </div>
                    <Button size="sm" variant="outline" className="cursor-pointer bg-transparent">
                      Connect
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}

          {/* Settings Modal */}
          {showSettings && (
            <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
              <div className="bg-white rounded-lg shadow-xl w-full max-w-2xl max-h-[90vh] overflow-hidden">
                <div className="flex justify-between items-center p-6 border-b">
                  <h2 className="text-xl font-semibold text-gray-900">Settings</h2>
                  <button
                    onClick={() => setShowSettings(false)}
                    className="text-gray-400 hover:text-gray-600 cursor-pointer"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <div className="p-6 overflow-y-auto max-h-[calc(90vh-120px)]">
                  <div className="space-y-8">
                    {/* Notifications Section */}
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900 mb-4">Notifications</h3>
                      <div className="space-y-4">
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="font-medium text-gray-900">Email Notifications</p>
                            <p className="text-sm text-gray-600">Receive updates via email</p>
                          </div>
                          <button
                            onClick={() =>
                              setSettings((prev) => ({
                                ...prev,
                                notifications: { ...prev.notifications, email: !prev.notifications.email },
                              }))
                            }
                            className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors cursor-pointer ${
                              settings.notifications.email ? "bg-[#8B3DFF]" : "bg-gray-200"
                            }`}
                          >
                            <span
                              className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                                settings.notifications.email ? "translate-x-6" : "translate-x-1"
                              }`}
                            />
                          </button>
                        </div>

                        <div className="flex items-center justify-between">
                          <div>
                            <p className="font-medium text-gray-900">Push Notifications</p>
                            <p className="text-sm text-gray-600">Get notified in your browser</p>
                          </div>
                          <button
                            onClick={() =>
                              setSettings((prev) => ({
                                ...prev,
                                notifications: { ...prev.notifications, push: !prev.notifications.push },
                              }))
                            }
                            className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors cursor-pointer ${
                              settings.notifications.push ? "bg-[#8B3DFF]" : "bg-gray-200"
                            }`}
                          >
                            <span
                              className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                                settings.notifications.push ? "translate-x-6" : "translate-x-1"
                              }`}
                            />
                          </button>
                        </div>

                        <div className="flex items-center justify-between">
                          <div>
                            <p className="font-medium text-gray-900">Interview Reminders</p>
                            <p className="text-sm text-gray-600">Get reminded before interviews</p>
                          </div>
                          <button
                            onClick={() =>
                              setSettings((prev) => ({
                                ...prev,
                                notifications: {
                                  ...prev.notifications,
                                  interviewReminders: !prev.notifications.interviewReminders,
                                },
                              }))
                            }
                            className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors cursor-pointer ${
                              settings.notifications.interviewReminders ? "bg-[#8B3DFF]" : "bg-gray-200"
                            }`}
                          >
                            <span
                              className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                                settings.notifications.interviewReminders ? "translate-x-6" : "translate-x-1"
                              }`}
                            />
                          </button>
                        </div>
                      </div>
                    </div>

                    {/* Security Section */}
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900 mb-4">Security</h3>
                      <div className="space-y-4">
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="font-medium text-gray-900">Two-Factor Authentication</p>
                            <p className="text-sm text-gray-600">Add an extra layer of security</p>
                          </div>
                          <button
                            onClick={() =>
                              setSettings((prev) => ({
                                ...prev,
                                security: { ...prev.security, twoFactorAuth: !prev.security.twoFactorAuth },
                              }))
                            }
                            className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors cursor-pointer ${
                              settings.security.twoFactorAuth ? "bg-[#8B3DFF]" : "bg-gray-200"
                            }`}
                          >
                            <span
                              className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                                settings.security.twoFactorAuth ? "translate-x-6" : "translate-x-1"
                              }`}
                            />
                          </button>
                        </div>

                        <div className="flex items-center justify-between">
                          <div>
                            <p className="font-medium text-gray-900">Login Alerts</p>
                            <p className="text-sm text-gray-600">Get notified of new sign-ins</p>
                          </div>
                          <button
                            onClick={() =>
                              setSettings((prev) => ({
                                ...prev,
                                security: { ...prev.security, loginAlerts: !prev.security.loginAlerts },
                              }))
                            }
                            className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors cursor-pointer ${
                              settings.security.loginAlerts ? "bg-[#8B3DFF]" : "bg-gray-200"
                            }`}
                          >
                            <span
                              className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                                settings.security.loginAlerts ? "translate-x-6" : "translate-x-1"
                              }`}
                            />
                          </button>
                        </div>

                        <div>
                          <p className="font-medium text-gray-900 mb-2">Change Email</p>
                          <Button
                            variant="outline"
                            onClick={() => setShowEmailChange(true)}
                            className="cursor-pointer bg-transparent"
                          >
                            Update Email Address
                          </Button>
                        </div>
                      </div>
                    </div>

                    {/* Privacy Section */}
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900 mb-4">Privacy</h3>
                      <div className="space-y-4">
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="font-medium text-gray-900">Profile Visibility</p>
                            <p className="text-sm text-gray-600">Make your profile visible to team members</p>
                          </div>
                          <button
                            onClick={() =>
                              setSettings((prev) => ({
                                ...prev,
                                privacy: { ...prev.privacy, profileVisible: !prev.privacy.profileVisible },
                              }))
                            }
                            className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors cursor-pointer ${
                              settings.privacy.profileVisible ? "bg-[#8B3DFF]" : "bg-gray-200"
                            }`}
                          >
                            <span
                              className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                                settings.privacy.profileVisible ? "translate-x-6" : "translate-x-1"
                              }`}
                            />
                          </button>
                        </div>

                        <div className="flex items-center justify-between">
                          <div>
                            <p className="font-medium text-gray-900">Analytics Tracking</p>
                            <p className="text-sm text-gray-600">Help us improve with usage analytics</p>
                          </div>
                          <button
                            onClick={() =>
                              setSettings((prev) => ({
                                ...prev,
                                privacy: { ...prev.privacy, analytics: !prev.privacy.analytics },
                              }))
                            }
                            className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors cursor-pointer ${
                              settings.privacy.analytics ? "bg-[#8B3DFF]" : "bg-gray-200"
                            }`}
                          >
                            <span
                              className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                                settings.privacy.analytics ? "translate-x-6" : "translate-x-1"
                              }`}
                            />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex justify-end gap-3 p-6 border-t bg-gray-50">
                  <Button
                    variant="outline"
                    onClick={() => setShowSettings(false)}
                    className="cursor-pointer bg-transparent"
                  >
                    Cancel
                  </Button>
                  <Button
                    onClick={handleSettingsSave}
                    className="bg-[#8B3DFF] hover:bg-[#7A35E6] text-white cursor-pointer"
                  >
                    Save Changes
                  </Button>
                </div>
              </div>
            </div>
          )}

          {/* Profile Edit Modal */}
          {isEditingProfile && (
            <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
              <div className="bg-white rounded-lg shadow-xl w-full max-w-md">
                <div className="flex justify-between items-center p-6 border-b">
                  <h2 className="text-xl font-semibold text-gray-900">Edit Profile</h2>
                  <button
                    onClick={() => setIsEditingProfile(false)}
                    className="text-gray-400 hover:text-gray-600 cursor-pointer"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <div className="p-6 space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                    <input
                      type="text"
                      value={profileData.name}
                      onChange={(e) => setProfileData({ ...profileData, name: e.target.value })}
                      className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#8B3DFF]"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Job Title</label>
                    <input
                      type="text"
                      value={profileData.title}
                      onChange={(e) => setProfileData({ ...profileData, title: e.target.value })}
                      className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#8B3DFF]"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Company</label>
                    <input
                      type="text"
                      value={profileData.company}
                      onChange={(e) => setProfileData({ ...profileData, company: e.target.value })}
                      className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#8B3DFF]"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Phone</label>
                    <input
                      type="tel"
                      value={profileData.phone}
                      onChange={(e) => setProfileData({ ...profileData, phone: e.target.value })}
                      className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#8B3DFF]"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Location</label>
                    <input
                      type="text"
                      value={profileData.location}
                      onChange={(e) => setProfileData({ ...profileData, location: e.target.value })}
                      className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#8B3DFF]"
                    />
                  </div>
                </div>

                <div className="flex justify-end gap-3 p-6 border-t bg-gray-50">
                  <Button
                    variant="outline"
                    onClick={() => setIsEditingProfile(false)}
                    className="cursor-pointer bg-transparent"
                  >
                    Cancel
                  </Button>
                  <Button
                    onClick={handleProfileUpdate}
                    className="bg-[#8B3DFF] hover:bg-[#7A35E6] text-white cursor-pointer"
                  >
                    Save Changes
                  </Button>
                </div>
              </div>
            </div>
          )}

          {/* Email Change Modal */}
          {showEmailChange && (
            <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
              <div className="bg-white rounded-lg shadow-xl w-full max-w-md">
                <div className="flex justify-between items-center p-6 border-b">
                  <h2 className="text-xl font-semibold text-gray-900">Change Email</h2>
                  <button
                    onClick={() => {
                      setShowEmailChange(false)
                      setEmailChangeStep("current")
                      setNewEmail("")
                      setEmailOtp("")
                    }}
                    className="text-gray-400 hover:text-gray-600 cursor-pointer"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <div className="p-6">
                  {emailChangeStep === "current" && (
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Current Email</label>
                        <input
                          type="email"
                          value={profileData.email}
                          disabled
                          className="w-full px-3 py-2 border rounded-lg bg-gray-50 text-gray-500"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">New Email</label>
                        <input
                          type="email"
                          value={newEmail}
                          onChange={(e) => setNewEmail(e.target.value)}
                          placeholder="Enter new email address"
                          className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#8B3DFF]"
                        />
                      </div>
                      <Button
                        onClick={() => setEmailChangeStep("verify")}
                        disabled={!newEmail}
                        className="w-full bg-[#8B3DFF] hover:bg-[#7A35E6] text-white cursor-pointer"
                      >
                        Send Verification Code
                      </Button>
                    </div>
                  )}

                  {emailChangeStep === "verify" && (
                    <div className="space-y-4">
                      <div className="text-center">
                        <p className="text-sm text-gray-600 mb-4">
                          We've sent a verification code to <strong>{newEmail}</strong>
                        </p>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Verification Code</label>
                        <input
                          type="text"
                          value={emailOtp}
                          onChange={(e) => setEmailOtp(e.target.value)}
                          placeholder="Enter 6-digit code"
                          maxLength={6}
                          className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#8B3DFF] text-center text-lg tracking-widest"
                        />
                      </div>
                      <Button
                        onClick={() => {
                          setProfileData({ ...profileData, email: newEmail })
                          setEmailChangeStep("success")
                        }}
                        disabled={emailOtp.length !== 6}
                        className="w-full bg-[#8B3DFF] hover:bg-[#7A35E6] text-white cursor-pointer"
                      >
                        Verify & Update Email
                      </Button>
                    </div>
                  )}

                  {emailChangeStep === "success" && (
                    <div className="text-center space-y-4">
                      <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto">
                        <Check className="w-8 h-8 text-green-600" />
                      </div>
                      <div>
                        <h3 className="text-lg font-semibold text-gray-900">Email Updated!</h3>
                        <p className="text-sm text-gray-600 mt-1">
                          Your email has been successfully changed to <strong>{newEmail}</strong>
                        </p>
                      </div>
                      <Button
                        onClick={() => {
                          setShowEmailChange(false)
                          setEmailChangeStep("current")
                          setNewEmail("")
                          setEmailOtp("")
                        }}
                        className="w-full bg-[#8B3DFF] hover:bg-[#7A35E6] text-white cursor-pointer"
                      >
                        Done
                      </Button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  )
}
