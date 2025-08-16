import { ProtectedRoute } from "@/components/auth/protected-route"
import { DashboardLayout } from "@/components/dashboard-layout"
import { ProductCatalog } from "@/components/products/product-catalog"

export default function ProductsPage() {
  return (
    <ProtectedRoute>
      <DashboardLayout>
        <ProductCatalog />
      </DashboardLayout>
    </ProtectedRoute>
  )
}
