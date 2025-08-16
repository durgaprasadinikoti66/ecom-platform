import { ProtectedRoute } from "@/components/auth/protected-route"
import { DashboardLayout } from "@/components/dashboard-layout"
import { OrderManagement } from "@/components/orders/order-management"

export default function OrdersPage() {
  return (
    <ProtectedRoute>
      <DashboardLayout>
        <OrderManagement />
      </DashboardLayout>
    </ProtectedRoute>
  )
}
