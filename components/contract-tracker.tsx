"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  FileText,
  CheckCircle,
  Clock,
  Star,
  Shield,
  ExternalLink,
  Download,
  MessageCircle,
  Calendar,
  DollarSign,
  MapPin,
  Building2,
  Award,
} from "lucide-react"

interface Contract {
  id: string
  employerName: string
  jobTitle: string
  status: "draft" | "signed" | "in_progress" | "completed"
  startDate: string
  endDate: string
  compensation: string
  workLocation: string
  blockchainHash: string
  progress: number
  deliverables: Array<{
    id: string
    title: string
    completed: boolean
    dueDate: string
  }>
  employerRating?: number
  myRating?: number
}

interface ContractTrackerProps {
  contracts: Contract[]
  onMarkComplete: (contractId: string) => void
  onRateEmployer: (contractId: string, rating: number, review: string) => void
  onViewBlockchain: (contractId: string) => void
  onExportContract: (contractId: string) => void
  onMessageEmployer: (contractId: string) => void
}

export function ContractTracker({
  contracts,
  onMarkComplete,
  onRateEmployer,
  onViewBlockchain,
  onExportContract,
  onMessageEmployer,
}: ContractTrackerProps) {
  const [activeTab, setActiveTab] = useState("active")
  const [showRatingModal, setShowRatingModal] = useState<string | null>(null)
  const [rating, setRating] = useState(5)
  const [review, setReview] = useState("")

  const getStatusBadge = (status: Contract["status"]) => {
    switch (status) {
      case "draft":
        return (
          <Badge className="bg-gray-100 text-gray-700">
            <Clock className="w-3 h-3 mr-1" />
            Draft
          </Badge>
        )
      case "signed":
        return (
          <Badge className="bg-blue-100 text-blue-700">
            <CheckCircle className="w-3 h-3 mr-1" />
            Signed
          </Badge>
        )
      case "in_progress":
        return (
          <Badge className="bg-yellow-100 text-yellow-700">
            <Clock className="w-3 h-3 mr-1" />
            In Progress
          </Badge>
        )
      case "completed":
        return (
          <Badge className="bg-green-100 text-green-700">
            <CheckCircle className="w-3 h-3 mr-1" />
            Completed
          </Badge>
        )
    }
  }

  const getStatusProgress = (status: Contract["status"]) => {
    switch (status) {
      case "draft":
        return 25
      case "signed":
        return 50
      case "in_progress":
        return 75
      case "completed":
        return 100
      default:
        return 0
    }
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    })
  }

  const handleRateEmployer = (contractId: string) => {
    if (rating && review.trim()) {
      onRateEmployer(contractId, rating, review)
      setShowRatingModal(null)
      setRating(5)
      setReview("")
    }
  }

  const activeContracts = contracts.filter((c) => c.status === "signed" || c.status === "in_progress")
  const completedContracts = contracts.filter((c) => c.status === "completed")
  const draftContracts = contracts.filter((c) => c.status === "draft")

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">Work Wallet</h2>
          <p className="text-slate-600">Track your contracts and work progress</p>
        </div>
        <div className="flex items-center space-x-2">
          <Badge className="bg-blue-100 text-blue-700">
            <Shield className="w-4 h-4 mr-1" />
            Blockchain Secured
          </Badge>
        </div>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="active">Active Contracts ({activeContracts.length})</TabsTrigger>
          <TabsTrigger value="completed">Completed ({completedContracts.length})</TabsTrigger>
          <TabsTrigger value="drafts">Drafts ({draftContracts.length})</TabsTrigger>
        </TabsList>

        {/* Active Contracts */}
        <TabsContent value="active" className="space-y-4">
          {activeContracts.length === 0 ? (
            <Card>
              <CardContent className="text-center py-12">
                <FileText className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-slate-800 mb-2">No Active Contracts</h3>
                <p className="text-slate-600">Your signed contracts will appear here</p>
              </CardContent>
            </Card>
          ) : (
            activeContracts.map((contract) => (
              <Card key={contract.id} className="hover:shadow-md transition-shadow">
                <CardContent className="p-6">
                  <div className="flex justify-between items-start mb-4">
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-2">
                        <h3 className="text-lg font-semibold text-slate-800">{contract.jobTitle}</h3>
                        {getStatusBadge(contract.status)}
                      </div>
                      <div className="flex items-center space-x-2 text-slate-600 mb-2">
                        <Building2 className="w-4 h-4" />
                        <span>{contract.employerName}</span>
                      </div>
                      <div className="flex items-center space-x-4 text-sm text-slate-500">
                        <span className="flex items-center">
                          <Calendar className="w-4 h-4 mr-1" />
                          {formatDate(contract.startDate)} - {formatDate(contract.endDate)}
                        </span>
                        <span className="flex items-center">
                          <DollarSign className="w-4 h-4 mr-1" />
                          {contract.compensation}
                        </span>
                        <span className="flex items-center">
                          <MapPin className="w-4 h-4 mr-1" />
                          {contract.workLocation}
                        </span>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-2xl font-bold text-blue-600 mb-1">{contract.progress}%</div>
                      <p className="text-xs text-slate-500">Complete</p>
                    </div>
                  </div>

                  {/* Progress Bar */}
                  <div className="mb-4">
                    <div className="flex justify-between text-sm mb-2">
                      <span className="text-slate-600">Contract Progress</span>
                      <span className="text-slate-600">{contract.progress}%</span>
                    </div>
                    <Progress value={contract.progress} className="h-2" />
                  </div>

                  {/* Deliverables Tracker */}
                  <div className="mb-4">
                    <h4 className="font-medium text-slate-800 mb-2">Deliverables</h4>
                    <div className="space-y-2">
                      {contract.deliverables.map((deliverable) => (
                        <div key={deliverable.id} className="flex items-center justify-between p-2 bg-gray-50 rounded">
                          <div className="flex items-center space-x-2">
                            <CheckCircle
                              className={`w-4 h-4 ${deliverable.completed ? "text-green-600" : "text-gray-400"}`}
                            />
                            <span
                              className={`text-sm ${
                                deliverable.completed ? "text-slate-800 line-through" : "text-slate-600"
                              }`}
                            >
                              {deliverable.title}
                            </span>
                          </div>
                          <span className="text-xs text-slate-500">Due: {formatDate(deliverable.dueDate)}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Blockchain Info */}
                  <div className="bg-blue-50 p-3 rounded-lg mb-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <Shield className="w-4 h-4 text-blue-600" />
                        <span className="text-sm font-medium text-blue-800">Blockchain Record</span>
                      </div>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => onViewBlockchain(contract.id)}
                        className="bg-transparent"
                      >
                        <ExternalLink className="w-4 h-4 mr-2" />
                        View
                      </Button>
                    </div>
                    <p className="text-xs font-mono text-blue-700 mt-1">{contract.blockchainHash}</p>
                  </div>

                  {/* Actions */}
                  <div className="flex justify-between items-center">
                    <div className="flex space-x-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => onMessageEmployer(contract.id)}
                        className="bg-transparent"
                      >
                        <MessageCircle className="w-4 h-4 mr-2" />
                        Message
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => onExportContract(contract.id)}
                        className="bg-transparent"
                      >
                        <Download className="w-4 h-4 mr-2" />
                        Export
                      </Button>
                    </div>
                    {contract.status === "in_progress" && contract.progress >= 100 && (
                      <Button
                        onClick={() => onMarkComplete(contract.id)}
                        className="bg-green-600 hover:bg-green-700 text-white"
                      >
                        <CheckCircle className="w-4 h-4 mr-2" />
                        Mark Complete
                      </Button>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))
          )}
        </TabsContent>

        {/* Completed Contracts */}
        <TabsContent value="completed" className="space-y-4">
          {completedContracts.length === 0 ? (
            <Card>
              <CardContent className="text-center py-12">
                <Award className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-slate-800 mb-2">No Completed Contracts</h3>
                <p className="text-slate-600">Your completed work will appear here</p>
              </CardContent>
            </Card>
          ) : (
            completedContracts.map((contract) => (
              <Card key={contract.id} className="hover:shadow-md transition-shadow">
                <CardContent className="p-6">
                  <div className="flex justify-between items-start mb-4">
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-2">
                        <h3 className="text-lg font-semibold text-slate-800">{contract.jobTitle}</h3>
                        {getStatusBadge(contract.status)}
                      </div>
                      <div className="flex items-center space-x-2 text-slate-600 mb-2">
                        <Building2 className="w-4 h-4" />
                        <span>{contract.employerName}</span>
                        {contract.employerRating && (
                          <div className="flex items-center space-x-1">
                            <Star className="w-4 h-4 text-yellow-400 fill-current" />
                            <span className="text-sm">Rated {contract.employerRating}/5</span>
                          </div>
                        )}
                      </div>
                      <div className="flex items-center space-x-4 text-sm text-slate-500">
                        <span className="flex items-center">
                          <Calendar className="w-4 h-4 mr-1" />
                          Completed {formatDate(contract.endDate)}
                        </span>
                        <span className="flex items-center">
                          <DollarSign className="w-4 h-4 mr-1" />
                          {contract.compensation}
                        </span>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-2xl font-bold text-green-600 mb-1">100%</div>
                      <p className="text-xs text-slate-500">Complete</p>
                    </div>
                  </div>

                  {/* Rating Section */}
                  {!contract.myRating && (
                    <div className="bg-yellow-50 p-3 rounded-lg mb-4">
                      <p className="text-sm text-yellow-800 mb-2">Rate your experience with this employer</p>
                      <Button
                        size="sm"
                        onClick={() => setShowRatingModal(contract.id)}
                        className="bg-yellow-600 hover:bg-yellow-700 text-white"
                      >
                        <Star className="w-4 h-4 mr-2" />
                        Rate Employer
                      </Button>
                    </div>
                  )}

                  {/* Actions */}
                  <div className="flex space-x-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => onViewBlockchain(contract.id)}
                      className="bg-transparent"
                    >
                      <Shield className="w-4 h-4 mr-2" />
                      Blockchain Record
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => onExportContract(contract.id)}
                      className="bg-transparent"
                    >
                      <Download className="w-4 h-4 mr-2" />
                      Export Contract
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))
          )}
        </TabsContent>

        {/* Draft Contracts */}
        <TabsContent value="drafts" className="space-y-4">
          {draftContracts.length === 0 ? (
            <Card>
              <CardContent className="text-center py-12">
                <FileText className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-slate-800 mb-2">No Draft Contracts</h3>
                <p className="text-slate-600">Pending contracts will appear here</p>
              </CardContent>
            </Card>
          ) : (
            draftContracts.map((contract) => (
              <Card key={contract.id} className="hover:shadow-md transition-shadow">
                <CardContent className="p-6">
                  <div className="flex justify-between items-start">
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-2">
                        <h3 className="text-lg font-semibold text-slate-800">{contract.jobTitle}</h3>
                        {getStatusBadge(contract.status)}
                      </div>
                      <div className="flex items-center space-x-2 text-slate-600 mb-2">
                        <Building2 className="w-4 h-4" />
                        <span>{contract.employerName}</span>
                      </div>
                      <p className="text-sm text-slate-500">Waiting for your signature</p>
                    </div>
                    <Button className="bg-blue-600 hover:bg-blue-700 text-white">
                      <CheckCircle className="w-4 h-4 mr-2" />
                      Review & Sign
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))
          )}
        </TabsContent>
      </Tabs>

      {/* Rating Modal */}
      {showRatingModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <Card className="w-full max-w-md">
            <CardHeader>
              <CardTitle>Rate Your Employer</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Rating</label>
                <div className="flex space-x-1">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button key={star} onClick={() => setRating(star)} className="focus:outline-none">
                      <Star
                        className={`w-8 h-8 ${star <= rating ? "text-yellow-400 fill-current" : "text-gray-300"}`}
                      />
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Review</label>
                <textarea
                  value={review}
                  onChange={(e) => setReview(e.target.value)}
                  placeholder="Share your experience working with this employer..."
                  className="w-full p-3 border border-gray-300 rounded-md"
                  rows={4}
                />
              </div>
              <div className="flex justify-end space-x-2">
                <Button variant="outline" onClick={() => setShowRatingModal(null)}>
                  Cancel
                </Button>
                <Button
                  onClick={() => handleRateEmployer(showRatingModal)}
                  disabled={!review.trim()}
                  className="bg-blue-600 hover:bg-blue-700 text-white"
                >
                  Submit Rating
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  )
}
