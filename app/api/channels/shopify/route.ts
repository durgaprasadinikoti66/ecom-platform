import { type NextRequest, NextResponse } from "next/server"

// Mock Shopify API integration
export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url)
  const action = searchParams.get("action")

  try {
    switch (action) {
      case "products":
        return NextResponse.json({
          success: true,
          data: [
            { id: "SHOP123", title: "Wireless Mouse", price: 39.99, stock: 75 },
            { id: "SHOP456", title: "USB Cable", price: 15.99, stock: 0 },
          ],
        })

      case "orders":
        return NextResponse.json({
          success: true,
          data: [
            { id: "SHOP-001", customer: "Alice Brown", total: 449.99, status: "delivered" },
            { id: "SHOP-002", customer: "Bob Johnson", total: 89.99, status: "pending" },
          ],
        })

      case "sync":
        return NextResponse.json({
          success: true,
          message: "Shopify sync completed",
          synced: { products: 67, orders: 34, inventory: 89 },
        })

      default:
        return NextResponse.json({ success: false, error: "Invalid action" }, { status: 400 })
    }
  } catch (error) {
    return NextResponse.json({ success: false, error: "Shopify API error" }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { action, data } = body

    switch (action) {
      case "connect":
        return NextResponse.json({
          success: true,
          message: "Shopify store connected successfully",
          connectionId: "shopify_" + Date.now(),
        })

      case "sync_product":
        return NextResponse.json({
          success: true,
          message: "Product synced to Shopify",
          productId: "SHOP" + Math.random().toString(36).substr(2, 9),
        })

      case "update_inventory":
        return NextResponse.json({
          success: true,
          message: "Inventory updated on Shopify",
          updated: data.quantity,
        })

      default:
        return NextResponse.json({ success: false, error: "Invalid action" }, { status: 400 })
    }
  } catch (error) {
    return NextResponse.json({ success: false, error: "Request processing error" }, { status: 500 })
  }
}
