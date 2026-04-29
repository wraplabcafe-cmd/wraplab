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

export default function OffersPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">Offers</h2>
          <p className="text-muted-foreground">Promo codes and deals.</p>
        </div>
        <Button>Create offer</Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Promo codes</CardTitle>
          <CardDescription>Active and expired offers.</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Code</TableHead>
                <TableHead>Name</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Value</TableHead>
                <TableHead>Valid until</TableHead>
                <TableHead>Usage</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="w-[80px]"></TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              <TableRow>
                <TableCell className="font-mono font-medium">FIRST20</TableCell>
                <TableCell>20% off first order</TableCell>
                <TableCell>Percentage</TableCell>
                <TableCell>20%</TableCell>
                <TableCell>31 Dec 2025</TableCell>
                <TableCell>45 / ∞</TableCell>
                <TableCell><Badge variant="success">Active</Badge></TableCell>
                <TableCell><Button variant="ghost" size="sm">Edit</Button></TableCell>
              </TableRow>
              <TableRow>
                <TableCell className="font-mono font-medium">COMBO50</TableCell>
                <TableCell>Wrap + Kombucha</TableCell>
                <TableCell>Fixed</TableCell>
                <TableCell>₹50</TableCell>
                <TableCell>15 Apr 2025</TableCell>
                <TableCell>12 / 100</TableCell>
                <TableCell><Badge variant="success">Active</Badge></TableCell>
                <TableCell><Button variant="ghost" size="sm">Edit</Button></TableCell>
              </TableRow>
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
