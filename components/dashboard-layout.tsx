"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarRail,
  SidebarTrigger,
} from "@/components/ui/sidebar"
import {
  Shield,
  Bell,
  MessageCircle,
  Home,
  Users,
  Building2,
  GraduationCap,
  Settings,
  Briefcase,
  FileText,
  Award,
  BarChart3,
  AlertTriangle,
  LogOut,
  User,
} from "lucide-react"
import { ChatBot } from "@/components/chat-bot"

interface DashboardLayoutProps {
  children: React.ReactNode
  userRole: "job-seeker" | "employer" | "institution" | "admin"
  userName: string
}

export function DashboardLayout({ children, userRole, userName }: DashboardLayoutProps) {
  const [showChatBot, setShowChatBot] = useState(false)
  const [notifications] = useState(3)

  const getNavigationItems = () => {
    switch (userRole) {
      case "job-seeker":
        return [
          { title: "Dashboard", url: "/dashboard/job-seeker", icon: Home },
          { title: "Job Matches", url: "/dashboard/job-seeker#jobs", icon: Briefcase },
          { title: "My Credentials", url: "/dashboard/job-seeker#credentials", icon: Award },
          { title: "Work History", url: "/dashboard/job-seeker#history", icon: FileText },
          { title: "Profile", url: "/dashboard/job-seeker#profile", icon: User },
        ]
      case "employer":
        return [
          { title: "Dashboard", url: "/dashboard/employer", icon: Home },
          { title: "Applications", url: "/dashboard/employer#applications", icon: Users },
          { title: "Job Posts", url: "/dashboard/employer#jobs", icon: Briefcase },
          { title: "Contracts", url: "/dashboard/employer#contracts", icon: FileText },
          { title: "AI Matching", url: "/dashboard/employer#matching", icon: BarChart3 },
        ]
      case "institution":
        return [
          { title: "Dashboard", url: "/dashboard/institution", icon: Home },
          { title: "Pending Requests", url: "/dashboard/institution#pending", icon: FileText },
          { title: "Verified Credentials", url: "/dashboard/institution#verified", icon: Award },
          { title: "Analytics", url: "/dashboard/institution#analytics", icon: BarChart3 },
          { title: "Blockchain Records", url: "/dashboard/institution#blockchain", icon: Shield },
        ]
      case "admin":
        return [
          { title: "Dashboard", url: "/dashboard/admin", icon: Home },
          { title: "Risk & Fraud", url: "/dashboard/admin#risk", icon: AlertTriangle },
          { title: "Approvals", url: "/dashboard/admin#approvals", icon: FileText },
          { title: "Audit Logs", url: "/dashboard/admin#audit", icon: Shield },
          { title: "Analytics", url: "/dashboard/admin#analytics", icon: BarChart3 },
        ]
      default:
        return []
    }
  }

  const getRoleIcon = () => {
    switch (userRole) {
      case "job-seeker":
        return Users
      case "employer":
        return Building2
      case "institution":
        return GraduationCap
      case "admin":
        return Settings
      default:
        return User
    }
  }

  const getRoleColor = () => {
    switch (userRole) {
      case "job-seeker":
        return "bg-blue-500"
      case "employer":
        return "bg-sky-500"
      case "institution":
        return "bg-blue-600"
      case "admin":
        return "bg-red-500"
      default:
        return "bg-gray-500"
    }
  }

  const navigationItems = getNavigationItems()
  const RoleIcon = getRoleIcon()

  return (
    <SidebarProvider>
      <div className="flex min-h-screen w-full">
        <Sidebar variant="inset">
          <SidebarHeader>
            <div className="flex items-center space-x-3 px-4 py-2">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-sky-500 rounded-2xl flex items-center justify-center">
                <Shield className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-lg font-bold text-slate-800">Smartwork</h1>
                <p className="text-xs text-slate-600">AI-Powered Ecosystem</p>
              </div>
            </div>
          </SidebarHeader>

          <SidebarContent>
            <SidebarGroup>
              <SidebarGroupLabel>Navigation</SidebarGroupLabel>
              <SidebarGroupContent>
                <SidebarMenu>
                  {navigationItems.map((item) => (
                    <SidebarMenuItem key={item.title}>
                      <SidebarMenuButton asChild>
                        <a href={item.url}>
                          <item.icon className="w-4 h-4" />
                          <span>{item.title}</span>
                        </a>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  ))}
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>
          </SidebarContent>

          <SidebarFooter>
            <SidebarMenu>
              <SidebarMenuItem>
                <div className="flex items-center space-x-3 px-4 py-3 bg-gray-50 rounded-2xl">
                  <div className={`w-8 h-8 ${getRoleColor()} rounded-xl flex items-center justify-center`}>
                    <RoleIcon className="w-4 h-4 text-white" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-slate-800 truncate">{userName}</p>
                    <p className="text-xs text-slate-500 capitalize">{userRole.replace("-", " ")}</p>
                  </div>
                </div>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton>
                  <LogOut className="w-4 h-4" />
                  <span>Sign Out</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarFooter>

          <SidebarRail />
        </Sidebar>

        <SidebarInset>
          {/* Top Navigation Bar */}
          <header className="flex h-16 shrink-0 items-center gap-2 border-b border-gray-200 bg-white px-4">
            <SidebarTrigger className="-ml-1" />
            <div className="flex-1" />
            <div className="flex items-center space-x-4">
              {/* Notifications */}
              <Button variant="ghost" size="sm" className="relative">
                <Bell className="w-5 h-5" />
                {notifications > 0 && (
                  <Badge className="absolute -top-1 -right-1 w-5 h-5 p-0 flex items-center justify-center bg-red-500 text-white text-xs">
                    {notifications}
                  </Badge>
                )}
              </Button>

              {/* AI Chat Assistant */}
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setShowChatBot(true)}
                className="text-blue-600 hover:bg-blue-50"
              >
                <MessageCircle className="w-5 h-5 mr-2" />
                AI Assistant
              </Button>
            </div>
          </header>

          {/* Main Content */}
          <main className="flex-1 p-6 bg-gray-50">{children}</main>
        </SidebarInset>
      </div>

      {/* AI Chat Bot */}
      <ChatBot isOpen={showChatBot} onClose={() => setShowChatBot(false)} userRole={userRole} />
    </SidebarProvider>
  )
}
