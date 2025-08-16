"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Search,
  MoreHorizontal,
  Package,
  Truck,
  Clock,
  CheckCircle,
  AlertCircle,
  Printer,
  Eye,
  RefreshCw,
  Download,
} from "lucide-react"
import Link from "next/link"

// Mock shipping data
const mockShipments = [
  {
    id: "SHIP-001",
    orderId: "ORD-001",
    orderNumber: "#1001",
    customer: "John Doe",
    carrier: "UPS",
    service: "Ground",
    trackingNumber: "1Z999AA1234567890",
    status: "in_transit",
    estimatedDelivery: "2024-01-18",
    shippedDate: "2024-01-16T10:30:00Z",
    cost: 12.5,
    weight: 2.5,
    destination: "New York, NY",
    items: 2,
  },
  {
    id: "SHIP-002",
    orderId: "ORD-002",
    orderNumber: "#1002",
    customer: "Jane Smith",
    carrier: "FedEx",
    service: "Express",
    trackingNumber: "1234567890123456",
    status: "delivered",
    estimatedDelivery: "2024-01-15",
    shippedDate: "2024-01-14T14:20:00Z",
    deliveredDate: "2024-01-15T11:45:00Z",
    cost: 18.75,
    weight: 1.2,
    destination: "Los Angeles, CA",
    items: 1,
  },
  {
    id: "SHIP-003",
    orderId: "ORD-005",
    orderNumber: "#1005",
    customer: "Mike Wilson",
    carrier: "USPS",
    service: "Priority",
    trackingNumber: "9400111899562123456789",
    status: "pending",
    estimatedDelivery: "2024-01-20",
    cost: 8.95,
    weight: 0.8,
    destination: "Chicago, IL",
    items: 1,
  },
]

const pendingFulfillments = [
  {
    id: "ORD-006",
    orderNumber: "#1006",
    customer: "Sarah Johnson",
    channel: "Amazon",
    items: 3,
    priority: "high",
    orderDate: "2024-01-15T16:30:00Z",
    destination: "Miami, FL",
    value: 299.99,
  },
  {
    id: "ORD-007",
    orderNumber: "#1007",
    customer: "David Brown",
    channel: "Shopify",
    items: 1,
    priority: "normal",
    orderDate: "2024-01-15T14:15:00Z",
    destination: "Seattle, WA",
    value: 89.99,
  },
  {
    id: "ORD-008",
    orderNumber: "#1008",
    customer: "Lisa Davis",
    channel: "eBay",
    items: 2,
    priority: "urgent",
    orderDate: "2024-01-15T12:45:00Z",
    destination: "Boston, MA",
    value: 199.99,
  },
]

const shippingStats = {
  totalShipments: 1247,
  pendingFulfillment: 23,
  inTransit: 89,
  delivered: 1135,
  avgShippingCost: 14.25,
  onTimeDelivery: 94.2,
}

function getStatusColor(status: string) {
  switch (status.toLowerCase()) {
    case "pending":
      return "bg-yellow-100 text-yellow-800"
    case "processing":
      return "bg-blue-100 text-blue-800"
    case "shipped":
    case "in_transit":
      return "bg-purple-100 text-purple-800"
    case "delivered":
      return "bg-green-100 text-green-800"
    case "exception":
      return "bg-red-100 text-red-800"
    default:
      return "bg-gray-100 text-gray-800"
  }
}

function getStatusText(status: string) {
  switch (status.toLowerCase()) {
    case "pending":
      return "Pending"
    case "processing":
      return "Processing"
    case "shipped":
      return "Shipped"
    case "in_transit":
      return "In Transit"
    case "delivered":
      return "Delivered"
    case "exception":
      return "Exception"
    default:
      return "Unknown"
  }
}

function getPriorityColor(priority: string) {
  switch (priority.toLowerCase()) {
    case "urgent":
      return "bg-red-100 text-red-800"
    case "high":
      return "bg-orange-100 text-orange-800"
    case "normal":
      return "bg-blue-100 text-blue-800"
    case "low":
      return "bg-gray-100 text-gray-800"
    default:
      return "bg-gray-100 text-gray-800"
  }
}

function formatDate(dateString: string) {
  return new Date(dateString).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  })
}

export function ShippingDashboard() {
  const [searchTerm, setSearchTerm] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")
  const [carrierFilter, setCarrierFilter] = useState("all")

  const filteredShipments = mockShipments.filter((shipment) => {
    const matchesSearch =
      shipment.orderNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
      shipment.customer.toLowerCase().includes(searchTerm.toLowerCase()) ||
      shipment.trackingNumber.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = statusFilter === "all" || shipment.status === statusFilter
    const matchesCarrier = carrierFilter === "all" || shipment.carrier === carrierFilter

    return matchesSearch && matchesStatus && matchesCarrier
  })

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Shipping & Fulfillment</h1>
          <p className="text-muted-foreground">Manage orders, shipments, and fulfillment operations</p>
        </div>
        <div className="flex items-center space-x-2">
          <Button variant="outline">
            <RefreshCw className="mr-2 h-4 w-4" />
            Sync Tracking
          </Button>
          <Button variant="outline">
            <Download className="mr-2 h-4 w-4" />
            Export
          </Button>
          <Link href="/shipping/fulfillment">
            <Button>
              <Package className="mr-2 h-4 w-4" />
              Fulfillment Center
            </Button>
          </Link>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Shipments</CardTitle>
            <Package className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{shippingStats.totalShipments.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">All time</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Pending</CardTitle>
            <Clock className="h-4 w-4 text-yellow-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-yellow-600">{shippingStats.pendingFulfillment}</div>
            <p className="text-xs text-muted-foreground">Awaiting fulfillment</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">In Transit</CardTitle>
            <Truck className="h-4 w-4 text-purple-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-purple-600">{shippingStats.inTransit}</div>
            <p className="text-xs text-muted-foreground">On the way</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Delivered</CardTitle>
            <CheckCircle className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">{shippingStats.delivered}</div>
            <p className="text-xs text-muted-foreground">Successfully delivered</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Avg. Cost</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${shippingStats.avgShippingCost}</div>
            <p className="text-xs text-muted-foreground">Per shipment</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">On-Time Rate</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">{shippingStats.onTimeDelivery}%</div>
            <p className="text-xs text-muted-foreground">Delivery performance</p>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="shipments" className="space-y-6">
        <TabsList>
          <TabsTrigger value="shipments">Active Shipments</TabsTrigger>
          <TabsTrigger value="pending">Pending Fulfillment</TabsTrigger>
        </TabsList>

        <TabsContent value="shipments" className="space-y-6">
          {/* Filters */}
          <Card>
            <CardHeader>
              <CardTitle>Filters</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-4">
                <div className="flex items-center space-x-2">
                  <Search className="h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Search shipments..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-64"
                  />
                </div>
                <Select value={statusFilter} onValueChange={setStatusFilter}>
                  <SelectTrigger className="w-48">
                    <SelectValue placeholder="Status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Status</SelectItem>
                    <SelectItem value="pending">Pending</SelectItem>
                    <SelectItem value="in_transit">In Transit</SelectItem>
                    <SelectItem value="delivered">Delivered</SelectItem>
                    <SelectItem value="exception">Exception</SelectItem>
                  </SelectContent>
                </Select>
                <Select value={carrierFilter} onValueChange={setCarrierFilter}>
                  <SelectTrigger className="w-48">
                    <SelectValue placeholder="Carrier" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Carriers</SelectItem>
                    <SelectItem value="UPS">UPS</SelectItem>
                    <SelectItem value="FedEx">FedEx</SelectItem>
                    <SelectItem value="USPS">USPS</SelectItem>
                    <SelectItem value="DHL">DHL</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          {/* Shipments Table */}
          <Card>
            <CardHeader>
              <CardTitle>Shipments ({filteredShipments.length})</CardTitle>
              <CardDescription>Track and manage your shipments</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Order</TableHead>
                    <TableHead>Customer</TableHead>
                    <TableHead>Carrier</TableHead>
                    <TableHead>Tracking</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Destination</TableHead>
                    <TableHead>Cost</TableHead>
                    <TableHead>Delivery</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredShipments.map((shipment) => (
                    <TableRow key={shipment.id}>
                      <TableCell>
                        <div>
                          <div className="font-medium">{shipment.orderNumber}</div>
                          <div className="text-sm text-muted-foreground">{shipment.items} items</div>
                        </div>
                      </TableCell>
                      <TableCell className="font-medium">{shipment.customer}</TableCell>
                      <TableCell>
                        <div>
                          <div className="font-medium">{shipment.carrier}</div>
                          <div className="text-sm text-muted-foreground">{shipment.service}</div>
                        </div>
                      </TableCell>
                      <TableCell className="font-mono text-sm">{shipment.trackingNumber}</TableCell>
                      <TableCell>
                        <Badge className={getStatusColor(shipment.status)}>{getStatusText(shipment.status)}</Badge>
                      </TableCell>
                      <TableCell>{shipment.destination}</TableCell>
                      <TableCell>${shipment.cost}</TableCell>
                      <TableCell className="text-sm">
                        {shipment.status === "delivered" && shipment.deliveredDate
                          ? formatDate(shipment.deliveredDate)
                          : formatDate(shipment.estimatedDelivery)}
                      </TableCell>
                      <TableCell>
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="icon">
                              <MoreHorizontal className="h-4 w-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuItem>
                              <Eye className="mr-2 h-4 w-4" />
                              Track Shipment
                            </DropdownMenuItem>
                            <DropdownMenuItem>
                              <Printer className="mr-2 h-4 w-4" />
                              Print Label
                            </DropdownMenuItem>
                            <DropdownMenuItem>
                              <RefreshCw className="mr-2 h-4 w-4" />
                              Update Status
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="pending" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <AlertCircle className="mr-2 h-5 w-5 text-yellow-600" />
                Pending Fulfillment ({pendingFulfillments.length})
              </CardTitle>
              <CardDescription>Orders waiting to be processed and shipped</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Order</TableHead>
                    <TableHead>Customer</TableHead>
                    <TableHead>Channel</TableHead>
                    <TableHead>Priority</TableHead>
                    <TableHead>Items</TableHead>
                    <TableHead>Value</TableHead>
                    <TableHead>Destination</TableHead>
                    <TableHead>Order Date</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {pendingFulfillments.map((order) => (
                    <TableRow key={order.id}>
                      <TableCell className="font-medium">{order.orderNumber}</TableCell>
                      <TableCell>{order.customer}</TableCell>
                      <TableCell>
                        <Badge variant="outline">{order.channel}</Badge>
                      </TableCell>
                      <TableCell>
                        <Badge className={getPriorityColor(order.priority)}>
                          {order.priority.charAt(0).toUpperCase() + order.priority.slice(1)}
                        </Badge>
                      </TableCell>
                      <TableCell>{order.items}</TableCell>
                      <TableCell>${order.value}</TableCell>
                      <TableCell>{order.destination}</TableCell>
                      <TableCell className="text-sm">{formatDate(order.orderDate)}</TableCell>
                      <TableCell>
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="icon">
                              <MoreHorizontal className="h-4 w-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuItem>
                              <Package className="mr-2 h-4 w-4" />
                              Start Fulfillment
                            </DropdownMenuItem>
                            <DropdownMenuItem>
                              <Eye className="mr-2 h-4 w-4" />
                              View Order
                            </DropdownMenuItem>
                            <DropdownMenuItem>
                              <Printer className="mr-2 h-4 w-4" />
                              Print Pick List
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
