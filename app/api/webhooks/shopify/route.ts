import { type NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { eventType, data } = body

    console.log("[v0] Shopify webhook received:", eventType, data)

    switch (eventType) {
      case "orders/create":
        // Handle new order from Shopify
        console.log("[v0] Processing new Shopify order:", data.id)
        return NextResponse.json({ success: true, message: "Order processed" })

      case "inventory_levels/update":
        // Handle inventory update from Shopify
        console.log("[v0] Processing Shopify inventory update:", data.inventory_item_id)
        return NextResponse.json({ success: true, message: "Inventory updated" })

      case "products/update":
        // Handle product update from Shopify
        console.log("[v0] Processing Shopify product update:", data.id)
        return NextResponse.json({ success: true, message: "Product updated" })

      default:
        console.log("[v0] Unknown Shopify webhook event:", eventType)
        return NextResponse.json({ success: false, error: "Unknown event type" }, { status: 400 })
    }
  } catch (error) {
    console.error("[v0] Shopify webhook error:", error)
    return NextResponse.json({ success: false, error: "Webhook processing error" }, { status: 500 })
  }
}
