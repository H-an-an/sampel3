"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Shield, Users, Building2, GraduationCap, Settings, ArrowRight, CheckCircle, ExternalLink } from "lucide-react"
import Link from "next/link"

export default function AuthPage() {
  const [selectedRole, setSelectedRole] = useState<string>("")
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [userInfo, setUserInfo] = useState<any>(null)

  const roles = [
    { value: "job-seeker", label: "Job Seeker", icon: Users },
    { value: "employer", label: "Employer", icon: Building2 },
    { value: "institution", label: "Institution", icon: GraduationCap },
    { value: "admin", label: "Admin", icon: Settings },
  ]

  const handleFaydaLogin = () => {
    // Simulate OIDC login flow
    setTimeout(() => {
      setIsAuthenticated(true)
      setUserInfo({
        subId: "FD-ETH-2024-001234",
        name: "Abebe Kebede",
        email: "abebe.kebede@example.com",
        verified: true,
      })
    }, 2000)
  }

  const handleESignetLink = () => {
    // Simulate eSignet account linking
    alert("Redirecting to eSignet for digital signature setup...")
  }

  if (isAuthenticated && userInfo) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
        <Card className="w-full max-w-md shadow-lg border-0">
          <CardHeader className="text-center">
            <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-green-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <CheckCircle className="w-8 h-8 text-white" />
            </div>
            <CardTitle className="text-2xl text-slate-800">Authentication Successful</CardTitle>
            <CardDescription>Welcome to Smartwork platform</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="bg-blue-50 p-4 rounded-2xl">
              <h3 className="font-semibold text-slate-800 mb-2">User Information</h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-slate-600">Sub-ID:</span>
                  <span className="font-mono text-slate-800">{userInfo.subId}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-600">Name:</span>
                  <span className="text-slate-800">{userInfo.name}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-600">Email:</span>
                  <span className="text-slate-800">{userInfo.email}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-slate-600">Status:</span>
                  <Badge className="bg-green-100 text-green-700">
                    <CheckCircle className="w-3 h-3 mr-1" />
                    Verified
                  </Badge>
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <Button
                onClick={handleESignetLink}
                variant="outline"
                className="w-full border-blue-200 text-blue-600 hover:bg-blue-50 bg-transparent"
              >
                <ExternalLink className="w-4 h-4 mr-2" />
                Link eSignet Account
              </Button>

              <Link href={`/dashboard/${selectedRole}`}>
                <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white">
                  Continue to Dashboard
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <Card className="w-full max-w-md shadow-lg border-0">
        <CardHeader className="text-center">
          <div className="w-16 h-16 bg-gradient-to-br from-blue-600 to-sky-500 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <Shield className="w-8 h-8 text-white" />
          </div>
          <CardTitle className="text-2xl text-slate-800">Welcome to Smartwork</CardTitle>
          <CardDescription>Secure authentication with Fayda Digital ID</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">Select Your Role</label>
            <Select value={selectedRole} onValueChange={setSelectedRole}>
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Choose your role..." />
              </SelectTrigger>
              <SelectContent>
                {roles.map((role) => {
                  const Icon = role.icon
                  return (
                    <SelectItem key={role.value} value={role.value}>
                      <div className="flex items-center">
                        <Icon className="w-4 h-4 mr-2 text-blue-600" />
                        {role.label}
                      </div>
                    </SelectItem>
                  )
                })}
              </SelectContent>
            </Select>
          </div>

          <div className="bg-blue-50 p-4 rounded-2xl">
            <h3 className="font-semibold text-slate-800 mb-2 flex items-center">
              <Shield className="w-4 h-4 mr-2 text-blue-600" />
              Fayda Digital ID Integration
            </h3>
            <p className="text-sm text-slate-600 mb-3">
              Secure OIDC authentication using Ethiopia's national digital identity system
            </p>
            <ul className="text-xs text-slate-600 space-y-1">
              <li className="flex items-center">
                <CheckCircle className="w-3 h-3 mr-2 text-green-500" />
                Government-verified identity
              </li>
              <li className="flex items-center">
                <CheckCircle className="w-3 h-3 mr-2 text-green-500" />
                Secure OAuth 2.0 / OIDC flow
              </li>
              <li className="flex items-center">
                <CheckCircle className="w-3 h-3 mr-2 text-green-500" />
                Privacy-protected data sharing
              </li>
            </ul>
          </div>

          <Button
            onClick={handleFaydaLogin}
            disabled={!selectedRole}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white disabled:opacity-50"
          >
            <Shield className="w-4 h-4 mr-2" />
            Login with Fayda Digital ID
          </Button>

          <p className="text-xs text-slate-500 text-center">
            By continuing, you agree to our Terms of Service and Privacy Policy
          </p>
        </CardContent>
      </Card>
    </div>
  )
}
