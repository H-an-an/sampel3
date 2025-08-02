"use client"

import { DashboardLayout } from "@/components/dashboard-layout"
import { MessagingHub } from "@/components/messaging-hub"

export default function MessagesPage() {
  return (
    <DashboardLayout userRole="employer" userName="TechCorp Ethiopia">
      <div className="h-full -m-6">
        <MessagingHub />
      </div>
    </DashboardLayout>
  )
}
