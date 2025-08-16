"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts"
import { TrendingUp, TrendingDown, DollarSign, ShoppingCart, Users, Download, Calendar, Filter } from "lucide-react"

// Mock analytics data
const salesData = [
  { month: "Jan", Amazon: 12400, Shopify: 8900, eBay: 4500, total: 25800 },
  { month: "Feb", Amazon: 13200, Shopify: 9800, eBay: 5200, total: 28200 },
  { month: "Mar", Amazon: 14800, Shopify: 11200, eBay: 6100, total: 32100 },
  { month: "Apr", Amazon: 16500, Shopify: 12800, eBay: 7300, total: 36600 },
  { month: "May", Amazon: 18200, Shopify: 14500, eBay: 8900, total: 41600 },
  { month: "Jun", Amazon: 19800, Shopify: 16200, eBay: 9800, total: 45800 },
]

const channelPerformance = [
  { name: "Amazon", value: 45, revenue: 89400, orders: 1247, color: "#FF9500" },
  { name: "Shopify", value: 35, revenue: 72800, orders: 892, color: "#96BF48" },
  { name: "eBay", value: 20, revenue: 41700, orders: 534, color: "#0064D2" },
]

const topProducts = [
  {
    name: "Wireless Bluetooth Headphones",
    sku: "WBH-001",
    revenue: 14950.0,
    units: 149,
    avgPrice: 99.99,
    margin: 54.5,
    trend: "up",
  },
  {
    name: "Smartphone Protective Case",
    sku: "SPC-002",
    revenue: 8747.5,
    units: 350,
    avgPrice: 24.99,
    margin: 52.0,
    trend: "up",
  },
  {
    name: "USB-C Charging Cable",
    sku: "UCC-003",
    revenue: 6396.0,
    units: 400,
    avgPrice: 15.99,
    margin: 50.0,
    trend: "down",
  },
  {
    name: "Wireless Mouse",
    sku: "WM-004",
    revenue: 5998.5,
    units: 150,
    avgPrice: 39.99,
    margin: 45.0,
    trend: "up",
  },
]

const inventoryTurnover = [
  { category: "Electronics", turnover: 8.2, daysOnHand: 44, value: 125000 },
  { category: "Accessories", turnover: 12.5, daysOnHand: 29, value: 78000 },
  { category: "Clothing", turnover: 6.8, daysOnHand: 54, value: 95000 },
  { category: "Home", turnover: 4.3, daysOnHand: 85, value: 62000 },
]

const kpiData = [
  {
    title: "Total Revenue",
    value: "$203,900",
    change: "+12.5%",
    changeType: "positive",
    icon: DollarSign,
    period: "This month",
  },
  {
    title: "Total Orders",
    value: "2,673",
    change: "+8.2%",
    changeType: "positive",
    icon: ShoppingCart,
    period: "This month",
  },
  {
    title: "Avg Order Value",
    value: "$76.32",
    change: "+3.8%",
    changeType: "positive",
    icon: TrendingUp,
    period: "This month",
  },
  {
    title: "Customer Acquisition",
    value: "1,247",
    change: "-2.1%",
    changeType: "negative",
    icon: Users,
    period: "This month",
  },
]

const COLORS = ["#0088FE", "#00C49F", "#FFBB28", "#FF8042", "#8884D8"]

export function ReportsAnalytics() {
  const [dateRange, setDateRange] = useState("6months")
  const [selectedChannel, setSelectedChannel] = useState("all")

  const totalRevenue = channelPerformance.reduce((sum, channel) => sum + channel.revenue, 0)
  const totalOrders = channelPerformance.reduce((sum, channel) => sum + channel.orders, 0)

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Reports & Analytics</h1>
          <p className="text-muted-foreground">Comprehensive business insights and performance metrics</p>
        </div>
        <div className="flex items-center space-x-2">
          <Select value={dateRange} onValueChange={setDateRange}>
            <SelectTrigger className="w-48">
              <Calendar className="mr-2 h-4 w-4" />
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="7days">Last 7 days</SelectItem>
              <SelectItem value="30days">Last 30 days</SelectItem>
              <SelectItem value="3months">Last 3 months</SelectItem>
              <SelectItem value="6months">Last 6 months</SelectItem>
              <SelectItem value="1year">Last year</SelectItem>
            </SelectContent>
          </Select>
          <Select value={selectedChannel} onValueChange={setSelectedChannel}>
            <SelectTrigger className="w-48">
              <Filter className="mr-2 h-4 w-4" />
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Channels</SelectItem>
              <SelectItem value="amazon">Amazon</SelectItem>
              <SelectItem value="shopify">Shopify</SelectItem>
              <SelectItem value="ebay">eBay</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="outline">
            <Download className="mr-2 h-4 w-4" />
            Export
          </Button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid gap-4 md:grid-cols-4">
        {kpiData.map((kpi) => {
          const Icon = kpi.icon
          const TrendIcon = kpi.changeType === "positive" ? TrendingUp : TrendingDown
          return (
            <Card key={kpi.title}>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">{kpi.title}</CardTitle>
                <Icon className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-foreground">{kpi.value}</div>
                <div className="flex items-center text-xs">
                  <TrendIcon
                    className={`mr-1 h-3 w-3 ${kpi.changeType === "positive" ? "text-green-600" : "text-red-600"}`}
                  />
                  <span className={kpi.changeType === "positive" ? "text-green-600" : "text-red-600"}>
                    {kpi.change}
                  </span>
                  <span className="text-muted-foreground ml-1">{kpi.period}</span>
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>

      <Tabs defaultValue="overview" className="space-y-6">
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="sales">Sales Analytics</TabsTrigger>
          <TabsTrigger value="products">Product Performance</TabsTrigger>
          <TabsTrigger value="inventory">Inventory Analysis</TabsTrigger>
          <TabsTrigger value="channels">Channel Comparison</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          <div className="grid gap-6 md:grid-cols-2">
            {/* Revenue Trend */}
            <Card>
              <CardHeader>
                <CardTitle>Revenue Trend</CardTitle>
                <CardDescription>Monthly revenue across all channels</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={salesData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip formatter={(value) => [`$${value.toLocaleString()}`, "Revenue"]} />
                    <Line type="monotone" dataKey="total" stroke="#8884d8" strokeWidth={2} />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            {/* Channel Distribution */}
            <Card>
              <CardHeader>
                <CardTitle>Channel Distribution</CardTitle>
                <CardDescription>Revenue breakdown by sales channel</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={channelPerformance}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                      outerRadius={80}
                      fill="#8884d8"
                      dataKey="value"
                    >
                      {channelPerformance.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>

          {/* Channel Performance Summary */}
          <Card>
            <CardHeader>
              <CardTitle>Channel Performance Summary</CardTitle>
              <CardDescription>Key metrics for each sales channel</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Channel</TableHead>
                    <TableHead>Revenue</TableHead>
                    <TableHead>Orders</TableHead>
                    <TableHead>Avg Order Value</TableHead>
                    <TableHead>Market Share</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {channelPerformance.map((channel) => (
                    <TableRow key={channel.name}>
                      <TableCell className="font-medium">{channel.name}</TableCell>
                      <TableCell>${channel.revenue.toLocaleString()}</TableCell>
                      <TableCell>{channel.orders.toLocaleString()}</TableCell>
                      <TableCell>${(channel.revenue / channel.orders).toFixed(2)}</TableCell>
                      <TableCell>
                        <div className="flex items-center space-x-2">
                          <div className="w-16 bg-gray-200 rounded-full h-2">
                            <div
                              className="h-2 rounded-full"
                              style={{
                                width: `${channel.value}%`,
                                backgroundColor: channel.color,
                              }}
                            />
                          </div>
                          <span className="text-sm">{channel.value}%</span>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="sales" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Sales Performance by Channel</CardTitle>
              <CardDescription>Monthly sales comparison across all channels</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={400}>
                <BarChart data={salesData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip formatter={(value) => [`$${value.toLocaleString()}`, "Revenue"]} />
                  <Legend />
                  <Bar dataKey="Amazon" stackId="a" fill="#FF9500" />
                  <Bar dataKey="Shopify" stackId="a" fill="#96BF48" />
                  <Bar dataKey="eBay" stackId="a" fill="#0064D2" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="products" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Top Performing Products</CardTitle>
              <CardDescription>Best selling products by revenue and margin</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Product</TableHead>
                    <TableHead>SKU</TableHead>
                    <TableHead>Revenue</TableHead>
                    <TableHead>Units Sold</TableHead>
                    <TableHead>Avg Price</TableHead>
                    <TableHead>Margin %</TableHead>
                    <TableHead>Trend</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {topProducts.map((product) => (
                    <TableRow key={product.sku}>
                      <TableCell className="font-medium">{product.name}</TableCell>
                      <TableCell className="font-mono text-sm">{product.sku}</TableCell>
                      <TableCell>${product.revenue.toLocaleString()}</TableCell>
                      <TableCell>{product.units.toLocaleString()}</TableCell>
                      <TableCell>${product.avgPrice}</TableCell>
                      <TableCell>
                        <Badge variant={product.margin > 50 ? "default" : "secondary"}>
                          {product.margin.toFixed(1)}%
                        </Badge>
                      </TableCell>
                      <TableCell>
                        {product.trend === "up" ? (
                          <TrendingUp className="h-4 w-4 text-green-600" />
                        ) : (
                          <TrendingDown className="h-4 w-4 text-red-600" />
                        )}
                      </TableCell>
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
              <CardTitle>Inventory Turnover Analysis</CardTitle>
              <CardDescription>Inventory performance by category</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Category</TableHead>
                    <TableHead>Turnover Rate</TableHead>
                    <TableHead>Days on Hand</TableHead>
                    <TableHead>Inventory Value</TableHead>
                    <TableHead>Performance</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {inventoryTurnover.map((item) => (
                    <TableRow key={item.category}>
                      <TableCell className="font-medium">{item.category}</TableCell>
                      <TableCell>{item.turnover.toFixed(1)}x</TableCell>
                      <TableCell>{item.daysOnHand} days</TableCell>
                      <TableCell>${item.value.toLocaleString()}</TableCell>
                      <TableCell>
                        <Badge
                          variant={item.turnover > 8 ? "default" : item.turnover > 5 ? "secondary" : "destructive"}
                        >
                          {item.turnover > 8 ? "Excellent" : item.turnover > 5 ? "Good" : "Poor"}
                        </Badge>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>

          <div className="grid gap-6 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Inventory Turnover Rate</CardTitle>
                <CardDescription>How quickly inventory is sold</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={inventoryTurnover}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="category" />
                    <YAxis />
                    <Tooltip formatter={(value) => [`${value}x`, "Turnover Rate"]} />
                    <Bar dataKey="turnover" fill="#8884d8" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Days on Hand</CardTitle>
                <CardDescription>Average days inventory stays in stock</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={inventoryTurnover}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="category" />
                    <YAxis />
                    <Tooltip formatter={(value) => [`${value} days`, "Days on Hand"]} />
                    <Bar dataKey="daysOnHand" fill="#82ca9d" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="channels" className="space-y-6">
          <div className="grid gap-6 md:grid-cols-3">
            {channelPerformance.map((channel) => (
              <Card key={channel.name}>
                <CardHeader>
                  <CardTitle className="flex items-center justify-between">
                    {channel.name}
                    <Badge style={{ backgroundColor: channel.color, color: "white" }}>{channel.value}%</Badge>
                  </CardTitle>
                  <CardDescription>Channel performance metrics</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <div className="text-2xl font-bold text-primary">${channel.revenue.toLocaleString()}</div>
                      <div className="text-xs text-muted-foreground">Revenue</div>
                    </div>
                    <div>
                      <div className="text-2xl font-bold text-primary">{channel.orders.toLocaleString()}</div>
                      <div className="text-xs text-muted-foreground">Orders</div>
                    </div>
                  </div>
                  <div>
                    <div className="text-lg font-semibold">${(channel.revenue / channel.orders).toFixed(2)}</div>
                    <div className="text-xs text-muted-foreground">Average Order Value</div>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className="h-2 rounded-full"
                      style={{
                        width: `${(channel.revenue / totalRevenue) * 100}%`,
                        backgroundColor: channel.color,
                      }}
                    />
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
