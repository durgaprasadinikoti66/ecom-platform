import { ProtectedRoute } from "@/components/auth/protected-route"
import { DashboardLayout } from "@/components/dashboard-layout"
import { ChannelManagement } from "@/components/channels/channel-management"

export default function ChannelsPage() {
  return (
    <ProtectedRoute requiredRole="manager">
      <DashboardLayout>
        <ChannelManagement />
      </DashboardLayout>
    </ProtectedRoute>
  )
}
