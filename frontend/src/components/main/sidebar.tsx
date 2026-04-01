"use client";

import { cn } from "@/lib/utils";
import {
    Calendar03Icon,
    CustomerSupportIcon,
    Invoice03Icon,
    Logout03Icon,
    Notification03Icon,
    SecurityCheckIcon,
    UserIcon,
} from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const sidebarItems = [
    { label: "Profile", icon: UserIcon, key: "/dashboard" },
    { label: "Security", icon: SecurityCheckIcon, key: "/dashboard/security" },
    { label: "Payments History", icon: Invoice03Icon, key: "/dashboard/payments" },
    { label: "Booking History", icon: Calendar03Icon, key: "/dashboard/bookings" },
    { label: "Notifications", icon: Notification03Icon, key: "/dashboard/notification" },
    { label: "Help & Support", icon: CustomerSupportIcon, key: "/dashboard/support" },
];

const buttonStyle =
    "inline-flex h-10 items-center gap-1.5 rounded-[16px] px-3 whitespace-nowrap transition-colors outline-none select-none disabled:pointer-events-none disabled:opacity-50 [&_svg:not([class*='size-'])]:size-4";

export default function Sidebar() {
    const pathname = usePathname();

    return (
        <>
            {sidebarItems.map((item) => {
                // Exact match for "/dashboard", startsWith for nested routes
                const isActive = item.key === "/dashboard" ? pathname === "/dashboard" : pathname.startsWith(item.key);

                return (
                    <Link
                        key={item.key}
                        href={item.key}
                        className={cn(buttonStyle, isActive ? "bg-primary text-primary-foreground" : "bg-transparent hover:bg-muted")}
                    >
                        <HugeiconsIcon icon={item.icon} />
                        {item.label}
                    </Link>
                );
            })}
            <button className={cn(buttonStyle, "bg-transparent hover:bg-destructive/10 hover:text-destructive")}>
                <HugeiconsIcon icon={Logout03Icon} />
                Sign Out
            </button>
        </>
    );
}
