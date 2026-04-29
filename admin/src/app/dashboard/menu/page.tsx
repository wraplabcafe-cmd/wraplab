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

export default function MenuManagementPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">Menu Management</h2>
          <p className="text-muted-foreground">Categories and menu items.</p>
        </div>
        <Button>Add item</Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Categories</CardTitle>
          <CardDescription>Salads, Wraps, Kombucha</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex gap-2 flex-wrap">
            <Badge variant="secondary">Salads</Badge>
            <Badge variant="secondary">Wraps</Badge>
            <Badge variant="secondary">Kombucha</Badge>
            <Button variant="outline" size="sm">Add category</Button>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Menu items</CardTitle>
          <CardDescription>All items across categories.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="mb-4">
            <Input placeholder="Search items..." className="max-w-sm" />
          </div>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Name</TableHead>
                <TableHead>Category</TableHead>
                <TableHead>Price</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="w-[80px]"></TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              <TableRow>
                <TableCell className="font-medium">Kale Caesar</TableCell>
                <TableCell>Salads</TableCell>
                <TableCell>₹199</TableCell>
                <TableCell><Badge variant="success">Available</Badge></TableCell>
                <TableCell><Button variant="ghost" size="sm">Edit</Button></TableCell>
              </TableRow>
              <TableRow>
                <TableCell className="font-medium">Chicken Ranch Wrap</TableCell>
                <TableCell>Wraps</TableCell>
                <TableCell>₹249</TableCell>
                <TableCell><Badge variant="success">Available</Badge></TableCell>
                <TableCell><Button variant="ghost" size="sm">Edit</Button></TableCell>
              </TableRow>
              <TableRow>
                <TableCell className="font-medium">Ginger Lemon Kombucha</TableCell>
                <TableCell>Kombucha</TableCell>
                <TableCell>₹99</TableCell>
                <TableCell><Badge variant="secondary">Draft</Badge></TableCell>
                <TableCell><Button variant="ghost" size="sm">Edit</Button></TableCell>
              </TableRow>
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
