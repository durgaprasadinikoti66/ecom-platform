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
import { Progress } from "@/components/ui/progress"
import { Alert, AlertDescription } from "@/components/ui/alert"
import {
  Search,
  MoreHorizontal,
  Plus,
  Minus,
  AlertTriangle,
  TrendingUp,
  TrendingDown,
  Package,
  Warehouse,
  RefreshCw,
  Download,
  Settings,
} from "lucide-react"
import Link from "next/link"

// Mock inventory data
const mockInventory = [
  {
    id: "1",
    name: "Wireless Bluetooth Headphones",
    sku: "WBH-001",
    category: "Electronics",
    totalStock: 150,
    available: 142,
    reserved: 8,
    reorderPoint: 25,
    reorderQuantity: 100,
    locations: {
      "Warehouse A": 100,
      "Warehouse B": 50,
    },
    channels: {
      Amazon: 45,
      Shopify: 67,
      eBay: 30,
    },
    costPerUnit: 45.0,
    value: 6750.0,
    lastUpdated: "2024-01-15T14:30:00Z",
    status: "in_stock",
  },
  {
    id: "2",
    name: "Smartphone Protective Case",
    sku: "SPC-002",
    category: "Accessories",
    totalStock: 5,
    available: 3,
    reserved: 2,
    reorderPoint: 10,
    reorderQuantity: 50,
    locations: {
      "Warehouse A": 5,
      "Warehouse B": 0,
    },
    channels: {
      Amazon: 2,
      Shopify: 1,
      eBay: 0,
    },
    costPerUnit: 12.0,
    value: 60.0,
    lastUpdated: "2024-01-15T12:15:00Z",
    status: "low_stock",
  },
  {
    id: "3",
    name: "USB-C Charging Cable",
    sku: "UCC-003",
    category: "Accessories",
    totalStock: 0,
    available: 0,
    reserved: 0,
    reorderPoint: 15,
    reorderQuantity: 75,
    locations: {
      "Warehouse A": 0,
      "Warehouse B": 0,
    },
    channels: {
      Amazon: 0,
      Shopify: 0,
      eBay: 0,
    },
    costPerUnit: 8.0,
    value: 0.0,
    lastUpdated: "2024-01-14T16:45:00Z",
    status: "out_of_stock",
  },
  {
    id: "4",
    name: "Wireless Mouse",
    sku: "WM-004",
    category: "Electronics",
    totalStock: 75,
    available: 70,
    reserved: 5,
    reorderPoint: 20,
    reorderQuantity: 60,
    locations: {
      "Warehouse A": 45,
      "Warehouse B": 30,
    },
    channels: {
      Amazon: 25,
      Shopify: 30,
      eBay: 15,
    },
    costPerUnit: 22.0,
    value: 1650.0,
    lastUpdated: "2024-01-15T09:20:00Z",
    status: "in_stock",
  },
]

const inventoryStats = {
  totalProducts: 1234,
  totalValue: 245678.89,
  lowStockItems: 23,
  outOfStockItems: 8,
  reorderAlerts: 15,
}

function getStatusColor(status: string) {
  switch (status) {
    case "in_stock":
      return "bg-green-100 text-green-800"
    case "low_stock":
      return "bg-yellow-100 text-yellow-800"
    case "out_of_stock":
      return "bg-red-100 text-red-800"
    case "overstock":
      return "bg-blue-100 text-blue-800"
    default:
      return "bg-gray-100 text-gray-800"
  }
}

function getStatusText(status: string) {
  switch (status) {
    case "in_stock":
      return "In Stock"
    case "low_stock":
      return "Low Stock"
    case "out_of_stock":
      return "Out of Stock"
    case "overstock":
      return "Overstock"
    default:
      return "Unknown"
  }
}

function getStockLevel(available: number, reorderPoint: number) {
  if (available === 0) return 0
  if (available <= reorderPoint) return 25
  if (available <= reorderPoint * 2) return 50
  return 100
}

function formatDate(dateString: string) {
  return new Date(dateString).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  })
}

export function InventoryControl() {
  const [searchTerm, setSearchTerm] = useState("")
  const [categoryFilter, setCategoryFilter] = useState("all")
  const [statusFilter, setStatusFilter] = useState("all")
  const [locationFilter, setLocationFilter] = useState("all")

  const filteredInventory = mockInventory.filter((item) => {
    const matchesSearch =
      item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.sku.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = categoryFilter === "all" || item.category === categoryFilter
    const matchesStatus = statusFilter === "all" || item.status === statusFilter
    const matchesLocation = locationFilter === "all" || Object.keys(item.locations).includes(locationFilter)

    return matchesSearch && matchesCategory && matchesStatus && matchesLocation
  })

  const lowStockItems = mockInventory.filter((item) => item.status === "low_stock")
  const outOfStockItems = mockInventory.filter((item) => item.status === "out_of_stock")

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Inventory Control</h1>
          <p className="text-muted-foreground">Monitor and manage your inventory across all channels</p>
        </div>
        <div className="flex items-center space-x-2">
          <Button variant="outline">
            <RefreshCw className="mr-2 h-4 w-4" />
            Sync Inventory
          </Button>
          <Button variant="outline">
            <Download className="mr-2 h-4 w-4" />
            Export
          </Button>
          <Link href="/inventory/adjustments">
            <Button>
              <Settings className="mr-2 h-4 w-4" />
              Adjustments
            </Button>
          </Link>
        </div>
      </div>

      {/* Alerts */}
      {(lowStockItems.length > 0 || outOfStockItems.length > 0) && (
        <div className="space-y-2">
          {outOfStockItems.length > 0 && (
            <Alert variant="destructive">
              <AlertTriangle className="h-4 w-4" />
              <AlertDescription>
                <strong>{outOfStockItems.length} products</strong> are out of stock and need immediate restocking.
              </AlertDescription>
            </Alert>
          )}
          {lowStockItems.length > 0 && (
            <Alert>
              <AlertTriangle className="h-4 w-4" />
              <AlertDescription>
                <strong>{lowStockItems.length} products</strong> are running low on stock and may need restocking soon.
              </AlertDescription>
            </Alert>
          )}
        </div>
      )}

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-5">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Products</CardTitle>
            <Package className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{inventoryStats.totalProducts.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">Active SKUs</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Inventory Value</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${inventoryStats.totalValue.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">Total value at cost</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Low Stock</CardTitle>
            <AlertTriangle className="h-4 w-4 text-yellow-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-yellow-600">{inventoryStats.lowStockItems}</div>
            <p className="text-xs text-muted-foreground">Below reorder point</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Out of Stock</CardTitle>
            <TrendingDown className="h-4 w-4 text-red-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">{inventoryStats.outOfStockItems}</div>
            <p className="text-xs text-muted-foreground">Zero inventory</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Reorder Alerts</CardTitle>
            <Warehouse className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-orange-600">{inventoryStats.reorderAlerts}</div>
            <p className="text-xs text-muted-foreground">Action required</p>
          </CardContent>
        </Card>
      </div>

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
                placeholder="Search products..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-64"
              />
            </div>
            <Select value={categoryFilter} onValueChange={setCategoryFilter}>
              <SelectTrigger className="w-48">
                <SelectValue placeholder="Category" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Categories</SelectItem>
                <SelectItem value="Electronics">Electronics</SelectItem>
                <SelectItem value="Accessories">Accessories</SelectItem>
                <SelectItem value="Clothing">Clothing</SelectItem>
                <SelectItem value="Home">Home</SelectItem>
              </SelectContent>
            </Select>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-48">
                <SelectValue placeholder="Stock Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="in_stock">In Stock</SelectItem>
                <SelectItem value="low_stock">Low Stock</SelectItem>
                <SelectItem value="out_of_stock">Out of Stock</SelectItem>
                <SelectItem value="overstock">Overstock</SelectItem>
              </SelectContent>
            </Select>
            <Select value={locationFilter} onValueChange={setLocationFilter}>
              <SelectTrigger className="w-48">
                <SelectValue placeholder="Location" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Locations</SelectItem>
                <SelectItem value="Warehouse A">Warehouse A</SelectItem>
                <SelectItem value="Warehouse B">Warehouse B</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Inventory Table */}
      <Card>
        <CardHeader>
          <CardTitle>Inventory Overview ({filteredInventory.length})</CardTitle>
          <CardDescription>Real-time inventory levels across all locations and channels</CardDescription>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="overview" className="space-y-4">
            <TabsList>
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="locations">By Location</TabsTrigger>
              <TabsTrigger value="channels">By Channel</TabsTrigger>
            </TabsList>

            <TabsContent value="overview">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Product</TableHead>
                    <TableHead>SKU</TableHead>
                    <TableHead>Available</TableHead>
                    <TableHead>Reserved</TableHead>
                    <TableHead>Stock Level</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Value</TableHead>
                    <TableHead>Last Updated</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredInventory.map((item) => (
                    <TableRow key={item.id}>
                      <TableCell>
                        <div className="font-medium">{item.name}</div>
                        <div className="text-sm text-muted-foreground">{item.category}</div>
                      </TableCell>
                      <TableCell className="font-mono text-sm">{item.sku}</TableCell>
                      <TableCell>
                        <div className="font-medium">{item.available}</div>
                        <div className="text-sm text-muted-foreground">of {item.totalStock}</div>
                      </TableCell>
                      <TableCell>{item.reserved}</TableCell>
                      <TableCell>
                        <div className="space-y-1">
                          <Progress value={getStockLevel(item.available, item.reorderPoint)} className="h-2" />
                          <div className="text-xs text-muted-foreground">Reorder at {item.reorderPoint}</div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge className={getStatusColor(item.status)}>{getStatusText(item.status)}</Badge>
                      </TableCell>
                      <TableCell>${item.value.toLocaleString()}</TableCell>
                      <TableCell className="text-sm">{formatDate(item.lastUpdated)}</TableCell>
                      <TableCell>
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="icon">
                              <MoreHorizontal className="h-4 w-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuItem>
                              <Plus className="mr-2 h-4 w-4" />
                              Add Stock
                            </DropdownMenuItem>
                            <DropdownMenuItem>
                              <Minus className="mr-2 h-4 w-4" />
                              Remove Stock
                            </DropdownMenuItem>
                            <DropdownMenuItem>
                              <Settings className="mr-2 h-4 w-4" />
                              Adjust Settings
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TabsContent>

            <TabsContent value="locations">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Product</TableHead>
                    <TableHead>SKU</TableHead>
                    <TableHead>Warehouse A</TableHead>
                    <TableHead>Warehouse B</TableHead>
                    <TableHead>Total</TableHead>
                    <TableHead>Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredInventory.map((item) => (
                    <TableRow key={item.id}>
                      <TableCell className="font-medium">{item.name}</TableCell>
                      <TableCell className="font-mono text-sm">{item.sku}</TableCell>
                      <TableCell>{item.locations["Warehouse A"]}</TableCell>
                      <TableCell>{item.locations["Warehouse B"]}</TableCell>
                      <TableCell className="font-medium">{item.totalStock}</TableCell>
                      <TableCell>
                        <Badge className={getStatusColor(item.status)}>{getStatusText(item.status)}</Badge>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TabsContent>

            <TabsContent value="channels">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Product</TableHead>
                    <TableHead>SKU</TableHead>
                    <TableHead>Amazon</TableHead>
                    <TableHead>Shopify</TableHead>
                    <TableHead>eBay</TableHead>
                    <TableHead>Available</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredInventory.map((item) => (
                    <TableRow key={item.id}>
                      <TableCell className="font-medium">{item.name}</TableCell>
                      <TableCell className="font-mono text-sm">{item.sku}</TableCell>
                      <TableCell>{item.channels.Amazon}</TableCell>
                      <TableCell>{item.channels.Shopify}</TableCell>
                      <TableCell>{item.channels.eBay}</TableCell>
                      <TableCell className="font-medium">{item.available}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  )
}
