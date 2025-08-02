"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { X, Send, Bot, User, Sparkles } from "lucide-react"

interface ChatBotProps {
  isOpen: boolean
  onClose: () => void
  userRole: "job-seeker" | "employer" | "institution" | "admin"
}

interface Message {
  id: number
  type: "user" | "bot"
  content: string
  timestamp: string
}

export function ChatBot({ isOpen, onClose, userRole }: ChatBotProps) {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      type: "bot",
      content: getWelcomeMessage(userRole),
      timestamp: new Date().toLocaleTimeString(),
    },
  ])
  const [inputValue, setInputValue] = useState("")

  function getWelcomeMessage(role: string): string {
    switch (role) {
      case "job-seeker":
        return "Hi! I'm your AI assistant. I can help you find jobs, improve your profile, understand credential verification, and guide you through the application process. What would you like to know?"
      case "employer":
        return "Hello! I'm here to help you post jobs, find qualified candidates, understand our AI matching system, and manage smart contracts. How can I assist you today?"
      case "institution":
        return "Welcome! I can help you with credential verification processes, eSignet integration, blockchain records, and managing verification requests. What do you need help with?"
      case "admin":
        return "Hi Admin! I can assist with platform monitoring, fraud detection analysis, user management, and system analytics. What would you like to explore?"
      default:
        return "Hello! I'm your AI assistant. How can I help you today?"
    }
  }

  const handleSendMessage = () => {
    if (!inputValue.trim()) return

    const userMessage: Message = {
      id: messages.length + 1,
      type: "user",
      content: inputValue,
      timestamp: new Date().toLocaleTimeString(),
    }

    setMessages((prev) => [...prev, userMessage])

    // Simulate AI response
    setTimeout(() => {
      const botResponse: Message = {
        id: messages.length + 2,
        type: "bot",
        content: generateBotResponse(inputValue, userRole),
        timestamp: new Date().toLocaleTimeString(),
      }
      setMessages((prev) => [...prev, botResponse])
    }, 1000)

    setInputValue("")
  }

  function generateBotResponse(input: string, role: string): string {
    const lowerInput = input.toLowerCase()

    // Common responses
    if (lowerInput.includes("help") || lowerInput.includes("how")) {
      switch (role) {
        case "job-seeker":
          return "I can help you with: 📋 Finding matching jobs, 🎓 Uploading credentials, 📊 Improving your trust score, 📝 Application tips, and 💼 Understanding smart contracts."
        case "employer":
          return "I can assist with: 📝 Writing job descriptions, 🎯 Using AI matching, 👥 Reviewing candidates, 📋 Creating smart contracts, and 📊 Understanding trust scores."
        case "institution":
          return "I can help with: ✅ Verification processes, 🔐 eSignet integration, ⛓️ Blockchain records, 📊 Analytics, and 🔍 Managing requests."
        case "admin":
          return "I can assist with: 🚨 Risk monitoring, 📊 Platform analytics, 👥 User management, 🔍 Fraud detection, and ⚙️ System administration."
      }
    }

    if (lowerInput.includes("job") && role === "job-seeker") {
      return "Great! Our AI matching engine analyzes your skills, experience, and trust score to find the best job opportunities. Would you like me to explain how to improve your match percentage or help you understand the application process?"
    }

    if (lowerInput.includes("credential") || lowerInput.includes("verify")) {
      return "Credential verification is powered by blockchain technology and eSignet digital signatures. Institutions verify your documents, which are then stored securely on Hyperledger Fabric. This creates an immutable record of your qualifications."
    }

    if (lowerInput.includes("trust score")) {
      return "Your trust score is calculated based on verified credentials, successful work completions, employer ratings, and blockchain-verified activities. Higher scores lead to better job matches and opportunities."
    }

    if (lowerInput.includes("smart contract")) {
      return "Smart contracts automatically manage work agreements between employers and job seekers. They include scope, payment terms, and deliverables. Both parties sign using eSignet, and the contract is stored on blockchain for transparency."
    }

    if (lowerInput.includes("fraud") && role === "admin") {
      return "Our AI fraud detection monitors for identity shifts, duplicate credentials, suspicious patterns, and fake employers. The system flags high-risk activities for manual review and can automatically block suspicious accounts."
    }

    // Default responses
    const defaultResponses = [
      "That's an interesting question! Could you provide more details so I can give you a more specific answer?",
      "I understand you're asking about that topic. Let me help you find the right information based on your role and needs.",
      "Thanks for your question! I'm here to help with platform-specific guidance. What specific aspect would you like to know more about?",
    ]

    return defaultResponses[Math.floor(Math.random() * defaultResponses.length)]
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <Card className="w-full max-w-2xl h-[600px] flex flex-col border-0 shadow-2xl">
        <CardHeader className="border-b border-gray-200 bg-gradient-to-r from-blue-50 to-sky-50">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-sky-500 rounded-2xl flex items-center justify-center">
                <Bot className="w-6 h-6 text-white" />
              </div>
              <div>
                <CardTitle className="text-lg">AI Assistant</CardTitle>
                <div className="flex items-center space-x-2">
                  <Badge className="bg-green-100 text-green-700">
                    <Sparkles className="w-3 h-3 mr-1" />
                    Online
                  </Badge>
                  <span className="text-sm text-slate-600 capitalize">{userRole.replace("-", " ")} Assistant</span>
                </div>
              </div>
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={onClose}
              className="hover:bg-red-50 hover:text-red-600 transition-colors"
              aria-label="Close AI Assistant"
            >
              <X className="w-5 h-5" />
            </Button>
          </div>
        </CardHeader>

        <CardContent className="flex-1 flex flex-col p-0">
          {/* Messages Area */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {messages.map((message) => (
              <div key={message.id} className={`flex ${message.type === "user" ? "justify-end" : "justify-start"}`}>
                <div
                  className={`flex items-start space-x-2 max-w-[80%] ${message.type === "user" ? "flex-row-reverse space-x-reverse" : ""}`}
                >
                  <div
                    className={`w-8 h-8 rounded-xl flex items-center justify-center ${
                      message.type === "user" ? "bg-blue-600" : "bg-gradient-to-br from-blue-600 to-sky-500"
                    }`}
                  >
                    {message.type === "user" ? (
                      <User className="w-4 h-4 text-white" />
                    ) : (
                      <Bot className="w-4 h-4 text-white" />
                    )}
                  </div>
                  <div
                    className={`rounded-2xl px-4 py-3 ${
                      message.type === "user" ? "bg-blue-600 text-white" : "bg-gray-100 text-slate-800"
                    }`}
                  >
                    <p className="text-sm">{message.content}</p>
                    <p className={`text-xs mt-1 ${message.type === "user" ? "text-blue-100" : "text-slate-500"}`}>
                      {message.timestamp}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Input Area */}
          <div className="border-t border-gray-200 p-4">
            <div className="flex space-x-2">
              <Input
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder="Ask me anything about Smartwork..."
                onKeyPress={(e) => e.key === "Enter" && handleSendMessage()}
                className="flex-1"
              />
              <Button
                onClick={handleSendMessage}
                disabled={!inputValue.trim()}
                className="bg-blue-600 hover:bg-blue-700 text-white"
              >
                <Send className="w-4 h-4" />
              </Button>
            </div>
            <p className="text-xs text-slate-500 mt-2 text-center">
              AI assistant powered by context-aware intelligence
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
