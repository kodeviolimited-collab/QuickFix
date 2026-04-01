"use client";

import { Button } from "@/components/ui/button";
import Image from "next/image";
import { useState } from "react";

const bookings = [
    {
        service: "Home Service",
        date: "10/01/2026",
        amount: "CHF 120",
        status: "Completed",
        image: "/images/home-service.jpg",
    },
    {
        service: "Home Service",
        date: "10/01/2026",
        amount: "CHF 120",
        status: "Completed",
        image: "/images/home-service.jpg",
    },
    {
        service: "Home Service",
        date: "10/01/2026",
        amount: "CHF 120",
        status: "Completed",
        image: "/images/home-service.jpg",
    },
];

const filters = ["All", "Completed", "Pending", "Cancel"];

export default function Booking() {
    const [activeFilter, setActiveFilter] = useState("All");

    const filteredBookings = activeFilter === "All" ? bookings : bookings.filter((b) => b.status === activeFilter);

    return (
        <>
            <div>
                <h3 className="text-lg font-semibold">Booking History</h3>
                <p className="text-muted-foreground">Manage your bookings information and preferences.</p>
            </div>
            <hr className="-mx-4" />
            <div className="flex gap-2">
                {filters.map((filter) => (
                    <Button
                        key={filter}
                        size="sm"
                        variant={activeFilter === filter ? "default" : "outline"}
                        onClick={() => setActiveFilter(filter)}
                    >
                        {filter}
                    </Button>
                ))}
            </div>
            <div className="space-y-4">
                {filteredBookings.map((booking, index) => (
                    <div key={index} className="flex items-center justify-between p-4 rounded-lg border">
                        <div className="flex items-center gap-4">
                            <Image
                                src={booking.image}
                                alt={booking.service}
                                width={56}
                                height={56}
                                className="rounded-lg object-cover bg-muted"
                            />
                            <div>
                                <p className="font-semibold">{booking.service}</p>
                                <p className="text-sm text-muted-foreground">{booking.date}</p>
                            </div>
                        </div>
                        <div className="text-right">
                            <p className="font-semibold">{booking.amount}</p>
                            <p className="text-sm text-green-600 font-medium">{booking.status}</p>
                        </div>
                    </div>
                ))}
            </div>
        </>
    );
}
