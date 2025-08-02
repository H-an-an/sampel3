"use client"

import { useState } from "react"
import { DashboardLayout } from "@/components/dashboard-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  GraduationCap,
  CheckCircle,
  Clock,
  XCircle,
  Eye,
  Download,
  Award,
  BarChart3,
  Calendar,
  Users,
  Shield,
  ExternalLink,
} from "lucide-react"

export default function InstitutionDashboard() {
  const [pendingRequests] = useState([
    {
      id: 1,
      studentName: "Abebe Kebede",
      credentialType: "Computer Science Degree",
      submittedDate: "2024-01-20",
      faydaSubId: "FD-ETH-2024-001234",
      documentUrl: "/documents/degree-001.pdf",
      status: "pending",
    },
    {
      id: 2,
      studentName: "Sarah Tadesse",
      credentialType: "Software Engineering Certificate",
      submittedDate: "2024-01-18",
      faydaSubId: "FD-ETH-2024-001235",
      documentUrl: "/documents/cert-002.pdf",
      status: "pending",
    },
    {
      id: 3,
      studentName: "Daniel Haile",
      credentialType: "Data Science Diploma",
      submittedDate: "2024-01-15",
      faydaSubId: "FD-ETH-2024-001236",
      documentUrl: "/documents/diploma-003.pdf",
      status: "pending",
    },
  ])

  const [verifiedCredentials] = useState([
    {
      id: 1,
      studentName: "Meron Bekele",
      credentialType: "Computer Science Degree",
      verifiedDate: "2024-01-10",
      faydaSubId: "FD-ETH-2024-001230",
      blockchainHash: "0x1a2b3c4d5e6f...",
      status: "verified",
    },
    {
      id: 2,
      studentName: "Yohannes Tesfaye",
      credentialType: "Information Systems Certificate",
      verifiedDate: "2024-01-08",
      faydaSubId: "FD-ETH-2024-001231",
      blockchainHash: "0x2b3c4d5e6f7a...",
      status: "verified",
    },
  ])

  const [stats] = useState({
    totalVerifications: 156,
    thisMonth: 23,
    pendingReview: pendingRequests.length,
    averageProcessingTime: "2.3 days",
  })

  const handleVerifyCredential = (requestId: number, action: "approve" | "reject") => {
    // Simulate eSignet signing process
    alert(`${action === "approve" ? "Approving" : "Rejecting"} credential with eSignet digital signature...`)
  }

  const getStatusBadge = (status: string) => {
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

  return (
    <DashboardLayout userRole="institution" userName="Addis Ababa University">
      <div className="space-y-6">
        {/* Institution Header */}
        <Card className="border-0 shadow-md bg-gradient-to-r from-blue-50 to-sky-50">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-blue-100 rounded-2xl flex items-center justify-center">
                  <GraduationCap className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <h2 className="text-xl font-semibold text-slate-800">Addis Ababa University</h2>
                  <p className="text-slate-600">Computer Science & Engineering Faculty</p>
                </div>
              </div>
              <Badge className="bg-green-100 text-green-700">
                <Shield className="w-3 h-3 mr-1" />
                Verified Institution
              </Badge>
            </div>
          </CardContent>
        </Card>

        {/* Overview Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Card className="border-0 shadow-md hover:shadow-lg transition-shadow">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-slate-600">Total Verifications</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-blue-600">{stats.totalVerifications}</div>
              <p className="text-sm text-slate-500">All time</p>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-md hover:shadow-lg transition-shadow">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-slate-600">This Month</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-green-600">{stats.thisMonth}</div>
              <p className="text-sm text-slate-500">Verifications</p>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-md hover:shadow-lg transition-shadow">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-slate-600">Pending Review</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-yellow-600">{stats.pendingReview}</div>
              <p className="text-sm text-slate-500">Awaiting action</p>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-md hover:shadow-lg transition-shadow">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-slate-600">Avg Processing</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-blue-600">{stats.averageProcessingTime}</div>
              <p className="text-sm text-slate-500">Processing time</p>
            </CardContent>
          </Card>
        </div>

        {/* Main Content Tabs */}
        <Tabs defaultValue="pending" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="pending">Pending Requests</TabsTrigger>
            <TabsTrigger value="verified">Verified Credentials</TabsTrigger>
            <TabsTrigger value="analytics">Analytics</TabsTrigger>
            <TabsTrigger value="blockchain">Blockchain Records</TabsTrigger>
          </TabsList>

          {/* Pending Requests Tab */}
          <TabsContent value="pending" className="space-y-6">
            <Card className="border-0 shadow-md">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Clock className="w-5 h-5 mr-2 text-yellow-600" />
                  Credential Verification Requests
                </CardTitle>
                <CardDescription>Review and verify student credential requests using eSignet</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {pendingRequests.map((request) => (
                    <div
                      key={request.id}
                      className="border border-gray-200 rounded-2xl p-6 hover:shadow-md transition-shadow"
                    >
                      <div className="flex justify-between items-start mb-4">
                        <div className="flex-1">
                          <div className="flex items-center space-x-2 mb-2">
                            <h3 className="text-lg font-semibold text-slate-800">{request.studentName}</h3>
                            {getStatusBadge(request.status)}
                          </div>
                          <p className="text-slate-600 mb-2">{request.credentialType}</p>
                          <div className="flex items-center space-x-4 text-sm text-slate-500">
                            <span className="flex items-center">
                              <Calendar className="w-4 h-4 mr-1" />
                              Submitted: {request.submittedDate}
                            </span>
                            <span className="flex items-center font-mono text-xs">
                              <Shield className="w-4 h-4 mr-1" />
                              {request.faydaSubId}
                            </span>
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center justify-between">
                        <div className="flex space-x-2">
                          <Button variant="outline" size="sm">
                            <Eye className="w-4 h-4 mr-2" />
                            View Document
                          </Button>
                          <Button variant="outline" size="sm">
                            <Download className="w-4 h-4 mr-2" />
                            Download
                          </Button>
                        </div>
                        <div className="flex space-x-2">
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handleVerifyCredential(request.id, "reject")}
                            className="border-red-200 text-red-600 hover:bg-red-50"
                          >
                            <XCircle className="w-4 h-4 mr-2" />
                            Reject
                          </Button>
                          <Button
                            size="sm"
                            onClick={() => handleVerifyCredential(request.id, "approve")}
                            className="bg-green-600 hover:bg-green-700 text-white"
                          >
                            <CheckCircle className="w-4 h-4 mr-2" />
                            Verify with eSignet
                          </Button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Verified Credentials Tab */}
          <TabsContent value="verified" className="space-y-6">
            <Card className="border-0 shadow-md">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <CheckCircle className="w-5 h-5 mr-2 text-green-600" />
                  Verified Credentials
                </CardTitle>
                <CardDescription>View all successfully verified credentials with blockchain records</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {verifiedCredentials.map((credential) => (
                    <div key={credential.id} className="border border-gray-200 rounded-2xl p-6">
                      <div className="flex justify-between items-start mb-4">
                        <div className="flex-1">
                          <div className="flex items-center space-x-2 mb-2">
                            <h3 className="text-lg font-semibold text-slate-800">{credential.studentName}</h3>
                            {getStatusBadge(credential.status)}
                          </div>
                          <p className="text-slate-600 mb-2">{credential.credentialType}</p>
                          <div className="flex items-center space-x-4 text-sm text-slate-500">
                            <span className="flex items-center">
                              <Calendar className="w-4 h-4 mr-1" />
                              Verified: {credential.verifiedDate}
                            </span>
                            <span className="flex items-center font-mono text-xs">
                              <Shield className="w-4 h-4 mr-1" />
                              {credential.faydaSubId}
                            </span>
                          </div>
                        </div>
                      </div>

                      <div className="bg-green-50 p-3 rounded-xl mb-4">
                        <div className="flex items-center space-x-2 mb-1">
                          <Award className="w-4 h-4 text-green-600" />
                          <span className="text-sm font-medium text-green-800">Blockchain Record</span>
                        </div>
                        <p className="text-xs font-mono text-green-700">{credential.blockchainHash}</p>
                      </div>

                      <div className="flex items-center justify-between">
                        <div className="text-sm text-slate-500">Stored on Hyperledger Fabric</div>
                        <div className="flex space-x-2">
                          <Button variant="outline" size="sm">
                            <ExternalLink className="w-4 h-4 mr-2" />
                            View on Blockchain
                          </Button>
                          <Button variant="outline" size="sm">
                            <Download className="w-4 h-4 mr-2" />
                            Export Record
                          </Button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Analytics Tab */}
          <TabsContent value="analytics" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card className="border-0 shadow-md">
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <BarChart3 className="w-5 h-5 mr-2 text-blue-600" />
                    Verifications by Year
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <span className="text-slate-600">2024</span>
                      <div className="flex items-center space-x-2">
                        <div className="w-32 bg-gray-200 rounded-full h-2">
                          <div className="bg-blue-600 h-2 rounded-full" style={{ width: "75%" }}></div>
                        </div>
                        <span className="text-sm font-medium">156</span>
                      </div>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-slate-600">2023</span>
                      <div className="flex items-center space-x-2">
                        <div className="w-32 bg-gray-200 rounded-full h-2">
                          <div className="bg-blue-600 h-2 rounded-full" style={{ width: "100%" }}></div>
                        </div>
                        <span className="text-sm font-medium">208</span>
                      </div>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-slate-600">2022</span>
                      <div className="flex items-center space-x-2">
                        <div className="w-32 bg-gray-200 rounded-full h-2">
                          <div className="bg-blue-600 h-2 rounded-full" style={{ width: "60%" }}></div>
                        </div>
                        <span className="text-sm font-medium">125</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-0 shadow-md">
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Users className="w-5 h-5 mr-2 text-green-600" />
                    Credentials by Type
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <span className="text-slate-600">Degrees</span>
                      <div className="flex items-center space-x-2">
                        <div className="w-32 bg-gray-200 rounded-full h-2">
                          <div className="bg-green-600 h-2 rounded-full" style={{ width: "80%" }}></div>
                        </div>
                        <span className="text-sm font-medium">124</span>
                      </div>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-slate-600">Certificates</span>
                      <div className="flex items-center space-x-2">
                        <div className="w-32 bg-gray-200 rounded-full h-2">
                          <div className="bg-green-600 h-2 rounded-full" style={{ width: "60%" }}></div>
                        </div>
                        <span className="text-sm font-medium">93</span>
                      </div>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-slate-600">Diplomas</span>
                      <div className="flex items-center space-x-2">
                        <div className="w-32 bg-gray-200 rounded-full h-2">
                          <div className="bg-green-600 h-2 rounded-full" style={{ width: "40%" }}></div>
                        </div>
                        <span className="text-sm font-medium">62</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            <Card className="border-0 shadow-md">
              <CardHeader>
                <CardTitle>Monthly Verification Trends</CardTitle>
                <CardDescription>Track verification volume and processing efficiency</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-center py-8">
                  <BarChart3 className="w-16 h-16 text-blue-600 mx-auto mb-4" />
                  <p className="text-slate-600">Detailed analytics charts would be displayed here</p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Blockchain Records Tab */}
          <TabsContent value="blockchain" className="space-y-6">
            <Card className="border-0 shadow-md">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Award className="w-5 h-5 mr-2 text-blue-600" />
                  Blockchain Integration
                </CardTitle>
                <CardDescription>Hyperledger Fabric integration for credential verification</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="bg-blue-50 p-6 rounded-2xl">
                    <h3 className="font-semibold text-slate-800 mb-3">Network Status</h3>
                    <div className="space-y-2">
                      <div className="flex justify-between">
                        <span className="text-slate-600">Network:</span>
                        <Badge className="bg-green-100 text-green-700">Connected</Badge>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-600">Block Height:</span>
                        <span className="font-mono text-sm">12,847</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-600">Peers:</span>
                        <span className="text-green-600">4/4 Active</span>
                      </div>
                    </div>
                  </div>

                  <div className="bg-green-50 p-6 rounded-2xl">
                    <h3 className="font-semibold text-slate-800 mb-3">Institution Stats</h3>
                    <div className="space-y-2">
                      <div className="flex justify-between">
                        <span className="text-slate-600">Total Records:</span>
                        <span className="font-semibold">489</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-600">This Month:</span>
                        <span className="font-semibold">23</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-600">Success Rate:</span>
                        <span className="text-green-600">99.8%</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-6">
                  <h3 className="font-semibold text-slate-800 mb-4">Recent Blockchain Transactions</h3>
                  <div className="space-y-3">
                    {verifiedCredentials.slice(0, 3).map((credential) => (
                      <div key={credential.id} className="border border-gray-200 rounded-xl p-4">
                        <div className="flex justify-between items-center">
                          <div>
                            <p className="font-medium text-slate-800">{credential.studentName}</p>
                            <p className="text-sm text-slate-600">{credential.credentialType}</p>
                          </div>
                          <div className="text-right">
                            <p className="text-xs font-mono text-slate-500">{credential.blockchainHash}</p>
                            <p className="text-xs text-slate-500">{credential.verifiedDate}</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </DashboardLayout>
  )
}
