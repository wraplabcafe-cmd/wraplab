import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";

export default function OrdersPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">Orders</h2>
          <p className="text-muted-foreground">View and update order status.</p>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>All orders</CardTitle>
          <CardDescription>Filter by status or date.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="mb-4 flex gap-2 flex-wrap">
            <Input placeholder="Order number..." className="max-w-xs" />
            <select className="h-10 rounded-md border border-input bg-background px-3 text-sm">
              <option>All statuses</option>
              <option>Pending</option>
              <option>Confirmed</option>
              <option>Out for delivery</option>
              <option>Delivered</option>
              <option>Cancelled</option>
            </select>
            <Button variant="outline">Filter</Button>
          </div>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Order #</TableHead>
                <TableHead>Customer</TableHead>
                <TableHead>Date</TableHead>
                <TableHead>Total</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="w-[80px]"></TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              <TableRow>
                <TableCell className="font-mono font-medium">WL-001234</TableCell>
                <TableCell>Priya Sharma</TableCell>
                <TableCell>18 Mar 2025</TableCell>
                <TableCell>₹999</TableCell>
                <TableCell><Badge variant="warning">Pending</Badge></TableCell>
                <TableCell><Button variant="ghost" size="sm">Update</Button></TableCell>
              </TableRow>
              <TableRow>
                <TableCell className="font-mono font-medium">WL-001233</TableCell>
                <TableCell>Rahul Kumar</TableCell>
                <TableCell>17 Mar 2025</TableCell>
                <TableCell>₹1,299</TableCell>
                <TableCell><Badge variant="success">Delivered</Badge></TableCell>
                <TableCell><Button variant="ghost" size="sm">View</Button></TableCell>
              </TableRow>
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
