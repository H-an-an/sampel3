"use client"

import { useState, useEffect } from "react"
import { useSearchParams } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Checkbox } from "@/components/ui/checkbox"
import {
  Shield,
  Users,
  Building2,
  GraduationCap,
  Settings,
  Upload,
  CheckCircle,
  AlertCircle,
  ArrowRight,
  FileText,
  Mail,
  User,
  Camera,
  ExternalLink,
} from "lucide-react"
import Link from "next/link"

export default function SignupPage() {
  const searchParams = useSearchParams()
  const [selectedRole, setSelectedRole] = useState<string>(searchParams.get("role") || "")
  const [step, setStep] = useState<"role-select" | "fayda-auth" | "details" | "verification">("role-select")
  const [isLoading, setIsLoading] = useState(false)
  const [faydaAuthenticated, setFaydaAuthenticated] = useState(false)
  const [agreedToTerms, setAgreedToTerms] = useState(false)

  const [formData, setFormData] = useState({
    // Common fields
    fullName: "",
    faydaFAN: "",
    profilePicture: null as File | null,

    // Job Seeker fields
    cvAndQualifications: [] as File[],

    // Employer-specific fields
    companyName: "",
    ownerFullName: "",
    ownerFaydaFAN: "",
    legalDocuments: [] as File[],

    // Institution-specific fields
    institutionName: "",
    accreditationCertificate: null as File | null,
    adminContactInfo: "",
  })

  const roles = [
    {
      id: "job-seeker",
      title: "Job Seeker",
      description: "Find verified opportunities with AI-powered matching",
      icon: Users,
      color: "bg-blue-500",
    },
    {
      id: "employer",
      title: "Employer",
      description: "Hire verified talent with confidence",
      icon: Building2,
      color: "bg-sky-500",
    },
    {
      id: "institution",
      title: "Institution",
      description: "Verify credentials and build trust",
      icon: GraduationCap,
      color: "bg-blue-600",
    },
    {
      id: "admin",
      title: "Admin",
      description: "Manage platform and ensure security",
      icon: Settings,
      color: "bg-slate-600",
    },
  ]

  useEffect(() => {
    if (selectedRole) {
      setStep("fayda-auth")
    }
  }, [selectedRole])

  const handleRoleSelect = (roleId: string) => {
    setSelectedRole(roleId)
    setStep("fayda-auth")
  }

  const handleFaydaAuth = async () => {
    setIsLoading(true)
    // Simulate Fayda OIDC authentication
    setTimeout(() => {
      setFaydaAuthenticated(true)
      setFormData((prev) => ({
        ...prev,
        fullName: "Abebe Kebede",
        faydaFAN: "FAN-ETH-2024-001234",
      }))
      setStep("details")
      setIsLoading(false)
    }, 2000)
  }

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const handleFileUpload = (field: string, files: FileList | null) => {
    if (!files) return

    if (field === "profilePicture") {
      setFormData((prev) => ({ ...prev, [field]: files[0] }))
    } else if (field === "legalDocuments") {
      setFormData((prev) => ({ ...prev, [field]: Array.from(files) }))
    } else if (field === "cvAndQualifications") {
      setFormData((prev) => ({ ...prev, [field]: Array.from(files) }))
    } else if (field === "accreditationCertificate") {
      setFormData((prev) => ({ ...prev, [field]: files[0] }))
    }
  }

  const handleSubmit = async () => {
    if (!agreedToTerms) {
      alert("Please agree to the terms and conditions")
      return
    }

    setIsLoading(true)
    // Simulate form submission
    setTimeout(() => {
      setStep("verification")
      setIsLoading(false)
    }, 2000)
  }

  const selectedRoleData = roles.find((role) => role.id === selectedRole)

  if (step === "role-select") {
    return (
      <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <div className="flex items-center justify-center mb-6">
              <div className="w-16 h-16 bg-gradient-to-br from-blue-600 to-sky-500 rounded-2xl flex items-center justify-center">
                <Shield className="w-8 h-8 text-white" />
              </div>
            </div>
            <h1 className="text-4xl font-bold text-slate-800 mb-4">Join Smartwork</h1>
            <p className="text-xl text-slate-600">Choose your role to get started</p>
          </div>

          {/* Role Selection */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {roles.map((role) => {
              const Icon = role.icon
              return (
                <Card
                  key={role.id}
                  className="cursor-pointer transition-all duration-300 hover:shadow-lg hover:shadow-blue-100 border-2 border-gray-200 hover:border-blue-300"
                  onClick={() => handleRoleSelect(role.id)}
                >
                  <CardHeader className="text-center pb-4">
                    <div
                      className={`w-16 h-16 ${role.color} rounded-2xl flex items-center justify-center mx-auto mb-4`}
                    >
                      <Icon className="w-8 h-8 text-white" />
                    </div>
                    <CardTitle className="text-xl text-slate-800">{role.title}</CardTitle>
                    <CardDescription className="text-slate-600">{role.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white">
                      Select Role
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>
                  </CardContent>
                </Card>
              )
            })}
          </div>

          <div className="text-center mt-8">
            <p className="text-slate-600">
              Already have an account?{" "}
              <Link href="/login" className="text-blue-600 hover:text-blue-700 font-medium">
                Sign in here
              </Link>
            </p>
          </div>
        </div>
      </div>
    )
  }

  if (step === "fayda-auth") {
    const Icon = selectedRoleData?.icon || Shield
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
        <Card className="w-full max-w-md shadow-lg border-0">
          <CardHeader className="text-center">
            <div
              className={`w-16 h-16 ${selectedRoleData?.color || "bg-blue-600"} rounded-2xl flex items-center justify-center mx-auto mb-4`}
            >
              <Icon className="w-8 h-8 text-white" />
            </div>
            <CardTitle className="text-2xl text-slate-800">Authenticate with Fayda</CardTitle>
            <CardDescription>Secure authentication using Ethiopia's national digital identity system</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="bg-blue-50 p-4 rounded-2xl">
              <h3 className="font-semibold text-slate-800 mb-2 flex items-center">
                <Shield className="w-4 h-4 mr-2 text-blue-600" />
                VeriFayda 2.0 Integration
              </h3>
              <p className="text-sm text-slate-600 mb-3">
                Connect with Ethiopia's trusted digital identity platform for secure registration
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
              onClick={handleFaydaAuth}
              disabled={isLoading}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white"
            >
              {isLoading ? (
                <>
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                  Authenticating...
                </>
              ) : (
                <>
                  <Shield className="w-4 h-4 mr-2" />
                  Continue with Fayda ID
                </>
              )}
            </Button>

            <div className="text-center">
              <Button
                variant="ghost"
                onClick={() => setStep("role-select")}
                className="text-slate-600 hover:text-slate-800"
              >
                ← Back to role selection
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    )
  }

  if (step === "details") {
    const Icon = selectedRoleData?.icon || Shield
    return (
      <div className="min-h-screen bg-gray-50 py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto">
          <Card className="shadow-lg border-0">
            <CardHeader className="text-center border-b border-gray-200">
              <div
                className={`w-12 h-12 ${selectedRoleData?.color || "bg-blue-600"} rounded-2xl flex items-center justify-center mx-auto mb-4`}
              >
                <Icon className="w-6 h-6 text-white" />
              </div>
              <CardTitle className="text-2xl text-slate-800">Complete Your Profile</CardTitle>
              <CardDescription>{selectedRoleData?.title} Registration - Step 2 of 3</CardDescription>

              {/* Fayda Authentication Status */}
              <div className="bg-green-50 p-3 rounded-xl mt-4">
                <div className="flex items-center justify-center space-x-2">
                  <CheckCircle className="w-4 h-4 text-green-600" />
                  <span className="text-sm font-medium text-green-800">Fayda ID Verified</span>
                </div>
              </div>
            </CardHeader>

            <CardContent className="p-6 space-y-6">
              {/* Common Fields */}
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-slate-800 flex items-center">
                  <User className="w-5 h-5 mr-2 text-blue-600" />
                  Personal Information
                </h3>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="fullName">Full Name *</Label>
                    <Input
                      id="fullName"
                      value={formData.fullName}
                      onChange={(e) => handleInputChange("fullName", e.target.value)}
                      className="bg-gray-50"
                      disabled
                    />
                    <p className="text-xs text-slate-500 mt-1">Verified via Fayda ID</p>
                  </div>

                  <div>
                    <Label htmlFor="faydaFAN">Fayda FAN *</Label>
                    <Input
                      id="faydaFAN"
                      value={formData.faydaFAN}
                      onChange={(e) => handleInputChange("faydaFAN", e.target.value)}
                      className="bg-gray-50 font-mono text-sm"
                      disabled
                    />
                    <p className="text-xs text-slate-500 mt-1">Federal Authentication Number</p>
                  </div>
                </div>

                <div>
                  <Label htmlFor="profilePicture">Profile Picture</Label>
                  <div className="mt-2 flex items-center space-x-4">
                    <div className="w-16 h-16 bg-gray-100 rounded-2xl flex items-center justify-center">
                      {formData.profilePicture ? (
                        <img
                          src={URL.createObjectURL(formData.profilePicture) || "/placeholder.svg"}
                          alt="Profile"
                          className="w-16 h-16 rounded-2xl object-cover"
                        />
                      ) : (
                        <Camera className="w-6 h-6 text-gray-400" />
                      )}
                    </div>
                    <div className="flex-1">
                      <Input
                        id="profilePicture"
                        type="file"
                        accept="image/*"
                        onChange={(e) => handleFileUpload("profilePicture", e.target.files)}
                        className="hidden"
                      />
                      <Button
                        type="button"
                        variant="outline"
                        onClick={() => document.getElementById("profilePicture")?.click()}
                        className="w-full"
                      >
                        <Upload className="w-4 h-4 mr-2" />
                        Upload Photo
                      </Button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Job Seeker-Specific Fields */}
              {selectedRole === "job-seeker" && (
                <div className="space-y-4 border-t border-gray-200 pt-6">
                  <h3 className="text-lg font-semibold text-slate-800 flex items-center">
                    <Users className="w-5 h-5 mr-2 text-blue-600" />
                    Professional Information
                  </h3>

                  <div>
                    <Label htmlFor="cvAndQualifications">CV and Qualifications (Optional)</Label>
                    <div className="mt-2">
                      <Input
                        id="cvAndQualifications"
                        type="file"
                        multiple
                        accept=".pdf,.jpg,.jpeg,.png"
                        onChange={(e) => handleFileUpload("cvAndQualifications", e.target.files)}
                        className="hidden"
                      />
                      <Button
                        type="button"
                        variant="outline"
                        onClick={() => document.getElementById("cvAndQualifications")?.click()}
                        className="w-full border-2 border-dashed border-blue-300 bg-blue-50 text-blue-600 hover:bg-blue-100 h-20"
                      >
                        <Upload className="w-6 h-6 mr-2" />
                        Upload CV, Diplomas, Certificates (PDF/Images)
                      </Button>
                      {formData.cvAndQualifications && formData.cvAndQualifications.length > 0 && (
                        <div className="mt-2 space-y-1">
                          {formData.cvAndQualifications.map((file, index) => (
                            <div key={index} className="flex items-center text-sm text-slate-600">
                              <FileText className="w-4 h-4 mr-2" />
                              {file.name}
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                    <p className="text-xs text-slate-500 mt-2">
                      Note: You can browse jobs without verification but can't apply until credentials are uploaded and
                      verified.
                    </p>
                  </div>
                </div>
              )}

              {/* Employer-Specific Fields */}
              {selectedRole === "employer" && (
                <div className="space-y-4 border-t border-gray-200 pt-6">
                  <h3 className="text-lg font-semibold text-slate-800 flex items-center">
                    <Building2 className="w-5 h-5 mr-2 text-sky-600" />
                    Company Information
                  </h3>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="companyName">Company Name *</Label>
                      <Input
                        id="companyName"
                        value={formData.companyName}
                        onChange={(e) => handleInputChange("companyName", e.target.value)}
                        placeholder="Your Company Name"
                      />
                    </div>

                    <div>
                      <Label htmlFor="ownerFullName">Owner Full Name *</Label>
                      <Input
                        id="ownerFullName"
                        value={formData.ownerFullName}
                        onChange={(e) => handleInputChange("ownerFullName", e.target.value)}
                        placeholder="Business Owner Name"
                      />
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="ownerFaydaFAN">Owner's Fayda FAN *</Label>
                    <Input
                      id="ownerFaydaFAN"
                      value={formData.ownerFaydaFAN}
                      onChange={(e) => handleInputChange("ownerFaydaFAN", e.target.value)}
                      placeholder="FAN-ETH-XXXX-XXXXXX"
                      className="font-mono text-sm"
                    />
                  </div>

                  <div>
                    <Label htmlFor="legalDocuments">Legal Documents *</Label>
                    <div className="mt-2">
                      <Input
                        id="legalDocuments"
                        type="file"
                        multiple
                        accept=".pdf,.jpg,.jpeg,.png"
                        onChange={(e) => handleFileUpload("legalDocuments", e.target.files)}
                        className="hidden"
                      />
                      <Button
                        type="button"
                        variant="outline"
                        onClick={() => document.getElementById("legalDocuments")?.click()}
                        className="w-full border-2 border-dashed border-blue-300 bg-blue-50 text-blue-600 hover:bg-blue-100 h-20"
                      >
                        <Upload className="w-6 h-6 mr-2" />
                        Upload Business License, Tax Certificate, etc.
                      </Button>
                      {formData.legalDocuments.length > 0 && (
                        <div className="mt-2 space-y-1">
                          {formData.legalDocuments.map((file, index) => (
                            <div key={index} className="flex items-center text-sm text-slate-600">
                              <FileText className="w-4 h-4 mr-2" />
                              {file.name}
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              )}

              {/* Institution-Specific Fields */}
              {selectedRole === "institution" && (
                <div className="space-y-4 border-t border-gray-200 pt-6">
                  <h3 className="text-lg font-semibold text-slate-800 flex items-center">
                    <GraduationCap className="w-5 h-5 mr-2 text-blue-600" />
                    Institution Information
                  </h3>

                  <div>
                    <Label htmlFor="institutionName">Institution Name *</Label>
                    <Input
                      id="institutionName"
                      value={formData.institutionName}
                      onChange={(e) => handleInputChange("institutionName", e.target.value)}
                      placeholder="University/College Name"
                    />
                  </div>

                  <div>
                    <Label htmlFor="accreditationCertificate">Accreditation Certificate *</Label>
                    <div className="mt-2">
                      <Input
                        id="accreditationCertificate"
                        type="file"
                        accept=".pdf,.jpg,.jpeg,.png"
                        onChange={(e) => handleFileUpload("accreditationCertificate", e.target.files)}
                        className="hidden"
                      />
                      <Button
                        type="button"
                        variant="outline"
                        onClick={() => document.getElementById("accreditationCertificate")?.click()}
                        className="w-full border-2 border-dashed border-blue-300 bg-blue-50 text-blue-600 hover:bg-blue-100 h-20"
                      >
                        <Upload className="w-6 h-6 mr-2" />
                        Upload Accreditation Certificate
                      </Button>
                      {formData.accreditationCertificate && (
                        <div className="mt-2 flex items-center text-sm text-slate-600">
                          <FileText className="w-4 h-4 mr-2" />
                          {formData.accreditationCertificate.name}
                        </div>
                      )}
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="adminContactInfo">Admin Contact Information *</Label>
                    <Input
                      id="adminContactInfo"
                      value={formData.adminContactInfo}
                      onChange={(e) => handleInputChange("adminContactInfo", e.target.value)}
                      placeholder="Email and Phone for administrative contact"
                    />
                  </div>
                </div>
              )}

              {/* Terms and Conditions */}
              <div className="border-t border-gray-200 pt-6">
                <div className="flex items-start space-x-3">
                  <Checkbox
                    id="terms"
                    checked={agreedToTerms}
                    onCheckedChange={(checked) => setAgreedToTerms(checked as boolean)}
                  />
                  <div className="text-sm">
                    <Label htmlFor="terms" className="cursor-pointer">
                      I agree to the{" "}
                      <Link href="/terms" className="text-blue-600 hover:text-blue-700">
                        Terms of Service
                      </Link>{" "}
                      and{" "}
                      <Link href="/privacy" className="text-blue-600 hover:text-blue-700">
                        Privacy Policy
                      </Link>
                      . I understand that my information will be verified and stored securely on the blockchain.
                    </Label>
                  </div>
                </div>
              </div>

              {/* Submit Button */}
              <div className="flex space-x-4">
                <Button variant="outline" onClick={() => setStep("fayda-auth")} className="flex-1">
                  ← Back
                </Button>
                <Button
                  onClick={handleSubmit}
                  disabled={!agreedToTerms || isLoading}
                  className="flex-1 bg-blue-600 hover:bg-blue-700 text-white"
                >
                  {isLoading ? (
                    <>
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                      Submitting...
                    </>
                  ) : (
                    <>
                      Complete Registration
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </>
                  )}
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    )
  }

  if (step === "verification") {
    const Icon = selectedRoleData?.icon || Shield
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
        <Card className="w-full max-w-md shadow-lg border-0">
          <CardHeader className="text-center">
            <div className="w-16 h-16 bg-green-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <CheckCircle className="w-8 h-8 text-green-600" />
            </div>
            <CardTitle className="text-2xl text-slate-800">Registration Submitted!</CardTitle>
            <CardDescription>Your application is being processed</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="bg-blue-50 p-4 rounded-2xl">
              <h3 className="font-semibold text-slate-800 mb-2">What happens next?</h3>
              <div className="space-y-2 text-sm text-slate-600">
                <div className="flex items-center">
                  <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                  Fayda ID verification completed
                </div>
                <div className="flex items-center">
                  <div className="w-4 h-4 border-2 border-blue-500 border-t-transparent rounded-full animate-spin mr-2"></div>
                  {selectedRole === "employer"
                    ? "Company documents under review"
                    : selectedRole === "institution"
                      ? "Institution credentials being verified"
                      : "Profile being processed"}
                </div>
                <div className="flex items-center">
                  <div className="w-4 h-4 border-2 border-gray-300 rounded-full mr-2"></div>
                  Account activation pending
                </div>
              </div>
            </div>

            {selectedRole === "employer" && (
              <div className="bg-yellow-50 border border-yellow-200 rounded-2xl p-4">
                <div className="flex items-start space-x-2">
                  <AlertCircle className="w-4 h-4 text-yellow-600 mt-0.5" />
                  <div className="text-sm text-yellow-700">
                    <p className="font-medium mb-1">Employer Verification</p>
                    <p>
                      Your company registration will be reviewed within 1-2 business days. You'll receive an email
                      notification once approved.
                    </p>
                  </div>
                </div>
              </div>
            )}

            <div className="space-y-3">
              <Button
                variant="outline"
                className="w-full bg-transparent"
                onClick={() => (window.location.href = "mailto:support@smartwork.et")}
              >
                <Mail className="w-4 h-4 mr-2" />
                Contact Support
              </Button>

              <Link href="/login">
                <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white">
                  <ExternalLink className="w-4 h-4 mr-2" />
                  Go to Login Page
                </Button>
              </Link>
            </div>

            <p className="text-xs text-slate-500 text-center">Registration ID: REG-{Date.now().toString().slice(-8)}</p>
          </CardContent>
        </Card>
      </div>
    )
  }

  return null
}
