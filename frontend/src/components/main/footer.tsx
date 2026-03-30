import Image from "next/image";
import Link from "next/link";

export default function Footer() {
    return (
        <footer className="dark bg-black text-white flex flex-col gap-12 p-12">
            {/* Top */}
            <div className="flex items-start justify-between gap-6">
                {/* Brand */}
                <div className="flex flex-col gap-6">
                    <Image src="/logo-2.png" alt="Logo" width={202} height={32} />
                    <p className="text-muted-foreground">The definitive platform for cinematic asset discovery and production design.</p>
                </div>

                {/* Platform */}
                <div className="flex flex-col">
                    <h3 className="p-3 text-xl font-medium">Platform</h3>
                    <div className="flex flex-col">
                        <Link href="#" className="px-3 py-2">
                            Catalog
                        </Link>
                        <Link href="#" className="px-3 py-2">
                            Custom Backings
                        </Link>
                        <Link href="#" className="px-3 py-2">
                            Photography
                        </Link>
                        <Link href="#" className="px-3 py-2">
                            Production Design
                        </Link>
                    </div>
                </div>

                {/* Company */}
                <div className="flex flex-col">
                    <h3 className="p-3 text-xl font-medium">Company</h3>
                    <div className="flex flex-col">
                        <Link href="#" className="px-3 py-2">
                            About
                        </Link>
                        <Link href="#" className="px-3 py-2">
                            Process
                        </Link>
                        <Link href="#" className="px-3 py-2">
                            Legacy
                        </Link>
                        <Link href="#" className="px-3 py-2">
                            Contact
                        </Link>
                    </div>
                </div>

                {/* Support */}
                <div className="flex flex-col">
                    <h3 className="p-3 text-xl font-medium">Support</h3>
                    <div className="flex flex-col">
                        <Link href="#" className="px-3 py-2">
                            Shipping
                        </Link>
                        <Link href="#" className="px-3 py-2">
                            Privacy Policy
                        </Link>
                        <Link href="#" className="px-3 py-2">
                            FAQ
                        </Link>
                    </div>
                </div>
            </div>

            {/* Bottom */}
            <div className="inline-flex items-center justify-between">
                <p>© 2026 OmniSearch. All rights reserved.</p>
                <div className="flex items-center gap-2">
                    <Link href="#" className="px-3 py-2">
                        Terms
                    </Link>
                    <Link href="#" className="px-3 py-2">
                        Privacy
                    </Link>
                    <Link href="#" className="px-3 py-2">
                        Cookies
                    </Link>
                </div>
            </div>
        </footer>
    );
}
