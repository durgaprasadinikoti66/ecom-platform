import { type NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { eventType, data } = body

    console.log("[v0] Amazon webhook received:", eventType, data)

    switch (eventType) {
      case "order.created":
        // Handle new order from Amazon
        console.log("[v0] Processing new Amazon order:", data.orderId)
        return NextResponse.json({ success: true, message: "Order processed" })

      case "inventory.updated":
        // Handle inventory update from Amazon
        console.log("[v0] Processing Amazon inventory update:", data.sku)
        return NextResponse.json({ success: true, message: "Inventory updated" })

      case "product.updated":
        // Handle product update from Amazon
        console.log("[v0] Processing Amazon product update:", data.asin)
        return NextResponse.json({ success: true, message: "Product updated" })

      default:
        console.log("[v0] Unknown Amazon webhook event:", eventType)
        return NextResponse.json({ success: false, error: "Unknown event type" }, { status: 400 })
    }
  } catch (error) {
    console.error("[v0] Amazon webhook error:", error)
    return NextResponse.json({ success: false, error: "Webhook processing error" }, { status: 500 })
  }
}
