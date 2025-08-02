"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Slider } from "@/components/ui/slider"
import { Progress } from "@/components/ui/progress"
import {
  Search,
  MapPin,
  Clock,
  DollarSign,
  Star,
  Heart,
  MessageCircle,
  Upload,
  CheckCircle,
  AlertCircle,
  Filter,
  Briefcase,
  TrendingUp,
  Award,
  FileText,
  Shield,
  Bell,
  Settings,
  User,
  ChevronDown,
  Zap,
  Target,
  BookOpen,
  Globe,
  Camera,
  Save,
} from "lucide-react"
import { MessagingInterface } from "@/components/messaging-interface"

export default function JobSeekerDashboard() {
  const [activeTab, setActiveTab] = useState("discover")
  const [searchQuery, setSearchQuery] = useState("")
  const [locationFilter, setLocationFilter] = useState("")
  const [salaryRange, setSalaryRange] = useState([30000])
  const [jobTypeFilter, setJobTypeFilter] = useState("Any type")
  const [experienceFilter, setExperienceFilter] = useState("Any level")
  const [showFilters, setShowFilters] = useState(false)
  const [savedJobs, setSavedJobs] = useState<string[]>([])
  const [appliedJobs, setAppliedJobs] = useState<string[]>([])
  const [isMessagingOpen, setIsMessagingOpen] = useState(false)
  const [messagingRecipient, setMessagingRecipient] = useState<any>(null)

  // Mock data for jobs
  const jobs = [
    {
      id: "1",
      title: "Senior Frontend Developer",
      company: "TechCorp Ethiopia",
      location: "Addis Ababa",
      salary: "45,000 - 65,000 ETB",
      type: "Full-time",
      experience: "3-5 years",
      posted: "2 days ago",
      description: "We're looking for a skilled Frontend Developer to join our growing team...",
      skills: ["React", "TypeScript", "Tailwind CSS"],
      matchScore: 92,
      companyLogo: "/placeholder.svg?height=40&width=40",
      companyRating: 4.8,
      companyReviews: 127,
      verified: true,
      urgent: false,
      remote: true,
      benefits: ["Health Insurance", "Remote Work", "Professional Development"],
    },
    {
      id: "2",
      title: "UI/UX Designer",
      company: "Design Studio Addis",
      location: "Addis Ababa",
      salary: "35,000 - 50,000 ETB",
      type: "Full-time",
      experience: "2-4 years",
      posted: "1 day ago",
      description: "Join our creative team to design beautiful and functional user experiences...",
      skills: ["Figma", "Adobe Creative Suite", "User Research"],
      matchScore: 87,
      companyLogo: "/placeholder.svg?height=40&width=40",
      companyRating: 4.6,
      companyReviews: 89,
      verified: true,
      urgent: true,
      remote: false,
      benefits: ["Creative Environment", "Flexible Hours", "Design Tools"],
    },
    {
      id: "3",
      title: "Full Stack Developer",
      company: "StartupHub ET",
      location: "Addis Ababa",
      salary: "40,000 - 60,000 ETB",
      type: "Full-time",
      experience: "2-5 years",
      posted: "3 days ago",
      description: "Build scalable web applications using modern technologies...",
      skills: ["Node.js", "React", "MongoDB"],
      matchScore: 85,
      companyLogo: "/placeholder.svg?height=40&width=40",
      companyRating: 4.5,
      companyReviews: 45,
      verified: true,
      urgent: false,
      remote: true,
      benefits: ["Startup Equity", "Learning Budget", "Flexible Schedule"],
    },
  ]

  // Mock data for AI recommendations
  const aiRecommendations = [
    {
      type: "skill",
      title: "Learn Next.js",
      description: "Based on your React skills, learning Next.js could increase your job matches by 23%",
      action: "Start Learning",
      priority: "high",
    },
    {
      type: "profile",
      title: "Add Portfolio Projects",
      description: "Profiles with 3+ projects get 40% more interview requests",
      action: "Add Projects",
      priority: "medium",
    },
    {
      type: "application",
      title: "Apply to TechCorp",
      description: "Your profile matches 92% with their Senior Frontend role",
      action: "Apply Now",
      priority: "high",
    },
  ]

  // Mock credential data
  const credentials = [
    {
      id: "1",
      type: "degree",
      title: "Bachelor of Computer Science",
      institution: "Addis Ababa University",
      status: "verified",
      date: "2020",
      blockchainHash: "0x1a2b3c4d...",
    },
    {
      id: "2",
      type: "certificate",
      title: "React Developer Certification",
      institution: "Meta",
      status: "pending",
      date: "2023",
      blockchainHash: null,
    },
    {
      id: "3",
      type: "experience",
      title: "Frontend Developer at LocalTech",
      institution: "LocalTech Solutions",
      status: "verified",
      date: "2021-2023",
      blockchainHash: "0x5e6f7g8h...",
    },
  ]

  const handleJobAction = (jobId: string, action: "save" | "apply" | "message") => {
    if (action === "save") {
      setSavedJobs((prev) => (prev.includes(jobId) ? prev.filter((id) => id !== jobId) : [...prev, jobId]))
    } else if (action === "apply") {
      setAppliedJobs((prev) => [...prev, jobId])
    } else if (action === "message") {
      const job = jobs.find((j) => j.id === jobId)
      if (job) {
        setMessagingRecipient({
          id: `employer_${jobId}`,
          name: job.company,
          role: "Employer",
          avatar: job.companyLogo,
          trustScore: job.companyRating,
          verified: job.verified,
          lastSeen: "Online now",
          responseTime: "Usually within 2 hours",
        })
        setIsMessagingOpen(true)
      }
    }
  }

  const filteredJobs = jobs.filter((job) => {
    const matchesSearch =
      job.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      job.company.toLowerCase().includes(searchQuery.toLowerCase()) ||
      job.skills.some((skill) => skill.toLowerCase().includes(searchQuery.toLowerCase()))

    const matchesLocation = !locationFilter || job.location.toLowerCase().includes(locationFilter.toLowerCase())
    const matchesType = !jobTypeFilter || job.type === jobTypeFilter
    const matchesExperience = !experienceFilter || job.experience.includes(experienceFilter)

    return matchesSearch && matchesLocation && matchesType && matchesExperience
  })

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-gradient-to-br from-blue-600 to-sky-500 rounded-lg flex items-center justify-center">
                  <Briefcase className="w-4 h-4 text-white" />
                </div>
                <span className="text-xl font-bold text-slate-800">Smartwork</span>
              </div>
            </div>

            <div className="flex items-center space-x-4">
              <Button variant="ghost" size="sm" className="relative">
                <Bell className="w-4 h-4" />
                <span className="absolute -top-1 -right-1 w-2 h-2 bg-red-500 rounded-full"></span>
              </Button>
              <Button variant="ghost" size="sm">
                <Settings className="w-4 h-4" />
              </Button>
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                  <User className="w-4 h-4 text-blue-600" />
                </div>
                <span className="text-sm font-medium text-slate-700">Abebe K.</span>
                <ChevronDown className="w-4 h-4 text-slate-400" />
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-4 lg:w-auto lg:grid-cols-4">
            <TabsTrigger value="discover" className="flex items-center space-x-2">
              <Search className="w-4 h-4" />
              <span>Job Discovery</span>
            </TabsTrigger>
            <TabsTrigger value="applications" className="flex items-center space-x-2">
              <FileText className="w-4 h-4" />
              <span>Applications</span>
            </TabsTrigger>
            <TabsTrigger value="credentials" className="flex items-center space-x-2">
              <Award className="w-4 h-4" />
              <span>Credentials</span>
            </TabsTrigger>
            <TabsTrigger value="profile" className="flex items-center space-x-2">
              <User className="w-4 h-4" />
              <span>Profile</span>
            </TabsTrigger>
          </TabsList>

          {/* Job Discovery Tab */}
          <TabsContent value="discover" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
              {/* Main Content */}
              <div className="lg:col-span-3 space-y-6">
                {/* Search and Filters */}
                <Card>
                  <CardContent className="p-6">
                    <div className="space-y-4">
                      <div className="flex flex-col sm:flex-row gap-4">
                        <div className="flex-1 relative">
                          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                          <Input
                            placeholder="Search jobs, companies, or skills..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="pl-10"
                          />
                        </div>
                        <Button
                          variant="outline"
                          onClick={() => setShowFilters(!showFilters)}
                          className="flex items-center space-x-2"
                        >
                          <Filter className="w-4 h-4" />
                          <span>Filters</span>
                        </Button>
                      </div>

                      {showFilters && (
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 p-4 bg-gray-50 rounded-lg">
                          <div>
                            <Label className="text-sm font-medium text-gray-700">Location</Label>
                            <Input
                              placeholder="City or region"
                              value={locationFilter}
                              onChange={(e) => setLocationFilter(e.target.value)}
                              className="mt-1"
                            />
                          </div>
                          <div>
                            <Label className="text-sm font-medium text-gray-700">Job Type</Label>
                            <Select value={jobTypeFilter} onValueChange={setJobTypeFilter}>
                              <SelectTrigger className="mt-1">
                                <SelectValue placeholder="Any type" />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="Any type">Any type</SelectItem>
                                <SelectItem value="Full-time">Full-time</SelectItem>
                                <SelectItem value="Part-time">Part-time</SelectItem>
                                <SelectItem value="Contract">Contract</SelectItem>
                                <SelectItem value="Freelance">Freelance</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>
                          <div>
                            <Label className="text-sm font-medium text-gray-700">Experience</Label>
                            <Select value={experienceFilter} onValueChange={setExperienceFilter}>
                              <SelectTrigger className="mt-1">
                                <SelectValue placeholder="Any level" />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="Any level">Any level</SelectItem>
                                <SelectItem value="Entry">Entry level</SelectItem>
                                <SelectItem value="2-4">2-4 years</SelectItem>
                                <SelectItem value="5+">5+ years</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>
                          <div>
                            <Label className="text-sm font-medium text-gray-700">
                              Min Salary: {salaryRange[0].toLocaleString()} ETB
                            </Label>
                            <Slider
                              value={salaryRange}
                              onValueChange={setSalaryRange}
                              max={100000}
                              min={20000}
                              step={5000}
                              className="mt-2"
                            />
                          </div>
                        </div>
                      )}
                    </div>
                  </CardContent>
                </Card>

                {/* Job Results */}
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <h2 className="text-lg font-semibold text-slate-800">{filteredJobs.length} Jobs Found</h2>
                    <Select defaultValue="relevance">
                      <SelectTrigger className="w-48">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="relevance">Sort by Relevance</SelectItem>
                        <SelectItem value="date">Sort by Date</SelectItem>
                        <SelectItem value="salary">Sort by Salary</SelectItem>
                        <SelectItem value="match">Sort by Match Score</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  {filteredJobs.map((job) => (
                    <Card key={job.id} className="hover:shadow-md transition-shadow">
                      <CardContent className="p-6">
                        <div className="flex justify-between items-start mb-4">
                          <div className="flex items-start space-x-4">
                            <img
                              src={job.companyLogo || "/placeholder.svg"}
                              alt={job.company}
                              className="w-12 h-12 rounded-lg object-cover"
                            />
                            <div>
                              <div className="flex items-center space-x-2 mb-1">
                                <h3 className="text-lg font-semibold text-slate-800">{job.title}</h3>
                                {job.urgent && (
                                  <Badge className="bg-red-100 text-red-700 text-xs">
                                    <Zap className="w-3 h-3 mr-1" />
                                    Urgent
                                  </Badge>
                                )}
                                {job.verified && (
                                  <Badge className="bg-green-100 text-green-700 text-xs">
                                    <CheckCircle className="w-3 h-3 mr-1" />
                                    Verified
                                  </Badge>
                                )}
                              </div>
                              <div className="flex items-center space-x-2 text-sm text-slate-600 mb-2">
                                <span className="font-medium">{job.company}</span>
                                <div className="flex items-center space-x-1">
                                  <Star className="w-3 h-3 text-yellow-500 fill-current" />
                                  <span>{job.companyRating}</span>
                                  <span>({job.companyReviews} reviews)</span>
                                </div>
                              </div>
                              <div className="flex items-center space-x-4 text-sm text-slate-600">
                                <div className="flex items-center space-x-1">
                                  <MapPin className="w-4 h-4" />
                                  <span>{job.location}</span>
                                  {job.remote && (
                                    <Badge variant="outline" className="text-xs">
                                      Remote
                                    </Badge>
                                  )}
                                </div>
                                <div className="flex items-center space-x-1">
                                  <DollarSign className="w-4 h-4" />
                                  <span>{job.salary}</span>
                                </div>
                                <div className="flex items-center space-x-1">
                                  <Clock className="w-4 h-4" />
                                  <span>{job.posted}</span>
                                </div>
                              </div>
                            </div>
                          </div>
                          <div className="text-right">
                            <div className="flex items-center space-x-2 mb-2">
                              <span className="text-sm font-medium text-slate-600">Match Score</span>
                              <div className="flex items-center space-x-2">
                                <Progress value={job.matchScore} className="w-16 h-2" />
                                <span className="text-sm font-bold text-green-600">{job.matchScore}%</span>
                              </div>
                            </div>
                          </div>
                        </div>

                        <p className="text-slate-600 mb-4 line-clamp-2">{job.description}</p>

                        <div className="flex flex-wrap gap-2 mb-4">
                          {job.skills.map((skill) => (
                            <Badge key={skill} variant="outline" className="text-xs">
                              {skill}
                            </Badge>
                          ))}
                        </div>

                        <div className="flex flex-wrap gap-2 mb-4">
                          {job.benefits.map((benefit) => (
                            <Badge key={benefit} className="bg-blue-50 text-blue-700 text-xs">
                              {benefit}
                            </Badge>
                          ))}
                        </div>

                        <div className="flex justify-between items-center">
                          <div className="flex items-center space-x-2">
                            <Badge variant="outline" className="text-xs">
                              {job.type}
                            </Badge>
                            <Badge variant="outline" className="text-xs">
                              {job.experience}
                            </Badge>
                          </div>
                          <div className="flex items-center space-x-2">
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => handleJobAction(job.id, "save")}
                              className={savedJobs.includes(job.id) ? "text-red-600 border-red-200" : ""}
                            >
                              <Heart className={`w-4 h-4 mr-2 ${savedJobs.includes(job.id) ? "fill-current" : ""}`} />
                              {savedJobs.includes(job.id) ? "Saved" : "Save"}
                            </Button>
                            <Button variant="outline" size="sm" onClick={() => handleJobAction(job.id, "message")}>
                              <MessageCircle className="w-4 h-4 mr-2" />
                              Message
                            </Button>
                            <Button
                              size="sm"
                              onClick={() => handleJobAction(job.id, "apply")}
                              disabled={appliedJobs.includes(job.id)}
                              className="bg-blue-600 hover:bg-blue-700 text-white"
                            >
                              {appliedJobs.includes(job.id) ? "Applied" : "Apply Now"}
                            </Button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>

              {/* Sidebar */}
              <div className="space-y-6">
                {/* AI Recommendations */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <Target className="w-5 h-5 text-blue-600" />
                      <span>AI Recommendations</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {aiRecommendations.map((rec, index) => (
                      <div key={index} className="p-3 bg-blue-50 rounded-lg">
                        <div className="flex items-start justify-between mb-2">
                          <h4 className="font-medium text-slate-800 text-sm">{rec.title}</h4>
                          <Badge
                            className={`text-xs ${
                              rec.priority === "high" ? "bg-red-100 text-red-700" : "bg-yellow-100 text-yellow-700"
                            }`}
                          >
                            {rec.priority}
                          </Badge>
                        </div>
                        <p className="text-xs text-slate-600 mb-3">{rec.description}</p>
                        <Button size="sm" className="w-full text-xs">
                          {rec.action}
                        </Button>
                      </div>
                    ))}
                  </CardContent>
                </Card>

                {/* Quick Stats */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <TrendingUp className="w-5 h-5 text-green-600" />
                      <span>Your Stats</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-slate-600">Profile Views</span>
                      <span className="font-semibold">127</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-slate-600">Applications</span>
                      <span className="font-semibold">{appliedJobs.length}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-slate-600">Saved Jobs</span>
                      <span className="font-semibold">{savedJobs.length}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-slate-600">Interview Requests</span>
                      <span className="font-semibold text-green-600">3</span>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </TabsContent>

          {/* Applications Tab */}
          <TabsContent value="applications" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>My Applications</CardTitle>
                <CardDescription>Track your job applications and their status</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {appliedJobs.length === 0 ? (
                    <div className="text-center py-8">
                      <FileText className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                      <h3 className="text-lg font-medium text-gray-900 mb-2">No applications yet</h3>
                      <p className="text-gray-600 mb-4">Start applying to jobs to see them here</p>
                      <Button onClick={() => setActiveTab("discover")}>Browse Jobs</Button>
                    </div>
                  ) : (
                    appliedJobs.map((jobId) => {
                      const job = jobs.find((j) => j.id === jobId)
                      if (!job) return null
                      return (
                        <div key={jobId} className="border rounded-lg p-4">
                          <div className="flex justify-between items-start mb-2">
                            <div>
                              <h3 className="font-semibold text-slate-800">{job.title}</h3>
                              <p className="text-slate-600">{job.company}</p>
                            </div>
                            <Badge className="bg-yellow-100 text-yellow-700">Under Review</Badge>
                          </div>
                          <div className="flex items-center space-x-4 text-sm text-slate-600">
                            <span>Applied 2 days ago</span>
                            <span>•</span>
                            <span>{job.location}</span>
                          </div>
                        </div>
                      )
                    })
                  )}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Credentials Tab */}
          <TabsContent value="credentials" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <Award className="w-5 h-5 text-blue-600" />
                      <span>My Credentials</span>
                    </CardTitle>
                    <CardDescription>
                      Your verified qualifications and experience stored securely on the blockchain
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {credentials.map((credential) => (
                      <div key={credential.id} className="border rounded-lg p-4">
                        <div className="flex justify-between items-start mb-2">
                          <div>
                            <h3 className="font-semibold text-slate-800">{credential.title}</h3>
                            <p className="text-slate-600">{credential.institution}</p>
                            <p className="text-sm text-slate-500">{credential.date}</p>
                          </div>
                          <div className="flex items-center space-x-2">
                            {credential.status === "verified" ? (
                              <Badge className="bg-green-100 text-green-700">
                                <CheckCircle className="w-3 h-3 mr-1" />
                                Verified
                              </Badge>
                            ) : (
                              <Badge className="bg-yellow-100 text-yellow-700">
                                <Clock className="w-3 h-3 mr-1" />
                                Pending
                              </Badge>
                            )}
                          </div>
                        </div>
                        {credential.blockchainHash && (
                          <div className="mt-2 p-2 bg-blue-50 rounded text-xs">
                            <span className="text-slate-600">Blockchain Hash: </span>
                            <span className="font-mono text-blue-600">{credential.blockchainHash}</span>
                          </div>
                        )}
                      </div>
                    ))}
                  </CardContent>
                </Card>
              </div>

              <div>
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <Upload className="w-5 h-5 text-blue-600" />
                      <span>Upload New</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <Button className="w-full bg-transparent" variant="outline">
                      <Upload className="w-4 h-4 mr-2" />
                      Upload Certificate
                    </Button>
                    <Button className="w-full bg-transparent" variant="outline">
                      <FileText className="w-4 h-4 mr-2" />
                      Add Experience
                    </Button>
                    <Button className="w-full bg-transparent" variant="outline">
                      <BookOpen className="w-4 h-4 mr-2" />
                      Add Education
                    </Button>
                  </CardContent>
                </Card>

                <Card className="mt-6">
                  <CardHeader>
                    <CardTitle className="text-sm">Verification Status</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span>Verified Credentials</span>
                        <span className="font-semibold text-green-600">2</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Pending Review</span>
                        <span className="font-semibold text-yellow-600">1</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Trust Score</span>
                        <span className="font-semibold text-blue-600">4.8/5</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </TabsContent>

          {/* Profile Tab */}
          <TabsContent value="profile" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2">
                <Card>
                  <CardHeader>
                    <CardTitle>Profile Information</CardTitle>
                    <CardDescription>Update your professional profile</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="flex items-center space-x-4">
                      <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center">
                        <User className="w-8 h-8 text-blue-600" />
                      </div>
                      <div>
                        <Button variant="outline" size="sm">
                          <Camera className="w-4 h-4 mr-2" />
                          Change Photo
                        </Button>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="firstName">First Name</Label>
                        <Input id="firstName" defaultValue="Abebe" />
                      </div>
                      <div>
                        <Label htmlFor="lastName">Last Name</Label>
                        <Input id="lastName" defaultValue="Kebede" />
                      </div>
                    </div>

                    <div>
                      <Label htmlFor="headline">Professional Headline</Label>
                      <Input id="headline" defaultValue="Senior Frontend Developer" />
                    </div>

                    <div>
                      <Label htmlFor="bio">Bio</Label>
                      <textarea
                        id="bio"
                        className="w-full p-3 border border-gray-300 rounded-md"
                        rows={4}
                        defaultValue="Passionate frontend developer with 5+ years of experience building modern web applications..."
                      />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="location">Location</Label>
                        <Input id="location" defaultValue="Addis Ababa, Ethiopia" />
                      </div>
                      <div>
                        <Label htmlFor="phone">Phone</Label>
                        <Input id="phone" defaultValue="+251 911 123 456" />
                      </div>
                    </div>

                    <div>
                      <Label htmlFor="email">Email</Label>
                      <Input id="email" defaultValue="abebe.kebede@example.com" disabled />
                    </div>

                    <Button className="w-full md:w-auto">
                      <Save className="w-4 h-4 mr-2" />
                      Save Changes
                    </Button>
                  </CardContent>
                </Card>
              </div>

              <div>
                <Card>
                  <CardHeader>
                    <CardTitle className="text-sm">Profile Strength</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div>
                        <div className="flex justify-between text-sm mb-1">
                          <span>Profile Completion</span>
                          <span>85%</span>
                        </div>
                        <Progress value={85} className="h-2" />
                      </div>
                      <div className="space-y-2 text-xs">
                        <div className="flex items-center space-x-2">
                          <CheckCircle className="w-3 h-3 text-green-500" />
                          <span>Profile photo added</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <CheckCircle className="w-3 h-3 text-green-500" />
                          <span>Contact info complete</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <AlertCircle className="w-3 h-3 text-yellow-500" />
                          <span>Add portfolio projects</span>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="mt-6">
                  <CardHeader>
                    <CardTitle className="text-sm">Quick Actions</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-2">
                    <Button variant="outline" size="sm" className="w-full justify-start bg-transparent">
                      <Globe className="w-4 h-4 mr-2" />
                      View Public Profile
                    </Button>
                    <Button variant="outline" size="sm" className="w-full justify-start bg-transparent">
                      <FileText className="w-4 h-4 mr-2" />
                      Download Resume
                    </Button>
                    <Button variant="outline" size="sm" className="w-full justify-start bg-transparent">
                      <Shield className="w-4 h-4 mr-2" />
                      Privacy Settings
                    </Button>
                  </CardContent>
                </Card>
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </div>

      {/* Messaging Interface */}
      {isMessagingOpen && messagingRecipient && (
        <MessagingInterface
          recipient={messagingRecipient}
          onClose={() => {
            setIsMessagingOpen(false)
            setMessagingRecipient(null)
          }}
        />
      )}
    </div>
  )
}
