import { ProtectedRoute } from "@/components/auth/protected-route"
import { DashboardLayout } from "@/components/dashboard-layout"
import { InventoryAdjustments } from "@/components/inventory/inventory-adjustments"

export default function InventoryAdjustmentsPage() {
  return (
    <ProtectedRoute requiredRole="operator">
      <DashboardLayout>
        <InventoryAdjustments />
      </DashboardLayout>
    </ProtectedRoute>
  )
}
