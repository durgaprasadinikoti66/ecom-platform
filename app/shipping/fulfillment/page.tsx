import { ProtectedRoute } from "@/components/auth/protected-route"
import { DashboardLayout } from "@/components/dashboard-layout"
import { FulfillmentCenter } from "@/components/shipping/fulfillment-center"

export default function FulfillmentPage() {
  return (
    <ProtectedRoute requiredRole="operator">
      <DashboardLayout>
        <FulfillmentCenter />
      </DashboardLayout>
    </ProtectedRoute>
  )
}
