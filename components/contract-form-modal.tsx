"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { ContractTemplates } from "./contract-templates"
import {
  X,
  FileText,
  Shield,
  Calendar,
  DollarSign,
  MapPin,
  CheckCircle,
  Edit,
  Send,
  Clock,
  User,
  Building2,
  LayoutTemplateIcon as Template,
  Sparkles,
} from "lucide-react"

interface ContractFormModalProps {
  candidate: any
  onClose: () => void
  onContractCreated: (contract: any) => void
}

export function ContractFormModal({ candidate, onClose, onContractCreated }: ContractFormModalProps) {
  const [currentStep, setCurrentStep] = useState("form") // form, preview, signing
  const [showTemplates, setShowTemplates] = useState(false)
  const [selectedTemplate, setSelectedTemplate] = useState<any>(null)
  const [contractData, setContractData] = useState({
    workScope: "",
    deliverables: "",
    startDate: "",
    endDate: "",
    compensation: "",
    paymentTerms: "milestone",
    workLocation: "remote",
    additionalTerms: "",
    milestones: [] as string[],
  })

  const handleInputChange = (field: string, value: string) => {
    setContractData((prev) => ({ ...prev, [field]: value }))
  }

  const handleTemplateSelect = (template: any) => {
    setSelectedTemplate(template)
    setContractData({
      workScope: template.workScope,
      deliverables: template.deliverables.join("\n• "),
      startDate: "",
      endDate: "",
      compensation: template.suggestedRate,
      paymentTerms: template.paymentStructure.toLowerCase().includes("milestone") ? "milestone" : "monthly",
      workLocation: "remote",
      additionalTerms: template.additionalTerms,
      milestones: template.milestones,
    })
    setShowTemplates(false)
  }

  const generatePreview = () => {
    if (!contractData.workScope || !contractData.startDate || !contractData.endDate || !contractData.compensation) {
      alert("Please fill in all required fields")
      return
    }
    setCurrentStep("preview")
  }

  const handleSign = () => {
    setCurrentStep("signing")

    // Simulate eSignet signing process
    setTimeout(() => {
      const contract = {
        id: Date.now().toString(),
        candidateId: candidate.id,
        candidateName: candidate.candidateName,
        jobTitle: candidate.jobTitle,
        status: "pending_candidate_signature",
        createdDate: new Date().toISOString(),
        blockchainHash: `0x${Math.random().toString(16).substr(2, 40)}`,
        templateUsed: selectedTemplate?.name || "Custom Contract",
        ...contractData,
      }

      onContractCreated(contract)
    }, 3000)
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    })
  }

  return (
    <>
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
        <Card className="w-full max-w-4xl h-[90vh] flex flex-col border-0 shadow-2xl">
          {/* Header */}
          <CardHeader className="border-b border-gray-200 bg-white">
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="text-xl">Generate Work Agreement</CardTitle>
                <p className="text-slate-600">
                  Creating contract for {candidate.candidateName} - {candidate.jobTitle}
                </p>
                {selectedTemplate && (
                  <div className="flex items-center mt-2">
                    <Badge className="bg-blue-100 text-blue-700">
                      <Template className="w-3 h-3 mr-1" />
                      Using: {selectedTemplate.name}
                    </Badge>
                  </div>
                )}
              </div>
              <div className="flex items-center space-x-4">
                {/* Progress Steps */}
                <div className="flex items-center space-x-2">
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center text-sm ${
                      currentStep === "form" ? "bg-blue-600 text-white" : "bg-green-600 text-white"
                    }`}
                  >
                    {currentStep === "form" ? "1" : <CheckCircle className="w-4 h-4" />}
                  </div>
                  <div className={`w-16 h-1 ${currentStep !== "form" ? "bg-green-600" : "bg-gray-300"}`}></div>
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center text-sm ${
                      currentStep === "preview"
                        ? "bg-blue-600 text-white"
                        : currentStep === "signing"
                          ? "bg-green-600 text-white"
                          : "bg-gray-300 text-gray-600"
                    }`}
                  >
                    {currentStep === "signing" ? <CheckCircle className="w-4 h-4" /> : "2"}
                  </div>
                  <div className={`w-16 h-1 ${currentStep === "signing" ? "bg-green-600" : "bg-gray-300"}`}></div>
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center text-sm ${
                      currentStep === "signing" ? "bg-blue-600 text-white" : "bg-gray-300 text-gray-600"
                    }`}
                  >
                    3
                  </div>
                </div>
                <Button variant="ghost" size="sm" onClick={onClose} className="hover:bg-red-50 hover:text-red-600">
                  <X className="w-5 h-5" />
                </Button>
              </div>
            </div>
          </CardHeader>

          {/* Content */}
          <CardContent className="flex-1 overflow-y-auto p-6">
            {currentStep === "form" && (
              <div className="space-y-6">
                {/* Template Selection */}
                <Card className="border-2 border-dashed border-blue-200 bg-blue-50">
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                          <Sparkles className="w-5 h-5 text-blue-600" />
                        </div>
                        <div>
                          <h3 className="font-semibold text-slate-800">Speed up with Templates</h3>
                          <p className="text-sm text-slate-600">
                            Choose from pre-built contract templates for common job types
                          </p>
                        </div>
                      </div>
                      <Button
                        onClick={() => setShowTemplates(true)}
                        className="bg-blue-600 hover:bg-blue-700 text-white"
                      >
                        <Template className="w-4 h-4 mr-2" />
                        Browse Templates
                      </Button>
                    </div>
                  </CardContent>
                </Card>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <div>
                      <Label htmlFor="workScope" className="text-sm font-medium">
                        Work Scope <span className="text-red-500">*</span>
                      </Label>
                      <Textarea
                        id="workScope"
                        placeholder="Describe the work to be performed..."
                        value={contractData.workScope}
                        onChange={(e) => handleInputChange("workScope", e.target.value)}
                        rows={6}
                        className="mt-1"
                      />
                    </div>

                    <div>
                      <Label htmlFor="deliverables" className="text-sm font-medium">
                        Deliverables <span className="text-red-500">*</span>
                      </Label>
                      <Textarea
                        id="deliverables"
                        placeholder="List specific deliverables and milestones..."
                        value={contractData.deliverables}
                        onChange={(e) => handleInputChange("deliverables", e.target.value)}
                        rows={6}
                        className="mt-1"
                      />
                      <p className="text-xs text-slate-500 mt-1">Use bullet points (•) for better formatting</p>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="startDate" className="text-sm font-medium">
                          Start Date <span className="text-red-500">*</span>
                        </Label>
                        <Input
                          id="startDate"
                          type="date"
                          value={contractData.startDate}
                          onChange={(e) => handleInputChange("startDate", e.target.value)}
                          className="mt-1"
                        />
                      </div>
                      <div>
                        <Label htmlFor="endDate" className="text-sm font-medium">
                          End Date <span className="text-red-500">*</span>
                        </Label>
                        <Input
                          id="endDate"
                          type="date"
                          value={contractData.endDate}
                          onChange={(e) => handleInputChange("endDate", e.target.value)}
                          className="mt-1"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <Label htmlFor="compensation" className="text-sm font-medium">
                        Compensation <span className="text-red-500">*</span>
                      </Label>
                      <Input
                        id="compensation"
                        placeholder="e.g., 50,000 ETB"
                        value={contractData.compensation}
                        onChange={(e) => handleInputChange("compensation", e.target.value)}
                        className="mt-1"
                      />
                    </div>

                    <div>
                      <Label htmlFor="paymentTerms" className="text-sm font-medium">
                        Payment Terms
                      </Label>
                      <Select
                        value={contractData.paymentTerms}
                        onValueChange={(value) => handleInputChange("paymentTerms", value)}
                      >
                        <SelectTrigger className="mt-1">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="milestone">Milestone-based</SelectItem>
                          <SelectItem value="monthly">Monthly</SelectItem>
                          <SelectItem value="completion">Upon completion</SelectItem>
                          <SelectItem value="weekly">Weekly</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div>
                      <Label htmlFor="workLocation" className="text-sm font-medium">
                        Work Location
                      </Label>
                      <Select
                        value={contractData.workLocation}
                        onValueChange={(value) => handleInputChange("workLocation", value)}
                      >
                        <SelectTrigger className="mt-1">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="remote">Remote</SelectItem>
                          <SelectItem value="onsite">On-site</SelectItem>
                          <SelectItem value="hybrid">Hybrid</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div>
                      <Label htmlFor="additionalTerms" className="text-sm font-medium">
                        Additional Terms
                      </Label>
                      <Textarea
                        id="additionalTerms"
                        placeholder="Any additional clauses or terms..."
                        value={contractData.additionalTerms}
                        onChange={(e) => handleInputChange("additionalTerms", e.target.value)}
                        rows={6}
                        className="mt-1"
                      />
                    </div>
                  </div>
                </div>

                {/* Milestones Section */}
                {contractData.milestones.length > 0 && (
                  <Card className="border border-blue-200 bg-blue-50">
                    <CardHeader className="pb-3">
                      <CardTitle className="text-lg">Project Milestones</CardTitle>
                      <p className="text-sm text-slate-600">From selected template</p>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-2">
                        {contractData.milestones.map((milestone, index) => (
                          <div key={index} className="flex items-start space-x-3">
                            <div className="w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center text-xs font-medium mt-0.5">
                              {index + 1}
                            </div>
                            <p className="text-sm text-slate-700 flex-1">{milestone}</p>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                )}

                <div className="flex justify-end space-x-2 pt-4 border-t">
                  <Button variant="outline" onClick={onClose}>
                    Cancel
                  </Button>
                  <Button onClick={generatePreview} className="bg-blue-600 hover:bg-blue-700 text-white">
                    <FileText className="w-4 h-4 mr-2" />
                    Generate Preview
                  </Button>
                </div>
              </div>
            )}

            {currentStep === "preview" && (
              <div className="space-y-6">
                {/* Contract Preview */}
                <div className="bg-white border-2 border-gray-200 rounded-lg p-8 space-y-6">
                  <div className="text-center border-b pb-4">
                    <h2 className="text-2xl font-bold text-slate-800">WORK AGREEMENT</h2>
                    <p className="text-slate-600 mt-2">Smart Contract powered by Hyperledger Fabric</p>
                    {selectedTemplate && (
                      <Badge className="bg-blue-100 text-blue-700 mt-2">
                        <Template className="w-3 h-3 mr-1" />
                        Based on: {selectedTemplate.name}
                      </Badge>
                    )}
                  </div>

                  <div className="grid grid-cols-2 gap-8">
                    <div>
                      <h3 className="font-semibold text-slate-800 mb-2 flex items-center">
                        <Building2 className="w-4 h-4 mr-2" />
                        Employer
                      </h3>
                      <p className="text-slate-600">TechCorp Ethiopia</p>
                      <p className="text-sm text-slate-500">Addis Ababa, Ethiopia</p>
                    </div>
                    <div>
                      <h3 className="font-semibold text-slate-800 mb-2 flex items-center">
                        <User className="w-4 h-4 mr-2" />
                        Contractor
                      </h3>
                      <p className="text-slate-600">{candidate.candidateName}</p>
                      <p className="text-sm text-slate-500">{candidate.email}</p>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <h3 className="font-semibold text-slate-800 mb-2">Position</h3>
                      <p className="text-slate-600">{candidate.jobTitle}</p>
                    </div>

                    <div>
                      <h3 className="font-semibold text-slate-800 mb-2">Work Scope</h3>
                      <p className="text-slate-600 whitespace-pre-wrap">{contractData.workScope}</p>
                    </div>

                    <div>
                      <h3 className="font-semibold text-slate-800 mb-2">Deliverables</h3>
                      <p className="text-slate-600 whitespace-pre-wrap">{contractData.deliverables}</p>
                    </div>

                    {contractData.milestones.length > 0 && (
                      <div>
                        <h3 className="font-semibold text-slate-800 mb-2">Project Milestones</h3>
                        <div className="space-y-2">
                          {contractData.milestones.map((milestone, index) => (
                            <div key={index} className="flex items-start space-x-3">
                              <div className="w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center text-xs font-medium mt-0.5">
                                {index + 1}
                              </div>
                              <p className="text-sm text-slate-600 flex-1">{milestone}</p>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <h3 className="font-semibold text-slate-800 mb-2 flex items-center">
                          <Calendar className="w-4 h-4 mr-2" />
                          Duration
                        </h3>
                        <p className="text-slate-600">
                          {formatDate(contractData.startDate)} - {formatDate(contractData.endDate)}
                        </p>
                      </div>
                      <div>
                        <h3 className="font-semibold text-slate-800 mb-2 flex items-center">
                          <DollarSign className="w-4 h-4 mr-2" />
                          Compensation
                        </h3>
                        <p className="text-slate-600">{contractData.compensation}</p>
                        <p className="text-sm text-slate-500">Payment: {contractData.paymentTerms}</p>
                      </div>
                    </div>

                    <div>
                      <h3 className="font-semibold text-slate-800 mb-2 flex items-center">
                        <MapPin className="w-4 h-4 mr-2" />
                        Work Location
                      </h3>
                      <p className="text-slate-600 capitalize">{contractData.workLocation}</p>
                    </div>

                    {contractData.additionalTerms && (
                      <div>
                        <h3 className="font-semibold text-slate-800 mb-2">Additional Terms</h3>
                        <p className="text-slate-600 whitespace-pre-wrap">{contractData.additionalTerms}</p>
                      </div>
                    )}
                  </div>

                  <div className="border-t pt-4">
                    <div className="flex items-center space-x-2 text-sm text-slate-600">
                      <Shield className="w-4 h-4 text-blue-600" />
                      <span>This contract will be secured on the blockchain upon both parties' signatures</span>
                    </div>
                  </div>
                </div>

                <div className="flex justify-between pt-4 border-t">
                  <Button variant="outline" onClick={() => setCurrentStep("form")}>
                    <Edit className="w-4 h-4 mr-2" />
                    Edit Contract
                  </Button>
                  <Button onClick={handleSign} className="bg-green-600 hover:bg-green-700 text-white">
                    <Send className="w-4 h-4 mr-2" />
                    Sign via eSignet
                  </Button>
                </div>
              </div>
            )}

            {currentStep === "signing" && (
              <div className="flex items-center justify-center h-full">
                <div className="text-center space-y-6">
                  <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center mx-auto">
                    <Clock className="w-10 h-10 text-blue-600 animate-spin" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-slate-800 mb-2">Signing Contract</h3>
                    <p className="text-slate-600 mb-4">Please complete the eSignet authentication process</p>
                    <div className="space-y-2 text-sm text-slate-500">
                      <p>✓ Verifying your identity</p>
                      <p>✓ Generating blockchain hash</p>
                      <p>⏳ Storing contract on Hyperledger Fabric</p>
                    </div>
                  </div>
                  <Badge className="bg-blue-100 text-blue-700">
                    <Shield className="w-4 h-4 mr-1" />
                    Blockchain Secured
                  </Badge>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Contract Templates Modal */}
      {showTemplates && (
        <ContractTemplates onSelectTemplate={handleTemplateSelect} onClose={() => setShowTemplates(false)} />
      )}
    </>
  )
}
