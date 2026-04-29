import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";

export default function DeliverySchedulingPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">Delivery Scheduling</h2>
          <p className="text-muted-foreground">Slots and delivery runs.</p>
        </div>
        <Button>Add slot</Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Delivery slots</CardTitle>
          <CardDescription>Time slots by zone and day of week.</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Zone</TableHead>
                <TableHead>Day</TableHead>
                <TableHead>Time</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="w-[80px]"></TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              <TableRow>
                <TableCell className="font-medium">Zone A</TableCell>
                <TableCell>Tuesday</TableCell>
                <TableCell>10:00 – 12:00</TableCell>
                <TableCell><Badge variant="success">Active</Badge></TableCell>
                <TableCell><Button variant="ghost" size="sm">Edit</Button></TableCell>
              </TableRow>
              <TableRow>
                <TableCell className="font-medium">Zone A</TableCell>
                <TableCell>Friday</TableCell>
                <TableCell>10:00 – 12:00</TableCell>
                <TableCell><Badge variant="success">Active</Badge></TableCell>
                <TableCell><Button variant="ghost" size="sm">Edit</Button></TableCell>
              </TableRow>
              <TableRow>
                <TableCell className="font-medium">Zone B</TableCell>
                <TableCell>Wednesday</TableCell>
                <TableCell>14:00 – 16:00</TableCell>
                <TableCell><Badge variant="success">Active</Badge></TableCell>
                <TableCell><Button variant="ghost" size="sm">Edit</Button></TableCell>
              </TableRow>
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Today&apos;s deliveries</CardTitle>
          <CardDescription>Orders to be delivered today.</CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground">Connect API to load delivery list by date.</p>
        </CardContent>
      </Card>
    </div>
  );
}
