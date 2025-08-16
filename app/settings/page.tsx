import { ProtectedRoute } from "@/components/auth/protected-route"
import { DashboardLayout } from "@/components/dashboard-layout"
import { UserSettings } from "@/components/settings/user-settings"

export default function SettingsPage() {
  return (
    <ProtectedRoute>
      <DashboardLayout>
        <UserSettings />
      </DashboardLayout>
    </ProtectedRoute>
  )
}
