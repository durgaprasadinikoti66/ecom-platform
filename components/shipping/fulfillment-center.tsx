"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Checkbox } from "@/components/ui/checkbox"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { ArrowLeft, Package, Printer, Truck, CheckCircle, AlertCircle, Scan, Weight } from "lucide-react"
import Link from "next/link"

// Mock fulfillment data
const mockOrder = {
  id: "ORD-006",
  orderNumber: "#1006",
  customer: {
    name: "Sarah Johnson",
    email: "sarah@example.com",
    phone: "+1 (555) 987-6543",
  },
  channel: "Amazon",
  priority: "high",
  orderDate: "2024-01-15T16:30:00Z",
  shippingAddress: {
    name: "Sarah Johnson",
    street: "789 Ocean Drive",
    city: "Miami",
    state: "FL",
    zip: "33139",
    country: "United States",
  },
  items: [
    {
      id: "1",
      name: "Wireless Bluetooth Headphones",
      sku: "WBH-001",
      quantity: 2,
      location: "A1-B2-C3",
      picked: false,
      image: "/wireless-headphones.png",
    },
    {
      id: "2",
      name: "Smartphone Protective Case",
      sku: "SPC-002",
      quantity: 1,
      location: "A2-B1-C4",
      picked: false,
      image: "/colorful-phone-case-display.png",
    },
  ],
  total: 299.99,
  weight: 0,
  dimensions: { length: 0, width: 0, height: 0 },
}

const carriers = [
  { id: "ups", name: "UPS", services: ["Ground", "2nd Day Air", "Next Day Air"] },
  { id: "fedex", name: "FedEx", services: ["Ground", "Express Saver", "Standard Overnight"] },
  { id: "usps", name: "USPS", services: ["Ground Advantage", "Priority Mail", "Priority Mail Express"] },
]

const shippingRates = [
  { carrier: "UPS", service: "Ground", cost: 12.5, days: "3-5", selected: false },
  { carrier: "FedEx", service: "Ground", cost: 11.75, days: "3-5", selected: true },
  { carrier: "USPS", service: "Priority Mail", cost: 15.2, days: "2-3", selected: false },
  { carrier: "UPS", service: "2nd Day Air", cost: 24.95, days: "2", selected: false },
]

export function FulfillmentCenter() {
  const [currentStep, setCurrentStep] = useState(1)
  const [order] = useState(mockOrder)
  const [pickedItems, setPickedItems] = useState<string[]>([])
  const [packageWeight, setPackageWeight] = useState("")
  const [packageDimensions, setPackageDimensions] = useState({
    length: "",
    width: "",
    height: "",
  })
  const [selectedRate, setSelectedRate] = useState("fedex-ground")
  const [trackingNumber, setTrackingNumber] = useState("")

  const handleItemPicked = (itemId: string) => {
    setPickedItems((prev) => (prev.includes(itemId) ? prev.filter((id) => id !== itemId) : [...prev, itemId]))
  }

  const allItemsPicked = order.items.every((item) => pickedItems.includes(item.id))

  const steps = [
    { id: 1, name: "Pick Items", icon: Package, completed: allItemsPicked },
    { id: 2, name: "Pack & Weigh", icon: Weight, completed: false },
    { id: 3, name: "Select Shipping", icon: Truck, completed: false },
    { id: 4, name: "Generate Label", icon: Printer, completed: false },
  ]

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <Link href="/shipping">
            <Button variant="outline">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Shipping
            </Button>
          </Link>
          <div>
            <h1 className="text-3xl font-bold text-foreground">Fulfillment Center</h1>
            <p className="text-muted-foreground">Process order {order.orderNumber}</p>
          </div>
        </div>
        <Badge className="bg-orange-100 text-orange-800 text-sm px-3 py-1">
          {order.priority.charAt(0).toUpperCase() + order.priority.slice(1)} Priority
        </Badge>
      </div>

      {/* Progress Steps */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex items-center justify-between">
            {steps.map((step, index) => {
              const Icon = step.icon
              const isActive = currentStep === step.id
              const isCompleted = step.completed || currentStep > step.id

              return (
                <div key={step.id} className="flex items-center">
                  <div
                    className={`flex items-center justify-center w-10 h-10 rounded-full border-2 ${
                      isCompleted
                        ? "bg-green-500 border-green-500 text-white"
                        : isActive
                          ? "bg-primary border-primary text-primary-foreground"
                          : "border-gray-300 text-gray-400"
                    }`}
                  >
                    {isCompleted ? <CheckCircle className="h-5 w-5" /> : <Icon className="h-5 w-5" />}
                  </div>
                  <div className="ml-3">
                    <p className={`text-sm font-medium ${isActive ? "text-primary" : "text-muted-foreground"}`}>
                      {step.name}
                    </p>
                  </div>
                  {index < steps.length - 1 && (
                    <div className={`w-16 h-0.5 mx-4 ${isCompleted ? "bg-green-500" : "bg-gray-300"}`} />
                  )}
                </div>
              )
            })}
          </div>
        </CardContent>
      </Card>

      <div className="grid gap-6 md:grid-cols-3">
        {/* Order Details */}
        <Card>
          <CardHeader>
            <CardTitle>Order Details</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <p className="text-sm text-muted-foreground">Customer</p>
              <p className="font-medium">{order.customer.name}</p>
              <p className="text-sm text-muted-foreground">{order.customer.email}</p>
            </div>
            <Separator />
            <div>
              <p className="text-sm text-muted-foreground">Shipping Address</p>
              <div className="text-sm">
                <p className="font-medium">{order.shippingAddress.name}</p>
                <p>{order.shippingAddress.street}</p>
                <p>
                  {order.shippingAddress.city}, {order.shippingAddress.state} {order.shippingAddress.zip}
                </p>
              </div>
            </div>
            <Separator />
            <div>
              <p className="text-sm text-muted-foreground">Order Value</p>
              <p className="font-bold text-lg">${order.total}</p>
            </div>
          </CardContent>
        </Card>

        {/* Fulfillment Process */}
        <div className="md:col-span-2 space-y-6">
          <Tabs value={currentStep.toString()} onValueChange={(value) => setCurrentStep(Number.parseInt(value))}>
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="1" disabled={!allItemsPicked && currentStep !== 1}>
                Pick Items
              </TabsTrigger>
              <TabsTrigger value="2" disabled={!allItemsPicked}>
                Pack & Weigh
              </TabsTrigger>
              <TabsTrigger value="3" disabled={!allItemsPicked}>
                Select Shipping
              </TabsTrigger>
              <TabsTrigger value="4" disabled={!allItemsPicked}>
                Generate Label
              </TabsTrigger>
            </TabsList>

            <TabsContent value="1" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Package className="mr-2 h-5 w-5" />
                    Pick Items
                  </CardTitle>
                  <CardDescription>Locate and pick all items for this order</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {order.items.map((item) => (
                    <div key={item.id} className="flex items-center space-x-4 p-4 border rounded-lg">
                      <Checkbox
                        checked={pickedItems.includes(item.id)}
                        onCheckedChange={() => handleItemPicked(item.id)}
                      />
                      <img
                        src={item.image || "/placeholder.svg"}
                        alt={item.name}
                        className="h-16 w-16 rounded-md object-cover"
                      />
                      <div className="flex-1">
                        <p className="font-medium">{item.name}</p>
                        <p className="text-sm text-muted-foreground">SKU: {item.sku}</p>
                        <p className="text-sm text-muted-foreground">Location: {item.location}</p>
                      </div>
                      <div className="text-right">
                        <p className="font-medium">Qty: {item.quantity}</p>
                        <Badge variant={pickedItems.includes(item.id) ? "default" : "secondary"}>
                          {pickedItems.includes(item.id) ? "Picked" : "Pending"}
                        </Badge>
                      </div>
                    </div>
                  ))}
                  {allItemsPicked && (
                    <Alert>
                      <CheckCircle className="h-4 w-4" />
                      <AlertDescription>All items have been picked! Ready to proceed to packing.</AlertDescription>
                    </Alert>
                  )}
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="2" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Weight className="mr-2 h-5 w-5" />
                    Pack & Weigh
                  </CardTitle>
                  <CardDescription>Pack items and record package dimensions</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="weight">Package Weight (lbs)</Label>
                    <Input
                      id="weight"
                      type="number"
                      step="0.1"
                      placeholder="0.0"
                      value={packageWeight}
                      onChange={(e) => setPackageWeight(e.target.value)}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Package Dimensions (inches)</Label>
                    <div className="grid grid-cols-3 gap-4">
                      <Input
                        placeholder="Length"
                        value={packageDimensions.length}
                        onChange={(e) => setPackageDimensions((prev) => ({ ...prev, length: e.target.value }))}
                      />
                      <Input
                        placeholder="Width"
                        value={packageDimensions.width}
                        onChange={(e) => setPackageDimensions((prev) => ({ ...prev, width: e.target.value }))}
                      />
                      <Input
                        placeholder="Height"
                        value={packageDimensions.height}
                        onChange={(e) => setPackageDimensions((prev) => ({ ...prev, height: e.target.value }))}
                      />
                    </div>
                  </div>
                  <Button className="w-full">
                    <Scan className="mr-2 h-4 w-4" />
                    Scan Package Barcode
                  </Button>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="3" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Truck className="mr-2 h-5 w-5" />
                    Select Shipping
                  </CardTitle>
                  <CardDescription>Choose the best shipping option for this order</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {shippingRates.map((rate, index) => (
                    <div
                      key={index}
                      className={`p-4 border rounded-lg cursor-pointer transition-colors ${
                        selectedRate === `${rate.carrier.toLowerCase()}-${rate.service.toLowerCase().replace(" ", "-")}`
                          ? "border-primary bg-primary/5"
                          : "border-border hover:border-primary/50"
                      }`}
                      onClick={() =>
                        setSelectedRate(`${rate.carrier.toLowerCase()}-${rate.service.toLowerCase().replace(" ", "-")}`)
                      }
                    >
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="font-medium">
                            {rate.carrier} {rate.service}
                          </p>
                          <p className="text-sm text-muted-foreground">{rate.days} business days</p>
                        </div>
                        <div className="text-right">
                          <p className="font-bold text-lg">${rate.cost}</p>
                          {rate.selected && <Badge className="mt-1">Recommended</Badge>}
                        </div>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="4" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Printer className="mr-2 h-5 w-5" />
                    Generate Label
                  </CardTitle>
                  <CardDescription>Create and print shipping label</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="tracking">Tracking Number</Label>
                    <Input
                      id="tracking"
                      placeholder="Will be generated automatically"
                      value={trackingNumber}
                      onChange={(e) => setTrackingNumber(e.target.value)}
                      disabled
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <Button className="w-full">
                      <Printer className="mr-2 h-4 w-4" />
                      Print Shipping Label
                    </Button>
                    <Button variant="outline" className="w-full bg-transparent">
                      <Package className="mr-2 h-4 w-4" />
                      Print Packing Slip
                    </Button>
                  </div>
                  <Alert>
                    <AlertCircle className="h-4 w-4" />
                    <AlertDescription>
                      Once you print the label, the order will be marked as shipped and tracking will begin.
                    </AlertDescription>
                  </Alert>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  )
}
