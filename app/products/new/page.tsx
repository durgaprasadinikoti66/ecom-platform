import { ProtectedRoute } from "@/components/auth/protected-route"
import { DashboardLayout } from "@/components/dashboard-layout"
import { ProductForm } from "@/components/products/product-form"

export default function NewProductPage() {
  return (
    <ProtectedRoute requiredRole="operator">
      <DashboardLayout>
        <div className="space-y-6">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Add New Product</h1>
            <p className="text-muted-foreground">Create a new product for your catalog</p>
          </div>
          <ProductForm />
        </div>
      </DashboardLayout>
    </ProtectedRoute>
  )
}
