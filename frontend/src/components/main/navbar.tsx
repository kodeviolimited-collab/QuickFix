import { Button } from "@/components/ui/button";
import {
    NavigationMenu,
    NavigationMenuContent,
    NavigationMenuItem,
    NavigationMenuLink,
    NavigationMenuList,
    NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";
import Image from "next/image";
import Link from "next/link";

export default function Navbar() {
    return (
        <nav className="dark bg-black h-20 flex justify-between items-center px-12">
            <Image src="/logo.png" alt="Logo" width={200} height={40} />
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
            <Button>Advance Search</Button>
        </nav>
    );
}
