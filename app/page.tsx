"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  ArrowRight,
  Shield,
  Users,
  Building2,
  GraduationCap,
  Settings,
  Sparkles,
  CheckCircle,
  Clock,
  XCircle,
} from "lucide-react"
import Link from "next/link"

export default function LandingPage() {
  const [selectedRole, setSelectedRole] = useState<string | null>(null)

  const roles = [
    {
      id: "job-seeker",
      title: "Job Seeker",
      description: "Find verified opportunities with AI-powered matching",
      icon: Users,
      color: "bg-blue-500",
      features: ["AI Job Matching", "Credential Verification", "Trust Score Building", "Smart Contracts"],
    },
    {
      id: "employer",
      title: "Employer",
      description: "Hire verified talent with confidence",
      icon: Building2,
      color: "bg-sky-500",
      features: ["Verified Candidates", "Smart Contracts", "AI Matching Engine", "Trust-based Hiring"],
    },
    {
      id: "institution",
      title: "Institution",
      description: "Verify credentials and build trust",
      icon: GraduationCap,
      color: "bg-blue-600",
      features: ["Digital Signatures", "Blockchain Verification", "Credential Management", "Trust Network"],
    },
    {
      id: "admin",
      title: "Admin",
      description: "Manage platform and ensure security",
      icon: Settings,
      color: "bg-slate-600",
      features: ["Risk Monitoring", "Audit Logs", "Analytics Dashboard", "Fraud Detection"],
    },
  ]

  const statusBadges = [
    { label: "Verified", color: "bg-green-500", icon: CheckCircle },
    { label: "Pending", color: "bg-yellow-400", icon: Clock },
    { label: "Rejected", color: "bg-red-500", icon: XCircle },
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-sky-500 rounded-2xl flex items-center justify-center">
                <Shield className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-slate-800">Smartwork</h1>
                <p className="text-sm text-slate-600">AI-Powered Job Ecosystem</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <Button variant="outline" className="border-blue-200 text-blue-600 hover:bg-blue-50 bg-transparent">
                Learn More
              </Button>
              <Link href="/signup">
                <Button className="bg-blue-600 hover:bg-blue-700 text-white">
                  Get Started
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <div className="flex items-center justify-center mb-6">
            <Badge className="bg-blue-100 text-blue-700 hover:bg-blue-200 px-4 py-2 text-sm font-medium">
              <Sparkles className="w-4 h-4 mr-2" />
              Powered by AI & Blockchain
            </Badge>
          </div>
          <h1 className="text-5xl font-bold text-slate-800 mb-6 leading-tight">
            Trustworthy Work Starts with{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-sky-500">
              Verified Identity
            </span>
          </h1>
          <p className="text-xl text-slate-600 mb-12 max-w-3xl mx-auto leading-relaxed">
            Ethiopia's first AI-powered, decentralized job ecosystem. Connect verified talent with trusted employers
            through blockchain-backed credentials and smart contracts.
          </p>

          {/* Status Badges Demo */}
          <div className="flex items-center justify-center space-x-4 mb-12">
            {statusBadges.map((badge) => (
              <div key={badge.label} className="flex items-center space-x-2">
                <div className={`w-3 h-3 rounded-full ${badge.color}`} />
                <span className="text-sm text-slate-600">{badge.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Role Selection */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-slate-800 mb-4">Choose Your Role</h2>
            <p className="text-lg text-slate-600">Select your role to access tailored features and workflows</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {roles.map((role) => {
              const Icon = role.icon
              return (
                <Card
                  key={role.id}
                  className={`cursor-pointer transition-all duration-300 hover:shadow-lg hover:shadow-blue-100 border-2 ${
                    selectedRole === role.id
                      ? "border-blue-500 shadow-lg shadow-blue-100"
                      : "border-gray-200 hover:border-blue-300"
                  }`}
                  onClick={() => setSelectedRole(role.id)}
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
                    <ul className="space-y-2">
                      {role.features.map((feature, index) => (
                        <li key={index} className="flex items-center text-sm text-slate-600">
                          <CheckCircle className="w-4 h-4 text-green-500 mr-2 flex-shrink-0" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                    <Link href={`/signup?role=${role.id}`}>
                      <Button className="w-full mt-6 bg-blue-600 hover:bg-blue-700 text-white">
                        Get Started
                        <ArrowRight className="w-4 h-4 ml-2" />
                      </Button>
                    </Link>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-slate-800 mb-4">Platform Features</h2>
            <p className="text-lg text-slate-600">Built on cutting-edge technology for maximum trust and efficiency</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="border-0 shadow-md hover:shadow-lg transition-shadow duration-300">
              <CardHeader>
                <div className="w-12 h-12 bg-blue-100 rounded-2xl flex items-center justify-center mb-4">
                  <Shield className="w-6 h-6 text-blue-600" />
                </div>
                <CardTitle className="text-xl text-slate-800">Fayda Digital ID</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-slate-600">
                  Secure OIDC authentication with Ethiopia's national digital identity system
                </p>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-md hover:shadow-lg transition-shadow duration-300">
              <CardHeader>
                <div className="w-12 h-12 bg-sky-100 rounded-2xl flex items-center justify-center mb-4">
                  <GraduationCap className="w-6 h-6 text-sky-600" />
                </div>
                <CardTitle className="text-xl text-slate-800">Blockchain Verification</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-slate-600">Hyperledger Fabric-powered credential verification and smart contracts</p>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-md hover:shadow-lg transition-shadow duration-300">
              <CardHeader>
                <div className="w-12 h-12 bg-green-100 rounded-2xl flex items-center justify-center mb-4">
                  <Sparkles className="w-6 h-6 text-green-600" />
                </div>
                <CardTitle className="text-xl text-slate-800">AI Matching Engine</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-slate-600">
                  Intelligent job matching based on skills, trust scores, and compatibility
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-800 text-white py-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-sky-500 rounded-2xl flex items-center justify-center">
                <Shield className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-xl font-bold">Smartwork</h3>
                <p className="text-slate-400">Empowering Ethiopia's workforce</p>
              </div>
            </div>
            <div className="text-slate-400">
              <p>&copy; 2024 Smartwork. All rights reserved.</p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
