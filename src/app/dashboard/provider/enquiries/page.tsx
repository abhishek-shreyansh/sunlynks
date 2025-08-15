import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const enquiries = [
  { id: 'ENQ-001', location: 'San Jose, CA', date: '2024-07-20', status: 'New', systemSize: '7.5 kW' },
  { id: 'ENQ-002', location: 'Fremont, CA', date: '2024-07-19', status: 'Proposal Sent', systemSize: '5.2 kW' },
  { id: 'ENQ-003', location: 'Palo Alto, CA', date: '2024-07-18', status: 'New', systemSize: '10.0 kW' },
  { id: 'ENQ-004', location: 'Santa Clara, CA', date: '2024-07-17', status: 'In Progress', systemSize: '6.8 kW' },
  { id: 'ENQ-005', location: 'Mountain View, CA', date: '2024-07-16', status: 'Completed', systemSize: '8.1 kW' },
];

export default function ProviderEnquiriesPage() {
  return (
    <div>
      <h1 className="text-3xl font-bold tracking-tight mb-6 font-headline">Customer Enquiries</h1>
      <div className="rounded-lg border bg-card">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Enquiry ID</TableHead>
              <TableHead>Location</TableHead>
              <TableHead>Date</TableHead>
              <TableHead>System Size</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {enquiries.map((enquiry) => (
              <TableRow key={enquiry.id}>
                <TableCell className="font-medium">{enquiry.id}</TableCell>
                <TableCell>{enquiry.location}</TableCell>
                <TableCell>{enquiry.date}</TableCell>
                <TableCell>{enquiry.systemSize}</TableCell>
                <TableCell>
                  <Badge variant={
                    enquiry.status === 'New' ? 'default' :
                    enquiry.status === 'Proposal Sent' ? 'secondary' :
                    'outline'
                  } className={enquiry.status === 'New' ? 'bg-accent text-accent-foreground hover:bg-accent/80' : ''}>
                    {enquiry.status}
                  </Badge>
                </TableCell>
                <TableCell className="text-right">
                  <Button variant="outline" size="sm">View & Propose</Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
