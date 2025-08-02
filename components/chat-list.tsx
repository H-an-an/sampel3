"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Search,
  MessageCircle,
  Pin,
  Archive,
  Star,
  CheckCircle,
  Building2,
  Briefcase,
  Filter,
  MoreVertical,
} from "lucide-react"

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

interface ChatListProps {
  onSelectChat: (contact: ChatContact) => void
  selectedChatId?: string
}

export function ChatList({ onSelectChat, selectedChatId }: ChatListProps) {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedTab, setSelectedTab] = useState("all")
  const [showFilters, setShowFilters] = useState(false)

  const contacts: ChatContact[] = [
    {
      id: "1",
      name: "Sarah Tadesse",
      role: "job-seeker",
      avatar: "/placeholder.svg?height=40&width=40",
      lastMessage: "Thank you for considering my application. I'm excited about this opportunity!",
      timestamp: "2 min ago",
      unreadCount: 2,
      isOnline: true,
      isPinned: true,
      isArchived: false,
      trustScore: 4.8,
      verified: true,
      jobTitle: "Senior React Developer",
      projectContext: "Web Development Project",
    },
    {
      id: "2",
      name: "TechCorp Ethiopia",
      role: "employer",
      avatar: "/placeholder.svg?height=40&width=40",
      lastMessage: "We'd like to schedule an interview for next week. Are you available?",
      timestamp: "1 hour ago",
      unreadCount: 0,
      isOnline: false,
      isPinned: false,
      isArchived: false,
      trustScore: 4.6,
      verified: true,
      company: "TechCorp Ethiopia",
      projectContext: "Full Stack Developer Position",
    },
    {
      id: "3",
      name: "Daniel Haile",
      role: "job-seeker",
      avatar: "/placeholder.svg?height=40&width=40",
      lastMessage: "I've completed the first milestone. Please review when you have time.",
      timestamp: "3 hours ago",
      unreadCount: 1,
      isOnline: true,
      isPinned: false,
      isArchived: false,
      trustScore: 4.4,
      verified: true,
      jobTitle: "Full Stack Developer",
      projectContext: "Mobile App Development",
    },
    {
      id: "4",
      name: "Innovate Solutions",
      role: "employer",
      avatar: "/placeholder.svg?height=40&width=40",
      lastMessage: "The project looks great! Let's discuss the next phase.",
      timestamp: "1 day ago",
      unreadCount: 0,
      isOnline: false,
      isPinned: false,
      isArchived: false,
      trustScore: 4.7,
      verified: true,
      company: "Innovate Solutions",
      projectContext: "UI/UX Design Project",
    },
    {
      id: "5",
      name: "Meron Bekele",
      role: "job-seeker",
      avatar: "/placeholder.svg?height=40&width=40",
      lastMessage: "I have some questions about the project requirements.",
      timestamp: "2 days ago",
      unreadCount: 0,
      isOnline: false,
      isPinned: false,
      isArchived: true,
      trustScore: 4.2,
      verified: false,
      jobTitle: "Frontend Developer",
      projectContext: "E-commerce Website",
    },
  ]

  const filteredContacts = contacts.filter((contact) => {
    const matchesSearch =
      searchQuery === "" ||
      contact.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      contact.lastMessage.toLowerCase().includes(searchQuery.toLowerCase()) ||
      contact.projectContext?.toLowerCase().includes(searchQuery.toLowerCase())

    const matchesTab =
      selectedTab === "all" ||
      (selectedTab === "unread" && contact.unreadCount > 0) ||
      (selectedTab === "pinned" && contact.isPinned) ||
      (selectedTab === "archived" && contact.isArchived)

    return matchesSearch && matchesTab && !contact.isArchived
  })

  const archivedContacts = contacts.filter((contact) => contact.isArchived)

  const formatTimestamp = (timestamp: string) => {
    return timestamp
  }

  const getTrustScoreColor = (score: number) => {
    if (score >= 4.5) return "text-green-600"
    if (score >= 4.0) return "text-blue-600"
    if (score >= 3.5) return "text-yellow-600"
    return "text-red-600"
  }

  return (
    <Card className="h-full flex flex-col">
      <CardHeader className="pb-4">
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center">
            <MessageCircle className="w-5 h-5 mr-2 text-blue-600" />
            Messages
          </CardTitle>
          <div className="flex space-x-2">
            <Button variant="ghost" size="sm" onClick={() => setShowFilters(!showFilters)}>
              <Filter className="w-4 h-4" />
            </Button>
            <Button variant="ghost" size="sm">
              <MoreVertical className="w-4 h-4" />
            </Button>
          </div>
        </div>

        {/* Search */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
          <Input
            placeholder="Search conversations..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>

        {/* Filters */}
        {showFilters && (
          <div className="bg-blue-50 p-3 rounded-lg">
            <p className="text-sm font-medium text-slate-700 mb-2">Filter by:</p>
            <div className="flex flex-wrap gap-2">
              <Button variant="outline" size="sm" className="text-xs bg-transparent">
                Employers
              </Button>
              <Button variant="outline" size="sm" className="text-xs bg-transparent">
                Job Seekers
              </Button>
              <Button variant="outline" size="sm" className="text-xs bg-transparent">
                High Trust Score
              </Button>
              <Button variant="outline" size="sm" className="text-xs bg-transparent">
                Active Projects
              </Button>
            </div>
          </div>
        )}
      </CardHeader>

      <CardContent className="flex-1 overflow-hidden p-0">
        <Tabs value={selectedTab} onValueChange={setSelectedTab} className="h-full flex flex-col">
          <TabsList className="grid w-full grid-cols-4 mx-4 mb-4">
            <TabsTrigger value="all">All</TabsTrigger>
            <TabsTrigger value="unread">
              Unread
              {contacts.filter((c) => c.unreadCount > 0).length > 0 && (
                <Badge className="ml-1 bg-red-500 text-white text-xs">
                  {contacts.filter((c) => c.unreadCount > 0).length}
                </Badge>
              )}
            </TabsTrigger>
            <TabsTrigger value="pinned">Pinned</TabsTrigger>
            <TabsTrigger value="archived">Archived</TabsTrigger>
          </TabsList>

          <div className="flex-1 overflow-y-auto">
            <TabsContent value="all" className="mt-0">
              <div className="space-y-1 px-4">
                {filteredContacts.map((contact) => (
                  <div
                    key={contact.id}
                    className={`p-3 rounded-lg cursor-pointer transition-colors hover:bg-gray-50 ${
                      selectedChatId === contact.id ? "bg-blue-50 border-l-4 border-blue-600" : ""
                    }`}
                    onClick={() => onSelectChat(contact)}
                  >
                    <div className="flex items-start space-x-3">
                      <div className="relative">
                        <img
                          src={contact.avatar || "/placeholder.svg"}
                          alt={contact.name}
                          className="w-12 h-12 rounded-full object-cover"
                        />
                        {contact.isOnline && (
                          <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 border-2 border-white rounded-full"></div>
                        )}
                      </div>

                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between mb-1">
                          <div className="flex items-center space-x-2">
                            <h3 className="font-semibold text-slate-800 truncate">{contact.name}</h3>
                            {contact.verified && <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0" />}
                            {contact.isPinned && <Pin className="w-4 h-4 text-blue-500 flex-shrink-0" />}
                          </div>
                          <div className="flex items-center space-x-2">
                            {contact.unreadCount > 0 && (
                              <Badge className="bg-red-500 text-white text-xs">
                                {contact.unreadCount > 99 ? "99+" : contact.unreadCount}
                              </Badge>
                            )}
                            <span className="text-xs text-slate-500">{formatTimestamp(contact.timestamp)}</span>
                          </div>
                        </div>

                        <div className="flex items-center space-x-2 text-sm text-slate-600 mb-2">
                          {contact.role === "employer" ? (
                            <div className="flex items-center space-x-1">
                              <Building2 className="w-3 h-3" />
                              <span className="truncate">{contact.company}</span>
                            </div>
                          ) : (
                            <div className="flex items-center space-x-1">
                              <Briefcase className="w-3 h-3" />
                              <span className="truncate">{contact.jobTitle}</span>
                            </div>
                          )}
                          <span>•</span>
                          <div className="flex items-center space-x-1">
                            <Star className="w-3 h-3 text-yellow-400 fill-current" />
                            <span className={`text-xs ${getTrustScoreColor(contact.trustScore)}`}>
                              {contact.trustScore.toFixed(1)}
                            </span>
                          </div>
                        </div>

                        {contact.projectContext && (
                          <div className="mb-2">
                            <Badge variant="secondary" className="bg-blue-50 text-blue-700 text-xs">
                              {contact.projectContext}
                            </Badge>
                          </div>
                        )}

                        <p className="text-sm text-slate-600 truncate">{contact.lastMessage}</p>
                      </div>
                    </div>
                  </div>
                ))}

                {filteredContacts.length === 0 && (
                  <div className="text-center py-8">
                    <MessageCircle className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                    <h3 className="text-lg font-semibold text-slate-800 mb-2">No conversations found</h3>
                    <p className="text-slate-600">Try adjusting your search or filters</p>
                  </div>
                )}
              </div>
            </TabsContent>

            <TabsContent value="unread" className="mt-0">
              <div className="space-y-1 px-4">
                {filteredContacts
                  .filter((contact) => contact.unreadCount > 0)
                  .map((contact) => (
                    <div
                      key={contact.id}
                      className={`p-3 rounded-lg cursor-pointer transition-colors hover:bg-gray-50 ${
                        selectedChatId === contact.id ? "bg-blue-50 border-l-4 border-blue-600" : ""
                      }`}
                      onClick={() => onSelectChat(contact)}
                    >
                      <div className="flex items-start space-x-3">
                        <div className="relative">
                          <img
                            src={contact.avatar || "/placeholder.svg"}
                            alt={contact.name}
                            className="w-12 h-12 rounded-full object-cover"
                          />
                          {contact.isOnline && (
                            <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 border-2 border-white rounded-full"></div>
                          )}
                        </div>

                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between mb-1">
                            <div className="flex items-center space-x-2">
                              <h3 className="font-semibold text-slate-800 truncate">{contact.name}</h3>
                              {contact.verified && <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0" />}
                            </div>
                            <div className="flex items-center space-x-2">
                              <Badge className="bg-red-500 text-white text-xs">
                                {contact.unreadCount > 99 ? "99+" : contact.unreadCount}
                              </Badge>
                              <span className="text-xs text-slate-500">{formatTimestamp(contact.timestamp)}</span>
                            </div>
                          </div>

                          <div className="flex items-center space-x-2 text-sm text-slate-600 mb-2">
                            {contact.role === "employer" ? (
                              <div className="flex items-center space-x-1">
                                <Building2 className="w-3 h-3" />
                                <span className="truncate">{contact.company}</span>
                              </div>
                            ) : (
                              <div className="flex items-center space-x-1">
                                <Briefcase className="w-3 h-3" />
                                <span className="truncate">{contact.jobTitle}</span>
                              </div>
                            )}
                            <span>•</span>
                            <div className="flex items-center space-x-1">
                              <Star className="w-3 h-3 text-yellow-400 fill-current" />
                              <span className={`text-xs ${getTrustScoreColor(contact.trustScore)}`}>
                                {contact.trustScore.toFixed(1)}
                              </span>
                            </div>
                          </div>

                          <p className="text-sm text-slate-600 truncate font-medium">{contact.lastMessage}</p>
                        </div>
                      </div>
                    </div>
                  ))}
              </div>
            </TabsContent>

            <TabsContent value="pinned" className="mt-0">
              <div className="space-y-1 px-4">
                {filteredContacts
                  .filter((contact) => contact.isPinned)
                  .map((contact) => (
                    <div
                      key={contact.id}
                      className={`p-3 rounded-lg cursor-pointer transition-colors hover:bg-gray-50 ${
                        selectedChatId === contact.id ? "bg-blue-50 border-l-4 border-blue-600" : ""
                      }`}
                      onClick={() => onSelectChat(contact)}
                    >
                      <div className="flex items-start space-x-3">
                        <div className="relative">
                          <img
                            src={contact.avatar || "/placeholder.svg"}
                            alt={contact.name}
                            className="w-12 h-12 rounded-full object-cover"
                          />
                          {contact.isOnline && (
                            <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 border-2 border-white rounded-full"></div>
                          )}
                        </div>

                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between mb-1">
                            <div className="flex items-center space-x-2">
                              <h3 className="font-semibold text-slate-800 truncate">{contact.name}</h3>
                              {contact.verified && <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0" />}
                              <Pin className="w-4 h-4 text-blue-500 flex-shrink-0" />
                            </div>
                            <div className="flex items-center space-x-2">
                              {contact.unreadCount > 0 && (
                                <Badge className="bg-red-500 text-white text-xs">
                                  {contact.unreadCount > 99 ? "99+" : contact.unreadCount}
                                </Badge>
                              )}
                              <span className="text-xs text-slate-500">{formatTimestamp(contact.timestamp)}</span>
                            </div>
                          </div>

                          <div className="flex items-center space-x-2 text-sm text-slate-600 mb-2">
                            {contact.role === "employer" ? (
                              <div className="flex items-center space-x-1">
                                <Building2 className="w-3 h-3" />
                                <span className="truncate">{contact.company}</span>
                              </div>
                            ) : (
                              <div className="flex items-center space-x-1">
                                <Briefcase className="w-3 h-3" />
                                <span className="truncate">{contact.jobTitle}</span>
                              </div>
                            )}
                            <span>•</span>
                            <div className="flex items-center space-x-1">
                              <Star className="w-3 h-3 text-yellow-400 fill-current" />
                              <span className={`text-xs ${getTrustScoreColor(contact.trustScore)}`}>
                                {contact.trustScore.toFixed(1)}
                              </span>
                            </div>
                          </div>

                          <p className="text-sm text-slate-600 truncate">{contact.lastMessage}</p>
                        </div>
                      </div>
                    </div>
                  ))}
              </div>
            </TabsContent>

            <TabsContent value="archived" className="mt-0">
              <div className="space-y-1 px-4">
                {archivedContacts.map((contact) => (
                  <div
                    key={contact.id}
                    className={`p-3 rounded-lg cursor-pointer transition-colors hover:bg-gray-50 opacity-75 ${
                      selectedChatId === contact.id ? "bg-blue-50 border-l-4 border-blue-600" : ""
                    }`}
                    onClick={() => onSelectChat(contact)}
                  >
                    <div className="flex items-start space-x-3">
                      <div className="relative">
                        <img
                          src={contact.avatar || "/placeholder.svg"}
                          alt={contact.name}
                          className="w-12 h-12 rounded-full object-cover"
                        />
                        <Archive className="absolute -bottom-1 -right-1 w-4 h-4 bg-gray-500 text-white rounded-full p-0.5" />
                      </div>

                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between mb-1">
                          <div className="flex items-center space-x-2">
                            <h3 className="font-semibold text-slate-800 truncate">{contact.name}</h3>
                            {contact.verified && <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0" />}
                          </div>
                          <span className="text-xs text-slate-500">{formatTimestamp(contact.timestamp)}</span>
                        </div>

                        <div className="flex items-center space-x-2 text-sm text-slate-600 mb-2">
                          {contact.role === "employer" ? (
                            <div className="flex items-center space-x-1">
                              <Building2 className="w-3 h-3" />
                              <span className="truncate">{contact.company}</span>
                            </div>
                          ) : (
                            <div className="flex items-center space-x-1">
                              <Briefcase className="w-3 h-3" />
                              <span className="truncate">{contact.jobTitle}</span>
                            </div>
                          )}
                          <span>•</span>
                          <div className="flex items-center space-x-1">
                            <Star className="w-3 h-3 text-yellow-400 fill-current" />
                            <span className={`text-xs ${getTrustScoreColor(contact.trustScore)}`}>
                              {contact.trustScore.toFixed(1)}
                            </span>
                          </div>
                        </div>

                        <p className="text-sm text-slate-600 truncate">{contact.lastMessage}</p>
                      </div>
                    </div>
                  </div>
                ))}

                {archivedContacts.length === 0 && (
                  <div className="text-center py-8">
                    <Archive className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                    <h3 className="text-lg font-semibold text-slate-800 mb-2">No archived conversations</h3>
                    <p className="text-slate-600">Archived conversations will appear here</p>
                  </div>
                )}
              </div>
            </TabsContent>
          </div>
        </Tabs>
      </CardContent>
    </Card>
  )
}
