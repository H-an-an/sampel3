"use client"

import { useState } from "react"
import { ChatList } from "./chat-list"
import { MessagingInterface } from "./messaging-interface"
import { Card } from "@/components/ui/card"
import { MessageCircle } from "lucide-react"

interface ChatContact {
  id: string
  name: string
  role: "employer" | "job-seeker"
  avatar: string
  lastMessage: string
  timestamp: string
  unreadCount: number
  isOnline: boolean
  isPinned: boolean
  isArchived: boolean
  trustScore: number
  verified: boolean
  company?: string
  jobTitle?: string
  projectContext?: string
}

export function MessagingHub() {
  const [selectedChat, setSelectedChat] = useState<ChatContact | null>(null)
  const [isFullscreen, setIsFullscreen] = useState(false)

  const currentUser = {
    id: "current-user",
    name: "TechCorp Ethiopia",
    role: "employer" as const,
    avatar: "/placeholder.svg?height=40&width=40",
  }

  const handleSelectChat = (contact: ChatContact) => {
    setSelectedChat(contact)
  }

  const handleCloseChat = () => {
    setSelectedChat(null)
    setIsFullscreen(false)
  }

  const handleToggleFullscreen = () => {
    setIsFullscreen(!isFullscreen)
  }

  const convertToRecipient = (contact: ChatContact) => ({
    id: contact.id,
    name: contact.name,
    role: contact.role,
    avatar: contact.avatar,
    trustScore: contact.trustScore,
    verified: contact.verified,
    lastSeen: contact.isOnline ? "Online" : "2 hours ago",
    responseTime: "Usually responds within 2 hours",
    isOnline: contact.isOnline,
    company: contact.company,
    location: "Addis Ababa",
    jobTitle: contact.jobTitle,
  })

  if (isFullscreen && selectedChat) {
    return (
      <MessagingInterface
        recipient={convertToRecipient(selectedChat)}
        currentUser={currentUser}
        onClose={handleCloseChat}
        isFullscreen={true}
        onToggleFullscreen={handleToggleFullscreen}
      />
    )
  }

  return (
    <div className="h-screen flex">
      {/* Chat List */}
      <div className="w-1/3 border-r border-gray-200">
        <ChatList onSelectChat={handleSelectChat} selectedChatId={selectedChat?.id} />
      </div>

      {/* Chat Interface */}
      <div className="flex-1">
        {selectedChat ? (
          <MessagingInterface
            recipient={convertToRecipient(selectedChat)}
            currentUser={currentUser}
            onClose={handleCloseChat}
            isFullscreen={false}
            onToggleFullscreen={handleToggleFullscreen}
          />
        ) : (
          <Card className="h-full flex items-center justify-center border-0">
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <MessageCircle className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-lg font-semibold text-slate-800 mb-2">Select a conversation</h3>
              <p className="text-slate-600">Choose a conversation from the list to start messaging</p>
            </div>
          </Card>
        )}
      </div>
    </div>
  )
}
