"use client";

import { Button, buttonVariants } from "@/components/ui/button";
import {
    NavigationMenu,
    NavigationMenuContent,
    NavigationMenuItem,
    NavigationMenuLink,
    NavigationMenuList,
    NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";
import { Login01Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import Image from "next/image";
import Link from "next/link";

export default function Navbar() {
    return (
        <nav className="absolute z-50 dark flex w-full h-20 justify-between items-center px-12">
            <Link href="/">
                <Image src="/logo.png" alt="Logo" width={200} height={40} />
            </Link>
            <NavigationMenu>
                <NavigationMenuList>
                    <NavigationMenuItem>
                        <NavigationMenuLink render={<Link href="/">Home</Link>} />
                    </NavigationMenuItem>
                    <NavigationMenuItem>
                        <NavigationMenuTrigger>Catalog</NavigationMenuTrigger>
                        <NavigationMenuContent className="divide-y">
                            <NavigationMenuLink render={<Link href="#">Day to Night Translight Rental Drops</Link>} />
                        </NavigationMenuContent>
                    </NavigationMenuItem>
                    <NavigationMenuItem>
                        <NavigationMenuTrigger>Photography</NavigationMenuTrigger>
                        <NavigationMenuContent className="divide-y">
                            <NavigationMenuLink render={<Link href="#">Custom Build Day to Night Translight</Link>} />
                            <NavigationMenuLink render={<Link href="#">Custom Photography</Link>} />
                        </NavigationMenuContent>
                    </NavigationMenuItem>
                    <NavigationMenuItem>
                        <NavigationMenuTrigger>Media</NavigationMenuTrigger>
                        <NavigationMenuContent className="divide-y">
                            <NavigationMenuLink render={<Link href="#">Drop Shop Photo Shoots</Link>} />
                        </NavigationMenuContent>
                    </NavigationMenuItem>
                    <NavigationMenuItem>
                        <NavigationMenuTrigger>About</NavigationMenuTrigger>
                        <NavigationMenuContent className="divide-y">
                            <NavigationMenuLink render={<Link href="#">Information</Link>} />
                            <NavigationMenuLink render={<Link href="#">Image License Agreement</Link>} />
                            <NavigationMenuLink render={<Link href="#">Privacy Policy</Link>} />
                            <NavigationMenuLink render={<Link href="#">Terms and Conditions</Link>} />
                        </NavigationMenuContent>
                    </NavigationMenuItem>
                    <NavigationMenuItem>
                        <NavigationMenuLink render={<Link href="/contact">Contact</Link>} />
                    </NavigationMenuItem>
                </NavigationMenuList>
            </NavigationMenu>
            <div className="flex items-center gap-4">
                <Button>Advance Search</Button>
                <Link href="/signin" className={buttonVariants({ size: "icon" })}>
                    <HugeiconsIcon icon={Login01Icon} />
                </Link>
            </div>
        </nav>
    );
}
