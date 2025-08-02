"use client"

import type React from "react"

import { useState, useEffect, useRef } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import {
  X,
  Send,
  Paperclip,
  Phone,
  Video,
  MoreVertical,
  Star,
  CheckCircle,
  Shield,
  Smile,
  ImageIcon,
  FileText,
  Download,
  Building2,
  Briefcase,
  Search,
  Bell,
  BellOff,
  Maximize2,
  Minimize2,
  Edit3,
  CheckCheck,
  Zap,
  Loader2,
  Reply,
} from "lucide-react"

interface Message {
  id: string
  senderId: string
  senderName: string
  senderRole: "employer" | "job-seeker"
  content: string
  timestamp: Date
  status: "sending" | "sent" | "delivered" | "read"
  type: "text" | "file" | "image" | "system" | "contract" | "meeting"
  fileUrl?: string
  fileName?: string
  fileSize?: string
  imageUrl?: string
  contractId?: string
  meetingId?: string
  replyTo?: string
  edited?: boolean
  reactions?: { emoji: string; users: string[] }[]
}

interface MessagingInterfaceProps {
  recipient: {
    id: string
    name: string
    role: "employer" | "job-seeker"
    avatar: string
    trustScore: number
    verified: boolean
    lastSeen: string
    responseTime: string
    isOnline: boolean
    company?: string
    location?: string
    jobTitle?: string
  }
  currentUser: {
    id: string
    name: string
    role: "employer" | "job-seeker"
    avatar: string
  }
  onClose: () => void
  isFullscreen?: boolean
  onToggleFullscreen?: () => void
}

export function MessagingInterface({
  recipient,
  currentUser,
  onClose,
  isFullscreen = false,
  onToggleFullscreen,
}: MessagingInterfaceProps) {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      senderId: "system",
      senderName: "System",
      senderRole: "employer",
      content: `You're now connected with ${recipient.name}. Messages are encrypted end-to-end for your security. Please maintain professional communication standards.`,
      timestamp: new Date(Date.now() - 5 * 60 * 1000),
      status: "read",
      type: "system",
    },
  ])

  const [newMessage, setNewMessage] = useState("")
  const [isTyping, setIsTyping] = useState(false)
  const [recipientTyping, setRecipientTyping] = useState(false)
  const [showEmojiPicker, setShowEmojiPicker] = useState(false)
  const [selectedFile, setSelectedFile] = useState<File | null>(null)
  const [uploadProgress, setUploadProgress] = useState(0)
  const [isUploading, setIsUploading] = useState(false)
  const [searchQuery, setSearchQuery] = useState("")
  const [showSearch, setShowSearch] = useState(false)
  const [notifications, setNotifications] = useState(true)
  const [sounds, setSounds] = useState(true)
  const [replyingTo, setReplyingTo] = useState<Message | null>(null)
  const [editingMessage, setEditingMessage] = useState<string | null>(null)
  const [editContent, setEditContent] = useState("")

  const messagesEndRef = useRef<HTMLDivElement>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)
  const typingTimeoutRef = useRef<NodeJS.Timeout>()

  // AI-powered conversation starters
  const conversationStarters = [
    "I'm interested in discussing the project requirements in detail.",
    "Could we schedule a call to go over the timeline and deliverables?",
    "I'd like to share my portfolio and previous work examples.",
    "What's the best way to proceed with the next steps?",
    "I have some questions about the project scope and budget.",
  ]

  // Quick responses
  const quickResponses = [
    "Thank you for your message!",
    "I'll get back to you within 24 hours.",
    "Let me review this and respond shortly.",
    "Sounds good, let's proceed.",
    "I need some time to consider this.",
    "Could you provide more details?",
  ]

  // Emoji reactions
  const emojiReactions = ["👍", "❤️", "😊", "👏", "🎉", "🤔", "👎"]

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  // Simulate typing indicator
  useEffect(() => {
    if (newMessage.length > 0) {
      setIsTyping(true)
      if (typingTimeoutRef.current) {
        clearTimeout(typingTimeoutRef.current)
      }
      typingTimeoutRef.current = setTimeout(() => {
        setIsTyping(false)
      }, 1000)
    } else {
      setIsTyping(false)
    }

    return () => {
      if (typingTimeoutRef.current) {
        clearTimeout(typingTimeoutRef.current)
      }
    }
  }, [newMessage])

  const handleSendMessage = async (content: string = newMessage, type: Message["type"] = "text") => {
    if (!content.trim() && !selectedFile) return

    const messageId = Date.now().toString()
    const message: Message = {
      id: messageId,
      senderId: currentUser.id,
      senderName: currentUser.name,
      senderRole: currentUser.role,
      content: content.trim(),
      timestamp: new Date(),
      status: "sending",
      type,
      replyTo: replyingTo?.id,
    }

    // Handle file upload
    if (selectedFile && type === "file") {
      message.fileName = selectedFile.name
      message.fileSize = formatFileSize(selectedFile.size)
      message.fileUrl = URL.createObjectURL(selectedFile)
    }

    setMessages((prev) => [...prev, message])
    setNewMessage("")
    setSelectedFile(null)
    setReplyingTo(null)
    setIsUploading(false)
    setUploadProgress(0)

    // Simulate message delivery
    setTimeout(() => {
      setMessages((prev) => prev.map((msg) => (msg.id === messageId ? { ...msg, status: "sent" } : msg)))
    }, 500)

    setTimeout(() => {
      setMessages((prev) => prev.map((msg) => (msg.id === messageId ? { ...msg, status: "delivered" } : msg)))
    }, 1500)

    setTimeout(() => {
      setMessages((prev) => prev.map((msg) => (msg.id === messageId ? { ...msg, status: "read" } : msg)))
    }, 3000)

    // Simulate recipient typing and response
    if (Math.random() > 0.3) {
      setTimeout(() => {
        setRecipientTyping(true)
      }, 2000)

      setTimeout(() => {
        setRecipientTyping(false)
        const responses = [
          "Thank you for your message! I'll review this and get back to you soon.",
          "This looks great! I have a few questions I'd like to discuss.",
          "Perfect timing! I was just about to reach out to you.",
          "I appreciate you sharing this. Let me take a closer look.",
          "Excellent work! This is exactly what we were looking for.",
        ]

        const autoResponse: Message = {
          id: (Date.now() + 1).toString(),
          senderId: recipient.id,
          senderName: recipient.name,
          senderRole: recipient.role,
          content: responses[Math.floor(Math.random() * responses.length)],
          timestamp: new Date(),
          status: "read",
          type: "text",
        }
        setMessages((prev) => [...prev, autoResponse])
      }, 4000)
    }
  }

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (!file) return

    // Validate file size (max 10MB)
    if (file.size > 10 * 1024 * 1024) {
      alert("File size must be less than 10MB")
      return
    }

    setSelectedFile(file)
    setIsUploading(true)

    // Simulate upload progress
    let progress = 0
    const interval = setInterval(() => {
      progress += 10
      setUploadProgress(progress)
      if (progress >= 100) {
        clearInterval(interval)
        handleSendMessage(file.name, "file")
      }
    }, 200)
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault()
      handleSendMessage()
    }
  }

  const handleEditMessage = (messageId: string, newContent: string) => {
    setMessages((prev) =>
      prev.map((msg) => (msg.id === messageId ? { ...msg, content: newContent, edited: true } : msg)),
    )
    setEditingMessage(null)
    setEditContent("")
  }

  const handleReaction = (messageId: string, emoji: string) => {
    setMessages((prev) =>
      prev.map((msg) => {
        if (msg.id === messageId) {
          const reactions = msg.reactions || []
          const existingReaction = reactions.find((r) => r.emoji === emoji)

          if (existingReaction) {
            if (existingReaction.users.includes(currentUser.id)) {
              // Remove reaction
              existingReaction.users = existingReaction.users.filter((userId) => userId !== currentUser.id)
              if (existingReaction.users.length === 0) {
                return {
                  ...msg,
                  reactions: reactions.filter((r) => r.emoji !== emoji),
                }
              }
            } else {
              // Add reaction
              existingReaction.users.push(currentUser.id)
            }
          } else {
            // New reaction
            reactions.push({ emoji, users: [currentUser.id] })
          }

          return { ...msg, reactions }
        }
        return msg
      }),
    )
  }

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
  }

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return "0 Bytes"
    const k = 1024
    const sizes = ["Bytes", "KB", "MB", "GB"]
    const i = Math.floor(Math.log(bytes) / Math.log(k))
    return Number.parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + " " + sizes[i]
  }

  const getStatusIcon = (status: Message["status"]) => {
    switch (status) {
      case "sending":
        return <Loader2 className="w-3 h-3 text-gray-400 animate-spin" />
      case "sent":
        return <CheckCircle className="w-3 h-3 text-gray-400" />
      case "delivered":
        return <CheckCheck className="w-3 h-3 text-blue-500" />
      case "read":
        return <CheckCheck className="w-3 h-3 text-green-500" />
    }
  }

  const filteredMessages = messages.filter(
    (message) =>
      searchQuery === "" ||
      message.content.toLowerCase().includes(searchQuery.toLowerCase()) ||
      message.senderName.toLowerCase().includes(searchQuery.toLowerCase()),
  )

  const containerClasses = isFullscreen
    ? "fixed inset-0 z-50 bg-white"
    : "fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"

  const cardClasses = isFullscreen
    ? "w-full h-full flex flex-col border-0 rounded-none"
    : "w-full max-w-4xl h-[700px] flex flex-col"

  return (
    <div className={containerClasses}>
      <Card className={cardClasses}>
        {/* Header */}
        <CardHeader className="border-b border-gray-200 p-4 flex-shrink-0">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="relative">
                <img
                  src={recipient.avatar || "/placeholder.svg"}
                  alt={recipient.name}
                  className="w-12 h-12 rounded-full object-cover"
                />
                {recipient.isOnline && (
                  <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 border-2 border-white rounded-full"></div>
                )}
              </div>
              <div>
                <div className="flex items-center space-x-2">
                  <h3 className="font-semibold text-slate-800">{recipient.name}</h3>
                  {recipient.verified && (
                    <Badge className="bg-green-100 text-green-700 text-xs">
                      <CheckCircle className="w-3 h-3 mr-1" />
                      Verified
                    </Badge>
                  )}
                </div>
                <div className="flex items-center space-x-2 text-sm text-slate-600">
                  {recipient.role === "employer" ? (
                    <div className="flex items-center space-x-1">
                      <Building2 className="w-3 h-3" />
                      <span>{recipient.company}</span>
                    </div>
                  ) : (
                    <div className="flex items-center space-x-1">
                      <Briefcase className="w-3 h-3" />
                      <span>{recipient.jobTitle}</span>
                    </div>
                  )}
                  <span>•</span>
                  <div className="flex items-center space-x-1">
                    <Star className="w-3 h-3 text-yellow-500 fill-current" />
                    <span>{recipient.trustScore}/5</span>
                  </div>
                  <span>•</span>
                  <span className={recipient.isOnline ? "text-green-600" : "text-slate-500"}>
                    {recipient.isOnline ? "Online" : recipient.lastSeen}
                  </span>
                </div>
                <p className="text-xs text-slate-500">{recipient.responseTime}</p>
              </div>
            </div>

            <div className="flex items-center space-x-2">
              <Button variant="ghost" size="sm" onClick={() => setShowSearch(!showSearch)}>
                <Search className="w-4 h-4" />
              </Button>
              <Button variant="ghost" size="sm">
                <Phone className="w-4 h-4" />
              </Button>
              <Button variant="ghost" size="sm">
                <Video className="w-4 h-4" />
              </Button>
              <Button variant="ghost" size="sm" onClick={() => setNotifications(!notifications)}>
                {notifications ? <Bell className="w-4 h-4" /> : <BellOff className="w-4 h-4" />}
              </Button>
              {onToggleFullscreen && (
                <Button variant="ghost" size="sm" onClick={onToggleFullscreen}>
                  {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
                </Button>
              )}
              <Button variant="ghost" size="sm">
                <MoreVertical className="w-4 h-4" />
              </Button>
              <Button variant="ghost" size="sm" onClick={onClose}>
                <X className="w-4 h-4" />
              </Button>
            </div>
          </div>

          {/* Search Bar */}
          {showSearch && (
            <div className="mt-4">
              <Input
                placeholder="Search messages..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full"
              />
            </div>
          )}
        </CardHeader>

        {/* Messages */}
        <CardContent className="flex-1 overflow-y-auto p-4 space-y-4">
          {filteredMessages.map((message) => (
            <div key={message.id}>
              {message.type === "system" ? (
                <div className="flex justify-center">
                  <div className="bg-blue-50 text-blue-700 text-xs px-3 py-2 rounded-full flex items-center space-x-1 max-w-md text-center">
                    <Shield className="w-3 h-3 flex-shrink-0" />
                    <span>{message.content}</span>
                  </div>
                </div>
              ) : (
                <div className={`flex ${message.senderId === currentUser.id ? "justify-end" : "justify-start"}`}>
                  <div className="max-w-xs lg:max-w-md group">
                    {/* Reply indicator */}
                    {message.replyTo && (
                      <div className="text-xs text-slate-500 mb-1 px-4">
                        <Reply className="w-3 h-3 inline mr-1" />
                        Replying to message
                      </div>
                    )}

                    <div
                      className={`px-4 py-2 rounded-2xl relative ${
                        message.senderId === currentUser.id ? "bg-blue-600 text-white" : "bg-gray-100 text-slate-800"
                      }`}
                    >
                      {/* Message content */}
                      {editingMessage === message.id ? (
                        <div className="space-y-2">
                          <Textarea
                            value={editContent}
                            onChange={(e) => setEditContent(e.target.value)}
                            className="min-h-[60px] bg-transparent border-none p-0 resize-none"
                          />
                          <div className="flex space-x-2">
                            <Button size="sm" onClick={() => handleEditMessage(message.id, editContent)}>
                              Save
                            </Button>
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => {
                                setEditingMessage(null)
                                setEditContent("")
                              }}
                            >
                              Cancel
                            </Button>
                          </div>
                        </div>
                      ) : (
                        <>
                          {message.type === "file" && (
                            <div className="flex items-center space-x-2 mb-2">
                              <FileText className="w-4 h-4" />
                              <div>
                                <p className="text-sm font-medium">{message.fileName}</p>
                                <p className="text-xs opacity-75">{message.fileSize}</p>
                              </div>
                              <Button size="sm" variant="ghost">
                                <Download className="w-3 h-3" />
                              </Button>
                            </div>
                          )}

                          {message.type === "image" && (
                            <div className="flex items-center space-x-2 mb-2">
                              <ImageIcon className="w-4 h-4" />
                              <div>
                                <p className="text-sm font-medium">Image</p>
                              </div>
                            </div>
                          )}

                          <p className="text-sm whitespace-pre-wrap">{message.content}</p>
                          {message.edited && <span className="text-xs opacity-75 italic"> (edited)</span>}
                        </>
                      )}

                      {/* Message actions (visible on hover) */}
                      <div className="absolute -top-8 right-0 opacity-0 group-hover:opacity-100 transition-opacity bg-white border rounded-lg shadow-lg p-1 flex space-x-1">
                        {emojiReactions.map((emoji) => (
                          <Button
                            key={emoji}
                            variant="ghost"
                            size="sm"
                            className="h-6 w-6 p-0 text-xs"
                            onClick={() => handleReaction(message.id, emoji)}
                          >
                            {emoji}
                          </Button>
                        ))}
                        <Button
                          variant="ghost"
                          size="sm"
                          className="h-6 w-6 p-0"
                          onClick={() => setReplyingTo(message)}
                        >
                          <Reply className="w-3 h-3" />
                        </Button>
                        {message.senderId === currentUser.id && (
                          <Button
                            variant="ghost"
                            size="sm"
                            className="h-6 w-6 p-0"
                            onClick={() => {
                              setEditingMessage(message.id)
                              setEditContent(message.content)
                            }}
                          >
                            <Edit3 className="w-3 h-3" />
                          </Button>
                        )}
                      </div>
                    </div>

                    {/* Reactions */}
                    {message.reactions && message.reactions.length > 0 && (
                      <div className="flex flex-wrap gap-1 mt-1 px-2">
                        {message.reactions.map((reaction, index) => (
                          <Button
                            key={index}
                            variant="ghost"
                            size="sm"
                            className="h-6 px-2 text-xs bg-gray-100 hover:bg-gray-200"
                            onClick={() => handleReaction(message.id, reaction.emoji)}
                          >
                            {reaction.emoji} {reaction.users.length}
                          </Button>
                        ))}
                      </div>
                    )}

                    {/* Message info */}
                    <div
                      className={`flex items-center justify-end space-x-1 mt-1 text-xs ${
                        message.senderId === currentUser.id ? "text-blue-100" : "text-slate-500"
                      }`}
                    >
                      <span>{formatTime(message.timestamp)}</span>
                      {message.senderId === currentUser.id && getStatusIcon(message.status)}
                    </div>
                  </div>
                </div>
              )}
            </div>
          ))}

          {/* Typing indicators */}
          {recipientTyping && (
            <div className="flex justify-start">
              <div className="bg-gray-100 text-slate-800 px-4 py-2 rounded-2xl">
                <div className="flex items-center space-x-1">
                  <div className="flex space-x-1">
                    <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce"></div>
                    <div
                      className="w-2 h-2 bg-slate-400 rounded-full animate-bounce"
                      style={{ animationDelay: "0.1s" }}
                    ></div>
                    <div
                      className="w-2 h-2 bg-slate-400 rounded-full animate-bounce"
                      style={{ animationDelay: "0.2s" }}
                    ></div>
                  </div>
                  <span className="text-xs text-slate-500 ml-2">{recipient.name} is typing...</span>
                </div>
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </CardContent>

        {/* Reply indicator */}
        {replyingTo && (
          <div className="px-4 py-2 bg-blue-50 border-t border-blue-200">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <Reply className="w-4 h-4 text-blue-600" />
                <span className="text-sm text-blue-800">Replying to {replyingTo.senderName}</span>
                <span className="text-xs text-blue-600 truncate max-w-xs">{replyingTo.content}</span>
              </div>
              <Button variant="ghost" size="sm" onClick={() => setReplyingTo(null)}>
                <X className="w-4 h-4" />
              </Button>
            </div>
          </div>
        )}

        {/* File upload progress */}
        {isUploading && (
          <div className="px-4 py-2 bg-blue-50 border-t border-blue-200">
            <div className="flex items-center space-x-2">
              <Loader2 className="w-4 h-4 text-blue-600 animate-spin" />
              <span className="text-sm text-blue-800">Uploading {selectedFile?.name}...</span>
              <div className="flex-1 bg-blue-200 rounded-full h-2">
                <div
                  className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                  style={{ width: `${uploadProgress}%` }}
                ></div>
              </div>
              <span className="text-xs text-blue-600">{uploadProgress}%</span>
            </div>
          </div>
        )}

        {/* Quick responses (show for first few messages) */}
        {messages.length <= 3 && (
          <div className="px-4 py-2 border-t border-gray-100">
            <p className="text-xs text-slate-600 mb-2">💡 Quick responses:</p>
            <div className="flex flex-wrap gap-2">
              {quickResponses.slice(0, 3).map((response, index) => (
                <Button
                  key={index}
                  variant="outline"
                  size="sm"
                  className="text-xs h-auto py-1 px-2 bg-transparent"
                  onClick={() => handleSendMessage(response)}
                >
                  {response}
                </Button>
              ))}
            </div>
          </div>
        )}

        {/* Conversation starters (show initially) */}
        {messages.length === 1 && (
          <div className="px-4 py-2 border-t border-gray-100">
            <p className="text-xs text-slate-600 mb-2">🚀 Conversation starters:</p>
            <div className="flex flex-wrap gap-2">
              {conversationStarters.slice(0, 2).map((starter, index) => (
                <Button
                  key={index}
                  variant="outline"
                  size="sm"
                  className="text-xs h-auto py-1 px-2 bg-transparent"
                  onClick={() => handleSendMessage(starter)}
                >
                  {starter.length > 50 ? `${starter.slice(0, 50)}...` : starter}
                </Button>
              ))}
            </div>
          </div>
        )}

        {/* Input */}
        <div className="border-t border-gray-200 p-4 flex-shrink-0">
          <div className="flex items-end space-x-2">
            <div className="flex space-x-1">
              <input
                type="file"
                ref={fileInputRef}
                onChange={handleFileUpload}
                className="hidden"
                accept=".pdf,.doc,.docx,.txt,.jpg,.jpeg,.png,.gif"
              />
              <Button variant="ghost" size="sm" onClick={() => fileInputRef.current?.click()} disabled={isUploading}>
                <Paperclip className="w-4 h-4" />
              </Button>
              <Button variant="ghost" size="sm" onClick={() => setShowEmojiPicker(!showEmojiPicker)}>
                <Smile className="w-4 h-4" />
              </Button>
            </div>

            <div className="flex-1 relative">
              <Textarea
                value={newMessage}
                onChange={(e) => setNewMessage(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Type your message..."
                className="min-h-[40px] max-h-32 resize-none pr-12"
                rows={1}
              />
              {isTyping && (
                <div className="absolute bottom-2 right-2">
                  <Zap className="w-4 h-4 text-blue-500 animate-pulse" />
                </div>
              )}
            </div>

            <Button
              onClick={() => handleSendMessage()}
              disabled={!newMessage.trim() && !selectedFile}
              size="sm"
              className="bg-blue-600 hover:bg-blue-700 text-white"
            >
              <Send className="w-4 h-4" />
            </Button>
          </div>

          {/* Emoji picker */}
          {showEmojiPicker && (
            <div className="absolute bottom-16 left-4 bg-white border rounded-lg shadow-lg p-2 grid grid-cols-8 gap-1">
              {["😊", "😂", "❤️", "👍", "👎", "😮", "😢", "😡", "🎉", "🤔", "👏", "🙏", "💪", "🔥", "⭐", "✅"].map(
                (emoji) => (
                  <Button
                    key={emoji}
                    variant="ghost"
                    size="sm"
                    className="h-8 w-8 p-0"
                    onClick={() => {
                      setNewMessage(newMessage + emoji)
                      setShowEmojiPicker(false)
                    }}
                  >
                    {emoji}
                  </Button>
                ),
              )}
            </div>
          )}
        </div>
      </Card>
    </div>
  )
}
