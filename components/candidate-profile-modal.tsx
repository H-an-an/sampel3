"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  X,
  Star,
  CheckCircle,
  Download,
  ExternalLink,
  MessageCircle,
  UserCheck,
  Calendar,
  MapPin,
  Mail,
  Phone,
  Shield,
  FileText,
  Eye,
} from "lucide-react"

interface CandidateProfileModalProps {
  candidate: any
  onClose: () => void
  onHire: (candidate: any) => void
  onMessage: (candidate: any) => void
}

export function CandidateProfileModal({ candidate, onClose, onHire, onMessage }: CandidateProfileModalProps) {
  const [activeTab, setActiveTab] = useState("overview")

  // Mock data for detailed candidate info
  const candidateDetails = {
    ...candidate,
    avatar: "/placeholder.svg?height=120&width=120",
    bio: "Passionate frontend developer with 5+ years of experience building modern web applications. Specialized in React, TypeScript, and modern CSS frameworks. Strong advocate for clean code and user-centered design.",
    location: "Addis Ababa, Ethiopia",
    availability: "Available immediately",
    expectedSalary: "45,000 - 55,000 ETB",
    portfolio: "https://sarah-portfolio.dev",
    linkedin: "https://linkedin.com/in/sarah-tadesse",
    github: "https://github.com/sarah-dev",

    credentials: [
      {
        id: 1,
        type: "Education",
        title: "Bachelor of Computer Science",
        institution: "Addis Ababa University",
        year: "2019",
        status: "verified",
        blockchainHash: "0x1a2b3c4d5e6f7890abcdef",
      },
      {
        id: 2,
        type: "Certification",
        title: "React Developer Professional",
        institution: "Meta",
        year: "2023",
        status: "verified",
        blockchainHash: "0x2b3c4d5e6f7890abcdef12",
      },
      {
        id: 3,
        type: "Certification",
        title: "AWS Cloud Practitioner",
        institution: "Amazon Web Services",
        year: "2023",
        status: "pending",
        blockchainHash: null,
      },
    ],

    workHistory: [
      {
        id: 1,
        company: "TechStart Ethiopia",
        position: "Frontend Developer",
        duration: "2021 - 2023",
        description: "Led frontend development for 3 major web applications, improved user engagement by 40%",
        rating: 4.8,
        review: "Excellent developer with strong technical skills and great communication.",
      },
      {
        id: 2,
        company: "Digital Solutions Ltd",
        position: "Junior Developer",
        duration: "2019 - 2021",
        description: "Developed responsive web interfaces, collaborated with design team on UX improvements",
        rating: 4.6,
        review: "Very reliable and quick learner. Always delivered quality work on time.",
      },
    ],

    projects: [
      {
        id: 1,
        title: "E-commerce Platform",
        description: "Full-stack e-commerce solution with React and Node.js",
        technologies: ["React", "Node.js", "MongoDB", "Stripe"],
        link: "https://demo-ecommerce.dev",
      },
      {
        id: 2,
        title: "Task Management App",
        description: "Collaborative task management tool with real-time updates",
        technologies: ["React", "TypeScript", "Socket.io", "PostgreSQL"],
        link: "https://taskmanager-demo.dev",
      },
    ],

    ratings: {
      overall: 4.7,
      technical: 4.8,
      communication: 4.6,
      reliability: 4.9,
      totalReviews: 12,
    },
  }

  const getTrustScoreColor = (score: number) => {
    if (score >= 90) return "text-green-600"
    if (score >= 80) return "text-blue-600"
    if (score >= 70) return "text-yellow-600"
    return "text-red-600"
  }

  const getCredentialStatusBadge = (status: string) => {
    switch (status) {
      case "verified":
        return (
          <Badge className="bg-green-100 text-green-700">
            <CheckCircle className="w-3 h-3 mr-1" />
            Verified
          </Badge>
        )
      case "pending":
        return (
          <Badge className="bg-yellow-100 text-yellow-700">
            <Calendar className="w-3 h-3 mr-1" />
            Pending
          </Badge>
        )
      default:
        return null
    }
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <Card className="w-full max-w-6xl h-[90vh] flex flex-col border-0 shadow-2xl">
        {/* Header */}
        <CardHeader className="border-b border-gray-200 bg-white">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <img
                src={candidateDetails.avatar || "/placeholder.svg"}
                alt={candidateDetails.candidateName}
                className="w-16 h-16 rounded-2xl object-cover"
              />
              <div>
                <div className="flex items-center space-x-2 mb-1">
                  <h2 className="text-2xl font-bold text-slate-800">{candidateDetails.candidateName}</h2>
                  {candidateDetails.verified && (
                    <Badge className="bg-green-100 text-green-700">
                      <CheckCircle className="w-4 h-4 mr-1" />
                      Verified
                    </Badge>
                  )}
                </div>
                <p className="text-slate-600 mb-1">Applied for: {candidateDetails.jobTitle}</p>
                <div className="flex items-center space-x-4 text-sm text-slate-500">
                  <span className="flex items-center">
                    <MapPin className="w-4 h-4 mr-1" />
                    {candidateDetails.location}
                  </span>
                  <span className="flex items-center">
                    <Mail className="w-4 h-4 mr-1" />
                    {candidateDetails.email}
                  </span>
                  <span className="flex items-center">
                    <Phone className="w-4 h-4 mr-1" />
                    {candidateDetails.phone}
                  </span>
                </div>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <div className="text-right">
                <div className={`text-3xl font-bold ${getTrustScoreColor(candidateDetails.trustScore)}`}>
                  {(candidateDetails.trustScore / 20).toFixed(1)}
                </div>
                <p className="text-sm text-slate-500">Trust Score</p>
              </div>
              <div className="text-right">
                <div className="text-3xl font-bold text-blue-600">{candidateDetails.matchPercentage}%</div>
                <p className="text-sm text-slate-500">Match</p>
              </div>
              <Button variant="ghost" size="sm" onClick={onClose} className="hover:bg-red-50 hover:text-red-600">
                <X className="w-5 h-5" />
              </Button>
            </div>
          </div>
        </CardHeader>

        {/* Content */}
        <CardContent className="flex-1 overflow-hidden p-0">
          <Tabs value={activeTab} onValueChange={setActiveTab} className="h-full flex flex-col">
            <TabsList className="grid w-full grid-cols-5 rounded-none border-b">
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="credentials">Credentials</TabsTrigger>
              <TabsTrigger value="experience">Experience</TabsTrigger>
              <TabsTrigger value="projects">Projects</TabsTrigger>
              <TabsTrigger value="reviews">Reviews</TabsTrigger>
            </TabsList>

            <div className="flex-1 overflow-y-auto">
              {/* Overview Tab */}
              <TabsContent value="overview" className="p-6 space-y-6">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                  <div className="lg:col-span-2 space-y-6">
                    {/* Bio */}
                    <Card>
                      <CardHeader>
                        <CardTitle className="text-lg">About</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <p className="text-slate-600 leading-relaxed">{candidateDetails.bio}</p>
                      </CardContent>
                    </Card>

                    {/* Skills */}
                    <Card>
                      <CardHeader>
                        <CardTitle className="text-lg">Skills & Expertise</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="flex flex-wrap gap-2">
                          {candidateDetails.skills.map((skill: string, index: number) => (
                            <Badge key={index} variant="secondary" className="bg-blue-50 text-blue-700">
                              {skill}
                            </Badge>
                          ))}
                        </div>
                      </CardContent>
                    </Card>

                    {/* Resume/CV Viewer */}
                    <Card>
                      <CardHeader>
                        <CardTitle className="text-lg flex items-center justify-between">
                          Resume / CV
                          <div className="flex space-x-2">
                            <Button variant="outline" size="sm">
                              <Eye className="w-4 h-4 mr-2" />
                              View
                            </Button>
                            <Button variant="outline" size="sm">
                              <Download className="w-4 h-4 mr-2" />
                              Download
                            </Button>
                          </div>
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="bg-gray-50 p-4 rounded-lg text-center">
                          <FileText className="w-12 h-12 text-gray-400 mx-auto mb-2" />
                          <p className="text-sm text-slate-600">CV_Sarah_Tadesse_2024.pdf</p>
                          <p className="text-xs text-slate-500">Last updated: Jan 15, 2024</p>
                        </div>
                      </CardContent>
                    </Card>
                  </div>

                  <div className="space-y-6">
                    {/* Quick Info */}
                    <Card>
                      <CardHeader>
                        <CardTitle className="text-lg">Quick Info</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-3">
                        <div className="flex justify-between">
                          <span className="text-slate-600">Experience</span>
                          <span className="font-medium">{candidateDetails.experience}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-slate-600">Availability</span>
                          <span className="font-medium text-green-600">{candidateDetails.availability}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-slate-600">Expected Salary</span>
                          <span className="font-medium">{candidateDetails.expectedSalary}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-slate-600">Applied</span>
                          <span className="font-medium">{candidateDetails.appliedDate}</span>
                        </div>
                      </CardContent>
                    </Card>

                    {/* Links */}
                    <Card>
                      <CardHeader>
                        <CardTitle className="text-lg">Links</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-2">
                        <Button variant="outline" size="sm" className="w-full justify-start bg-transparent">
                          <ExternalLink className="w-4 h-4 mr-2" />
                          Portfolio
                        </Button>
                        <Button variant="outline" size="sm" className="w-full justify-start bg-transparent">
                          <ExternalLink className="w-4 h-4 mr-2" />
                          LinkedIn
                        </Button>
                        <Button variant="outline" size="sm" className="w-full justify-start bg-transparent">
                          <ExternalLink className="w-4 h-4 mr-2" />
                          GitHub
                        </Button>
                      </CardContent>
                    </Card>

                    {/* Rating Summary */}
                    <Card>
                      <CardHeader>
                        <CardTitle className="text-lg">Rating Summary</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-3">
                        <div className="flex items-center justify-between">
                          <span className="text-slate-600">Overall</span>
                          <div className="flex items-center space-x-2">
                            <div className="flex">
                              {[...Array(5)].map((_, i) => (
                                <Star
                                  key={i}
                                  className={`w-4 h-4 ${
                                    i < Math.floor(candidateDetails.ratings.overall)
                                      ? "text-yellow-400 fill-current"
                                      : "text-gray-300"
                                  }`}
                                />
                              ))}
                            </div>
                            <span className="font-medium">{candidateDetails.ratings.overall}</span>
                          </div>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-slate-600">Technical Skills</span>
                          <span className="font-medium">{candidateDetails.ratings.technical}/5</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-slate-600">Communication</span>
                          <span className="font-medium">{candidateDetails.ratings.communication}/5</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-slate-600">Reliability</span>
                          <span className="font-medium">{candidateDetails.ratings.reliability}/5</span>
                        </div>
                        <div className="text-xs text-slate-500 text-center pt-2 border-t">
                          Based on {candidateDetails.ratings.totalReviews} reviews
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </div>
              </TabsContent>

              {/* Credentials Tab */}
              <TabsContent value="credentials" className="p-6">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-semibold">Verified Credentials</h3>
                    <Badge className="bg-blue-100 text-blue-700">
                      <Shield className="w-4 h-4 mr-1" />
                      Blockchain Secured
                    </Badge>
                  </div>

                  {candidateDetails.credentials.map((credential: any) => (
                    <Card key={credential.id}>
                      <CardContent className="p-4">
                        <div className="flex justify-between items-start mb-3">
                          <div>
                            <h4 className="font-semibold text-slate-800">{credential.title}</h4>
                            <p className="text-slate-600">{credential.institution}</p>
                            <p className="text-sm text-slate-500">{credential.year}</p>
                          </div>
                          <div className="flex items-center space-x-2">
                            {getCredentialStatusBadge(credential.status)}
                            <Badge variant="outline" className="text-xs">
                              {credential.type}
                            </Badge>
                          </div>
                        </div>

                        {credential.blockchainHash && (
                          <div className="bg-green-50 p-3 rounded-lg">
                            <div className="flex items-center justify-between">
                              <div className="flex items-center space-x-2">
                                <Shield className="w-4 h-4 text-green-600" />
                                <span className="text-sm font-medium text-green-800">Blockchain Verified</span>
                              </div>
                              <Button variant="outline" size="sm" className="bg-transparent">
                                <ExternalLink className="w-4 h-4 mr-2" />
                                View
                              </Button>
                            </div>
                            <p className="text-xs font-mono text-green-700 mt-2">{credential.blockchainHash}</p>
                          </div>
                        )}
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </TabsContent>

              {/* Experience Tab */}
              <TabsContent value="experience" className="p-6">
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold">Work History</h3>

                  {candidateDetails.workHistory.map((work: any) => (
                    <Card key={work.id}>
                      <CardContent className="p-4">
                        <div className="flex justify-between items-start mb-3">
                          <div>
                            <h4 className="font-semibold text-slate-800">{work.position}</h4>
                            <p className="text-slate-600">{work.company}</p>
                            <p className="text-sm text-slate-500">{work.duration}</p>
                          </div>
                          <div className="flex items-center space-x-1">
                            <Star className="w-4 h-4 text-yellow-400 fill-current" />
                            <span className="font-medium">{work.rating}</span>
                          </div>
                        </div>

                        <p className="text-slate-600 mb-3">{work.description}</p>

                        <div className="bg-blue-50 p-3 rounded-lg">
                          <p className="text-sm text-blue-800 italic">"{work.review}"</p>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </TabsContent>

              {/* Projects Tab */}
              <TabsContent value="projects" className="p-6">
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold">Portfolio Projects</h3>

                  {candidateDetails.projects.map((project: any) => (
                    <Card key={project.id}>
                      <CardContent className="p-4">
                        <div className="flex justify-between items-start mb-3">
                          <div>
                            <h4 className="font-semibold text-slate-800">{project.title}</h4>
                            <p className="text-slate-600 mb-2">{project.description}</p>
                          </div>
                          <Button variant="outline" size="sm">
                            <ExternalLink className="w-4 h-4 mr-2" />
                            View Live
                          </Button>
                        </div>

                        <div className="flex flex-wrap gap-2">
                          {project.technologies.map((tech: string, index: number) => (
                            <Badge key={index} variant="outline" className="text-xs">
                              {tech}
                            </Badge>
                          ))}
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </TabsContent>

              {/* Reviews Tab */}
              <TabsContent value="reviews" className="p-6">
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold">Reviews from Previous Employers</h3>

                  {candidateDetails.workHistory.map((work: any) => (
                    <Card key={work.id}>
                      <CardContent className="p-4">
                        <div className="flex justify-between items-start mb-3">
                          <div>
                            <h4 className="font-semibold text-slate-800">{work.company}</h4>
                            <p className="text-slate-600">{work.position}</p>
                          </div>
                          <div className="flex items-center space-x-1">
                            {[...Array(5)].map((_, i) => (
                              <Star
                                key={i}
                                className={`w-4 h-4 ${
                                  i < Math.floor(work.rating) ? "text-yellow-400 fill-current" : "text-gray-300"
                                }`}
                              />
                            ))}
                            <span className="ml-2 font-medium">{work.rating}</span>
                          </div>
                        </div>

                        <p className="text-slate-600 italic">"{work.review}"</p>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </TabsContent>
            </div>
          </Tabs>
        </CardContent>

        {/* Footer Actions */}
        <div className="border-t border-gray-200 p-6 bg-white">
          <div className="flex justify-between items-center">
            <div className="flex space-x-2">
              <Button variant="outline" onClick={() => onMessage(candidateDetails)}>
                <MessageCircle className="w-4 h-4 mr-2" />
                Message Candidate
              </Button>
              <Button variant="outline" className="text-red-600 border-red-200 hover:bg-red-50 bg-transparent">
                Send Rejection
              </Button>
            </div>
            <Button onClick={() => onHire(candidateDetails)} className="bg-green-600 hover:bg-green-700 text-white">
              <UserCheck className="w-4 h-4 mr-2" />
              Hire Candidate
            </Button>
          </div>
        </div>
      </Card>
    </div>
  )
}
