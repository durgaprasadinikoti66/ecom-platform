"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ArrowLeft, Plus, Minus, Save, Upload, Download, History, AlertCircle } from "lucide-react"
import Link from "next/link"

// Mock adjustment history
const mockAdjustments = [
  {
    id: "ADJ-001",
    product: "Wireless Bluetooth Headphones",
    sku: "WBH-001",
    type: "increase",
    quantity: 50,
    reason: "Restock",
    location: "Warehouse A",
    user: "John Doe",
    date: "2024-01-15T14:30:00Z",
    notes: "Received new shipment from supplier",
  },
  {
    id: "ADJ-002",
    product: "Smartphone Protective Case",
    sku: "SPC-002",
    type: "decrease",
    quantity: 2,
    reason: "Damaged",
    location: "Warehouse A",
    user: "Jane Smith",
    date: "2024-01-14T10:15:00Z",
    notes: "Items damaged during handling",
  },
  {
    id: "ADJ-003",
    product: "USB-C Charging Cable",
    sku: "UCC-003",
    type: "decrease",
    quantity: 15,
    reason: "Lost",
    location: "Warehouse B",
    user: "Bob Johnson",
    date: "2024-01-13T16:45:00Z",
    notes: "Items missing during inventory count",
  },
]

const adjustmentReasons = ["Restock", "Damaged", "Lost", "Returned", "Correction", "Transfer", "Other"]

function formatDate(dateString: string) {
  return new Date(dateString).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  })
}

export function InventoryAdjustments() {
  const [adjustmentType, setAdjustmentType] = useState("")
  const [selectedProduct, setSelectedProduct] = useState("")
  const [quantity, setQuantity] = useState("")
  const [reason, setReason] = useState("")
  const [location, setLocation] = useState("")
  const [notes, setNotes] = useState("")
  const [isLoading, setIsLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    // Mock API call
    await new Promise((resolve) => setTimeout(resolve, 1000))

    console.log("Inventory adjustment:", {
      type: adjustmentType,
      product: selectedProduct,
      quantity,
      reason,
      location,
      notes,
    })

    // Reset form
    setAdjustmentType("")
    setSelectedProduct("")
    setQuantity("")
    setReason("")
    setLocation("")
    setNotes("")
    setIsLoading(false)
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <Link href="/inventory">
            <Button variant="outline">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Inventory
            </Button>
          </Link>
          <div>
            <h1 className="text-3xl font-bold text-foreground">Inventory Adjustments</h1>
            <p className="text-muted-foreground">Make inventory adjustments and view adjustment history</p>
          </div>
        </div>
        <div className="flex items-center space-x-2">
          <Button variant="outline">
            <Upload className="mr-2 h-4 w-4" />
            Import Adjustments
          </Button>
          <Button variant="outline">
            <Download className="mr-2 h-4 w-4" />
            Export History
          </Button>
        </div>
      </div>

      <Tabs defaultValue="adjust" className="space-y-6">
        <TabsList>
          <TabsTrigger value="adjust">Make Adjustment</TabsTrigger>
          <TabsTrigger value="history">Adjustment History</TabsTrigger>
        </TabsList>

        <TabsContent value="adjust" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>New Inventory Adjustment</CardTitle>
              <CardDescription>Adjust inventory levels for products across locations</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <Alert>
                  <AlertCircle className="h-4 w-4" />
                  <AlertDescription>
                    Inventory adjustments will immediately update stock levels and sync across all sales channels.
                  </AlertDescription>
                </Alert>

                <div className="grid grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="adjustmentType">Adjustment Type *</Label>
                      <Select value={adjustmentType} onValueChange={setAdjustmentType} required>
                        <SelectTrigger>
                          <SelectValue placeholder="Select adjustment type" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="increase">
                            <div className="flex items-center">
                              <Plus className="mr-2 h-4 w-4 text-green-600" />
                              Increase Stock
                            </div>
                          </SelectItem>
                          <SelectItem value="decrease">
                            <div className="flex items-center">
                              <Minus className="mr-2 h-4 w-4 text-red-600" />
                              Decrease Stock
                            </div>
                          </SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="product">Product *</Label>
                      <Select value={selectedProduct} onValueChange={setSelectedProduct} required>
                        <SelectTrigger>
                          <SelectValue placeholder="Select product" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="WBH-001">Wireless Bluetooth Headphones (WBH-001)</SelectItem>
                          <SelectItem value="SPC-002">Smartphone Protective Case (SPC-002)</SelectItem>
                          <SelectItem value="UCC-003">USB-C Charging Cable (UCC-003)</SelectItem>
                          <SelectItem value="WM-004">Wireless Mouse (WM-004)</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="quantity">Quantity *</Label>
                      <Input
                        id="quantity"
                        type="number"
                        min="1"
                        placeholder="Enter quantity"
                        value={quantity}
                        onChange={(e) => setQuantity(e.target.value)}
                        required
                      />
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="reason">Reason *</Label>
                      <Select value={reason} onValueChange={setReason} required>
                        <SelectTrigger>
                          <SelectValue placeholder="Select reason" />
                        </SelectTrigger>
                        <SelectContent>
                          {adjustmentReasons.map((reasonOption) => (
                            <SelectItem key={reasonOption} value={reasonOption}>
                              {reasonOption}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="location">Location *</Label>
                      <Select value={location} onValueChange={setLocation} required>
                        <SelectTrigger>
                          <SelectValue placeholder="Select location" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Warehouse A">Warehouse A</SelectItem>
                          <SelectItem value="Warehouse B">Warehouse B</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="notes">Notes</Label>
                      <Textarea
                        id="notes"
                        placeholder="Add any additional notes"
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        rows={3}
                      />
                    </div>
                  </div>
                </div>

                <div className="flex justify-end">
                  <Button type="submit" disabled={isLoading}>
                    {isLoading ? (
                      <>
                        <div className="mr-2 h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
                        Processing...
                      </>
                    ) : (
                      <>
                        <Save className="mr-2 h-4 w-4" />
                        Submit Adjustment
                      </>
                    )}
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="history" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <History className="mr-2 h-5 w-5" />
                Adjustment History
              </CardTitle>
              <CardDescription>View all inventory adjustments and changes</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Adjustment ID</TableHead>
                    <TableHead>Product</TableHead>
                    <TableHead>Type</TableHead>
                    <TableHead>Quantity</TableHead>
                    <TableHead>Reason</TableHead>
                    <TableHead>Location</TableHead>
                    <TableHead>User</TableHead>
                    <TableHead>Date</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {mockAdjustments.map((adjustment) => (
                    <TableRow key={adjustment.id}>
                      <TableCell className="font-mono text-sm">{adjustment.id}</TableCell>
                      <TableCell>
                        <div className="font-medium">{adjustment.product}</div>
                        <div className="text-sm text-muted-foreground">{adjustment.sku}</div>
                      </TableCell>
                      <TableCell>
                        <Badge
                          className={
                            adjustment.type === "increase" ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"
                          }
                        >
                          {adjustment.type === "increase" ? (
                            <Plus className="mr-1 h-3 w-3" />
                          ) : (
                            <Minus className="mr-1 h-3 w-3" />
                          )}
                          {adjustment.type === "increase" ? "Increase" : "Decrease"}
                        </Badge>
                      </TableCell>
                      <TableCell className="font-medium">
                        {adjustment.type === "increase" ? "+" : "-"}
                        {adjustment.quantity}
                      </TableCell>
                      <TableCell>{adjustment.reason}</TableCell>
                      <TableCell>{adjustment.location}</TableCell>
                      <TableCell>{adjustment.user}</TableCell>
                      <TableCell className="text-sm">{formatDate(adjustment.date)}</TableCell>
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
