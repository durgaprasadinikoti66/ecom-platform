"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { ArrowLeft, Edit, MoreHorizontal, TrendingUp, TrendingDown, Package, ShoppingCart } from "lucide-react"
import Link from "next/link"

interface ProductDetailsProps {
  productId: string
}

// Mock product data
const mockProduct = {
  id: "1",
  name: "Wireless Bluetooth Headphones",
  sku: "WBH-001",
  description:
    "Premium wireless headphones with noise cancellation and 30-hour battery life. Perfect for music lovers and professionals.",
  category: "Electronics",
  price: 99.99,
  compareAtPrice: 129.99,
  costPerItem: 45.0,
  stock: 150,
  lowStockThreshold: 10,
  status: "active",
  weight: 0.8,
  dimensions: { length: 8, width: 7, height: 3 },
  channels: ["Amazon", "Shopify", "eBay"],
  tags: ["wireless", "bluetooth", "headphones", "noise-cancelling"],
  images: ["/wireless-headphones-front.png", "/wireless-headphones-side.png", "/wireless-headphones-back.png"],
  createdAt: "2024-01-10",
  updatedAt: "2024-01-15",
}

const mockSalesData = [
  { channel: "Amazon", orders: 45, revenue: 4495.55, conversion: 3.2 },
  { channel: "Shopify", orders: 23, revenue: 2297.77, conversion: 2.8 },
  { channel: "eBay", orders: 12, revenue: 1199.88, conversion: 1.9 },
]

const mockInventoryHistory = [
  { date: "2024-01-15", action: "Sale", quantity: -2, channel: "Amazon", remaining: 150 },
  { date: "2024-01-14", action: "Restock", quantity: +50, channel: "Warehouse", remaining: 152 },
  { date: "2024-01-13", action: "Sale", quantity: -3, channel: "Shopify", remaining: 102 },
  { date: "2024-01-12", action: "Sale", quantity: -1, channel: "eBay", remaining: 105 },
]

function getStatusColor(status: string) {
  switch (status) {
    case "active":
      return "bg-green-100 text-green-800"
    case "low_stock":
      return "bg-yellow-100 text-yellow-800"
    case "out_of_stock":
      return "bg-red-100 text-red-800"
    case "inactive":
      return "bg-gray-100 text-gray-800"
    default:
      return "bg-gray-100 text-gray-800"
  }
}

export function ProductDetails({ productId }: ProductDetailsProps) {
  const product = mockProduct // In real app, fetch by productId

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <Link href="/products">
            <Button variant="outline">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Products
            </Button>
          </Link>
          <div>
            <h1 className="text-3xl font-bold text-foreground">{product.name}</h1>
            <p className="text-muted-foreground">SKU: {product.sku}</p>
          </div>
        </div>
        <div className="flex items-center space-x-2">
          <Button variant="outline">
            <Edit className="mr-2 h-4 w-4" />
            Edit Product
          </Button>
          <Button variant="outline">
            <MoreHorizontal className="h-4 w-4" />
          </Button>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        {/* Product Images */}
        <Card>
          <CardHeader>
            <CardTitle>Product Images</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <img
                src={product.images[0] || "/placeholder.svg"}
                alt={product.name}
                className="w-full h-64 object-cover rounded-lg"
              />
              <div className="grid grid-cols-3 gap-2">
                {product.images.slice(1).map((image, index) => (
                  <img
                    key={index}
                    src={image || "/placeholder.svg"}
                    alt={`${product.name} ${index + 2}`}
                    className="w-full h-20 object-cover rounded-md cursor-pointer hover:opacity-80"
                  />
                ))}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Product Info */}
        <div className="md:col-span-2 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Product Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-muted-foreground">Category</p>
                  <p className="font-medium">{product.category}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Status</p>
                  <Badge className={getStatusColor(product.status)}>
                    {product.status.charAt(0).toUpperCase() + product.status.slice(1)}
                  </Badge>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Price</p>
                  <p className="font-medium">${product.price}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Compare at Price</p>
                  <p className="font-medium text-muted-foreground line-through">${product.compareAtPrice}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Stock</p>
                  <p className="font-medium">{product.stock} units</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Weight</p>
                  <p className="font-medium">{product.weight} lbs</p>
                </div>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Description</p>
                <p className="mt-1">{product.description}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Sales Channels</p>
                <div className="flex flex-wrap gap-2 mt-1">
                  {product.channels.map((channel) => (
                    <Badge key={channel} variant="outline">
                      {channel}
                    </Badge>
                  ))}
                </div>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Tags</p>
                <div className="flex flex-wrap gap-2 mt-1">
                  {product.tags.map((tag) => (
                    <Badge key={tag} variant="secondary">
                      {tag}
                    </Badge>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      <Tabs defaultValue="analytics" className="space-y-6">
        <TabsList>
          <TabsTrigger value="analytics">Sales Analytics</TabsTrigger>
          <TabsTrigger value="inventory">Inventory History</TabsTrigger>
        </TabsList>

        <TabsContent value="analytics" className="space-y-6">
          <div className="grid gap-4 md:grid-cols-3">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Total Orders</CardTitle>
                <ShoppingCart className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">80</div>
                <div className="flex items-center text-xs">
                  <TrendingUp className="mr-1 h-3 w-3 text-green-600" />
                  <span className="text-green-600">+12%</span>
                  <span className="text-muted-foreground ml-1">from last month</span>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Total Revenue</CardTitle>
                <TrendingUp className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">$7,993.20</div>
                <div className="flex items-center text-xs">
                  <TrendingUp className="mr-1 h-3 w-3 text-green-600" />
                  <span className="text-green-600">+8%</span>
                  <span className="text-muted-foreground ml-1">from last month</span>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Avg. Conversion</CardTitle>
                <Package className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">2.6%</div>
                <div className="flex items-center text-xs">
                  <TrendingDown className="mr-1 h-3 w-3 text-red-600" />
                  <span className="text-red-600">-0.3%</span>
                  <span className="text-muted-foreground ml-1">from last month</span>
                </div>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Channel Performance</CardTitle>
              <CardDescription>Sales performance across different channels</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Channel</TableHead>
                    <TableHead>Orders</TableHead>
                    <TableHead>Revenue</TableHead>
                    <TableHead>Conversion Rate</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {mockSalesData.map((data) => (
                    <TableRow key={data.channel}>
                      <TableCell className="font-medium">{data.channel}</TableCell>
                      <TableCell>{data.orders}</TableCell>
                      <TableCell>${data.revenue.toFixed(2)}</TableCell>
                      <TableCell>{data.conversion}%</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="inventory" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Inventory History</CardTitle>
              <CardDescription>Recent inventory changes and transactions</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Date</TableHead>
                    <TableHead>Action</TableHead>
                    <TableHead>Quantity</TableHead>
                    <TableHead>Channel</TableHead>
                    <TableHead>Remaining</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {mockInventoryHistory.map((entry, index) => (
                    <TableRow key={index}>
                      <TableCell>{entry.date}</TableCell>
                      <TableCell>
                        <Badge variant={entry.action === "Sale" ? "destructive" : "default"}>{entry.action}</Badge>
                      </TableCell>
                      <TableCell className={entry.quantity > 0 ? "text-green-600" : "text-red-600"}>
                        {entry.quantity > 0 ? "+" : ""}
                        {entry.quantity}
                      </TableCell>
                      <TableCell>{entry.channel}</TableCell>
                      <TableCell>{entry.remaining}</TableCell>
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
