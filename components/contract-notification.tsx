"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  Bell,
  CheckCircle,
  Clock,
  FileText,
  Shield,
  X,
  Calendar,
  DollarSign,
  MapPin,
  Building2,
  User,
  Star,
} from "lucide-react"

interface ContractNotificationProps {
  contract: {
    id: string
    employerName: string
    jobTitle: string
    workScope: string
    deliverables: string
    startDate: string
    endDate: string
    compensation: string
    paymentTerms: string
    workLocation: string
    blockchainHash: string
    employerRating: number
    employerReviews: number
  }
  onSign: (contractId: string) => void
  onReject: (contractId: string) => void
  onClose: () => void
}

export function ContractNotification({ contract, onSign, onReject, onClose }: ContractNotificationProps) {
  const [showFullContract, setShowFullContract] = useState(false)

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    })
  }

  if (!showFullContract) {
    return (
      <div className="fixed top-4 right-4 z-50 w-96">
        <Card className="border-0 shadow-2xl bg-white">
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                  <Bell className="w-4 h-4 text-blue-600" />
                </div>
                <CardTitle className="text-lg">Contract Offer</CardTitle>
              </div>
              <Button variant="ghost" size="sm" onClick={onClose}>
                <X className="w-4 h-4" />
              </Button>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <p className="text-sm text-slate-600 mb-2">
                You've been offered a contract by <span className="font-semibold">{contract.employerName}</span>
              </p>
              <p className="font-semibold text-slate-800">{contract.jobTitle}</p>
              <div className="flex items-center space-x-2 mt-1">
                <Star className="w-4 h-4 text-yellow-400 fill-current" />
                <span className="text-sm text-slate-600">
                  {contract.employerRating}/5 ({contract.employerReviews} reviews)
                </span>
              </div>
            </div>

            <div className="space-y-2 text-sm">
              <div className="flex items-center space-x-2">
                <DollarSign className="w-4 h-4 text-slate-500" />
                <span>{contract.compensation}</span>
              </div>
              <div className="flex items-center space-x-2">
                <Calendar className="w-4 h-4 text-slate-500" />
                <span>
                  {formatDate(contract.startDate)} - {formatDate(contract.endDate)}
                </span>
              </div>
              <div className="flex items-center space-x-2">
                <MapPin className="w-4 h-4 text-slate-500" />
                <span className="capitalize">{contract.workLocation}</span>
              </div>
            </div>

            <div className="bg-blue-50 p-3 rounded-lg">
              <div className="flex items-center space-x-2 text-blue-800 text-sm">
                <Shield className="w-4 h-4" />
                <span>Blockchain Secured Contract</span>
              </div>
            </div>

            <div className="flex space-x-2">
              <Button variant="outline" size="sm" onClick={() => setShowFullContract(true)} className="flex-1">
                <FileText className="w-4 h-4 mr-2" />
                View Contract
              </Button>
              <Button
                size="sm"
                onClick={() => onSign(contract.id)}
                className="flex-1 bg-green-600 hover:bg-green-700 text-white"
              >
                <CheckCircle className="w-4 h-4 mr-2" />
                Sign Now
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <Card className="w-full max-w-4xl h-[90vh] flex flex-col border-0 shadow-2xl">
        {/* Header */}
        <CardHeader className="border-b border-gray-200 bg-white">
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="text-xl">Contract Preview</CardTitle>
              <p className="text-slate-600">Review and sign your work agreement</p>
            </div>
            <div className="flex items-center space-x-2">
              <Badge className="bg-green-100 text-green-700">
                <Shield className="w-4 h-4 mr-1" />
                Blockchain Secured
              </Badge>
              <Button variant="ghost" size="sm" onClick={() => setShowFullContract(false)}>
                <X className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </CardHeader>

        {/* Contract Content */}
        <CardContent className="flex-1 overflow-y-auto p-6">
          <div className="bg-white border-2 border-gray-200 rounded-lg p-8 space-y-6">
            <div className="text-center border-b pb-4">
              <h2 className="text-2xl font-bold text-slate-800">WORK AGREEMENT</h2>
              <p className="text-slate-600 mt-2">Smart Contract powered by Hyperledger Fabric</p>
              <div className="mt-2">
                <Badge className="bg-blue-100 text-blue-700">
                  <Clock className="w-3 h-3 mr-1" />
                  Action Required: Your Signature
                </Badge>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-8">
              <div>
                <h3 className="font-semibold text-slate-800 mb-2 flex items-center">
                  <Building2 className="w-4 h-4 mr-2" />
                  Employer
                </h3>
                <p className="text-slate-600">{contract.employerName}</p>
                <div className="flex items-center space-x-1 mt-1">
                  <Star className="w-4 h-4 text-yellow-400 fill-current" />
                  <span className="text-sm text-slate-600">
                    {contract.employerRating}/5 ({contract.employerReviews} reviews)
                  </span>
                </div>
              </div>
              <div>
                <h3 className="font-semibold text-slate-800 mb-2 flex items-center">
                  <User className="w-4 h-4 mr-2" />
                  Contractor
                </h3>
                <p className="text-slate-600">You (Job Seeker)</p>
                <p className="text-sm text-slate-500">Awaiting your signature</p>
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <h3 className="font-semibold text-slate-800 mb-2">Position</h3>
                <p className="text-slate-600">{contract.jobTitle}</p>
              </div>

              <div>
                <h3 className="font-semibold text-slate-800 mb-2">Work Scope</h3>
                <p className="text-slate-600 whitespace-pre-wrap">{contract.workScope}</p>
              </div>

              <div>
                <h3 className="font-semibold text-slate-800 mb-2">Deliverables</h3>
                <p className="text-slate-600 whitespace-pre-wrap">{contract.deliverables}</p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <h3 className="font-semibold text-slate-800 mb-2 flex items-center">
                    <Calendar className="w-4 h-4 mr-2" />
                    Duration
                  </h3>
                  <p className="text-slate-600">
                    {formatDate(contract.startDate)} - {formatDate(contract.endDate)}
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-slate-800 mb-2 flex items-center">
                    <DollarSign className="w-4 h-4 mr-2" />
                    Compensation
                  </h3>
                  <p className="text-slate-600">{contract.compensation}</p>
                  <p className="text-sm text-slate-500">Payment: {contract.paymentTerms}</p>
                </div>
              </div>

              <div>
                <h3 className="font-semibold text-slate-800 mb-2 flex items-center">
                  <MapPin className="w-4 h-4 mr-2" />
                  Work Location
                </h3>
                <p className="text-slate-600 capitalize">{contract.workLocation}</p>
              </div>
            </div>

            <div className="border-t pt-4">
              <div className="bg-green-50 p-4 rounded-lg">
                <div className="flex items-center space-x-2 text-sm text-green-800 mb-2">
                  <Shield className="w-4 h-4" />
                  <span className="font-medium">Blockchain Security</span>
                </div>
                <p className="text-sm text-green-700">
                  Contract Hash: <span className="font-mono">{contract.blockchainHash}</span>
                </p>
                <p className="text-xs text-green-600 mt-1">
                  This contract will be immutably stored on Hyperledger Fabric upon your signature
                </p>
              </div>
            </div>
          </div>
        </CardContent>

        {/* Footer Actions */}
        <div className="border-t border-gray-200 p-6 bg-white">
          <div className="flex justify-between items-center">
            <div className="flex space-x-2">
              <Button
                variant="outline"
                onClick={() => onReject(contract.id)}
                className="text-red-600 border-red-200 hover:bg-red-50"
              >
                Decline Contract
              </Button>
              <Button variant="outline" onClick={() => setShowFullContract(false)}>
                Close Preview
              </Button>
            </div>
            <Button onClick={() => onSign(contract.id)} className="bg-green-600 hover:bg-green-700 text-white">
              <CheckCircle className="w-4 h-4 mr-2" />
              Sign via eSignet
            </Button>
          </div>
          <p className="text-xs text-slate-500 text-center mt-2">
            By signing, you agree to the terms and conditions outlined in this contract
          </p>
        </div>
      </Card>
    </div>
  )
}
