"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Switch } from "@/components/ui/switch"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import {
  RefreshCw,
  Settings,
  CheckCircle,
  XCircle,
  AlertTriangle,
  Plus,
  Activity,
  TrendingUp,
  Clock,
  Zap,
} from "lucide-react"

// Mock channel data
const channels = [
  {
    id: "amazon",
    name: "Amazon",
    description: "Amazon Marketplace",
    status: "connected",
    isActive: true,
    lastSync: "2024-01-15T14:30:00Z",
    syncStatus: "success",
    stats: {
      products: 145,
      orders: 89,
      revenue: 12450.67,
    },
    settings: {
      autoSync: true,
      syncInterval: 15,
      webhooksEnabled: true,
    },
  },
  {
    id: "shopify",
    name: "Shopify",
    description: "Your Shopify Store",
    status: "connected",
    isActive: true,
    lastSync: "2024-01-15T14:25:00Z",
    syncStatus: "success",
    stats: {
      products: 167,
      orders: 134,
      revenue: 18920.34,
    },
    settings: {
      autoSync: true,
      syncInterval: 10,
      webhooksEnabled: true,
    },
  },
  {
    id: "ebay",
    name: "eBay",
    description: "eBay Marketplace",
    status: "connected",
    isActive: false,
    lastSync: "2024-01-15T12:15:00Z",
    syncStatus: "warning",
    stats: {
      products: 78,
      orders: 45,
      revenue: 6780.12,
    },
    settings: {
      autoSync: false,
      syncInterval: 30,
      webhooksEnabled: false,
    },
  },
  {
    id: "etsy",
    name: "Etsy",
    description: "Etsy Marketplace",
    status: "disconnected",
    isActive: false,
    lastSync: null,
    syncStatus: "error",
    stats: {
      products: 0,
      orders: 0,
      revenue: 0,
    },
    settings: {
      autoSync: false,
      syncInterval: 60,
      webhooksEnabled: false,
    },
  },
]

const syncHistory = [
  {
    id: "1",
    channel: "Amazon",
    type: "Full Sync",
    status: "success",
    timestamp: "2024-01-15T14:30:00Z",
    duration: "2m 34s",
    synced: { products: 45, orders: 23, inventory: 67 },
  },
  {
    id: "2",
    channel: "Shopify",
    type: "Inventory Sync",
    status: "success",
    timestamp: "2024-01-15T14:25:00Z",
    duration: "1m 12s",
    synced: { products: 0, orders: 0, inventory: 89 },
  },
  {
    id: "3",
    channel: "eBay",
    type: "Order Sync",
    status: "warning",
    timestamp: "2024-01-15T12:15:00Z",
    duration: "45s",
    synced: { products: 0, orders: 12, inventory: 0 },
  },
]

function getStatusColor(status: string) {
  switch (status) {
    case "connected":
      return "bg-green-100 text-green-800"
    case "disconnected":
      return "bg-red-100 text-red-800"
    case "connecting":
      return "bg-yellow-100 text-yellow-800"
    default:
      return "bg-gray-100 text-gray-800"
  }
}

function getSyncStatusIcon(status: string) {
  switch (status) {
    case "success":
      return <CheckCircle className="h-4 w-4 text-green-600" />
    case "warning":
      return <AlertTriangle className="h-4 w-4 text-yellow-600" />
    case "error":
      return <XCircle className="h-4 w-4 text-red-600" />
    default:
      return <Clock className="h-4 w-4 text-gray-600" />
  }
}

function formatDate(dateString: string | null) {
  if (!dateString) return "Never"
  return new Date(dateString).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  })
}

export function ChannelManagement() {
  const [isLoading, setIsLoading] = useState(false)
  const [selectedChannel, setSelectedChannel] = useState<string | null>(null)

  const handleSync = async (channelId: string) => {
    setIsLoading(true)
    try {
      const response = await fetch(`/api/channels/${channelId}?action=sync`)
      const result = await response.json()
      console.log("[v0] Sync result:", result)
      // In real app, update the UI with sync results
    } catch (error) {
      console.error("[v0] Sync error:", error)
    } finally {
      setIsLoading(false)
    }
  }

  const handleConnect = async (channelId: string) => {
    setIsLoading(true)
    try {
      const response = await fetch(`/api/channels/${channelId}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "connect" }),
      })
      const result = await response.json()
      console.log("[v0] Connect result:", result)
      // In real app, update the channel status
    } catch (error) {
      console.error("[v0] Connect error:", error)
    } finally {
      setIsLoading(false)
    }
  }

  const connectedChannels = channels.filter((c) => c.status === "connected")
  const totalRevenue = connectedChannels.reduce((sum, c) => sum + c.stats.revenue, 0)
  const totalProducts = connectedChannels.reduce((sum, c) => sum + c.stats.products, 0)
  const totalOrders = connectedChannels.reduce((sum, c) => sum + c.stats.orders, 0)

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Channel Management</h1>
          <p className="text-muted-foreground">Manage your sales channel integrations and sync settings</p>
        </div>
        <div className="flex items-center space-x-2">
          <Button variant="outline" onClick={() => handleSync("all")} disabled={isLoading}>
            <RefreshCw className={`mr-2 h-4 w-4 ${isLoading ? "animate-spin" : ""}`} />
            Sync All
          </Button>
          <Button>
            <Plus className="mr-2 h-4 w-4" />
            Add Channel
          </Button>
        </div>
      </div>

      {/* Overview Stats */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Connected Channels</CardTitle>
            <Activity className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{connectedChannels.length}</div>
            <p className="text-xs text-muted-foreground">of {channels.length} total</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Products</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalProducts.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">Across all channels</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Orders</CardTitle>
            <Activity className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalOrders.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">This month</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Revenue</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${totalRevenue.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">This month</p>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="channels" className="space-y-6">
        <TabsList>
          <TabsTrigger value="channels">Channels</TabsTrigger>
          <TabsTrigger value="sync-history">Sync History</TabsTrigger>
          <TabsTrigger value="webhooks">Webhooks</TabsTrigger>
        </TabsList>

        <TabsContent value="channels" className="space-y-6">
          {/* Channel Cards */}
          <div className="grid gap-6 md:grid-cols-2">
            {channels.map((channel) => (
              <Card key={channel.id}>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                        <Zap className="h-5 w-5 text-primary" />
                      </div>
                      <div>
                        <CardTitle className="text-lg">{channel.name}</CardTitle>
                        <CardDescription>{channel.description}</CardDescription>
                      </div>
                    </div>
                    <Badge className={getStatusColor(channel.status)}>
                      {channel.status.charAt(0).toUpperCase() + channel.status.slice(1)}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  {channel.status === "connected" ? (
                    <>
                      <div className="grid grid-cols-3 gap-4 text-center">
                        <div>
                          <div className="text-2xl font-bold text-primary">{channel.stats.products}</div>
                          <div className="text-xs text-muted-foreground">Products</div>
                        </div>
                        <div>
                          <div className="text-2xl font-bold text-primary">{channel.stats.orders}</div>
                          <div className="text-xs text-muted-foreground">Orders</div>
                        </div>
                        <div>
                          <div className="text-2xl font-bold text-primary">
                            ${channel.stats.revenue.toLocaleString()}
                          </div>
                          <div className="text-xs text-muted-foreground">Revenue</div>
                        </div>
                      </div>

                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-2">
                          {getSyncStatusIcon(channel.syncStatus)}
                          <span className="text-sm">Last sync: {formatDate(channel.lastSync)}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <span className="text-sm">Active</span>
                          <Switch checked={channel.isActive} />
                        </div>
                      </div>

                      <div className="flex space-x-2">
                        <Button variant="outline" size="sm" onClick={() => handleSync(channel.id)} disabled={isLoading}>
                          <RefreshCw className={`mr-2 h-4 w-4 ${isLoading ? "animate-spin" : ""}`} />
                          Sync Now
                        </Button>
                        <Button variant="outline" size="sm">
                          <Settings className="mr-2 h-4 w-4" />
                          Settings
                        </Button>
                      </div>
                    </>
                  ) : (
                    <div className="text-center py-4">
                      <p className="text-muted-foreground mb-4">Channel not connected</p>
                      <Button onClick={() => handleConnect(channel.id)} disabled={isLoading}>
                        <Plus className="mr-2 h-4 w-4" />
                        Connect {channel.name}
                      </Button>
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="sync-history" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Sync History</CardTitle>
              <CardDescription>Recent synchronization activities across all channels</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Channel</TableHead>
                    <TableHead>Type</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Duration</TableHead>
                    <TableHead>Synced Items</TableHead>
                    <TableHead>Timestamp</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {syncHistory.map((sync) => (
                    <TableRow key={sync.id}>
                      <TableCell className="font-medium">{sync.channel}</TableCell>
                      <TableCell>{sync.type}</TableCell>
                      <TableCell>
                        <div className="flex items-center space-x-2">
                          {getSyncStatusIcon(sync.status)}
                          <span className="capitalize">{sync.status}</span>
                        </div>
                      </TableCell>
                      <TableCell>{sync.duration}</TableCell>
                      <TableCell>
                        <div className="text-sm">
                          {sync.synced.products > 0 && <div>Products: {sync.synced.products}</div>}
                          {sync.synced.orders > 0 && <div>Orders: {sync.synced.orders}</div>}
                          {sync.synced.inventory > 0 && <div>Inventory: {sync.synced.inventory}</div>}
                        </div>
                      </TableCell>
                      <TableCell>{formatDate(sync.timestamp)}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="webhooks" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Webhook Configuration</CardTitle>
              <CardDescription>Real-time event notifications from your sales channels</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <Alert>
                <AlertTriangle className="h-4 w-4" />
                <AlertDescription>
                  Webhooks enable real-time synchronization. Configure them in your channel settings for instant
                  updates.
                </AlertDescription>
              </Alert>

              <div className="space-y-4">
                {channels
                  .filter((c) => c.status === "connected")
                  .map((channel) => (
                    <div key={channel.id} className="flex items-center justify-between p-4 border rounded-lg">
                      <div>
                        <div className="font-medium">{channel.name} Webhooks</div>
                        <div className="text-sm text-muted-foreground">
                          Endpoint: /api/webhooks/{channel.id.toLowerCase()}
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Badge variant={channel.settings.webhooksEnabled ? "default" : "secondary"}>
                          {channel.settings.webhooksEnabled ? "Enabled" : "Disabled"}
                        </Badge>
                        <Switch checked={channel.settings.webhooksEnabled} />
                      </div>
                    </div>
                  ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
