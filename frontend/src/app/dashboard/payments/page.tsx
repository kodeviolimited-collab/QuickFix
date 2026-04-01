import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

const payments = [
    { service: "Home Service", date: "10/01/2026", amount: "CHF 120", status: "Completed" },
    { service: "Cleaning", date: "10/01/2026", amount: "CHF 120", status: "Completed" },
    { service: "Installation", date: "10/01/2026", amount: "CHF 120", status: "Completed" },
    { service: "Touch-up", date: "10/01/2026", amount: "CHF 120", status: "Completed" },
];

export default function Payment() {
    return (
        <>
            <div>
                <h3 className="text-lg font-semibold">Payments</h3>
                <p className="text-muted-foreground">Manage your payments information and preferences.</p>
            </div>
            <hr className="-mx-4" />
            <h4 className="font-semibold">Payment History</h4>
            <Table>
                <TableHeader>
                    <TableRow>
                        <TableHead>Service Name</TableHead>
                        <TableHead>Date</TableHead>
                        <TableHead>Amount</TableHead>
                        <TableHead>Status</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {payments.map((payment, index) => (
                        <TableRow key={index}>
                            <TableCell>{payment.service}</TableCell>
                            <TableCell>{payment.date}</TableCell>
                            <TableCell>{payment.amount}</TableCell>
                            <TableCell>
                                <span className="text-green-600 font-medium">{payment.status}</span>
                            </TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </>
    );
}
