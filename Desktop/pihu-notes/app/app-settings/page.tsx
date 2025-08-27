"use client"

import { useState } from "react"
import Image from "next/image"
import { Chrome, Download, Shield, Globe } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Switch } from "@/components/ui/switch"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import DashboardSidebar from "@/components/dashboard/DashboardSidebar"
import DashboardTopBar from "@/components/dashboard/DashboardTopBar"

export default function AppSettingsPage() {
  const [activeTab, setActiveTab] = useState("app-settings")
  const [showSettings, setShowSettings] = useState(false)
  const [notifications, setNotifications] = useState([])
  const [searchQuery, setSearchQuery] = useState("")

  // Extension settings state
  const [extensionSettings, setExtensionSettings] = useState({
    autoStart: true,
    recordAudio: true,
    recordVideo: false,
    transcriptLanguage: "en",
    aiInsights: true,
    realTimeNotes: true,
    backgroundMode: false,
  })

  // Platform integration settings
  const [platformSettings, setPlatformSettings] = useState({
    teams: { enabled: true, autoJoin: false, notifications: true },
    meet: { enabled: true, autoJoin: true, notifications: true },
    zoom: { enabled: false, autoJoin: false, notifications: false },
  })

  const profileData = {
    name: "Sarah Johnson",
    email: "sarah.johnson@company.com",
  }

  const extensionStatus = {
    chrome: { installed: true, version: "2.1.4", status: "active" },
    edge: { installed: false, version: null, status: "not-installed" },
    teams: { installed: true, version: "1.8.2", status: "active" },
  }

  return (
    <div className="flex h-screen bg-gray-50">
      <DashboardSidebar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        showSettings={showSettings}
        setShowSettings={setShowSettings}
        notifications={notifications}
        profileData={profileData}
      />

      <div className="flex-1 ml-64 flex flex-col">
        <DashboardTopBar
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          notifications={notifications}
          setNotifications={setNotifications}
        />

        <main className="flex-1 p-6 overflow-auto">
          {/* Header */}
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Application Settings</h1>
              <p className="text-gray-600">Manage your PihuNotes extension and platform integrations</p>
            </div>
          </div>

          <div className="space-y-6">
            {/* Extension Management */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Chrome className="w-5 h-5 text-[#8B3DFF]" />
                  Extension Management
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Extension Status */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="p-4 border rounded-lg">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-2">
                        <Image src="/chrome-icon.png" alt="Chrome" width={24} height={24} />
                        <span className="font-medium">Chrome Extension</span>
                      </div>
                      {extensionStatus.chrome.installed ? (
                        <Badge className="bg-green-100 text-green-800">Active</Badge>
                      ) : (
                        <Badge variant="secondary">Not Installed</Badge>
                      )}
                    </div>
                    {extensionStatus.chrome.installed ? (
                      <div className="space-y-2">
                        <p className="text-sm text-gray-600">Version: {extensionStatus.chrome.version}</p>
                        <Button size="sm" variant="outline" className="w-full bg-transparent">
                          Update Available
                        </Button>
                      </div>
                    ) : (
                      <Button size="sm" className="w-full bg-[#8B3DFF] hover:bg-[#7A35E6]">
                        <Download className="w-4 h-4 mr-2" />
                        Install Extension
                      </Button>
                    )}
                  </div>

                  <div className="p-4 border rounded-lg">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-2">
                        <Image src="/edge-icon.png" alt="Edge" width={24} height={24} />
                        <span className="font-medium">Edge Extension</span>
                      </div>
                      <Badge variant="secondary">Not Installed</Badge>
                    </div>
                    <Button size="sm" className="w-full bg-[#8B3DFF] hover:bg-[#7A35E6]">
                      <Download className="w-4 h-4 mr-2" />
                      Install Extension
                    </Button>
                  </div>

                  <div className="p-4 border rounded-lg">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-2">
                        <Image src="/microsoft-teams-logo.png" alt="Teams" width={24} height={24} />
                        <span className="font-medium">Teams App</span>
                      </div>
                      <Badge className="bg-green-100 text-green-800">Active</Badge>
                    </div>
                    <div className="space-y-2">
                      <p className="text-sm text-gray-600">Version: {extensionStatus.teams.version}</p>
                      <Button size="sm" variant="outline" className="w-full bg-transparent">
                        Manage App
                      </Button>
                    </div>
                  </div>
                </div>

                {/* Extension Settings */}
                <div className="border-t pt-6">
                  <h3 className="font-semibold mb-4">Extension Behavior</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <label className="font-medium">Auto-start recording</label>
                          <p className="text-sm text-gray-600">Automatically start when joining meetings</p>
                        </div>
                        <Switch
                          checked={extensionSettings.autoStart}
                          onCheckedChange={(checked) =>
                            setExtensionSettings({ ...extensionSettings, autoStart: checked })
                          }
                        />
                      </div>

                      <div className="flex items-center justify-between">
                        <div>
                          <label className="font-medium">Record audio</label>
                          <p className="text-sm text-gray-600">Capture audio for transcription</p>
                        </div>
                        <Switch
                          checked={extensionSettings.recordAudio}
                          onCheckedChange={(checked) =>
                            setExtensionSettings({ ...extensionSettings, recordAudio: checked })
                          }
                        />
                      </div>

                      <div className="flex items-center justify-between">
                        <div>
                          <label className="font-medium">Record video</label>
                          <p className="text-sm text-gray-600">Capture video for analysis</p>
                        </div>
                        <Switch
                          checked={extensionSettings.recordVideo}
                          onCheckedChange={(checked) =>
                            setExtensionSettings({ ...extensionSettings, recordVideo: checked })
                          }
                        />
                      </div>
                    </div>

                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <label className="font-medium">AI Insights</label>
                          <p className="text-sm text-gray-600">Generate real-time candidate insights</p>
                        </div>
                        <Switch
                          checked={extensionSettings.aiInsights}
                          onCheckedChange={(checked) =>
                            setExtensionSettings({ ...extensionSettings, aiInsights: checked })
                          }
                        />
                      </div>

                      <div className="flex items-center justify-between">
                        <div>
                          <label className="font-medium">Real-time notes</label>
                          <p className="text-sm text-gray-600">Show live notes during interviews</p>
                        </div>
                        <Switch
                          checked={extensionSettings.realTimeNotes}
                          onCheckedChange={(checked) =>
                            setExtensionSettings({ ...extensionSettings, realTimeNotes: checked })
                          }
                        />
                      </div>

                      <div className="space-y-2">
                        <label className="font-medium">Transcript language</label>
                        <Select
                          value={extensionSettings.transcriptLanguage}
                          onValueChange={(value) =>
                            setExtensionSettings({ ...extensionSettings, transcriptLanguage: value })
                          }
                        >
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="en">English</SelectItem>
                            <SelectItem value="es">Spanish</SelectItem>
                            <SelectItem value="fr">French</SelectItem>
                            <SelectItem value="de">German</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Platform Integrations */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Globe className="w-5 h-5 text-[#8B3DFF]" />
                  Platform Integrations
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Microsoft Teams */}
                <div className="p-4 border rounded-lg">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <Image src="/microsoft-teams-logo.png" alt="Teams" width={32} height={32} />
                      <div>
                        <h3 className="font-semibold">Microsoft Teams</h3>
                        <p className="text-sm text-gray-600">Integrated meeting platform</p>
                      </div>
                    </div>
                    <Switch
                      checked={platformSettings.teams.enabled}
                      onCheckedChange={(checked) =>
                        setPlatformSettings({
                          ...platformSettings,
                          teams: { ...platformSettings.teams, enabled: checked },
                        })
                      }
                    />
                  </div>
                  {platformSettings.teams.enabled && (
                    <div className="grid grid-cols-2 gap-4 ml-11">
                      <div className="flex items-center justify-between">
                        <span className="text-sm">Auto-join meetings</span>
                        <Switch
                          checked={platformSettings.teams.autoJoin}
                          onCheckedChange={(checked) =>
                            setPlatformSettings({
                              ...platformSettings,
                              teams: { ...platformSettings.teams, autoJoin: checked },
                            })
                          }
                        />
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm">Meeting notifications</span>
                        <Switch
                          checked={platformSettings.teams.notifications}
                          onCheckedChange={(checked) =>
                            setPlatformSettings({
                              ...platformSettings,
                              teams: { ...platformSettings.teams, notifications: checked },
                            })
                          }
                        />
                      </div>
                    </div>
                  )}
                </div>

                {/* Google Meet */}
                <div className="p-4 border rounded-lg">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <Image src="/google-meet-logo.png" alt="Google Meet" width={32} height={32} />
                      <div>
                        <h3 className="font-semibold">Google Meet</h3>
                        <p className="text-sm text-gray-600">Video conferencing platform</p>
                      </div>
                    </div>
                    <Switch
                      checked={platformSettings.meet.enabled}
                      onCheckedChange={(checked) =>
                        setPlatformSettings({
                          ...platformSettings,
                          meet: { ...platformSettings.meet, enabled: checked },
                        })
                      }
                    />
                  </div>
                  {platformSettings.meet.enabled && (
                    <div className="grid grid-cols-2 gap-4 ml-11">
                      <div className="flex items-center justify-between">
                        <span className="text-sm">Auto-join meetings</span>
                        <Switch
                          checked={platformSettings.meet.autoJoin}
                          onCheckedChange={(checked) =>
                            setPlatformSettings({
                              ...platformSettings,
                              meet: { ...platformSettings.meet, autoJoin: checked },
                            })
                          }
                        />
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm">Meeting notifications</span>
                        <Switch
                          checked={platformSettings.meet.notifications}
                          onCheckedChange={(checked) =>
                            setPlatformSettings({
                              ...platformSettings,
                              meet: { ...platformSettings.meet, notifications: checked },
                            })
                          }
                        />
                      </div>
                    </div>
                  )}
                </div>

                {/* Zoom */}
                <div className="p-4 border rounded-lg">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <Image src="/zoom-logo.png" alt="Zoom" width={32} height={32} />
                      <div>
                        <h3 className="font-semibold">Zoom</h3>
                        <p className="text-sm text-gray-600">Video conferencing platform</p>
                      </div>
                    </div>
                    <Switch
                      checked={platformSettings.zoom.enabled}
                      onCheckedChange={(checked) =>
                        setPlatformSettings({
                          ...platformSettings,
                          zoom: { ...platformSettings.zoom, enabled: checked },
                        })
                      }
                    />
                  </div>
                  {platformSettings.zoom.enabled && (
                    <div className="grid grid-cols-2 gap-4 ml-11">
                      <div className="flex items-center justify-between">
                        <span className="text-sm">Auto-join meetings</span>
                        <Switch
                          checked={platformSettings.zoom.autoJoin}
                          onCheckedChange={(checked) =>
                            setPlatformSettings({
                              ...platformSettings,
                              zoom: { ...platformSettings.zoom, autoJoin: checked },
                            })
                          }
                        />
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm">Meeting notifications</span>
                        <Switch
                          checked={platformSettings.zoom.notifications}
                          onCheckedChange={(checked) =>
                            setPlatformSettings({
                              ...platformSettings,
                              zoom: { ...platformSettings.zoom, notifications: checked },
                            })
                          }
                        />
                      </div>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>

            {/* Security & Privacy */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Shield className="w-5 h-5 text-[#8B3DFF]" />
                  Security & Privacy
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <label className="font-medium">Data encryption</label>
                    <p className="text-sm text-gray-600">Encrypt all recorded data</p>
                  </div>
                  <Switch defaultChecked />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <label className="font-medium">Auto-delete recordings</label>
                    <p className="text-sm text-gray-600">Delete recordings after 90 days</p>
                  </div>
                  <Switch defaultChecked />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <label className="font-medium">Candidate consent tracking</label>
                    <p className="text-sm text-gray-600">Track and store consent records</p>
                  </div>
                  <Switch defaultChecked />
                </div>
              </CardContent>
            </Card>

            {/* Save Changes */}
            <div className="flex justify-end gap-3">
              <Button variant="outline">Reset to Defaults</Button>
              <Button className="bg-[#8B3DFF] hover:bg-[#7A35E6]">Save Changes</Button>
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}
