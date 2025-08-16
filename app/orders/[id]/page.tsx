import { ProtectedRoute } from "@/components/auth/protected-route"
import { DashboardLayout } from "@/components/dashboard-layout"
import { OrderDetails } from "@/components/orders/order-details"

export default function OrderDetailsPage({ params }: { params: { id: string } }) {
  return (
    <ProtectedRoute>
      <DashboardLayout>
        <OrderDetails orderId={params.id} />
      </DashboardLayout>
    </ProtectedRoute>
  )
}
