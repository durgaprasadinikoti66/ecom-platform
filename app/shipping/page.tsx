import { ProtectedRoute } from "@/components/auth/protected-route"
import { DashboardLayout } from "@/components/dashboard-layout"
import { ShippingDashboard } from "@/components/shipping/shipping-dashboard"

export default function ShippingPage() {
  return (
    <ProtectedRoute>
      <DashboardLayout>
        <ShippingDashboard />
      </DashboardLayout>
    </ProtectedRoute>
  )
}
