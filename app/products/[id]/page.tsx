import { ProtectedRoute } from "@/components/auth/protected-route"
import { DashboardLayout } from "@/components/dashboard-layout"
import { ProductDetails } from "@/components/products/product-details"

export default function ProductDetailsPage({ params }: { params: { id: string } }) {
  return (
    <ProtectedRoute>
      <DashboardLayout>
        <ProductDetails productId={params.id} />
      </DashboardLayout>
    </ProtectedRoute>
  )
}
