import { ProtectedRoute } from "@/components/auth/protected-route"
import { DashboardLayout } from "@/components/dashboard-layout"
import { InventoryControl } from "@/components/inventory/inventory-control"

export default function InventoryPage() {
  return (
    <ProtectedRoute>
      <DashboardLayout>
        <InventoryControl />
      </DashboardLayout>
    </ProtectedRoute>
  )
}
