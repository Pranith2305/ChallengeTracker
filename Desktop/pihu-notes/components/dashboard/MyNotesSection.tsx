"use client"
import {
  Search,
  Grid,
  List,
  Star,
  Eye,
  Download,
  Calendar,
  Clock,
  Users,
  Brain,
  Tag,
  X,
  CheckCircle,
  TrendingUp,
  BarChart3,
  Lightbulb,
  FileText,
  MessageSquare,
  Edit3,
  Save,
  Shield,
  Monitor,
  Camera,
  Sparkles,
  User,
  Briefcase,
  Volume2,
  ChevronRight,
  AlertTriangle,
  Target,
  Wifi,
  MousePointer,
} from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Button } from "@/components/ui/button"
import Image from "next/image"
import { useState } from "react"

interface MyNotesSectionProps {
  searchQuery: string
  setSearchQuery: (query: string) => void
  selectedFilters: any
  setSelectedFilters: (filters: any) => void
  viewMode: "grid" | "list"
  setViewMode: (mode: "grid" | "list") => void
}

export default function MyNotesSection() {
  const [activeTab, setActiveTab] = useState("notes")
  const [selectedFilters, setSelectedFilters] = useState({
    jobRole: "all",
    date: "all",
    status: "all",
  })
  const [showInterviewReport, setShowInterviewReport] = useState(false)
  const [selectedNote, setSelectedNote] = useState(null)
  const [showToast, setShowToast] = useState(false)
  const [feedbackForm, setFeedbackForm] = useState({
    rating: 0,
    strengths: "",
    improvements: "",
    recommendation: "",
  })
  const [pinnedNoteIds, setPinnedNoteIds] = useState(new Set([1])) // Start with note 1 pinned

  const [searchQuery, setSearchQuery] = useState("")
  const [viewMode, setViewMode] = useState<"grid" | "list">("list")
  const [expandedSections, setExpandedSections] = useState<{ [key: string]: boolean }>({})

  const toggleSection = (section: string) => {
    setExpandedSections((prev) => ({
      ...prev,
      [section]: !prev[section],
    }))
  }

  const recentNotes = [
    {
      id: 1,
      candidate: "Sarah Johnson",
      role: "Senior Frontend Developer",
      date: "2024-01-15",
      time: "2:30 PM",
      duration: "45 min",
      platform: "Google Meet",
      status: "completed",
      score: 92,
      tags: ["React", "TypeScript", "Leadership"],
      insights:
        "Exceptional React expertise with advanced TypeScript patterns. Demonstrated strong system design thinking and excellent communication skills. Leadership experience evident through team management examples.",
      avatar: "/professional-woman-diverse.png",
      recruiterFeedback: {
        rating: 4,
        overallAssessment:
          "Sarah demonstrated exceptional technical competency and clear communication throughout the interview. Her approach to problem-solving was methodical and she showed great leadership potential.",
        strengths: [
          "Excellent React and TypeScript knowledge",
          "Clear and concise communication style",
          "Strong problem-solving methodology",
          "Leadership experience and team management skills",
        ],
        improvements: [
          "Could expand backend integration knowledge",
          "Mobile development experience would be beneficial",
          "Testing strategy could be more comprehensive",
        ],
        recommendation: "Strong Hire",
        timestamp: "Jan 15, 2024 at 3:45 PM",
      },
    },
    {
      id: 2,
      candidate: "Michael Chen",
      role: "Full Stack Developer",
      date: "2024-12-14",
      time: "10:00 AM",
      platform: "Microsoft Teams",
      duration: "60 min",
      score: 7.8,
      status: "completed",
      avatar: "/professional-man.png",
      tags: ["Node.js", "MongoDB", "API Design"],
      insights:
        "Solid Node.js and MongoDB foundation with good API design principles. Shows potential in system architecture but needs improvement in scalability concepts and testing methodologies.",
      aiInsights: "Good technical foundation with room for improvement in system design concepts.",
      transcript: "The discussion covered backend architecture...",
      proctoring: {
        integrity: {
          score: 95,
          status: "Very Good",
          violations: 1,
        },
        monitoring: [
          { type: "Camera", status: "Active", issues: 0 },
          { type: "Microphone", status: "Active", issues: 1 },
          { type: "Screen Sharing", status: "Active", issues: 0 },
          { type: "Network", status: "Stable", issues: 0 },
        ],
        behaviorAnalysis: {
          eyeContact: 82,
          voiceConsistency: 88,
          facialExpressions: 85,
          bodyLanguage: 79,
        },
        screenshots: [
          { time: "10:15 AM", description: "Database design discussion", type: "key_moment" },
          { time: "10:35 AM", description: "API implementation", type: "key_moment" },
        ],
      },
    },
    {
      id: 3,
      candidate: "Emily Rodriguez",
      role: "UX Designer",
      date: "2024-12-13",
      time: "3:15 PM",
      platform: "Zoom",
      duration: "40 min",
      score: 9.2,
      status: "completed",
      avatar: "/professional-woman-designer.png",
      tags: ["Figma", "User Research", "Prototyping"],
      insights:
        "Outstanding design thinking process with user-centered approach. Excellent portfolio presentation showcasing strong Figma skills and comprehensive user research methodologies.",
      aiInsights: "Exceptional design thinking and user-centered approach. Strong portfolio presentation.",
      transcript: "The candidate presented their design process...",
      proctoring: {
        integrity: {
          score: 99,
          status: "Excellent",
          violations: 0,
        },
        monitoring: [
          { type: "Camera", status: "Active", issues: 0 },
          { type: "Microphone", status: "Active", issues: 0 },
          { type: "Screen Sharing", status: "Active", issues: 0 },
          { type: "Network", status: "Stable", issues: 0 },
        ],
        behaviorAnalysis: {
          eyeContact: 93,
          voiceConsistency: 96,
          facialExpressions: 94,
          bodyLanguage: 91,
        },
        screenshots: [
          { time: "3:20 PM", description: "Portfolio presentation", type: "key_moment" },
          { time: "3:35 PM", description: "Design process explanation", type: "key_moment" },
        ],
      },
    },
    {
      id: 4,
      candidate: "David Kim",
      role: "Backend Developer",
      date: "2024-12-12",
      time: "11:30 AM",
      platform: "Google Meet",
      duration: "50 min",
      score: 8.1,
      status: "completed",
      avatar: "/professional-man-developer.png",
      tags: ["Python", "Django", "PostgreSQL"],
      insights:
        "Strong Python and Django expertise with deep PostgreSQL knowledge. Demonstrates good understanding of scalable architecture patterns and database optimization techniques.",
      aiInsights: "Solid backend expertise with good understanding of scalable architecture patterns.",
      transcript: "The interview focused on backend scalability...",
      proctoring: {
        integrity: {
          score: 96,
          status: "Very Good",
          violations: 0,
        },
        monitoring: [
          { type: "Camera", status: "Active", issues: 0 },
          { type: "Microphone", status: "Active", issues: 0 },
          { type: "Screen Sharing", status: "Active", issues: 0 },
          { type: "Network", status: "Stable", issues: 0 },
        ],
        behaviorAnalysis: {
          eyeContact: 86,
          voiceConsistency: 91,
          facialExpressions: 88,
          bodyLanguage: 84,
        },
        screenshots: [
          { time: "11:45 AM", description: "Architecture discussion", type: "key_moment" },
          { time: "12:05 PM", description: "Code review session", type: "key_moment" },
        ],
      },
    },
  ]

  const getInterviewReport = (noteId: number) => {
    return {
      candidate: {
        name: "Sarah Johnson",
        email: "sarah.johnson@email.com",
        phone: "+1 (555) 123-4567",
        position: "Senior Frontend Developer",
        experience: "5+ years",
        avatar: "/professional-woman-diverse.png",
        linkedin: "linkedin.com/in/sarahjohnson",
        portfolio: "sarahjohnson.dev",
        currentCompany: "TechCorp Inc.",
        education: "MS Computer Science, Stanford University",
      },
      interview: {
        date: "December 15, 2024",
        time: "2:30 PM - 3:15 PM",
        duration: "45 minutes",
        platform: "Microsoft Teams",
        interviewer: "John Smith",
        round: "Technical Round 2",
        meetingId: "teams-meeting-abc123",
        recordingId: "rec-456789",
        interviewType: "Technical + Behavioral",
        difficulty: "Senior Level",
      },
      realTimeAnalysis: {
        captureQuality: "HD 1080p",
        audioClarity: 98,
        transcriptionAccuracy: 96,
        aiProcessingTime: "2.3s",
        extensionVersion: "v2.1.4",
        platformIntegration: "Microsoft Teams",
        dataProcessed: "847MB",
        liveInsightsGenerated: 23,
        suggestionsProvided: 8,
        suggestionsImplemented: 6,
      },
      liveInsights: {
        candidateEngagement: 78,
        responseQuality: 85,
        technicalCompetency: 92,
        communicationClarity: 88,
        confidenceLevel: 91,
        stressIndicators: 23, // Lower is better
        attentionScore: 94,
        emotionalIntelligence: 87,
        adaptability: 89,
      },
      aiSuggestions: [
        {
          timestamp: "2:35",
          type: "follow_up_question",
          suggestion: "Ask about specific React optimization techniques used",
          confidence: 89,
          implemented: true,
          impact: "Revealed deep understanding of performance optimization",
        },
        {
          timestamp: "2:42",
          type: "probe_deeper",
          suggestion: "Explore system design experience with microservices",
          confidence: 92,
          implemented: true,
          impact: "Uncovered excellent architectural thinking",
        },
        {
          timestamp: "2:58",
          type: "behavioral_assessment",
          suggestion: "Assess leadership style and team management approach",
          confidence: 87,
          implemented: false,
          impact: "Missed opportunity for leadership evaluation",
        },
        {
          timestamp: "3:05",
          type: "technical_challenge",
          suggestion: "Present a real-world debugging scenario",
          confidence: 94,
          implemented: true,
          impact: "Demonstrated excellent problem-solving methodology",
        },
      ],
      competencyScoring: {
        technical: {
          score: 95,
          breakdown: {
            "React/TypeScript": {
              score: 98,
              evidence: "Demonstrated advanced hooks usage, performance optimization",
              benchmark: 85,
            },
            "System Design": {
              score: 92,
              evidence: "Proposed scalable architecture, discussed trade-offs",
              benchmark: 78,
            },
            "Problem Solving": {
              score: 94,
              evidence: "Systematic approach, multiple solution paths considered",
              benchmark: 82,
            },
            "Code Quality": {
              score: 96,
              evidence: "Clean code practices, proper error handling discussed",
              benchmark: 80,
            },
            Testing: { score: 88, evidence: "Good understanding of unit and integration testing", benchmark: 75 },
            Performance: { score: 95, evidence: "Excellent knowledge of optimization techniques", benchmark: 80 },
          },
        },
        behavioral: {
          score: 88,
          breakdown: {
            Communication: { score: 90, evidence: "Clear explanations, active listening demonstrated", benchmark: 75 },
            Leadership: { score: 85, evidence: "Team management experience, mentoring examples", benchmark: 70 },
            Adaptability: {
              score: 89,
              evidence: "Handled unexpected questions well, flexible thinking",
              benchmark: 72,
            },
            Collaboration: {
              score: 91,
              evidence: "Strong teamwork examples, conflict resolution skills",
              benchmark: 78,
            },
            Innovation: { score: 86, evidence: "Creative problem-solving, new technology adoption", benchmark: 74 },
          },
        },
        cultural: {
          score: 89,
          breakdown: {
            "Company Values": { score: 92, evidence: "Aligns with innovation and quality focus", benchmark: 80 },
            "Growth Mindset": { score: 88, evidence: "Continuous learning, embraces challenges", benchmark: 75 },
            "Team Fit": { score: 87, evidence: "Collaborative approach, positive attitude", benchmark: 78 },
          },
        },
      },
      platformData: {
        meetingMetrics: {
          participantCount: 3,
          screenShareDuration: "12:45",
          chatMessages: 2,
          networkStability: 98,
          audioQuality: 96,
          videoQuality: 94,
          connectionDrops: 0,
        },
        extensionMetrics: {
          activationTime: "2:30:15",
          deactivationTime: "3:15:42",
          dataCapture: "Continuous",
          processingStatus: "Complete",
          syncStatus: "Synced to dashboard",
          batteryImpact: "Minimal",
          cpuUsage: "12%",
          memoryUsage: "245MB",
        },
      },
      proctoring: {
        integrity: {
          score: 98,
          status: "Excellent",
          violations: 0,
          riskLevel: "Low",
          confidenceLevel: 96,
        },
        monitoring: [
          { type: "Camera", status: "Active", issues: 0, uptime: "100%", quality: "HD" },
          { type: "Microphone", status: "Active", issues: 0, uptime: "100%", clarity: "98%" },
          { type: "Screen Sharing", status: "Active", issues: 0, uptime: "28%", resolution: "1920x1080" },
          { type: "Network", status: "Stable", issues: 0, latency: "45ms", bandwidth: "50Mbps" },
          { type: "Browser Tab", status: "Focused", issues: 0, switches: 2, duration: "98%" },
          { type: "Application", status: "Foreground", status: "Active", issues: 0, switches: 1, duration: "99%" },
        ],
        behaviorAnalysis: {
          eyeContact: { score: 89, trend: "stable", anomalies: 0, avgDuration: "3.2s" },
          voiceConsistency: { score: 94, trend: "improving", anomalies: 0, stressLevel: "low" },
          facialExpressions: { score: 91, trend: "positive", emotions: ["confident", "engaged", "thoughtful"] },
          bodyLanguage: { score: 87, trend: "stable", posture: "professional", gestures: "appropriate" },
          attentionLevel: { score: 93, trend: "high", distractions: 1, focusTime: "97%" },
          speechPatterns: { score: 90, pace: "optimal", clarity: "excellent", filler_words: "minimal" },
        },
        securityChecks: {
          multiplePersons: { detected: false, confidence: 98, alerts: 0 },
          unauthorizedDevices: { detected: false, confidence: 99, alerts: 0 },
          screenRecording: { detected: false, confidence: 97, alerts: 0 },
          virtualBackground: { detected: false, confidence: 95, alerts: 0 },
          phoneUsage: { detected: false, confidence: 96, alerts: 0 },
          externalHelp: { detected: false, confidence: 94, alerts: 0 },
        },
        environmentAnalysis: {
          lighting: { quality: "Good", consistency: "Stable", score: 88 },
          background: { type: "Professional", distractions: "None", score: 92 },
          noise: { level: "Low", interruptions: 0, score: 95 },
          setup: { camera_angle: "Optimal", distance: "Appropriate", score: 90 },
        },
        screenshots: [
          {
            time: "2:35 PM",
            description: "Coding challenge start",
            type: "key_moment",
            confidence: 95,
            tags: ["technical", "problem_solving"],
          },
          {
            time: "2:42 PM",
            description: "Algorithm explanation",
            type: "key_moment",
            confidence: 92,
            tags: ["communication", "technical"],
          },
          {
            time: "2:58 PM",
            description: "System design discussion",
            type: "key_moment",
            confidence: 89,
            tags: ["architecture", "leadership"],
          },
          {
            time: "3:05 PM",
            description: "Debugging demonstration",
            type: "technical_assessment",
            confidence: 96,
            tags: ["problem_solving", "methodology"],
          },
        ],
        violations: [],
        alerts: [],
        recommendations: [
          "Maintain current professional setup",
          "Consider slightly brighter lighting for optimal video quality",
          "Excellent interview environment overall",
        ],
      },
      transcript: [
        {
          time: "2:30",
          speaker: "Interviewer",
          text: "Hi Sarah, thanks for joining us today. How are you doing?",
          sentiment: "positive",
          topics: ["greeting", "rapport_building"],
          confidence: 98,
        },
        {
          time: "2:31",
          speaker: "Candidate",
          text: "Hi John, I'm doing great, thank you! I'm excited to discuss this opportunity with you.",
          sentiment: "positive",
          topics: ["greeting", "enthusiasm"],
          confidence: 97,
          keyPhrases: ["excited", "opportunity"],
        },
        {
          time: "2:32",
          speaker: "Interviewer",
          text: "Excellent. Let's start with your experience with React. Can you tell me about a challenging project you've worked on?",
          sentiment: "neutral",
          topics: ["technical_experience", "react", "projects"],
          confidence: 99,
          questionType: "behavioral_technical",
        },
        {
          time: "2:33",
          speaker: "Candidate",
          text: "Absolutely. At my current company, I led the development of a real-time dashboard that handles over 10,000 concurrent users. The main challenge was optimizing performance while maintaining a smooth user experience...",
          sentiment: "confident",
          topics: ["leadership", "performance", "scale", "user_experience"],
          confidence: 96,
          keyPhrases: ["led the development", "10,000 concurrent users", "optimizing performance"],
          technicalTerms: ["real-time dashboard", "concurrent users", "performance optimization"],
        },
        {
          time: "2:35",
          speaker: "Interviewer",
          text: "That sounds impressive. How did you handle the performance optimization?",
          sentiment: "positive",
          topics: ["technical_deep_dive", "performance"],
          confidence: 98,
          questionType: "technical_follow_up",
        },
        {
          time: "2:36",
          speaker: "Candidate",
          text: "We implemented several strategies. First, we used React.memo and useMemo extensively to prevent unnecessary re-renders. We also implemented virtual scrolling for large data sets and used web workers for heavy computations...",
          sentiment: "confident",
          topics: ["react_optimization", "performance", "technical_implementation"],
          confidence: 99,
          keyPhrases: ["several strategies", "prevent unnecessary re-renders", "virtual scrolling", "web workers"],
          technicalTerms: ["React.memo", "useMemo", "virtual scrolling", "web workers"],
          competencyIndicators: ["advanced_react", "performance_optimization", "architectural_thinking"],
        },
      ],
      sentimentAnalysis: {
        overall: "positive",
        breakdown: {
          confidence: 91,
          enthusiasm: 88,
          stress: 12,
          engagement: 94,
          professionalism: 96,
        },
        timeline: [
          { time: "2:30-2:35", sentiment: "positive", score: 85 },
          { time: "2:35-2:40", sentiment: "confident", score: 92 },
          { time: "2:40-2:45", sentiment: "engaged", score: 89 },
          { time: "2:45-2:50", sentiment: "thoughtful", score: 87 },
          { time: "2:50-2:55", sentiment: "confident", score: 94 },
          { time: "2:55-3:00", sentiment: "enthusiastic", score: 91 },
        ],
      },
      communicationPatterns: {
        speakingTime: {
          candidate: "68%",
          interviewer: "32%",
          balance: "Good",
        },
        responseTime: {
          average: "2.3s",
          range: "1.2s - 4.1s",
          quality: "Excellent",
        },
        vocabulary: {
          complexity: "Advanced",
          technicalTerms: 47,
          fillerWords: 8,
          clarity: "Excellent",
        },
        engagement: {
          questionsAsked: 6,
          clarifications: 3,
          examples: 12,
          level: "High",
        },
      },
      recording: {
        duration: "45:23",
        quality: "HD 1080p",
        size: "2.1 GB",
        downloadUrl: "#",
        chapters: [
          { title: "Introduction & Rapport", start: "0:00", end: "3:45" },
          { title: "Technical Experience", start: "3:45", end: "15:20" },
          { title: "Coding Challenge", start: "15:20", end: "28:10" },
          { title: "System Design", start: "28:10", end: "38:45" },
          { title: "Behavioral Questions", start: "38:45", end: "43:15" },
          { title: "Q&A & Closing", start: "43:15", end: "45:23" },
        ],
        highlights: [
          { time: "5:23", title: "React Performance Discussion", importance: "high" },
          { time: "18:45", title: "Algorithm Solution", importance: "critical" },
          { time: "31:12", title: "System Architecture Proposal", importance: "high" },
          { time: "41:30", title: "Leadership Example", importance: "medium" },
        ],
      },
    }
  }

  const openInterviewReport = (note: any) => {
    setSelectedNote(note)
  }

  const closeInterviewReport = () => {
    setSelectedNote(null)
    setActiveTab("analysis")
  }

  const handleRatingClick = (rating: number) => {
    setFeedbackForm({ ...feedbackForm, rating })
  }

  const handleFeedbackSubmit = () => {
    // Simulate saving feedback
    console.log("[v0] Saving feedback:", feedbackForm)

    // Show success toast
    setShowToast(true)

    // Hide toast after 3 seconds
    setTimeout(() => {
      setShowToast(false)
    }, 3000)
  }

  const togglePinnedNote = (noteId) => {
    setPinnedNoteIds((prev) => {
      const newSet = new Set(prev)
      if (newSet.has(noteId)) {
        newSet.delete(noteId)
      } else {
        newSet.add(noteId)
      }
      return newSet
    })
  }

  const pinnedNotes = recentNotes.filter((note) => pinnedNoteIds.has(note.id))

  const getPlatformIcon = (platform: string) => {
    const iconMap: { [key: string]: string } = {
      Teams: "/microsoft-teams-updated-logo.png",
      Zoom: "/zoom-logo.png",
      Meet: "/google-meet-new-logo.png",
    }
    return (
      <Image src={iconMap[platform] || "/placeholder.svg"} alt={platform} width={20} height={20} className="rounded" />
    )
  }

  const getSentimentColor = (sentiment: string) => {
    switch (sentiment) {
      case "positive":
        return "text-green-600 bg-green-50 border-green-200"
      case "neutral":
        return "text-yellow-600 bg-yellow-50 border-yellow-200"
      case "negative":
        return "text-red-600 bg-red-50 border-red-200"
      default:
        return "text-gray-600 bg-gray-50 border-gray-200"
    }
  }

  return (
    <div className="space-y-6">
      <div className="bg-white border-b border-gray-200 px-6 py-4">
        <div className="mb-4">
          <h1 className="text-2xl font-bold text-gray-900">My Notes</h1>
          <p className="text-sm text-gray-600 mt-1">Auto-captured by Pihu during candidate interviews</p>
        </div>

        <div className="flex flex-col lg:flex-row gap-4 items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <input
                type="text"
                placeholder="Search notes, candidates, or keywords..."
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#8B3DFF] focus:border-transparent"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>

            <div className="flex gap-2">
              <Select
                value={selectedFilters.jobRole}
                onValueChange={(value) => setSelectedFilters({ ...selectedFilters, jobRole: value })}
              >
                <SelectTrigger className="w-48">
                  <SelectValue placeholder="Select Job Role" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="frontend">Frontend Developer</SelectItem>
                  <SelectItem value="backend">Backend Developer</SelectItem>
                  <SelectItem value="fullstack">Full Stack Developer</SelectItem>
                  <SelectItem value="designer">UI/UX Designer</SelectItem>
                  <SelectItem value="manager">Product Manager</SelectItem>
                </SelectContent>
              </Select>

              <Select
                value={selectedFilters.dateRange}
                onValueChange={(value) => setSelectedFilters({ ...selectedFilters, dateRange: value })}
              >
                <SelectTrigger className="w-40">
                  <SelectValue placeholder="Filter by Date" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="All Time">All Time</SelectItem>
                  <SelectItem value="today">Today</SelectItem>
                  <SelectItem value="week">This Week</SelectItem>
                  <SelectItem value="month">This Month</SelectItem>
                </SelectContent>
              </Select>

              <Select
                value={selectedFilters.status}
                onValueChange={(value) => setSelectedFilters({ ...selectedFilters, status: value })}
              >
                <SelectTrigger className="w-40">
                  <SelectValue placeholder="Filter by Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="All Status">All Status</SelectItem>
                  <SelectItem value="completed">Completed</SelectItem>
                  <SelectItem value="in-progress">In Progress</SelectItem>
                  <SelectItem value="scheduled">Scheduled</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setViewMode(viewMode === "grid" ? "list" : "grid")}
              className="p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors"
              title={`Switch to ${viewMode === "grid" ? "list" : "grid"} view`}
            >
              {viewMode === "grid" ? <List className="w-4 h-4" /> : <Grid className="w-4 h-4" />}
            </button>
            <div className="flex items-center gap-2 px-3 py-2 bg-green-50 text-green-700 rounded-lg border border-green-200">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
              <span className="text-sm font-medium">Extension Ready</span>
            </div>
          </div>
        </div>
      </div>

      <div className="px-6 space-y-6">
        {pinnedNotes.length > 0 && (
          <div>
            <h2 className="text-lg font-semibold text-gray-900 mb-3 flex items-center gap-2">
              <Star className="w-5 h-5 text-yellow-500 fill-current" />
              Pinned Notes
            </h2>
            <div className="space-y-2">
              {pinnedNotes.map((note) => (
                <Card
                  key={note.id}
                  className="hover:shadow-md transition-shadow cursor-pointer border-l-4 border-l-yellow-400"
                >
                  <CardContent className="p-4">
                    <div className="flex items-center gap-4">
                      {/* Candidate Info - Compact */}
                      <div className="flex items-center gap-3 min-w-0 flex-1">
                        <div className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center text-xs font-semibold text-gray-600 flex-shrink-0">
                          {note.candidate
                            .split(" ")
                            .map((n) => n[0])
                            .join("")}
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center gap-2">
                            <h3 className="font-semibold text-gray-900 text-sm truncate">{note.candidate}</h3>
                            <span className="text-xs text-gray-500">•</span>
                            <p className="text-xs text-gray-600 truncate">{note.role}</p>
                          </div>
                          <div className="flex items-center gap-3 mt-1 text-xs text-gray-500">
                            <div className="flex items-center gap-1">
                              <Calendar className="w-3 h-3" />
                              <span>{note.date}</span>
                            </div>
                            <div className="flex items-center gap-1">
                              <Clock className="w-3 h-3" />
                              <span>{note.duration}</span>
                            </div>
                            <div className="flex items-center gap-1">
                              {getPlatformIcon(note.platform)}
                              <span className="capitalize">{note.platform}</span>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* AI Insights - Condensed */}
                      <div className="hidden md:block min-w-0 flex-1">
                        <div className="flex items-center gap-1 mb-1">
                          <Brain className="w-3 h-3 text-[#8B3DFF]" />
                          <span className="text-xs font-medium text-gray-700">AI Insights</span>
                        </div>
                        <p className="text-xs text-gray-600 line-clamp-1">{note.insights}</p>
                      </div>

                      {/* Tags - Compact */}
                      <div className="hidden lg:flex items-center gap-1 min-w-0 flex-1">
                        <Tag className="w-3 h-3 text-gray-500 flex-shrink-0" />
                        <div className="flex gap-1 overflow-hidden">
                          {note.tags.slice(0, 2).map((tag, index) => (
                            <span
                              key={index}
                              className="text-xs bg-[#8B3DFF]/10 text-[#8B3DFF] px-1.5 py-0.5 rounded-full whitespace-nowrap"
                            >
                              #{tag}
                            </span>
                          ))}
                          {note.tags.length > 2 && (
                            <span className="text-xs text-gray-500">+{note.tags.length - 2}</span>
                          )}
                        </div>
                      </div>

                      {/* Score and Actions */}
                      <div className="flex items-center gap-2 flex-shrink-0">
                        <span className={`text-xs px-2 py-1 rounded-full border ${getSentimentColor(note.status)}`}>
                          {note.score}%
                        </span>
                        <div className="flex gap-1">
                          <Button
                            size="sm"
                            variant="ghost"
                            className="h-6 w-6 p-0 cursor-pointer"
                            onClick={() => openInterviewReport(note)}
                          >
                            <Eye className="w-3 h-3 text-gray-500" />
                          </Button>
                          <Button size="sm" variant="ghost" className="h-6 w-6 p-0">
                            <Star className="w-3 h-3 text-yellow-500 fill-current" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )}

        {recentNotes.length > 0 ? (
          <div>
            <h2 className="text-lg font-semibold text-gray-900 mb-4">All Notes</h2>
            {viewMode === "list" ? (
              <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-gray-50 border-b border-gray-200">
                      <tr>
                        <th className="text-left py-3 px-4 font-medium text-gray-700 text-sm">Candidate</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-700 text-sm">Job Role</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-700 text-sm">Date & Time</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-700 text-sm">Platform</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-700 text-sm">Duration</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-700 text-sm">AI Insights</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-700 text-sm">Tags</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-700 text-sm">Score</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-700 text-sm">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                      {recentNotes.map((note) => (
                        <tr key={note.id} className="hover:bg-gray-50 cursor-pointer">
                          <td className="py-4 px-4">
                            <div className="flex items-center gap-3">
                              <div className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center text-xs font-semibold text-gray-600">
                                {note.candidate
                                  .split(" ")
                                  .map((n) => n[0])
                                  .join("")}
                              </div>
                              <span className="font-medium text-gray-900 text-sm">{note.candidate}</span>
                            </div>
                          </td>
                          <td className="py-4 px-4">
                            <span className="text-sm text-gray-700">{note.role}</span>
                          </td>
                          <td className="py-4 px-4">
                            <div className="text-sm text-gray-700">
                              <div>{note.date}</div>
                              <div className="text-xs text-gray-500">{note.time}</div>
                            </div>
                          </td>
                          <td className="py-4 px-4">
                            <div className="flex items-center gap-2">
                              {getPlatformIcon(note.platform)}
                              <span className="text-sm text-gray-700 capitalize">{note.platform}</span>
                            </div>
                          </td>
                          <td className="py-4 px-4">
                            <span className="text-sm text-gray-700">{note.duration}</span>
                          </td>
                          <td className="py-4 px-4 max-w-xs">
                            <p className="text-sm text-gray-700 line-clamp-2">{note.insights}</p>
                          </td>
                          <td className="py-4 px-4">
                            <div className="flex flex-wrap gap-1 max-w-32">
                              {note.tags.slice(0, 2).map((tag, index) => (
                                <span
                                  key={index}
                                  className="text-xs bg-[#8B3DFF]/10 text-[#8B3DFF] px-1.5 py-0.5 rounded-full"
                                >
                                  #{tag}
                                </span>
                              ))}
                              {note.tags.length > 2 && (
                                <span className="text-xs text-gray-500">+{note.tags.length - 2}</span>
                              )}
                            </div>
                          </td>
                          <td className="py-4 px-4">
                            <span className={`text-xs px-2 py-1 rounded-full border ${getSentimentColor(note.status)}`}>
                              {note.score}%
                            </span>
                          </td>
                          <td className="py-4 px-4">
                            <div className="flex gap-1">
                              <Button
                                size="sm"
                                variant="ghost"
                                className="h-7 w-7 p-0 cursor-pointer"
                                onClick={() => openInterviewReport(note)}
                              >
                                <Eye className="w-3 h-3 text-gray-500" />
                              </Button>
                              <Button size="sm" variant="ghost" className="h-7 w-7 p-0 cursor-pointer">
                                <Download className="w-3 h-3 text-gray-500" />
                              </Button>
                              <Button
                                size="sm"
                                variant="ghost"
                                className="h-7 w-7 p-0 cursor-pointer"
                                onClick={() => togglePinnedNote(note.id)}
                              >
                                <Star
                                  className={`w-3 h-3 ${pinnedNoteIds.has(note.id) ? "text-yellow-500 fill-current" : "text-gray-500"}`}
                                />
                              </Button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            ) : (
              <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-gray-50 border-b border-gray-200">
                      <tr>
                        <th className="text-left py-3 px-4 font-medium text-gray-700 text-sm">Candidate</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-700 text-sm">Job Role</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-700 text-sm">Date & Time</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-700 text-sm">Platform</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-700 text-sm">Duration</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-700 text-sm">AI Insights</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-700 text-sm">Tags</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-700 text-sm">Score</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-700 text-sm">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                      {recentNotes.map((note) => (
                        <tr key={note.id} className="hover:bg-gray-50 cursor-pointer">
                          <td className="py-4 px-4">
                            <div className="flex items-center gap-3">
                              <div className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center text-xs font-semibold text-gray-600">
                                {note.candidate
                                  .split(" ")
                                  .map((n) => n[0])
                                  .join("")}
                              </div>
                              <span className="font-medium text-gray-900 text-sm">{note.candidate}</span>
                            </div>
                          </td>
                          <td className="py-4 px-4">
                            <span className="text-sm text-gray-700">{note.role}</span>
                          </td>
                          <td className="py-4 px-4">
                            <div className="text-sm text-gray-700">
                              <div>{note.date}</div>
                              <div className="text-xs text-gray-500">{note.time}</div>
                            </div>
                          </td>
                          <td className="py-4 px-4">
                            <div className="flex items-center gap-2">
                              {getPlatformIcon(note.platform)}
                              <span className="text-sm text-gray-700 capitalize">{note.platform}</span>
                            </div>
                          </td>
                          <td className="py-4 px-4">
                            <span className="text-sm text-gray-700">{note.duration}</span>
                          </td>
                          <td className="py-4 px-4 max-w-xs">
                            <p className="text-sm text-gray-700 line-clamp-2">{note.insights}</p>
                          </td>
                          <td className="py-4 px-4">
                            <div className="flex flex-wrap gap-1 max-w-32">
                              {note.tags.slice(0, 2).map((tag, index) => (
                                <span
                                  key={index}
                                  className="text-xs bg-[#8B3DFF]/10 text-[#8B3DFF] px-1.5 py-0.5 rounded-full"
                                >
                                  #{tag}
                                </span>
                              ))}
                              {note.tags.length > 2 && (
                                <span className="text-xs text-gray-500">+{note.tags.length - 2}</span>
                              )}
                            </div>
                          </td>
                          <td className="py-4 px-4">
                            <span className={`text-xs px-2 py-1 rounded-full border ${getSentimentColor(note.status)}`}>
                              {note.score}%
                            </span>
                          </td>
                          <td className="py-4 px-4">
                            <div className="flex gap-1">
                              <Button
                                size="sm"
                                variant="ghost"
                                className="h-7 w-7 p-0 cursor-pointer"
                                onClick={() => openInterviewReport(note)}
                              >
                                <Eye className="w-3 h-3 text-gray-500" />
                              </Button>
                              <Button size="sm" variant="ghost" className="h-7 w-7 p-0 cursor-pointer">
                                <Download className="w-3 h-3 text-gray-500" />
                              </Button>
                              <Button
                                size="sm"
                                variant="ghost"
                                className="h-7 w-7 p-0 cursor-pointer"
                                onClick={() => togglePinnedNote(note.id)}
                              >
                                <Star
                                  className={`w-3 h-3 ${pinnedNoteIds.has(note.id) ? "text-yellow-500 fill-current" : "text-gray-500"}`}
                                />
                              </Button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>
        ) : (
          <div className="text-center py-16">
            <div className="w-24 h-24 bg-gradient-to-br from-[#8B3DFF]/10 to-[#8B3DFF]/5 rounded-full flex items-center justify-center mx-auto mb-6">
              <Users className="w-12 h-12 text-[#8B3DFF]" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">No Interview Notes Yet</h3>
            <p className="text-gray-600 mb-8 max-w-md mx-auto">
              Your interview notes will automatically appear here when you conduct interviews with the PihuNotes
              extension enabled.
            </p>
            <div className="space-y-4 max-w-sm mx-auto">
              <div className="flex items-center gap-3 text-sm text-gray-600 bg-gray-50 p-3 rounded-lg">
                <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                  <Calendar className="w-4 h-4 text-blue-600" />
                </div>
                <span>Schedule an interview on Teams, Zoom, or Meet</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-gray-600 bg-gray-50 p-3 rounded-lg">
                <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                </div>
                <span>Enable PihuNotes extension during the call</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-gray-600 bg-gray-50 p-3 rounded-lg">
                <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center">
                  <Brain className="w-4 h-4 text-purple-600" />
                </div>
                <span>Notes will be automatically captured and analyzed</span>
              </div>
            </div>
            <Button className="mt-8 bg-[#8B3DFF] hover:bg-[#7A35E6] text-white">Download Extension</Button>
          </div>
        )}
      </div>

      {selectedNote && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4 pl-20">
          <div className="bg-white rounded-xl shadow-2xl w-full max-w-5xl max-h-[90vh] overflow-hidden ml-16">
            <div className="bg-gradient-to-r from-purple-50 to-white border-b border-gray-200 p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-lg bg-[#8B3DFF] flex items-center justify-center">
                    <Brain className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <div className="flex items-center gap-3 mb-2">
                      <h1 className="text-xl font-bold text-gray-900">PIHU Interview Analysis</h1>
                      <span className="px-3 py-1 bg-[#8B3DFF] text-white text-sm rounded-full flex items-center gap-1">
                        <Sparkles className="w-3 h-3" />
                        AI-Generated Report
                      </span>
                      <span className="px-3 py-1 bg-green-100 text-green-700 text-sm rounded-full flex items-center gap-1">
                        <CheckCircle className="w-3 h-3" />
                        Analysis Complete
                      </span>
                    </div>
                    <p className="text-gray-600 text-sm">
                      Comprehensive interview analysis with industry benchmarks and actionable insights
                    </p>
                  </div>
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={closeInterviewReport}
                  className="text-gray-500 hover:text-gray-700"
                >
                  <X className="w-5 h-5" />
                </Button>
              </div>

              <div className="grid grid-cols-2 gap-8 mt-6">
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-gray-500" />
                  <span className="text-sm text-gray-700">04/04/2023</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-gray-500" />
                  <span className="text-sm text-gray-700">45 minutes</span>
                </div>
                <div className="flex items-center gap-2">
                  <User className="w-4 h-4 text-gray-500" />
                  <span className="text-sm text-gray-700">Alex Johnson</span>
                </div>
                <div className="flex items-center gap-2">
                  <Briefcase className="w-4 h-4 text-gray-500" />
                  <span className="text-sm text-gray-700">Software Engineer</span>
                </div>
              </div>
            </div>

            <div className="border-b border-gray-200 bg-white">
              <div className="flex px-6">
                {[
                  { id: "notes", label: "Notes" },
                  { id: "transcript", label: "Transcript" },
                  { id: "analysis", label: "Deep Dive" },
                  { id: "proctoring", label: "Proctoring" },
                  { id: "coaching", label: "Coaching" },
                  { id: "feedback", label: "My Feedback" },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`px-4 py-3 font-medium text-sm border-b-2 transition-colors ${
                      activeTab === tab.id
                        ? "border-[#8B3DFF] text-[#8B3DFF]"
                        : "border-transparent text-gray-600 hover:text-gray-900"
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="overflow-y-auto max-h-[calc(90vh-220px)] px-2">
              {activeTab === "notes" && (
                <div className="p-6">
                  <div className="grid grid-cols-4 gap-6 mb-8">
                    <div className="bg-white border border-gray-200 rounded-lg p-4">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium text-gray-600">AI Confidence</span>
                        <span className="text-xs text-green-600">HIGH</span>
                      </div>
                      <div className="text-xl font-bold text-gray-900 mb-2">94</div>
                      <div className="w-full h-1 bg-gray-200 rounded">
                        <div className="w-[94%] h-1 bg-[#8B3DFF] rounded"></div>
                      </div>
                      <div className="text-xs text-gray-500 mt-1">Real-time analysis</div>
                    </div>

                    <div className="bg-white border border-gray-200 rounded-lg p-4">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium text-gray-600">Engagement</span>
                        <span className="text-xs text-blue-600">GOOD</span>
                      </div>
                      <div className="text-xl font-bold text-gray-900 mb-2">78</div>
                      <div className="w-full h-1 bg-gray-200 rounded">
                        <div className="w-[78%] h-1 bg-[#8B3DFF] rounded"></div>
                      </div>
                      <div className="text-xs text-gray-500 mt-1">Live monitoring</div>
                    </div>

                    <div className="bg-white border border-gray-200 rounded-lg p-4">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium text-gray-600">Technical Score</span>
                        <span className="text-xs text-green-600">EXCELLENT</span>
                      </div>
                      <div className="text-xl font-bold text-gray-900 mb-2">92</div>
                      <div className="w-full h-1 bg-gray-200 rounded">
                        <div className="w-[92%] h-1 bg-[#8B3DFF] rounded"></div>
                      </div>
                      <div className="text-xs text-gray-500 mt-1">AI assessment</div>
                    </div>

                    <div className="bg-white border border-gray-200 rounded-lg p-4">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium text-gray-600">Communication</span>
                        <span className="text-xs text-blue-600">STRONG</span>
                      </div>
                      <div className="text-2xl font-bold text-gray-900 mb-2">88</div>
                      <div className="w-full h-1 bg-gray-200 rounded">
                        <div className="w-[88%] h-1 bg-[#8B3DFF] rounded"></div>
                      </div>
                      <div className="text-xs text-gray-500 mt-1">Voice analysis</div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    <div className="lg:col-span-2">
                      <div className="flex items-center gap-2 mb-4">
                        <div className="w-6 h-6 bg-[#8B3DFF]/10 rounded flex items-center justify-center">
                          <span className="text-[#8B3DFF] text-xs">🤖</span>
                        </div>
                        <h3 className="text-lg font-semibold text-gray-900">AI-Generated Interview Summary</h3>
                        <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded-full">
                          Auto-generated
                        </span>
                      </div>

                      <div className="prose prose-sm max-w-none text-gray-700 leading-relaxed">
                        <div className="bg-blue-50 border-l-4 border-blue-400 p-4 mb-4">
                          <p className="text-sm text-blue-800 font-medium mb-2">🎯 PihuNotes Real-Time Analysis</p>
                          <p className="text-sm text-blue-700">
                            Extension activated at 2:30 PM during Microsoft Teams interview. Captured 45 minutes of HD
                            video/audio with 96% transcription accuracy. AI processed 847MB of data in real-time,
                            providing live insights to the interviewer.
                          </p>
                        </div>

                        <p className="mb-4">
                          <strong>Technical Competency Assessment:</strong> Sarah demonstrated exceptional React and
                          TypeScript expertise during the live coding session. PihuNotes' AI detected advanced usage of
                          React hooks, performance optimization techniques, and clean code practices. The candidate's
                          problem-solving approach was systematic, completing the algorithm challenge 40% faster than
                          average candidates for this role.
                        </p>

                        <p className="mb-4">
                          <strong>Real-Time Behavioral Analysis:</strong> Voice pattern analysis indicated high
                          confidence levels (91%) with minimal stress indicators (23%). Communication clarity scored 88%
                          with clear technical explanations and active listening behaviors detected. The AI identified
                          strong leadership potential through discussion of team management experiences.
                        </p>

                        <p className="mb-4">
                          <strong>Live Interview Insights:</strong> PihuNotes provided 3 real-time suggestions to the
                          interviewer, with 2 successfully implemented during the conversation. The AI recommended
                          probing deeper into system design experience and exploring specific optimization techniques,
                          both of which yielded valuable candidate insights.
                        </p>

                        <div className="bg-green-50 border-l-4 border-green-400 p-4">
                          <p className="text-sm text-green-800 font-medium mb-2">🎯 AI Recommendation</p>
                          <p className="text-sm text-green-700">
                            <strong>Strong Hire (94% confidence)</strong> - Candidate exceeds technical requirements
                            with excellent cultural fit. Recommended for senior frontend role with potential team lead
                            responsibilities. AI predicts 96% success probability in this position.
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-6">
                      <div className="bg-gray-900 rounded-lg p-4 text-white">
                        <h3 className="text-sm font-semibold mb-3 text-gray-300 flex items-center gap-2">
                          <span className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></span>
                          PihuNotes Recording
                        </h3>

                        {/* Video Player */}
                        <div className="bg-black rounded-lg mb-4 aspect-video relative overflow-hidden">
                          <div className="absolute inset-0 flex items-center justify-center">
                            <div className="text-center">
                              <div className="w-12 h-12 bg-[#8B3DFF] rounded-full flex items-center justify-center mb-2 mx-auto">
                                <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                                  <path d="M8 5v14l11-7z" />
                                </svg>
                              </div>
                              <p className="text-xs text-gray-400">HD 1080p • Teams Integration</p>
                            </div>
                          </div>
                          <div className="absolute top-2 right-2 bg-red-600 text-white text-xs px-2 py-1 rounded">
                            LIVE CAPTURED
                          </div>
                          <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-3">
                            <div className="flex items-center gap-2 text-xs text-white">
                              <span>12:34</span>
                              <div className="flex-1 bg-gray-600 rounded-full h-1">
                                <div className="bg-[#8B3DFF] h-1 rounded-full w-1/3"></div>
                              </div>
                              <span>45:20</span>
                            </div>
                          </div>
                        </div>

                        {/* Recording Segments */}
                        <div className="space-y-2">
                          <div className="flex items-center gap-2 p-2 bg-gray-800 rounded cursor-pointer hover:bg-gray-700">
                            <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                            <span className="text-sm">Full Interview</span>
                            <div className="ml-auto text-xs text-gray-400">45:20 • HD</div>
                          </div>
                          <div className="flex items-center gap-2 p-2 bg-gray-800 rounded cursor-pointer hover:bg-gray-700">
                            <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                            <span className="text-sm">AI Highlights</span>
                            <div className="ml-auto text-xs text-gray-400">8 clips</div>
                          </div>
                          <div className="flex items-center gap-2 p-2 bg-gray-800 rounded cursor-pointer hover:bg-gray-700">
                            <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                            <span className="text-sm">Screen Share</span>
                            <div className="ml-auto text-xs text-gray-400">12:45</div>
                          </div>
                          <div className="flex items-center gap-2 p-2 bg-gray-800 rounded cursor-pointer hover:bg-gray-700">
                            <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                            <span className="text-sm">Transcript</span>
                            <div className="ml-auto text-xs text-gray-400">96% accuracy</div>
                          </div>
                        </div>
                      </div>

                      <div>
                        <div className="flex border-b border-gray-200 mb-4">
                          <button className="px-4 py-2 text-sm font-medium text-[#8B3DFF] border-b-2 border-[#8B3DFF]">
                            AI Insights <span className="ml-1 text-xs bg-[#8B3DFF] text-white px-1 rounded">Live</span>
                          </button>
                          <button className="px-4 py-2 text-sm font-medium text-gray-600">
                            Suggestions <span className="ml-1 text-xs bg-gray-200 text-gray-600 px-1 rounded">3</span>
                          </button>
                        </div>

                        <div className="space-y-3">
                          <div className="flex items-start gap-3 p-3 bg-green-50 rounded-lg border-l-2 border-green-400">
                            <div className="w-5 h-5 bg-green-100 rounded flex items-center justify-center mt-0.5">
                              <span className="text-green-600 text-xs">🎯</span>
                            </div>
                            <div className="flex-1">
                              <div className="flex items-center gap-2 mb-1">
                                <span className="text-xs font-medium text-green-600">Strong Signal</span>
                                <span className="text-xs text-gray-500">7:18</span>
                                <button className="ml-auto text-xs text-gray-400 hover:text-gray-600">Jump to</button>
                              </div>
                              <p className="text-sm text-gray-700">
                                Exceptional problem-solving approach detected. Candidate used systematic methodology.
                              </p>
                            </div>
                          </div>

                          <div className="flex items-start gap-3 p-3 bg-blue-50 rounded-lg border-l-2 border-blue-400">
                            <div className="w-5 h-5 bg-blue-100 rounded flex items-center justify-center mt-0.5">
                              <span className="text-blue-600 text-xs">🤖</span>
                            </div>
                            <div className="flex-1">
                              <div className="flex items-center gap-2 mb-1">
                                <span className="text-xs font-medium text-blue-600">AI Suggestion</span>
                                <span className="text-xs text-gray-500">9:54</span>
                                <span className="text-xs bg-green-100 text-green-700 px-1 rounded">Used</span>
                              </div>
                              <p className="text-sm text-gray-700">
                                Recommended probing system design experience - yielded valuable insights.
                              </p>
                            </div>
                          </div>

                          <div className="flex items-start gap-3 p-3 bg-purple-50 rounded-lg border-l-2 border-purple-400">
                            <div className="w-5 h-5 bg-purple-100 rounded flex items-center justify-center mt-0.5">
                              <span className="text-purple-600 text-xs">📊</span>
                            </div>
                            <div className="flex-1">
                              <div className="flex items-center gap-2 mb-1">
                                <span className="text-xs font-medium text-purple-600">Behavioral</span>
                                <span className="text-xs text-gray-500">12:30</span>
                                <button className="ml-auto text-xs text-gray-400 hover:text-gray-600">Jump to</button>
                              </div>
                              <p className="text-sm text-gray-700">
                                High confidence level (91%) with excellent communication clarity detected.
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === "transcript" && (
                <div className="p-6">
                  <div className="mb-6">
                    <div className="flex items-center gap-3 mb-4">
                      <FileText className="w-6 h-6 text-blue-500" />
                      <h3 className="text-lg font-semibold text-gray-900">Interview Transcript</h3>
                      <span className="px-3 py-1 bg-blue-100 text-blue-700 text-sm rounded-full">AI Transcribed</span>
                    </div>

                    <div className="flex items-center gap-6 text-sm text-gray-600 mb-6">
                      <div className="flex items-center gap-2">
                        <Clock className="w-4 h-4" />
                        <span>Duration: 45 min</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Users className="w-4 h-4" />
                        <span>Participants: 2</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Volume2 className="w-4 h-4" />
                        <span>Audio Quality: Excellent</span>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-6 max-h-96 overflow-y-auto">
                    {getInterviewReport(selectedNote.id).transcript.map((entry, index) => (
                      <div key={index} className="flex gap-4">
                        <div className="flex-shrink-0">
                          <div className="w-10 h-10 rounded-full bg-purple-100 flex items-center justify-center text-sm font-bold text-purple-600">
                            {entry.speaker === "Interviewer" ? "SJ" : "JS"}
                          </div>
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-2">
                            <span className="font-medium text-gray-900">
                              {entry.speaker === "Interviewer" ? "Sarah Johnson" : "John Smith"}
                            </span>
                            <span className="px-2 py-1 bg-purple-100 text-purple-700 text-xs rounded-full">
                              {entry.speaker === "Interviewer" ? "Senior Engineer" : "Software Engineer"}
                            </span>
                            <span className="text-xs text-gray-500">{entry.time}</span>
                          </div>
                          <p className="text-gray-700 leading-relaxed">{entry.text}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === "analysis" && (
                <div className="p-6 space-y-6">
                  {/* Overall Assessment Card */}
                  <div className="bg-green-50 rounded-xl p-6 border border-green-200">
                    <div className="flex items-center gap-3 mb-6">
                      <CheckCircle className="w-6 h-6 text-green-600" />
                      <h3 className="text-xl font-semibold text-gray-900">Overall Assessment</h3>
                      <span className="px-3 py-1 bg-green-200 text-green-800 text-sm rounded-full">
                        Highly Recommended
                      </span>
                    </div>

                    <div className="grid grid-cols-4 gap-6 mb-6">
                      <div className="text-center">
                        <div className="text-lg font-bold text-green-600 mb-1">8.5/10</div>
                        <div className="text-sm text-gray-600">Overall Score</div>
                      </div>
                      <div className="text-center">
                        <div className="text-lg font-bold text-blue-600 mb-1">94%</div>
                        <div className="text-sm text-gray-600">AI Confidence</div>
                      </div>
                      <div className="text-center">
                        <div className="text-lg font-bold text-purple-600 mb-1">45 min</div>
                        <div className="text-sm text-gray-600">Duration</div>
                      </div>
                      <div className="text-center">
                        <div className="px-4 py-2 bg-green-200 text-green-800 rounded-lg font-medium">
                          Highly Recommended
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-6 gap-4 text-center">
                      <div>
                        <div className="text-lg font-bold text-gray-900">3.2s</div>
                        <div className="text-xs text-gray-600">Avg Response Time</div>
                      </div>
                      <div>
                        <div className="text-lg font-bold text-gray-900">2847</div>
                        <div className="text-xs text-gray-600">Words Spoken</div>
                      </div>
                      <div>
                        <div className="text-lg font-bold text-gray-900">4</div>
                        <div className="text-xs text-gray-600">Questions Clarified</div>
                      </div>
                      <div>
                        <div className="text-lg font-bold text-gray-900">Optimal</div>
                        <div className="text-xs text-gray-600">Speaking Pace</div>
                      </div>
                      <div>
                        <div className="text-lg font-bold text-gray-900">Positive</div>
                        <div className="text-xs text-gray-600">Sentiment</div>
                      </div>
                      <div>
                        <div className="text-lg font-bold text-gray-900">8</div>
                        <div className="text-xs text-gray-600">Technical Q's</div>
                      </div>
                    </div>
                  </div>

                  {/* Key Insights & Highlights */}
                  <Card>
                    <CardContent className="p-6">
                      <div className="flex items-center gap-3 mb-4">
                        <Lightbulb className="w-6 h-6 text-yellow-500" />
                        <h3 className="text-lg font-semibold text-gray-900">Key Insights & Highlights</h3>
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div className="flex items-center gap-3">
                          <CheckCircle className="w-5 h-5 text-green-500" />
                          <span className="text-gray-700">Strong technical problem-solving abilities</span>
                        </div>
                        <div className="flex items-center gap-3">
                          <CheckCircle className="w-5 h-5 text-green-500" />
                          <span className="text-gray-700">Excellent communication and articulation</span>
                        </div>
                        <div className="flex items-center gap-3">
                          <CheckCircle className="w-5 h-5 text-green-500" />
                          <span className="text-gray-700">Good cultural fit indicators</span>
                        </div>
                        <div className="flex items-center gap-3">
                          <CheckCircle className="w-5 h-5 text-green-500" />
                          <span className="text-gray-700">Proactive approach to challenges</span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Detailed Competency Analysis */}
                  <Card>
                    <CardContent className="p-6">
                      <div className="flex items-center gap-3 mb-6">
                        <BarChart3 className="w-6 h-6 text-purple-500" />
                        <h3 className="text-xl font-semibold text-gray-900">Detailed Competency Analysis</h3>
                      </div>

                      <div className="grid grid-cols-2 gap-6">
                        <div className="space-y-4">
                          <div className="bg-gray-50 rounded-lg p-4">
                            <div className="flex items-center justify-between mb-3">
                              <span className="font-medium text-gray-900">Technical</span>
                              <ChevronRight className="w-4 h-4 text-gray-400" />
                            </div>
                            <div className="flex items-center gap-3 mb-2">
                              <div className="text-2xl font-bold text-purple-600">9.2/10</div>
                              <div className="flex-1 h-2 bg-gray-200 rounded-full">
                                <div className="h-2 bg-purple-500 rounded-full" style={{ width: "92%" }}></div>
                              </div>
                              <span className="text-sm text-purple-600 font-medium">88th</span>
                            </div>
                            <p className="text-sm text-gray-600">
                              Demonstrated excellent coding skills and system design thinking
                            </p>
                          </div>

                          <div className="bg-gray-50 rounded-lg p-4">
                            <div className="flex items-center justify-between mb-3">
                              <span className="font-medium text-gray-900">Problem Solving</span>
                              <ChevronRight className="w-4 h-4 text-gray-400" />
                            </div>
                            <div className="flex items-center gap-3 mb-2">
                              <div className="text-2xl font-bold text-purple-600">8.5/10</div>
                              <div className="flex-1 h-2 bg-gray-200 rounded-full">
                                <div className="h-2 bg-purple-500 rounded-full" style={{ width: "85%" }}></div>
                              </div>
                              <span className="text-sm text-purple-600 font-medium">79th</span>
                            </div>
                            <p className="text-sm text-gray-600">Methodical approach with creative solutions</p>
                          </div>
                        </div>

                        <div className="space-y-4">
                          <div className="bg-gray-50 rounded-lg p-4">
                            <div className="flex items-center justify-between mb-3">
                              <span className="font-medium text-gray-900">Communication</span>
                              <ChevronRight className="w-4 h-4 text-gray-400" />
                            </div>
                            <div className="flex items-center gap-3 mb-2">
                              <div className="text-2xl font-bold text-purple-600">8.8/10</div>
                              <div className="flex-1 h-2 bg-gray-200 rounded-full">
                                <div className="h-2 bg-purple-500 rounded-full" style={{ width: "88%" }}></div>
                              </div>
                              <span className="text-sm text-purple-600 font-medium">82th</span>
                            </div>
                            <p className="text-sm text-gray-600">
                              Clear articulation of ideas with good listening skills
                            </p>
                          </div>

                          <div className="bg-gray-50 rounded-lg p-4">
                            <div className="flex items-center justify-between mb-3">
                              <span className="font-medium text-gray-900">Cultural Fit</span>
                              <ChevronRight className="w-4 h-4 text-gray-400" />
                            </div>
                            <div className="flex items-center gap-3 mb-2">
                              <div className="text-2xl font-bold text-purple-600">7.8/10</div>
                              <div className="flex-1 h-2 bg-gray-200 rounded-full">
                                <div className="h-2 bg-purple-500 rounded-full" style={{ width: "78%" }}></div>
                              </div>
                              <span className="text-sm text-purple-600 font-medium">72th</span>
                            </div>
                            <p className="text-sm text-gray-600">
                              Good alignment with company values and team dynamics
                            </p>
                          </div>
                        </div>
                      </div>

                      {/* Key Strengths and Areas for Growth */}
                      <div className="grid grid-cols-2 gap-6 mt-8">
                        <div className="bg-green-50 rounded-lg p-4">
                          <div className="flex items-center gap-2 mb-4">
                            <CheckCircle className="w-5 h-5 text-green-600" />
                            <h4 className="font-semibold text-green-800">Key Strengths</h4>
                          </div>
                          <div className="space-y-2">
                            <div className="flex items-center gap-2">
                              <CheckCircle className="w-4 h-4 text-green-500" />
                              <span className="text-sm text-gray-700">
                                Exceptional technical depth in system design
                              </span>
                            </div>
                            <div className="flex items-center gap-2">
                              <CheckCircle className="w-4 h-4 text-green-500" />
                              <span className="text-sm text-gray-700">Strong problem-solving methodology</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <CheckCircle className="w-4 h-4 text-green-500" />
                              <span className="text-sm text-gray-700">Clear and concise communication style</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <CheckCircle className="w-4 h-4 text-green-500" />
                              <span className="text-sm text-gray-700">Proactive in asking clarifying questions</span>
                            </div>
                          </div>
                        </div>

                        <div className="bg-orange-50 rounded-lg p-4">
                          <div className="flex items-center gap-2 mb-4">
                            <TrendingUp className="w-5 h-5 text-orange-600" />
                            <h4 className="font-semibold text-orange-800">Areas for Growth</h4>
                          </div>
                          <div className="space-y-2">
                            <div className="flex items-center gap-2">
                              <TrendingUp className="w-4 h-4 text-orange-500" />
                              <span className="text-sm text-gray-700">
                                Could benefit from more leadership experience
                              </span>
                            </div>
                            <div className="flex items-center gap-2">
                              <TrendingUp className="w-4 h-4 text-orange-500" />
                              <span className="text-sm text-gray-700">
                                Opportunity to develop public speaking skills
                              </span>
                            </div>
                            <div className="flex items-center gap-2">
                              <TrendingUp className="w-4 h-4 text-orange-500" />
                              <span className="text-sm text-gray-700">
                                Consider gaining experience in agile methodologies
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Recommended Next Steps */}
                      <div className="bg-blue-50 rounded-lg p-4 mt-6">
                        <div className="flex items-center gap-2 mb-4">
                          <Target className="w-5 h-5 text-blue-600" />
                          <h4 className="font-semibold text-blue-800">Recommended Next Steps</h4>
                        </div>
                        <div className="space-y-3">
                          <div className="flex items-center gap-3">
                            <div className="w-6 h-6 bg-blue-200 text-blue-800 rounded-full flex items-center justify-center text-sm font-bold">
                              1
                            </div>
                            <span className="text-sm text-gray-700">
                              Schedule technical panel interview with senior engineers
                            </span>
                          </div>
                          <div className="flex items-center gap-3">
                            <div className="w-6 h-6 bg-blue-200 text-blue-800 rounded-full flex items-center justify-center text-sm font-bold">
                              2
                            </div>
                            <span className="text-sm text-gray-700">
                              Conduct cultural fit assessment with team members
                            </span>
                          </div>
                          <div className="flex items-center gap-3">
                            <div className="w-6 h-6 bg-blue-200 text-blue-800 rounded-full flex items-center justify-center text-sm font-bold">
                              3
                            </div>
                            <span className="text-sm text-gray-700">Review portfolio projects in detail</span>
                          </div>
                          <div className="flex items-center gap-3">
                            <div className="w-6 h-6 bg-blue-200 text-blue-800 rounded-full flex items-center justify-center text-sm font-bold">
                              4
                            </div>
                            <span className="text-sm text-gray-700">Discuss compensation and role expectations</span>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              )}

              {activeTab === "proctoring" && (
                <div className="p-6 space-y-6">
                  <div className="bg-orange-50 rounded-xl p-6 border border-orange-200">
                    <div className="flex items-center justify-between mb-6">
                      <div className="flex items-center gap-3">
                        <Shield className="w-6 h-6 text-orange-600" />
                        <h3 className="text-xl font-semibold text-gray-900">Proctoring & Integrity Monitoring</h3>
                      </div>
                      <span className="px-3 py-1 bg-green-200 text-green-800 text-sm rounded-full">
                        96% Integrity Score
                      </span>
                    </div>

                    {/* Monitoring Status Grid */}
                    <div className="grid grid-cols-3 gap-4 mb-8">
                      <div className="bg-white rounded-lg p-4 border border-gray-200">
                        <div className="flex items-center gap-3 mb-2">
                          <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center">
                            <Camera className="w-4 h-4 text-green-600" />
                          </div>
                          <div>
                            <div className="font-medium text-gray-900">Camera</div>
                            <div className="text-sm text-green-600">Active</div>
                          </div>
                        </div>
                      </div>

                      <div className="bg-white rounded-lg p-4 border border-gray-200">
                        <div className="flex items-center gap-3 mb-2">
                          <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
                            <Volume2 className="w-4 h-4 text-blue-600" />
                          </div>
                          <div>
                            <div className="font-medium text-gray-900">Microphone</div>
                            <div className="text-sm text-blue-600">Clear</div>
                          </div>
                        </div>
                      </div>

                      <div className="bg-white rounded-lg p-4 border border-gray-200">
                        <div className="flex items-center gap-3 mb-2">
                          <div className="w-8 h-8 bg-purple-100 rounded-lg flex items-center justify-center">
                            <Monitor className="w-4 h-4 text-purple-600" />
                          </div>
                          <div>
                            <div className="font-medium text-gray-900">Screen Share</div>
                            <div className="text-sm text-purple-600">Enabled</div>
                          </div>
                        </div>
                      </div>

                      <div className="bg-white rounded-lg p-4 border border-gray-200">
                        <div className="flex items-center gap-3 mb-2">
                          <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center">
                            <Wifi className="w-4 h-4 text-green-600" />
                          </div>
                          <div>
                            <div className="font-medium text-gray-900">Network</div>
                            <div className="text-sm text-green-600">Excellent</div>
                          </div>
                        </div>
                      </div>

                      <div className="bg-white rounded-lg p-4 border border-gray-200">
                        <div className="flex items-center gap-3 mb-2">
                          <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
                            <MousePointer className="w-4 h-4 text-blue-600" />
                          </div>
                          <div>
                            <div className="font-medium text-gray-900">Browser Focus</div>
                            <div className="text-sm text-blue-600">Maintained</div>
                          </div>
                        </div>
                      </div>

                      <div className="bg-white rounded-lg p-4 border border-gray-200">
                        <div className="flex items-center gap-3 mb-2">
                          <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center">
                            <Shield className="w-4 h-4 text-green-600" />
                          </div>
                          <div>
                            <div className="font-medium text-gray-900">Suspicious Activity</div>
                            <div className="text-sm text-green-600">None Detected</div>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* AI Behavior Analysis */}
                    <div className="mb-8">
                      <div className="flex items-center gap-3 mb-4">
                        <Eye className="w-6 h-6 text-orange-600" />
                        <h4 className="text-lg font-semibold text-gray-900">AI Behavior Analysis</h4>
                      </div>

                      <div className="grid grid-cols-2 gap-6 mb-6">
                        <div>
                          <div className="flex items-center justify-between mb-2">
                            <span className="text-sm font-medium text-gray-700">Eye Contact</span>
                            <span className="text-sm font-bold text-purple-600">87%</span>
                          </div>
                          <div className="w-full h-2 bg-gray-200 rounded-full">
                            <div className="h-2 bg-purple-500 rounded-full" style={{ width: "87%" }}></div>
                          </div>
                        </div>

                        <div>
                          <div className="flex items-center justify-between mb-2">
                            <span className="text-sm font-medium text-gray-700">Voice Consistency</span>
                            <span className="text-sm font-bold text-purple-600">92%</span>
                          </div>
                          <div className="w-full h-2 bg-gray-200 rounded-full">
                            <div className="h-2 bg-purple-500 rounded-full" style={{ width: "92%" }}></div>
                          </div>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div className="bg-white rounded-lg p-4 border border-gray-200">
                          <h5 className="font-medium text-gray-900 mb-2">Facial Expressions</h5>
                          <p className="text-sm text-gray-600">Natural and engaged</p>
                        </div>
                        <div className="bg-white rounded-lg p-4 border border-gray-200">
                          <h5 className="font-medium text-gray-900 mb-2">Body Language</h5>
                          <p className="text-sm text-gray-600">Professional and confident</p>
                        </div>
                      </div>
                    </div>

                    {/* Screenshots Captured */}
                    <div className="mb-8">
                      <div className="flex items-center gap-3 mb-4">
                        <Camera className="w-6 h-6 text-blue-600" />
                        <h4 className="text-lg font-semibold text-gray-900">Screenshots Captured (4)</h4>
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div className="bg-white rounded-lg p-4 border border-gray-200">
                          <div className="flex items-center gap-3 mb-2">
                            <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
                              <Camera className="w-4 h-4 text-blue-600" />
                            </div>
                            <div>
                              <div className="font-medium text-gray-900">Interview Start</div>
                              <div className="text-sm text-gray-600">00:05</div>
                            </div>
                          </div>
                          <span className="px-2 py-1 bg-green-100 text-green-700 text-xs rounded-full">Captured</span>
                        </div>

                        <div className="bg-white rounded-lg p-4 border border-gray-200">
                          <div className="flex items-center gap-3 mb-2">
                            <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
                              <Camera className="w-4 h-4 text-blue-600" />
                            </div>
                            <div>
                              <div className="font-medium text-gray-900">Technical Question</div>
                              <div className="text-sm text-gray-600">15:30</div>
                            </div>
                          </div>
                          <span className="px-2 py-1 bg-green-100 text-green-700 text-xs rounded-full">Captured</span>
                        </div>

                        <div className="bg-white rounded-lg p-4 border border-gray-200">
                          <div className="flex items-center gap-3 mb-2">
                            <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
                              <Camera className="w-4 h-4 text-blue-600" />
                            </div>
                            <div>
                              <div className="font-medium text-gray-900">Problem Solving</div>
                              <div className="text-sm text-gray-600">30:45</div>
                            </div>
                          </div>
                          <span className="px-2 py-1 bg-green-100 text-green-700 text-xs rounded-full">Captured</span>
                        </div>

                        <div className="bg-white rounded-lg p-4 border border-gray-200">
                          <div className="flex items-center gap-3 mb-2">
                            <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
                              <Camera className="w-4 h-4 text-blue-600" />
                            </div>
                            <div>
                              <div className="font-medium text-gray-900">Interview End</div>
                              <div className="text-sm text-gray-600">44:20</div>
                            </div>
                          </div>
                          <span className="px-2 py-1 bg-green-100 text-green-700 text-xs rounded-full">Captured</span>
                        </div>
                      </div>
                    </div>

                    {/* Integrity Violations */}
                    <div>
                      <div className="flex items-center gap-3 mb-4">
                        <AlertTriangle className="w-6 h-6 text-orange-600" />
                        <h4 className="text-lg font-semibold text-gray-900">Integrity Violations (1)</h4>
                      </div>

                      <div className="bg-yellow-50 rounded-lg p-4 border border-yellow-200">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <AlertTriangle className="w-5 h-5 text-yellow-600" />
                            <div>
                              <div className="font-medium text-gray-900">Browser Tab Switch</div>
                              <div className="text-sm text-gray-600">Briefly switched to another tab</div>
                            </div>
                          </div>
                          <div className="flex items-center gap-3">
                            <span className="text-sm text-gray-600">14:23</span>
                            <span className="px-2 py-1 bg-purple-100 text-purple-700 text-xs rounded-full">
                              Resolved
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === "coaching" && (
                <div className="p-6 space-y-6">
                  {/* Coaching Tips */}
                  <Card>
                    <CardContent className="p-6">
                      <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                        <Lightbulb className="w-5 h-5 text-yellow-500" />
                        Coaching Tips
                      </h3>

                      <div className="space-y-4">
                        <div className="bg-yellow-50 rounded-lg p-4">
                          <h4 className="font-medium text-yellow-800 mb-2">Communication Clarity</h4>
                          <p className="text-sm text-yellow-700">
                            Focus on concise explanations and avoid technical jargon.
                          </p>
                        </div>

                        <div className="bg-blue-50 rounded-lg p-4">
                          <h4 className="font-medium text-blue-800 mb-2">Problem-Solving Approach</h4>
                          <p classNameclassName="text-sm text-blue-700">
                            Emphasize systematic methodology and consider multiple solutions.
                          </p>
                        </div>

                        <div className="bg-green-50 rounded-lg p-4">
                          <h4 className="font-medium text-green-800 mb-2">Cultural Fit</h4>
                          <p className="text-sm text-green-700">
                            Highlight alignment with company values and demonstrate teamwork skills.
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Actionable Steps */}
                  <Card>
                    <CardContent className="p-6">
                      <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                        <Edit3 className="w-5 h-5 text-purple-500" />
                        Actionable Steps
                      </h3>

                      <div className="space-y-4">
                        <div className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg">
                          <div className="w-5 h-5 bg-gray-100 rounded flex items-center justify-center mt-0.5">
                            <span className="text-gray-600 text-xs">1</span>
                          </div>
                          <div className="flex-1">
                            <p className="text-sm text-gray-700">
                              Practice explaining complex concepts in simple terms.
                            </p>
                          </div>
                        </div>

                        <div className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg">
                          <div className="w-5 h-5 bg-gray-100 rounded flex items-center justify-center mt-0.5">
                            <span className="text-gray-600 text-xs">2</span>
                          </div>
                          <div className="flex-1">
                            <p className="text-sm text-gray-700">
                              Prepare examples showcasing teamwork and collaboration skills.
                            </p>
                          </div>
                        </div>

                        <div className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg">
                          <div className="w-5 h-5 bg-gray-100 rounded flex items-center justify-center mt-0.5">
                            <span className="text-gray-600 text-xs">3</span>
                          </div>
                          <div className="flex-1">
                            <p className="text-sm text-gray-700">
                              Review company values and align your responses accordingly.
                            </p>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              )}

              {activeTab === "feedback" && (
                <div className="p-6 space-y-6">
                  {/* My Feedback */}
                  <Card>
                    <CardContent className="p-6">
                      <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                        <MessageSquare className="w-5 h-5 text-blue-500" />
                        My Feedback
                      </h3>

                      <div className="space-y-4">
                        <div className="flex items-center justify-between">
                          <span className="text-sm font-medium text-gray-600">Overall Rating</span>
                          <div className="flex items-center gap-1">
                            {[1, 2, 3, 4, 5].map((star) => (
                              <Star
                                key={star}
                                className={`w-4 h-4 cursor-pointer transition-colors ${
                                  star <= feedbackForm.rating ? "text-yellow-500 fill-current" : "text-gray-300"
                                }`}
                                onClick={() => handleRatingClick(star)}
                              />
                            ))}
                          </div>
                        </div>

                        <div className="space-y-2">
                          <label className="text-sm font-medium text-gray-700">Strengths</label>
                          <textarea
                            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#8B3DFF] focus:border-transparent"
                            rows={3}
                            placeholder="Enter candidate's key strengths and positive observations..."
                            value={feedbackForm.strengths}
                            onChange={(e) => setFeedbackForm({ ...feedbackForm, strengths: e.target.value })}
                          />
                        </div>

                        <div className="space-y-2">
                          <label className="text-sm font-medium text-gray-700">Areas for Improvement</label>
                          <textarea
                            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#8B3DFF] focus:border-transparent"
                            rows={3}
                            placeholder="Enter areas where the candidate could improve..."
                            value={feedbackForm.improvements}
                            onChange={(e) => setFeedbackForm({ ...feedbackForm, improvements: e.target.value })}
                          />
                        </div>

                        <div className="space-y-2">
                          <label className="text-sm font-medium text-gray-700">Hiring Recommendation</label>
                          <select
                            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#8B3DFF] focus:border-transparent"
                            value={feedbackForm.recommendation}
                            onChange={(e) => setFeedbackForm({ ...feedbackForm, recommendation: e.target.value })}
                          >
                            <option value="hire">Strong Hire</option>
                            <option value="lean-hire">Lean Hire</option>
                            <option value="lean-no-hire">Lean No Hire</option>
                            <option value="no-hire">No Hire</option>
                          </select>
                        </div>

                        <div className="flex items-center justify-end">
                          <Button className="bg-[#8B3DFF] hover:bg-[#7A35E6] text-white" onClick={handleFeedbackSubmit}>
                            <Save className="w-4 h-4 mr-2" />
                            Save Feedback
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {showToast && (
        <div className="fixed top-4 right-4 z-50 animate-in slide-in-from-top-2 duration-300">
          <div className="bg-white border border-green-200 rounded-lg shadow-lg p-4 flex items-center gap-3 min-w-[300px]">
            <div className="flex-shrink-0">
              <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                <svg className="w-4 h-4 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
            </div>
            <div className="flex-1">
              <p className="text-sm font-medium text-gray-900">Feedback Saved Successfully!</p>
              <p className="text-xs text-gray-500 mt-1">Your interview feedback has been recorded.</p>
            </div>
            <button onClick={() => setShowToast(false)} className="flex-shrink-0 text-gray-400 hover:text-gray-600">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
