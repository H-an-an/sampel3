"use client"

import { useState } from "react"
import { DashboardLayout } from "@/components/dashboard-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Slider } from "@/components/ui/slider"
import { Label } from "@/components/ui/label"
import { ContractFormModal } from "@/components/contract-form-modal"
import { MessagingInterface } from "@/components/messaging-interface"
import {
  Building2,
  Users,
  FileText,
  Calendar,
  CheckCircle,
  Clock,
  XCircle,
  Plus,
  Search,
  Filter,
  Eye,
  Send,
  TrendingUp,
  Briefcase,
  MapPin,
  Mail,
  Phone,
  Star,
  MessageCircle,
  SlidersHorizontal,
  LayoutTemplateIcon as Template,
} from "lucide-react"

export default function EmployerDashboard() {
  const [companyStatus] = useState("approved")
  const [showJobForm, setShowJobForm] = useState(false)
  const [selectedTab, setSelectedTab] = useState("applications")
  const [showFilters, setShowFilters] = useState(false)

  // Search and filter states
  const [searchQuery, setSearchQuery] = useState("")
  const [locationRadius, setLocationRadius] = useState([50])
  const [trustScoreThreshold, setTrustScoreThreshold] = useState([4.0])
  const [selectedSkills, setSelectedSkills] = useState<string[]>([])
  const [availabilityFilter, setAvailabilityFilter] = useState("all")
  const [sortBy, setSortBy] = useState("relevance")

  const [selectedCandidate, setSelectedCandidate] = useState<any>(null)
  const [showCandidateProfile, setShowCandidateProfile] = useState(false)
  const [showContractForm, setShowContractForm] = useState(false)
  const [contractData, setContractData] = useState<any>(null)

  const [showMessagingInterface, setShowMessagingInterface] = useState(false)
  const [messagingRecipient, setMessagingRecipient] = useState<any>(null)

  const applications = [
    {
      id: 1,
      candidateName: "Sarah Tadesse",
      jobTitle: "Senior React Developer",
      appliedDate: "2024-01-20",
      trustScore: 92,
      verified: true,
      matchPercentage: 95,
      skills: ["React", "TypeScript", "Node.js"],
      experience: "5 years",
      email: "sarah.tadesse@email.com",
      phone: "+251 911 123 456",
      cvUrl: "/cv/sarah-tadesse.pdf",
      status: "new",
    },
    {
      id: 2,
      candidateName: "Daniel Haile",
      jobTitle: "Full Stack Developer",
      appliedDate: "2024-01-18",
      trustScore: 88,
      verified: true,
      matchPercentage: 87,
      skills: ["JavaScript", "Python", "AWS"],
      experience: "3 years",
      email: "daniel.haile@email.com",
      phone: "+251 912 234 567",
      cvUrl: "/cv/daniel-haile.pdf",
      status: "reviewed",
    },
    {
      id: 3,
      candidateName: "Meron Bekele",
      jobTitle: "Frontend Developer",
      appliedDate: "2024-01-15",
      trustScore: 85,
      verified: false,
      matchPercentage: 82,
      skills: ["React", "CSS", "JavaScript"],
      experience: "2 years",
      email: "meron.bekele@email.com",
      phone: "+251 913 345 678",
      cvUrl: "/cv/meron-bekele.pdf",
      status: "new",
    },
  ]

  const candidateDiscovery = [
    {
      id: 1,
      name: "Abebe Kebede",
      title: "Senior Full Stack Developer",
      headline: "Building scalable web applications with modern technologies",
      trustScore: 4.8,
      verified: true,
      skills: ["React", "Node.js", "Python", "AWS", "TypeScript", "MongoDB"],
      topSkills: ["React", "Node.js", "Python"],
      skillLevels: { React: "Expert", "Node.js": "Advanced", Python: "Advanced" },
      experience: "6 years",
      location: "Addis Ababa",
      distance: 5,
      availability: "Full-time",
      matchPercentage: 96,
      lastActive: "2 days ago",
      photo: "/placeholder.svg?height=80&width=80",
      portfolio: "https://abebe-portfolio.com",
      projects: 12,
      certifications: 5,
    },
    {
      id: 2,
      name: "Hanan Ahmed",
      title: "Senior UI/UX Designer",
      headline: "Creating beautiful and intuitive user experiences",
      trustScore: 4.6,
      verified: true,
      skills: ["Figma", "Adobe XD", "Prototyping", "User Research", "Design Systems"],
      topSkills: ["Figma", "Adobe XD", "Prototyping"],
      skillLevels: { Figma: "Expert", "Adobe XD": "Advanced", Prototyping: "Expert" },
      experience: "4 years",
      location: "Bahir Dar",
      distance: 120,
      availability: "Full-time",
      matchPercentage: 91,
      lastActive: "1 day ago",
      photo: "/placeholder.svg?height=80&width=80",
      portfolio: "https://hanan-designs.com",
      projects: 8,
      certifications: 3,
    },
    {
      id: 3,
      name: "Yohannes Tesfaye",
      title: "DevOps Engineer",
      headline: "Automating infrastructure and deployment pipelines",
      trustScore: 4.7,
      verified: true,
      skills: ["Docker", "Kubernetes", "AWS", "CI/CD", "Terraform", "Jenkins"],
      topSkills: ["Docker", "Kubernetes", "AWS"],
      skillLevels: { Docker: "Expert", Kubernetes: "Advanced", AWS: "Expert" },
      experience: "5 years",
      location: "Remote",
      distance: 0,
      availability: "Part-time",
      matchPercentage: 88,
      lastActive: "3 hours ago",
      photo: "/placeholder.svg?height=80&width=80",
      portfolio: "https://yohannes-devops.com",
      projects: 15,
      certifications: 7,
    },
    {
      id: 4,
      name: "Bethlehem Girma",
      title: "Mobile App Developer",
      headline: "Native and cross-platform mobile solutions",
      trustScore: 4.5,
      verified: true,
      skills: ["React Native", "Flutter", "iOS", "Android", "Firebase"],
      topSkills: ["React Native", "Flutter", "iOS"],
      skillLevels: { "React Native": "Expert", Flutter: "Advanced", iOS: "Advanced" },
      experience: "3 years",
      location: "Hawassa",
      distance: 275,
      availability: "Full-time",
      matchPercentage: 85,
      lastActive: "5 hours ago",
      photo: "/placeholder.svg?height=80&width=80",
      portfolio: "https://bethlehem-apps.com",
      projects: 10,
      certifications: 4,
    },
  ]

  const activeJobs = [
    {
      id: 1,
      title: "Senior React Developer",
      applications: 12,
      posted: "2024-01-10",
      status: "active",
      salary: "45,000 - 60,000 ETB",
    },
    {
      id: 2,
      title: "Full Stack Developer",
      applications: 8,
      posted: "2024-01-15",
      status: "active",
      salary: "40,000 - 55,000 ETB",
    },
  ]

  const contracts = [
    {
      id: 1,
      title: "Web Development Project",
      contractor: "Sarah Tadesse",
      status: "in-progress",
      startDate: "2024-01-20",
      endDate: "2024-04-20",
      value: "45,000 ETB",
      templateUsed: "Web Development Project",
    },
    {
      id: 2,
      title: "Mobile App Development",
      contractor: "Daniel Haile",
      status: "completed",
      startDate: "2023-12-01",
      endDate: "2024-01-15",
      value: "35,000 ETB",
      templateUsed: "Mobile App Development",
    },
  ]

  const availableSkills = [
    "React",
    "Node.js",
    "Python",
    "JavaScript",
    "TypeScript",
    "AWS",
    "Docker",
    "Kubernetes",
    "Figma",
    "Adobe XD",
    "UI/UX",
    "Mobile Development",
    "Flutter",
    "React Native",
    "DevOps",
    "CI/CD",
    "MongoDB",
    "PostgreSQL",
  ]

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "approved":
        return (
          <Badge className="bg-green-100 text-green-700">
            <CheckCircle className="w-3 h-3 mr-1" />
            Approved
          </Badge>
        )
      case "pending":
        return (
          <Badge className="bg-yellow-100 text-yellow-700">
            <Clock className="w-3 h-3 mr-1" />
            Pending
          </Badge>
        )
      case "rejected":
        return (
          <Badge className="bg-red-100 text-red-700">
            <XCircle className="w-3 h-3 mr-1" />
            Rejected
          </Badge>
        )
      default:
        return null
    }
  }

  const getTrustScoreColor = (score: number) => {
    if (score >= 4.5) return "text-green-600"
    if (score >= 4.0) return "text-blue-600"
    if (score >= 3.5) return "text-yellow-600"
    return "text-red-600"
  }

  const getApplicationStatusBadge = (status: string) => {
    switch (status) {
      case "new":
        return <Badge className="bg-blue-100 text-blue-700">New</Badge>
      case "reviewed":
        return <Badge className="bg-yellow-100 text-yellow-700">Reviewed</Badge>
      case "shortlisted":
        return <Badge className="bg-green-100 text-green-700">Shortlisted</Badge>
      case "rejected":
        return <Badge className="bg-red-100 text-red-700">Rejected</Badge>
      default:
        return null
    }
  }

  const handleSkillToggle = (skill: string) => {
    setSelectedSkills((prev) => (prev.includes(skill) ? prev.filter((s) => s !== skill) : [...prev, skill]))
  }

  const filteredCandidates = candidateDiscovery
    .filter((candidate) => {
      // Full-text search
      const matchesSearch =
        searchQuery === "" ||
        candidate.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        candidate.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        candidate.headline.toLowerCase().includes(searchQuery.toLowerCase()) ||
        candidate.skills.some((skill) => skill.toLowerCase().includes(searchQuery.toLowerCase()))

      // Location filter (distance-based)
      const matchesLocation = candidate.distance <= locationRadius[0]

      // Skills filter
      const matchesSkills =
        selectedSkills.length === 0 || selectedSkills.some((skill) => candidate.skills.includes(skill))

      // Availability filter
      const matchesAvailability =
        availabilityFilter === "all" || candidate.availability.toLowerCase().includes(availabilityFilter.toLowerCase())

      // Trust score threshold
      const matchesTrustScore = candidate.trustScore >= trustScoreThreshold[0]

      return matchesSearch && matchesLocation && matchesSkills && matchesAvailability && matchesTrustScore
    })
    .sort((a, b) => {
      switch (sortBy) {
        case "trust-score":
          return b.trustScore - a.trustScore
        case "proximity":
          return a.distance - b.distance
        case "relevance":
        default:
          return b.matchPercentage - a.matchPercentage
      }
    })

  const handleSendMessage = (candidate: any) => {
    const recipient = {
      id: candidate.id?.toString() || Math.random().toString(),
      name: candidate.candidateName || candidate.name,
      role: "job-seeker" as const,
      avatar: candidate.photo || "/placeholder.svg?height=40&width=40",
      trustScore: candidate.trustScore ? candidate.trustScore / 20 : candidate.trustScore || 4.5,
      verified: candidate.verified || true,
      lastSeen: "2 hours ago",
      responseTime: "Usually responds within 2 hours",
      isOnline: Math.random() > 0.5,
      jobTitle: candidate.jobTitle || candidate.title,
      location: candidate.location || "Addis Ababa",
    }

    setMessagingRecipient(recipient)
    setShowMessagingInterface(true)
  }

  const handleViewProfile = (candidateId: number) => {
    // This would open the full profile view
    alert(`Opening full profile for candidate ${candidateId}`)
  }

  const handleHireCandidate = (candidate: any) => {
    setSelectedCandidate(candidate)
    setShowContractForm(true)
  }

  if (companyStatus === "pending") {
    return (
      <DashboardLayout userRole="employer" userName="TechCorp Ethiopia">
        <div className="flex items-center justify-center min-h-[60vh]">
          <Card className="w-full max-w-md text-center border-0 shadow-lg">
            <CardHeader>
              <div className="w-16 h-16 bg-yellow-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Clock className="w-8 h-8 text-yellow-600" />
              </div>
              <CardTitle className="text-2xl text-slate-800">Company Registration Pending</CardTitle>
              <CardDescription>Your company registration is under review by our admin team</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="bg-yellow-50 p-4 rounded-2xl mb-6">
                <p className="text-sm text-slate-600">
                  We're verifying your company information and documentation. This process typically takes 1-2 business
                  days.
                </p>
              </div>
              <Button variant="outline" className="w-full bg-transparent">
                Contact Support
              </Button>
            </CardContent>
          </Card>
        </div>
      </DashboardLayout>
    )
  }

  return (
    <DashboardLayout userRole="employer" userName="TechCorp Ethiopia">
      <div className="space-y-6">
        {/* Company Status Banner */}
        <Card className="border-0 shadow-md bg-gradient-to-r from-green-50 to-blue-50">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-green-100 rounded-2xl flex items-center justify-center">
                  <Building2 className="w-6 h-6 text-green-600" />
                </div>
                <div>
                  <h2 className="text-xl font-semibold text-slate-800">TechCorp Ethiopia</h2>
                  <p className="text-slate-600">Technology & Software Development</p>
                </div>
              </div>
              {getStatusBadge(companyStatus)}
            </div>
          </CardContent>
        </Card>

        {/* Overview Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Card className="border-0 shadow-md hover:shadow-lg transition-shadow">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-slate-600">Active Jobs</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-blue-600">{activeJobs.length}</div>
              <p className="text-sm text-slate-500">Currently hiring</p>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-md hover:shadow-lg transition-shadow">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-slate-600">Total Applications</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-green-600">{applications.length}</div>
              <p className="text-sm text-slate-500">This month</p>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-md hover:shadow-lg transition-shadow">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-slate-600">Active Contracts</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-blue-600">
                {contracts.filter((c) => c.status === "in-progress").length}
              </div>
              <p className="text-sm text-slate-500">In progress</p>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-md hover:shadow-lg transition-shadow">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-slate-600">Avg Trust Score</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-green-600">4.6</div>
              <p className="text-sm text-slate-500">Of hired candidates</p>
            </CardContent>
          </Card>
        </div>

        {/* Main Content Tabs */}
        <Tabs value={selectedTab} onValueChange={setSelectedTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-5">
            <TabsTrigger value="applications">Applications</TabsTrigger>
            <TabsTrigger value="discovery">Candidate Discovery</TabsTrigger>
            <TabsTrigger value="jobs">Job Posts</TabsTrigger>
            <TabsTrigger value="contracts">Contracts</TabsTrigger>
            <TabsTrigger value="matching">AI Matching</TabsTrigger>
          </TabsList>

          {/* Applications Tab */}
          <TabsContent value="applications" className="space-y-6">
            <Card className="border-0 shadow-md">
              <CardHeader>
                <div className="flex justify-between items-center">
                  <div>
                    <CardTitle className="flex items-center">
                      <Users className="w-5 h-5 mr-2 text-blue-600" />
                      View Applications
                    </CardTitle>
                    <CardDescription>
                      Review applications with trust scores, verified credentials, and match percentages
                    </CardDescription>
                  </div>
                  <div className="flex space-x-2">
                    <Button variant="outline" size="sm">
                      <Filter className="w-4 h-4 mr-2" />
                      Filter
                    </Button>
                    <Button variant="outline" size="sm">
                      <Search className="w-4 h-4 mr-2" />
                      Search
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {applications.map((application) => (
                    <div
                      key={application.id}
                      className="border border-gray-200 rounded-2xl p-6 hover:shadow-md transition-shadow cursor-pointer"
                      onClick={() => {
                        setSelectedCandidate(application)
                        setShowCandidateProfile(true)
                      }}
                    >
                      <div className="flex justify-between items-start mb-4">
                        <div className="flex-1">
                          <div className="flex items-center space-x-2 mb-2">
                            <h3 className="text-lg font-semibold text-slate-800">{application.candidateName}</h3>
                            {application.verified && (
                              <Badge className="bg-green-100 text-green-700">
                                <CheckCircle className="w-3 h-3 mr-1" />
                                Verified
                              </Badge>
                            )}
                            {getApplicationStatusBadge(application.status)}
                          </div>
                          <p className="text-slate-600 mb-2">Applied for: {application.jobTitle}</p>
                          <div className="flex items-center space-x-4 text-sm text-slate-500 mb-3">
                            <span className="flex items-center">
                              <Calendar className="w-4 h-4 mr-1" />
                              {application.appliedDate}
                            </span>
                            <span>{application.experience} experience</span>
                            <span className="flex items-center">
                              <Mail className="w-4 h-4 mr-1" />
                              {application.email}
                            </span>
                            <span className="flex items-center">
                              <Phone className="w-4 h-4 mr-1" />
                              {application.phone}
                            </span>
                          </div>
                        </div>
                        <div className="text-right space-y-2 ml-4">
                          <div className={`text-2xl font-bold ${getTrustScoreColor(application.trustScore / 20)}`}>
                            {(application.trustScore / 20).toFixed(1)}
                          </div>
                          <p className="text-xs text-slate-500">Trust Score</p>
                          <div className="text-lg font-semibold text-blue-600">{application.matchPercentage}%</div>
                          <p className="text-xs text-slate-500">Match</p>
                        </div>
                      </div>

                      <div className="flex items-center justify-between">
                        <div className="flex flex-wrap gap-2">
                          {application.skills.map((skill, index) => (
                            <Badge key={index} variant="secondary" className="bg-blue-50 text-blue-700">
                              {skill}
                            </Badge>
                          ))}
                        </div>
                        <div className="flex space-x-2">
                          <Button variant="outline" size="sm" onClick={(e) => e.stopPropagation()}>
                            <Eye className="w-4 h-4 mr-2" />
                            View CV
                          </Button>
                          <Button variant="outline" size="sm" onClick={(e) => e.stopPropagation()}>
                            <Eye className="w-4 h-4 mr-2" />
                            View Profile
                          </Button>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={(e) => {
                              e.stopPropagation()
                              handleSendMessage(application)
                            }}
                          >
                            <MessageCircle className="w-4 h-4 mr-2" />
                            Message
                          </Button>
                          <Button
                            className="bg-blue-600 hover:bg-blue-700 text-white"
                            size="sm"
                            onClick={(e) => {
                              e.stopPropagation()
                              handleHireCandidate(application)
                            }}
                          >
                            <Send className="w-4 h-4 mr-2" />
                            Hire
                          </Button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Candidate Discovery Tab */}
          <TabsContent value="discovery" className="space-y-6">
            <Card className="border-0 shadow-md">
              <CardHeader>
                <div className="flex justify-between items-center">
                  <div>
                    <CardTitle className="flex items-center">
                      <TrendingUp className="w-5 h-5 mr-2 text-blue-600" />
                      Candidate Discovery
                    </CardTitle>
                    <CardDescription>
                      Discover and connect with top-rated candidates based on your requirements
                    </CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                {/* Enhanced Search and Filters */}
                <div className="space-y-4 mb-6">
                  {/* Search Bar */}
                  <div className="flex space-x-4">
                    <div className="flex-1">
                      <Input
                        placeholder="Search by name, skills, or keywords..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full"
                      />
                    </div>
                    <Button variant="outline" onClick={() => setShowFilters(!showFilters)} className="bg-transparent">
                      <SlidersHorizontal className="w-4 h-4 mr-2" />
                      Filters
                    </Button>
                    <Select value={sortBy} onValueChange={setSortBy}>
                      <SelectTrigger className="w-48">
                        <SelectValue placeholder="Sort by" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="relevance">Relevance</SelectItem>
                        <SelectItem value="trust-score">Trust Score</SelectItem>
                        <SelectItem value="proximity">Proximity</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Advanced Filters */}
                  {showFilters && (
                    <Card className="border-2 border-blue-200 bg-blue-50">
                      <CardContent className="p-4 space-y-4">
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                          {/* Location Filter */}
                          <div>
                            <Label className="text-sm font-medium text-slate-700 mb-2 block">
                              Location Radius: {locationRadius[0]} km
                            </Label>
                            <Slider
                              value={locationRadius}
                              onValueChange={setLocationRadius}
                              max={500}
                              min={0}
                              step={10}
                              className="w-full"
                            />
                          </div>

                          {/* Trust Score Filter */}
                          <div>
                            <Label className="text-sm font-medium text-slate-700 mb-2 block">
                              Min Trust Score: {trustScoreThreshold[0].toFixed(1)}
                            </Label>
                            <Slider
                              value={trustScoreThreshold}
                              onValueChange={setTrustScoreThreshold}
                              max={5.0}
                              min={1.0}
                              step={0.1}
                              className="w-full"
                            />
                          </div>

                          {/* Availability Filter */}
                          <div>
                            <Label className="text-sm font-medium text-slate-700 mb-2 block">Availability</Label>
                            <Select value={availabilityFilter} onValueChange={setAvailabilityFilter}>
                              <SelectTrigger>
                                <SelectValue placeholder="All" />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="all">All</SelectItem>
                                <SelectItem value="full-time">Full-time</SelectItem>
                                <SelectItem value="part-time">Part-time</SelectItem>
                                <SelectItem value="contract">Contract</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>

                          {/* Clear Filters */}
                          <div className="flex items-end">
                            <Button
                              variant="outline"
                              onClick={() => {
                                setSearchQuery("")
                                setLocationRadius([50])
                                setTrustScoreThreshold([4.0])
                                setSelectedSkills([])
                                setAvailabilityFilter("all")
                                setSortBy("relevance")
                              }}
                              className="w-full"
                            >
                              Clear All
                            </Button>
                          </div>
                        </div>

                        {/* Skills Filter */}
                        <div>
                          <Label className="text-sm font-medium text-slate-700 mb-2 block">Skills & Expertise</Label>
                          <div className="flex flex-wrap gap-2">
                            {availableSkills.map((skill) => (
                              <Button
                                key={skill}
                                variant={selectedSkills.includes(skill) ? "default" : "outline"}
                                size="sm"
                                onClick={() => handleSkillToggle(skill)}
                                className={selectedSkills.includes(skill) ? "bg-blue-600 text-white" : "bg-transparent"}
                              >
                                {skill}
                              </Button>
                            ))}
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  )}
                </div>

                {/* Results Summary */}
                <div className="flex items-center justify-between mb-4">
                  <p className="text-sm text-slate-600">Showing {filteredCandidates.length} candidates</p>
                  <div className="text-sm text-slate-500">Sorted by {sortBy.replace("-", " ")}</div>
                </div>

                {/* Profile Cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {filteredCandidates.map((candidate) => (
                    <Card
                      key={candidate.id}
                      className="border border-gray-200 hover:shadow-lg transition-shadow cursor-pointer"
                      onClick={() => handleViewProfile(candidate.id)}
                    >
                      <CardContent className="p-6">
                        {/* Profile Header */}
                        <div className="flex items-start space-x-4 mb-4">
                          <div className="w-16 h-16 bg-gray-100 rounded-2xl flex items-center justify-center overflow-hidden">
                            <img
                              src={candidate.photo || "/placeholder.svg"}
                              alt={candidate.name}
                              className="w-16 h-16 object-cover rounded-2xl"
                            />
                          </div>
                          <div className="flex-1 min-w-0">
                            <h3 className="font-semibold text-slate-800 truncate">{candidate.name}</h3>
                            <p className="text-sm text-slate-600 mb-1">{candidate.title}</p>
                            <div className="flex items-center space-x-2">
                              <div className="flex items-center">
                                <Star className="w-4 h-4 text-yellow-400 fill-current" />
                                <span
                                  className={`text-sm font-medium ml-1 ${getTrustScoreColor(candidate.trustScore)}`}
                                >
                                  {candidate.trustScore.toFixed(1)}
                                </span>
                              </div>
                              {candidate.verified && (
                                <Badge className="bg-green-100 text-green-700 text-xs">
                                  <CheckCircle className="w-3 h-3 mr-1" />
                                  Verified
                                </Badge>
                              )}
                            </div>
                          </div>
                        </div>

                        {/* Headline */}
                        <p className="text-sm text-slate-600 mb-4 line-clamp-2">{candidate.headline}</p>

                        {/* Top 3 Skills */}
                        <div className="mb-4">
                          <div className="flex flex-wrap gap-1">
                            {candidate.topSkills.map((skill, index) => (
                              <Badge key={index} variant="secondary" className="bg-blue-50 text-blue-700 text-xs">
                                {skill}
                                <span className="ml-1 text-xs opacity-75">({candidate.skillLevels[skill]})</span>
                              </Badge>
                            ))}
                          </div>
                        </div>

                        {/* Details */}
                        <div className="space-y-2 text-sm text-slate-500 mb-4">
                          <div className="flex items-center justify-between">
                            <span className="flex items-center">
                              <MapPin className="w-4 h-4 mr-1" />
                              {candidate.location}
                            </span>
                            <span>{candidate.distance}km away</span>
                          </div>
                          <div className="flex items-center justify-between">
                            <span>{candidate.experience} experience</span>
                            <span>{candidate.availability}</span>
                          </div>
                          <div className="flex items-center justify-between">
                            <span>{candidate.projects} projects</span>
                            <span>{candidate.certifications} certifications</span>
                          </div>
                        </div>

                        {/* Match Percentage */}
                        <div className="mb-4">
                          <div className="flex items-center justify-between text-sm mb-1">
                            <span className="text-slate-600">Match</span>
                            <span className="font-semibold text-blue-600">{candidate.matchPercentage}%</span>
                          </div>
                          <div className="w-full bg-gray-200 rounded-full h-2">
                            <div
                              className="bg-blue-600 h-2 rounded-full"
                              style={{ width: `${candidate.matchPercentage}%` }}
                            ></div>
                          </div>
                        </div>

                        {/* Action Buttons */}
                        <div className="flex space-x-2">
                          <Button
                            className="flex-1 bg-blue-600 hover:bg-blue-700 text-white"
                            onClick={(e) => {
                              e.stopPropagation()
                              handleSendMessage(candidate)
                            }}
                          >
                            <MessageCircle className="w-4 h-4 mr-2" />
                            Message
                          </Button>
                          <Button
                            variant="outline"
                            onClick={(e) => {
                              e.stopPropagation()
                              handleHireCandidate(candidate)
                            }}
                          >
                            <Send className="w-4 h-4 mr-2" />
                            Hire
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>

                {filteredCandidates.length === 0 && (
                  <div className="text-center py-12">
                    <Search className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                    <h3 className="text-lg font-semibold text-slate-800 mb-2">No candidates found</h3>
                    <p className="text-slate-600">Try adjusting your search criteria or filters</p>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Jobs Tab */}
          <TabsContent value="jobs" className="space-y-6">
            <Card className="border-0 shadow-md">
              <CardHeader>
                <div className="flex justify-between items-center">
                  <div>
                    <CardTitle className="flex items-center">
                      <Briefcase className="w-5 h-5 mr-2 text-blue-600" />
                      Job Posts
                    </CardTitle>
                    <CardDescription>Manage your active job postings</CardDescription>
                  </div>
                  <Button
                    onClick={() => setShowJobForm(!showJobForm)}
                    className="bg-blue-600 hover:bg-blue-700 text-white"
                  >
                    <Plus className="w-4 h-4 mr-2" />
                    Post New Job
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                {showJobForm && (
                  <Card className="mb-6 border-2 border-blue-200 bg-blue-50">
                    <CardHeader>
                      <CardTitle className="text-lg">Create New Job Post</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-slate-700 mb-2">Job Title</label>
                          <Input placeholder="e.g. Senior React Developer" />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-slate-700 mb-2">Location</label>
                          <Input placeholder="e.g. Addis Ababa" />
                        </div>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-slate-700 mb-2">Job Description</label>
                        <Textarea placeholder="Describe the role, responsibilities, and requirements..." rows={4} />
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-slate-700 mb-2">Salary Range</label>
                          <Input placeholder="e.g. 45,000 - 60,000 ETB" />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-slate-700 mb-2">Duration</label>
                          <Select>
                            <SelectTrigger>
                              <SelectValue placeholder="Select duration" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="full-time">Full-time</SelectItem>
                              <SelectItem value="part-time">Part-time</SelectItem>
                              <SelectItem value="contract">Contract</SelectItem>
                              <SelectItem value="freelance">Freelance</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-slate-700 mb-2">Experience Level</label>
                          <Select>
                            <SelectTrigger>
                              <SelectValue placeholder="Select level" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="entry">Entry Level</SelectItem>
                              <SelectItem value="mid">Mid Level</SelectItem>
                              <SelectItem value="senior">Senior Level</SelectItem>
                              <SelectItem value="lead">Lead/Principal</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </div>
                      <div className="flex justify-end space-x-2">
                        <Button variant="outline" onClick={() => setShowJobForm(false)}>
                          Cancel
                        </Button>
                        <Button className="bg-blue-600 hover:bg-blue-700 text-white">
                          Post Job & Trigger AI Matching
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                )}

                <div className="space-y-4">
                  {activeJobs.map((job) => (
                    <div key={job.id} className="border border-gray-200 rounded-2xl p-4">
                      <div className="flex justify-between items-start mb-3">
                        <div>
                          <h3 className="font-semibold text-slate-800">{job.title}</h3>
                          <p className="text-slate-600">{job.salary}</p>
                        </div>
                        <Badge className="bg-green-100 text-green-700">Active</Badge>
                      </div>
                      <div className="flex justify-between items-center text-sm text-slate-500">
                        <div className="flex items-center space-x-4">
                          <span>{job.applications} applications</span>
                          <span>Posted: {job.posted}</span>
                        </div>
                        <div className="flex space-x-2">
                          <Button variant="outline" size="sm">
                            Edit
                          </Button>
                          <Button variant="outline" size="sm">
                            View Applications
                          </Button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Contracts Tab */}
          <TabsContent value="contracts" className="space-y-6">
            <Card className="border-0 shadow-md">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <FileText className="w-5 h-5 mr-2 text-blue-600" />
                  Smart Contracts & Agreements
                </CardTitle>
                <CardDescription>Manage work agreements and contract status</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {contracts.map((contract) => (
                    <div key={contract.id} className="border border-gray-200 rounded-2xl p-4">
                      <div className="flex justify-between items-start mb-3">
                        <div>
                          <h3 className="font-semibold text-slate-800">{contract.title}</h3>
                          <p className="text-slate-600">Contractor: {contract.contractor}</p>
                          {contract.templateUsed && (
                            <div className="flex items-center mt-1">
                              <Badge variant="secondary" className="bg-blue-50 text-blue-700">
                                <Template className="w-3 h-3 mr-1" />
                                {contract.templateUsed}
                              </Badge>
                            </div>
                          )}
                        </div>
                        <Badge
                          className={
                            contract.status === "completed"
                              ? "bg-green-100 text-green-700"
                              : "bg-blue-100 text-blue-700"
                          }
                        >
                          {contract.status === "completed" ? "Completed" : "In Progress"}
                        </Badge>
                      </div>
                      <div className="flex justify-between items-center text-sm text-slate-500">
                        <div className="flex items-center space-x-4">
                          <span>
                            {contract.startDate} - {contract.endDate}
                          </span>
                          <span>{contract.value}</span>
                        </div>
                        <div className="flex space-x-2">
                          <Button variant="outline" size="sm">
                            <FileText className="w-4 h-4 mr-2" />
                            View Contract
                          </Button>
                          {contract.status === "in-progress" && (
                            <Button size="sm" className="bg-green-600 hover:bg-green-700 text-white">
                              Mark Complete
                            </Button>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* AI Matching Tab */}
          <TabsContent value="matching" className="space-y-6">
            <Card className="border-0 shadow-md">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <TrendingUp className="w-5 h-5 mr-2 text-blue-600" />
                  AI Candidate Matching
                </CardTitle>
                <CardDescription>AI-powered candidate recommendations for your job posts</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-center py-12">
                  <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                    <TrendingUp className="w-8 h-8 text-blue-600" />
                  </div>
                  <h3 className="text-lg font-semibold text-slate-800 mb-2">AI Matching Engine</h3>
                  <p className="text-slate-600 mb-6">
                    Post a new job to see AI-powered candidate recommendations based on skills, experience, and trust
                    scores.
                  </p>
                  <Button onClick={() => setShowJobForm(true)} className="bg-blue-600 hover:bg-blue-700 text-white">
                    <Plus className="w-4 h-4 mr-2" />
                    Post Your First Job
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        {/* Contract Form Modal */}
        {showContractForm && selectedCandidate && (
          <ContractFormModal
            candidate={selectedCandidate}
            onClose={() => {
              setShowContractForm(false)
              setSelectedCandidate(null)
            }}
            onContractCreated={(contract) => {
              setContractData(contract)
              setShowContractForm(false)
              // Add contract to contracts list
              alert("Contract sent to candidate for signature!")
            }}
          />
        )}

        {/* Messaging Interface */}
        {showMessagingInterface && messagingRecipient && (
          <MessagingInterface
            recipient={messagingRecipient}
            currentUser={{
              id: "employer-1",
              name: "TechCorp Ethiopia",
              role: "employer",
              avatar: "/placeholder.svg?height=40&width=40",
            }}
            onClose={() => {
              setShowMessagingInterface(false)
              setMessagingRecipient(null)
            }}
          />
        )}
      </div>
    </DashboardLayout>
  )
}
