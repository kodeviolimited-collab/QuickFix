"use client";

import { Switch } from "@/components/ui/switch";
import { useState } from "react";

export default function Notification() {
    const [preferences, setPreferences] = useState({
        bookingUpdates: true,
        providerMessages: true,
        paymentConfirmations: false,
    });

    const togglePreference = (key: keyof typeof preferences) => {
        setPreferences((prev) => ({ ...prev, [key]: !prev[key] }));
    };

    const notificationItems = [
        {
            key: "bookingUpdates" as const,
            title: "Booking Updates",
            description: "Get notified about your upcoming and past bookings.",
        },
        {
            key: "providerMessages" as const,
            title: "Provider Messages",
            description: "Receive messages from service providers.",
        },
        {
            key: "paymentConfirmations" as const,
            title: "Payment Confirmations",
            description: "Get receipts and payment status updates.",
        },
    ];

    return (
        <>
            <div>
                <h3 className="text-lg font-semibold">Notifications</h3>
                <p className="text-muted-foreground">Manage your notifications information and preferences.</p>
            </div>
            <hr className="-mx-4" />
            <h4 className="font-semibold mb-0">Notification Preferences</h4>
            <div className="divide-y">
                {notificationItems.map((item) => (
                    <div key={item.key} className="flex items-center justify-between py-3">
                        <div>
                            <p className="font-semibold">{item.title}</p>
                            <p className="text-sm text-muted-foreground">{item.description}</p>
                        </div>
                        <Switch checked={preferences[item.key]} onCheckedChange={() => togglePreference(item.key)} />
                    </div>
                ))}
            </div>
        </>
    );
}
