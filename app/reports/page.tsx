import { ProtectedRoute } from "@/components/auth/protected-route"
import { DashboardLayout } from "@/components/dashboard-layout"
import { ReportsAnalytics } from "@/components/reports/reports-analytics"

export default function ReportsPage() {
  return (
    <ProtectedRoute requiredRole="viewer">
      <DashboardLayout>
        <ReportsAnalytics />
      </DashboardLayout>
    </ProtectedRoute>
  )
}
