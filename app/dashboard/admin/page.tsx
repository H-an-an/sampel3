"use client"

import { useState } from "react"
import { DashboardLayout } from "@/components/dashboard-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Input } from "@/components/ui/input"
import {
  Shield,
  AlertTriangle,
  Building2,
  GraduationCap,
  CheckCircle,
  Clock,
  XCircle,
  Eye,
  Ban,
  Flag,
  BarChart3,
  TrendingUp,
  Search,
  Filter,
  Download,
  FileText,
  Activity,
} from "lucide-react"

export default function AdminDashboard() {
  const [riskAlerts] = useState([
    {
      id: 1,
      type: "identity_shift",
      severity: "high",
      description: "Multiple accounts detected for same identity",
      affectedUser: "Abebe Kebede",
      faydaSubId: "FD-ETH-2024-001234",
      detectedDate: "2024-01-20",
      status: "pending",
    },
    {
      id: 2,
      type: "duplicate_credential",
      severity: "medium",
      description: "Same credential submitted to multiple institutions",
      affectedUser: "Sarah Tadesse",
      faydaSubId: "FD-ETH-2024-001235",
      detectedDate: "2024-01-18",
      status: "investigating",
    },
    {
      id: 3,
      type: "suspicious_employer",
      severity: "high",
      description: "Employer posting jobs without proper verification",
      affectedUser: "QuickHire Ltd",
      faydaSubId: "FD-ETH-2024-001236",
      detectedDate: "2024-01-15",
      status: "flagged",
    },
  ])

  const [pendingApprovals] = useState([
    {
      id: 1,
      type: "employer",
      companyName: "TechStart Ethiopia",
      registrationNumber: "REG-2024-001",
      submittedDate: "2024-01-19",
      status: "pending",
      documents: ["business_license.pdf", "tax_certificate.pdf"],
    },
    {
      id: 2,
      type: "institution",
      institutionName: "Bahir Dar Institute of Technology",
      registrationNumber: "INST-2024-002",
      submittedDate: "2024-01-17",
      status: "pending",
      documents: ["accreditation.pdf", "authorization.pdf"],
    },
  ])

  const [auditLogs] = useState([
    {
      id: 1,
      action: "credential_verified",
      user: "Addis Ababa University",
      target: "Computer Science Degree - Abebe Kebede",
      timestamp: "2024-01-20 14:30:00",
      blockchainHash: "0x1a2b3c4d5e6f...",
    },
    {
      id: 2,
      action: "employer_approved",
      user: "Admin System",
      target: "TechCorp Ethiopia",
      timestamp: "2024-01-20 10:15:00",
      blockchainHash: "0x2b3c4d5e6f7a...",
    },
    {
      id: 3,
      action: "contract_signed",
      user: "Smart Contract System",
      target: "Web Development Project",
      timestamp: "2024-01-19 16:45:00",
      blockchainHash: "0x3c4d5e6f7a8b...",
    },
  ])

  const [platformStats] = useState({
    totalUsers: 1247,
    activeJobs: 89,
    verifiedCredentials: 456,
    completedContracts: 234,
    riskAlerts: riskAlerts.length,
    pendingApprovals: pendingApprovals.length,
  })

  const getSeverityBadge = (severity: string) => {
    switch (severity) {
      case "high":
        return <Badge className="bg-red-100 text-red-700">High Risk</Badge>
      case "medium":
        return <Badge className="bg-yellow-100 text-yellow-700">Medium Risk</Badge>
      case "low":
        return <Badge className="bg-blue-100 text-blue-700">Low Risk</Badge>
      default:
        return null
    }
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "pending":
        return (
          <Badge className="bg-yellow-100 text-yellow-700">
            <Clock className="w-3 h-3 mr-1" />
            Pending
          </Badge>
        )
      case "approved":
        return (
          <Badge className="bg-green-100 text-green-700">
            <CheckCircle className="w-3 h-3 mr-1" />
            Approved
          </Badge>
        )
      case "flagged":
        return (
          <Badge className="bg-red-100 text-red-700">
            <Flag className="w-3 h-3 mr-1" />
            Flagged
          </Badge>
        )
      case "investigating":
        return (
          <Badge className="bg-blue-100 text-blue-700">
            <Eye className="w-3 h-3 mr-1" />
            Investigating
          </Badge>
        )
      default:
        return null
    }
  }

  const handleApproval = (id: number, action: "approve" | "reject") => {
    alert(`${action === "approve" ? "Approving" : "Rejecting"} application...`)
  }

  const handleRiskAction = (id: number, action: "flag" | "approve" | "ban") => {
    alert(`${action} action taken on risk alert...`)
  }

  return (
    <DashboardLayout userRole="admin" userName="System Administrator">
      <div className="space-y-6">
        {/* Admin Header */}
        <Card className="border-0 shadow-md bg-gradient-to-r from-red-50 to-orange-50">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-red-100 rounded-2xl flex items-center justify-center">
                  <Shield className="w-6 h-6 text-red-600" />
                </div>
                <div>
                  <h2 className="text-xl font-semibold text-slate-800">System Administration</h2>
                  <p className="text-slate-600">Platform monitoring and risk management</p>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <Badge className="bg-green-100 text-green-700">
                  <Activity className="w-3 h-3 mr-1" />
                  System Healthy
                </Badge>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Overview Cards */}
        <div className="grid grid-cols-1 md:grid-cols-6 gap-4">
          <Card className="border-0 shadow-md hover:shadow-lg transition-shadow">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-slate-600">Total Users</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-blue-600">{platformStats.totalUsers}</div>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-md hover:shadow-lg transition-shadow">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-slate-600">Active Jobs</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600">{platformStats.activeJobs}</div>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-md hover:shadow-lg transition-shadow">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-slate-600">Verified Credentials</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-blue-600">{platformStats.verifiedCredentials}</div>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-md hover:shadow-lg transition-shadow">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-slate-600">Completed Contracts</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600">{platformStats.completedContracts}</div>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-md hover:shadow-lg transition-shadow border-red-200">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-red-600">Risk Alerts</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-red-600">{platformStats.riskAlerts}</div>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-md hover:shadow-lg transition-shadow border-yellow-200">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-yellow-600">Pending Approvals</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-yellow-600">{platformStats.pendingApprovals}</div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content Tabs */}
        <Tabs defaultValue="risk" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="risk">Risk & Fraud</TabsTrigger>
            <TabsTrigger value="approvals">Approvals</TabsTrigger>
            <TabsTrigger value="audit">Audit Logs</TabsTrigger>
            <TabsTrigger value="analytics">Analytics</TabsTrigger>
          </TabsList>

          {/* Risk & Fraud Tab */}
          <TabsContent value="risk" className="space-y-6">
            <Card className="border-0 shadow-md">
              <CardHeader>
                <div className="flex justify-between items-center">
                  <div>
                    <CardTitle className="flex items-center">
                      <AlertTriangle className="w-5 h-5 mr-2 text-red-600" />
                      Fraud Detection & Risk Monitoring
                    </CardTitle>
                    <CardDescription>AI-powered fraud detection and risk assessment alerts</CardDescription>
                  </div>
                  <div className="flex space-x-2">
                    <Button variant="outline" size="sm">
                      <Filter className="w-4 h-4 mr-2" />
                      Filter
                    </Button>
                    <Button variant="outline" size="sm">
                      <Download className="w-4 h-4 mr-2" />
                      Export
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {riskAlerts.map((alert) => (
                    <div key={alert.id} className="border border-red-200 rounded-2xl p-6 bg-red-50">
                      <div className="flex justify-between items-start mb-4">
                        <div className="flex-1">
                          <div className="flex items-center space-x-2 mb-2">
                            <h3 className="text-lg font-semibold text-slate-800">{alert.description}</h3>
                            {getSeverityBadge(alert.severity)}
                          </div>
                          <p className="text-slate-600 mb-2">Affected User: {alert.affectedUser}</p>
                          <div className="flex items-center space-x-4 text-sm text-slate-500">
                            <span className="flex items-center font-mono">
                              <Shield className="w-4 h-4 mr-1" />
                              {alert.faydaSubId}
                            </span>
                            <span>Detected: {alert.detectedDate}</span>
                            <span>Type: {alert.type.replace("_", " ")}</span>
                          </div>
                        </div>
                        <div className="flex items-center space-x-2">{getStatusBadge(alert.status)}</div>
                      </div>

                      <div className="flex items-center justify-between">
                        <div className="text-sm text-slate-600">Requires immediate attention and investigation</div>
                        <div className="flex space-x-2">
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handleRiskAction(alert.id, "approve")}
                            className="border-green-200 text-green-600 hover:bg-green-50"
                          >
                            <CheckCircle className="w-4 h-4 mr-2" />
                            Approve
                          </Button>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handleRiskAction(alert.id, "flag")}
                            className="border-yellow-200 text-yellow-600 hover:bg-yellow-50"
                          >
                            <Flag className="w-4 h-4 mr-2" />
                            Flag
                          </Button>
                          <Button
                            size="sm"
                            onClick={() => handleRiskAction(alert.id, "ban")}
                            className="bg-red-600 hover:bg-red-700 text-white"
                          >
                            <Ban className="w-4 h-4 mr-2" />
                            Ban User
                          </Button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Approvals Tab */}
          <TabsContent value="approvals" className="space-y-6">
            <Card className="border-0 shadow-md">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Clock className="w-5 h-5 mr-2 text-yellow-600" />
                  Pending Approvals
                </CardTitle>
                <CardDescription>Review and approve employer and institution registrations</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {pendingApprovals.map((approval) => (
                    <div
                      key={approval.id}
                      className="border border-gray-200 rounded-2xl p-6 hover:shadow-md transition-shadow"
                    >
                      <div className="flex justify-between items-start mb-4">
                        <div className="flex-1">
                          <div className="flex items-center space-x-2 mb-2">
                            <div className="w-8 h-8 bg-blue-100 rounded-xl flex items-center justify-center">
                              {approval.type === "employer" ? (
                                <Building2 className="w-4 h-4 text-blue-600" />
                              ) : (
                                <GraduationCap className="w-4 h-4 text-blue-600" />
                              )}
                            </div>
                            <h3 className="text-lg font-semibold text-slate-800">
                              {approval.type === "employer" ? approval.companyName : approval.institutionName}
                            </h3>
                            {getStatusBadge(approval.status)}
                          </div>
                          <p className="text-slate-600 mb-2">Registration: {approval.registrationNumber}</p>
                          <div className="flex items-center space-x-4 text-sm text-slate-500">
                            <span>Submitted: {approval.submittedDate}</span>
                            <span>Type: {approval.type}</span>
                            <span>{approval.documents.length} documents</span>
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center justify-between">
                        <div className="flex flex-wrap gap-2">
                          {approval.documents.map((doc, index) => (
                            <Badge key={index} variant="secondary" className="bg-blue-50 text-blue-700">
                              <FileText className="w-3 h-3 mr-1" />
                              {doc}
                            </Badge>
                          ))}
                        </div>
                        <div className="flex space-x-2">
                          <Button variant="outline" size="sm">
                            <Eye className="w-4 h-4 mr-2" />
                            Review Documents
                          </Button>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handleApproval(approval.id, "reject")}
                            className="border-red-200 text-red-600 hover:bg-red-50"
                          >
                            <XCircle className="w-4 h-4 mr-2" />
                            Reject
                          </Button>
                          <Button
                            size="sm"
                            onClick={() => handleApproval(approval.id, "approve")}
                            className="bg-green-600 hover:bg-green-700 text-white"
                          >
                            <CheckCircle className="w-4 h-4 mr-2" />
                            Approve
                          </Button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Audit Logs Tab */}
          <TabsContent value="audit" className="space-y-6">
            <Card className="border-0 shadow-md">
              <CardHeader>
                <div className="flex justify-between items-center">
                  <div>
                    <CardTitle className="flex items-center">
                      <FileText className="w-5 h-5 mr-2 text-blue-600" />
                      Audit Logs & Blockchain Traces
                    </CardTitle>
                    <CardDescription>Complete audit trail of all platform activities</CardDescription>
                  </div>
                  <div className="flex space-x-2">
                    <Input placeholder="Search logs..." className="w-64" />
                    <Button variant="outline" size="sm">
                      <Search className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {auditLogs.map((log) => (
                    <div key={log.id} className="border border-gray-200 rounded-xl p-4">
                      <div className="flex justify-between items-start">
                        <div className="flex-1">
                          <div className="flex items-center space-x-2 mb-1">
                            <Badge variant="secondary" className="bg-blue-50 text-blue-700">
                              {log.action.replace("_", " ")}
                            </Badge>
                            <span className="text-sm text-slate-600">by {log.user}</span>
                          </div>
                          <p className="text-slate-800 font-medium">{log.target}</p>
                          <div className="flex items-center space-x-4 text-xs text-slate-500 mt-2">
                            <span>{log.timestamp}</span>
                            <span className="font-mono">{log.blockchainHash}</span>
                          </div>
                        </div>
                        <Button variant="outline" size="sm">
                          <Eye className="w-4 h-4 mr-2" />
                          Details
                        </Button>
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
                    <TrendingUp className="w-5 h-5 mr-2 text-green-600" />
                    Employment Trends
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <span className="text-slate-600">Technology Sector</span>
                      <div className="flex items-center space-x-2">
                        <div className="w-32 bg-gray-200 rounded-full h-2">
                          <div className="bg-green-600 h-2 rounded-full" style={{ width: "85%" }}></div>
                        </div>
                        <span className="text-sm font-medium">85%</span>
                      </div>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-slate-600">Healthcare</span>
                      <div className="flex items-center space-x-2">
                        <div className="w-32 bg-gray-200 rounded-full h-2">
                          <div className="bg-green-600 h-2 rounded-full" style={{ width: "70%" }}></div>
                        </div>
                        <span className="text-sm font-medium">70%</span>
                      </div>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-slate-600">Education</span>
                      <div className="flex items-center space-x-2">
                        <div className="w-32 bg-gray-200 rounded-full h-2">
                          <div className="bg-green-600 h-2 rounded-full" style={{ width: "60%" }}></div>
                        </div>
                        <span className="text-sm font-medium">60%</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-0 shadow-md">
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <BarChart3 className="w-5 h-5 mr-2 text-blue-600" />
                    Platform Growth
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <span className="text-slate-600">User Growth</span>
                      <span className="text-green-600 font-semibold">+23% this month</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-slate-600">Job Completion Rate</span>
                      <span className="text-green-600 font-semibold">94.2%</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-slate-600">Trust Score Average</span>
                      <span className="text-blue-600 font-semibold">87.5</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-slate-600">Fraud Detection Rate</span>
                      <span className="text-red-600 font-semibold">0.3%</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            <Card className="border-0 shadow-md">
              <CardHeader>
                <CardTitle>Regional Distribution</CardTitle>
                <CardDescription>User and job distribution across Ethiopian regions</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="text-center">
                    <div className="text-3xl font-bold text-blue-600 mb-2">45%</div>
                    <p className="text-slate-600">Addis Ababa</p>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-green-600 mb-2">25%</div>
                    <p className="text-slate-600">Oromia Region</p>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-yellow-600 mb-2">30%</div>
                    <p className="text-slate-600">Other Regions</p>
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
