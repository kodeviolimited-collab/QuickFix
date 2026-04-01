"use client";

import { buttonVariants } from "@/components/ui/button";
import {
    NavigationMenu,
    NavigationMenuContent,
    NavigationMenuItem,
    NavigationMenuLink,
    NavigationMenuList,
    NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";
import { cn } from "@/lib/utils";
import { Login01Icon, User02Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import Image from "next/image";
import Link from "next/link";

const services = [
    "Cleaning",
    "Home Services",
    "Installation",
    "Touch-Ups",
    "Landscaping",
    "Lifting",
    "Oven Repair",
    "Electrical",
    "Plumbing",
    "Painting",
    "Carpentry",
    "HVAC",
    "Roofing",
    "Flooring",
    "Locksmith",
    "Windows",
    "Pressure Washing",
    "Pet Care",
];

export default function Navbar() {
    return (
        <nav className="dark bg-secondary">
            <div className="container mx-auto flex h-20 justify-between items-center px-6">
                <Link href="/">
                    <Image src="/logo.png" alt="Logo" width={166} height={42} />
                </Link>
                <NavigationMenu>
                    <NavigationMenuList>
                        <NavigationMenuItem>
                            <NavigationMenuLink render={<Link href="/">Home</Link>} />
                        </NavigationMenuItem>
                        <NavigationMenuItem>
                            <NavigationMenuTrigger>Services</NavigationMenuTrigger>
                            <NavigationMenuContent className="divide-y">
                                <NavigationMenuLink render={<Link href="/services">All Services</Link>} />
                                {services.map((service) => (
                                    <NavigationMenuLink key={service} render={<Link href="/service">{service}</Link>} />
                                ))}
                            </NavigationMenuContent>
                        </NavigationMenuItem>
                        <NavigationMenuItem>
                            <NavigationMenuLink render={<Link href="/about">About</Link>} />
                        </NavigationMenuItem>
                        <NavigationMenuItem>
                            <NavigationMenuLink render={<Link href="/contact">Contact</Link>} />
                        </NavigationMenuItem>
                    </NavigationMenuList>
                </NavigationMenu>
                <div>
                    <Link href="/dashboard" className={cn(buttonVariants({ variant: "outline", size: "icon-sm" }), "rounded-full")}>
                        <HugeiconsIcon icon={User02Icon} />
                    </Link>
                    <Link href="/signin" className={cn(buttonVariants({ variant: "outline", size: "icon-sm" }), "rounded-full")}>
                        <HugeiconsIcon icon={Login01Icon} />
                    </Link>
                </div>
            </div>
        </nav>
    );
}
