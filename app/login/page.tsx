"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Briefcase, Shield, CheckCircle, AlertCircle, Eye, EyeOff, ArrowLeft } from "lucide-react"

export default function LoginPage() {
  const router = useRouter()
  const [selectedRole, setSelectedRole] = useState("")
  const [fanNumber, setFanNumber] = useState("")
  const [emailPassword, setEmailPassword] = useState("")
  const [showPassword, setShowPassword] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [errors, setErrors] = useState<{ fan?: string; password?: string; general?: string }>({})

  const roles = [
    { id: "job-seeker", label: "Job Seeker", icon: "👤", description: "Find opportunities and showcase skills" },
    { id: "employer", label: "Employer", icon: "🏢", description: "Hire talent and manage contracts" },
    { id: "institution", label: "Institution", icon: "🎓", description: "Verify credentials and certifications" },
    { id: "admin", label: "Admin", icon: "⚙️", description: "Platform administration and oversight" },
  ]

  const handleFanChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    // Only allow numbers and limit to 12 digits
    const value = e.target.value.replace(/\D/g, "").slice(0, 12)
    setFanNumber(value)

    // Clear FAN error when user starts typing
    if (errors.fan) {
      setErrors((prev) => ({ ...prev, fan: undefined }))
    }
  }

  const handlePasswordChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setEmailPassword(e.target.value)

    // Clear password error when user starts typing
    if (errors.password) {
      setErrors((prev) => ({ ...prev, password: undefined }))
    }
  }

  const validateForm = () => {
    const newErrors: { fan?: string; password?: string; general?: string } = {}

    if (!selectedRole) {
      newErrors.general = "Please select your role"
      setErrors(newErrors)
      return false
    }

    if (!fanNumber) {
      newErrors.fan = "FAN number is required"
    } else if (fanNumber.length < 10) {
      newErrors.fan = "FAN number must be at least 10 digits"
    }

    if (!emailPassword) {
      newErrors.password = "Email password is required"
    } else if (emailPassword.length < 6) {
      newErrors.password = "Password must be at least 6 characters"
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!validateForm()) {
      return
    }

    setIsLoading(true)
    setErrors({})

    try {
      // Simulate authentication process
      await new Promise((resolve) => setTimeout(resolve, 2000))

      // Mock validation - in real app, this would be server-side
      const validCredentials = {
        "job-seeker": { fan: "1234567890", password: "jobseeker123" },
        employer: { fan: "0987654321", password: "employer123" },
        institution: { fan: "1122334455", password: "institution123" },
        admin: { fan: "5544332211", password: "admin123" },
      }

      const roleCredentials = validCredentials[selectedRole as keyof typeof validCredentials]

      if (fanNumber === roleCredentials.fan && emailPassword === roleCredentials.password) {
        // Successful login
        localStorage.setItem("userRole", selectedRole)
        localStorage.setItem("isAuthenticated", "true")

        // Redirect based on role
        switch (selectedRole) {
          case "job-seeker":
            router.push("/dashboard/job-seeker")
            break
          case "employer":
            router.push("/dashboard/employer")
            break
          case "institution":
            router.push("/dashboard/institution")
            break
          case "admin":
            router.push("/dashboard/admin")
            break
          default:
            router.push("/")
        }
      } else {
        setErrors({ general: "Invalid FAN number or password. Please check your credentials." })
      }
    } catch (error) {
      setErrors({ general: "Login failed. Please try again." })
    } finally {
      setIsLoading(false)
    }
  }

  const formatFanDisplay = (fan: string) => {
    // Format FAN for better readability: 1234-567-890
    return fan.replace(/(\d{4})(\d{3})(\d{3})/, "$1-$2-$3")
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-sky-50 flex items-center justify-center p-4">
      <div className="w-full max-w-md space-y-6">
        {/* Header */}
        <div className="text-center space-y-2">
          <div className="flex items-center justify-center space-x-2 mb-4">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-sky-500 rounded-xl flex items-center justify-center">
              <Briefcase className="w-5 h-5 text-white" />
            </div>
            <h1 className="text-2xl font-bold text-slate-800">Smartwork</h1>
          </div>
          <h2 className="text-xl font-semibold text-slate-800">Secure Login</h2>
          <p className="text-slate-600">Enter your FAN and email-delivered password</p>
        </div>

        {/* Security Badge */}
        <div className="flex items-center justify-center space-x-2 text-sm text-slate-600">
          <Shield className="w-4 h-4 text-green-600" />
          <span>Protected by Fayda Digital ID & eSignet</span>
          <Badge className="bg-green-100 text-green-700 text-xs">
            <CheckCircle className="w-3 h-3 mr-1" />
            Verified
          </Badge>
        </div>

        <Card className="border-0 shadow-xl">
          <CardHeader className="space-y-1 pb-4">
            <CardTitle className="text-center">Authentication Required</CardTitle>
            <CardDescription className="text-center">Multi-factor authentication for enhanced security</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleLogin} className="space-y-4">
              {/* Role Selection */}
              <div className="space-y-2">
                <Label htmlFor="role" className="text-sm font-medium text-slate-700">
                  Select Your Role
                </Label>
                <Select value={selectedRole} onValueChange={setSelectedRole}>
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder="Choose your role..." />
                  </SelectTrigger>
                  <SelectContent>
                    {roles.map((role) => (
                      <SelectItem key={role.id} value={role.id}>
                        <div className="flex items-center space-x-2">
                          <span>{role.icon}</span>
                          <div>
                            <div className="font-medium">{role.label}</div>
                            <div className="text-xs text-slate-500">{role.description}</div>
                          </div>
                        </div>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* FAN Number */}
              <div className="space-y-2">
                <Label htmlFor="fan" className="text-sm font-medium text-slate-700">
                  FAN (Federal Authentication Number)
                </Label>
                <div className="relative">
                  <Input
                    id="fan"
                    type="text"
                    placeholder="Enter your 10-12 digit FAN"
                    value={fanNumber}
                    onChange={handleFanChange}
                    className={`font-mono text-center tracking-wider ${errors.fan ? "border-red-300" : ""}`}
                    maxLength={12}
                  />
                  {fanNumber && (
                    <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
                      <CheckCircle className="w-4 h-4 text-green-500" />
                    </div>
                  )}
                </div>
                {fanNumber && (
                  <p className="text-xs text-slate-500 text-center">Formatted: {formatFanDisplay(fanNumber)}</p>
                )}
                {errors.fan && (
                  <div className="flex items-center space-x-1 text-red-600 text-sm">
                    <AlertCircle className="w-4 h-4" />
                    <span>{errors.fan}</span>
                  </div>
                )}
              </div>

              {/* Email Password */}
              <div className="space-y-2">
                <Label htmlFor="password" className="text-sm font-medium text-slate-700">
                  Email-Delivered Password
                </Label>
                <div className="relative">
                  <Input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    placeholder="Enter password from email"
                    value={emailPassword}
                    onChange={handlePasswordChange}
                    className={errors.password ? "border-red-300" : ""}
                  />
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    className="absolute right-0 top-0 h-full px-3 hover:bg-transparent"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </Button>
                </div>
                <p className="text-xs text-slate-500">Check your email for the secure password sent by Smartwork</p>
                {errors.password && (
                  <div className="flex items-center space-x-1 text-red-600 text-sm">
                    <AlertCircle className="w-4 h-4" />
                    <span>{errors.password}</span>
                  </div>
                )}
              </div>

              {/* General Error */}
              {errors.general && (
                <div className="flex items-center space-x-2 p-3 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm">
                  <AlertCircle className="w-4 h-4" />
                  <span>{errors.general}</span>
                </div>
              )}

              {/* Demo Credentials */}
              <div className="bg-blue-50 p-3 rounded-lg text-xs text-blue-800">
                <p className="font-medium mb-1">Demo Credentials:</p>
                <div className="space-y-1">
                  <p>Job Seeker: FAN: 1234567890, Password: jobseeker123</p>
                  <p>Employer: FAN: 0987654321, Password: employer123</p>
                  <p>Institution: FAN: 1122334455, Password: institution123</p>
                  <p>Admin: FAN: 5544332211, Password: admin123</p>
                </div>
              </div>

              {/* Submit Button */}
              <Button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white" disabled={isLoading}>
                {isLoading ? (
                  <div className="flex items-center space-x-2">
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    <span>Authenticating...</span>
                  </div>
                ) : (
                  <div className="flex items-center space-x-2">
                    <Shield className="w-4 h-4" />
                    <span>Secure Login</span>
                  </div>
                )}
              </Button>

              {/* Additional Options */}
              <div className="space-y-2 text-center">
                <Button variant="link" className="text-sm text-blue-600 hover:text-blue-700">
                  Forgot your email password?
                </Button>
                <div className="flex items-center justify-center space-x-4 text-xs text-slate-500">
                  <span>Need help?</span>
                  <Button variant="link" className="text-xs p-0 h-auto text-blue-600">
                    Contact Support
                  </Button>
                </div>
              </div>
            </form>
          </CardContent>
        </Card>

        {/* Back to Home */}
        <div className="text-center">
          <Button variant="ghost" onClick={() => router.push("/")} className="text-slate-600 hover:text-slate-800">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Home
          </Button>
        </div>

        {/* Security Footer */}
        <div className="text-center space-y-2">
          <div className="flex items-center justify-center space-x-4 text-xs text-slate-500">
            <span>🔒 End-to-end encrypted</span>
            <span>🛡️ Blockchain secured</span>
            <span>✅ Government verified</span>
          </div>
          <p className="text-xs text-slate-400">Powered by Hyperledger Fabric & Ethiopian Digital Identity</p>
        </div>
      </div>
    </div>
  )
}
